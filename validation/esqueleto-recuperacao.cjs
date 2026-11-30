const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const cp = require("node:child_process");
const sharp = require(require.resolve("sharp", {paths:[path.dirname(process.execPath)]}));
const { setup } = require("./harness.cjs");

async function main() {
  const {run,raster,loaded} = await setup();
  const definitions=run("enemyArtData"),definition=definitions.skeleton;
  const source=raster.createCanvas(256,256),ink=source.getContext("2d");
  const draw=ink.drawImage.bind(ink);
  ink.drawImage=(image,...args)=>draw(image.surface||image,...args);
  const art=run("gameplayArt");
  const factor=definition.referenceHeight/definition.height;
  const directions=Array.from({length:8},(_,index)=>index*Math.PI/4 > Math.PI ? index*Math.PI/4-Math.PI*2 : index*Math.PI/4);
  const poseStates=[{state:"idle"},
    ...[0,3.5,7,10.5].map(stride=>({state:"chase",moving:true,stride})),
    {state:"windup"},{state:"recovery",remaining:.7},{state:"recovery",remaining:.4}];
  function paint(direction,pose,flashing) {
    ink.resetTransform();ink.clearRect(0,0,256,256);ink.scale(factor,factor);
    ink.imageSmoothingEnabled=false;
    const enemy={type:"skeleton",x:128/factor,y:202/factor,direction,lookDirection:direction,
      recoveryDuration:.75,flashUntil:flashing?200:0,...poseStates[pose]};
    assert(art.enemy(ink,enemy,100));
    assert(Math.abs(ink.getTransform().a-factor)<1e-5,"The renderer restores its caller transform");
    return Buffer.from(ink.getImageData(0,0,256,256).data);
  }
  let repaired=0,removedPixels=0,unchanged=0;
  for(const direction of directions)for(let pose=0;pose<8;pose++)for(const flashing of [false,true]) {
    const view=run("gameplayArt").enemyView(direction);
    const frame=definition.frames[view.row*8+pose],clip=frame.clip;
    const after=paint(direction,pose,flashing);
    delete frame.clip;
    const before=paint(direction,pose,flashing);
    if(clip)frame.clip=clip;
    if(pose!==7||![0,3].includes(view.row)) {
      assert.deepEqual(after,before,"Other poses and views must stay pixel-identical");unchanged++;continue;
    }
    let removed=0,visibleRemoved=0;
    for(let y=0;y<256;y++)for(let x=0;x<256;x++) {
      const offset=(y*256+x)*4;
      if(before.readUInt32LE(offset)===after.readUInt32LE(offset))continue;
      // The detached neighbor and its faint atlas fringe lie at source x<16.
      const inStrip=view.facing>0 ? x>=31&&x<=48 : x>=208&&x<=225;
      assert(inStrip,`Only the detached neighbor may change: direction=${direction}, pose=${pose}, x=${x}, y=${y}, alpha=${before[offset+3]}→${after[offset+3]}`);
      assert(after[offset+3]<=before[offset+3]);removed++;
      if(before[offset+3]>=32&&after[offset+3]===0)visibleRemoved++;
    }
    assert(removed>0,"Recovery must remove the neighboring sprite fragment");
    assert(visibleRemoved>0,"The visible fragment must disappear, beyond merely removing transparent fringe");
    repaired++;removedPixels+=removed;
  }
  assert.equal(repaired,8);assert.equal(unchanged,120);

  // Run the real preparation tool with writes captured in memory. Regeneration
  // must preserve the fix, without rewriting any atlas or working-tree file.
  const root=path.resolve(__dirname,"..");
  let generated=null,atlasWrites=0;
  const safeFs={...fs,writeFileSync(file,data) {
    if(file.endsWith("enemy-art-data.js"))generated=String(data);else atlasWrites++;
  }};
  const safeRequire=id=>id==="node:fs"?safeFs:require(id);
  safeRequire.resolve=require.resolve;
  await vm.runInNewContext(fs.readFileSync(path.join(root,"tools/prepare-enemy-atlases.cjs"),"utf8"),
    {require:safeRequire,__dirname:path.join(root,"tools"),process:{execPath:process.execPath},console:{log(){},error(error){throw error}}});
  assert(generated);assert.equal(atlasWrites,5);
  const regenerated=vm.runInNewContext(generated+";enemyArtData");
  assert.equal(JSON.stringify(regenerated),JSON.stringify(definitions),"The tool regenerates exactly the corrected frame metadata");
  assert(loaded.get(definition.image));

  const board=raster.createCanvas(1024,512),out=board.getContext("2d");
  const rgba=[];
  const sequence=[5,5,5,6,6,7,7,7,7,7,0,0,0];
  let recoveryBoard=null;
  for(const pose of sequence) {
    out.fillStyle="#192322";out.fillRect(0,0,1024,512);
    directions.forEach((direction,index)=>{
      paint(direction,pose,false);
      out.drawImage(source,(index%4)*256,Math.floor(index/4)*256);
      out.fillStyle="#edd5a5";out.font="15px Georgia";out.fillText(`${index*45}°`,(index%4)*256+16,Math.floor(index/4)*256+25);
    });
    rgba.push(Buffer.from(out.getImageData(0,0,1024,512).data));
    if(pose===7)recoveryBoard=board.toBuffer("image/png");
  }
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/esqueleto-recuperacao-20261128"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  fs.writeFileSync(path.join(evidence,"recuperacao-oito-direcoes.png"),recoveryBoard);
  await sharp(Buffer.concat(rgba),{raw:{width:1024,height:512*sequence.length,channels:4,pageHeight:512}})
    .gif({delay:Array(sequence.length).fill(70),loop:0,effort:2}).toFile(path.join(evidence,"golpe-oito-direcoes.gif"));
  console.log(JSON.stringify({result:"passed",repaired,unchanged,removedPixels,
    cases:"Eight directions, all eight poses, normal/hit flash; detached fragment removed without changing body pixels, anchors or caller transform; real generator consistency without writing assets",
    evidence,limitation:"Actual Canvas render and generated animation; native browser playback unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
