const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const cp = require("node:child_process");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, raster, loaded } = await setup();
  const width=896,height=512;
  run(`globalThis.transitionFloor=generateFloor(19061,1);transitionFloor.tiles.fill(1);
    transitionFloor.stairs={left:32,right:64,top:32,bottom:64};
    globalThis.transitionSurface=document.createElement('canvas');
    transitionSurface.width=896;transitionSurface.height=512;
    globalThis.transitionInk=transitionSurface.getContext('2d');
    globalThis.transitionArt=createGameplayArt();globalThis.savedTransitionRandom=Math.random;
    Math.random=()=>{throw Error('Terrain must not consume gameplay RNG');};`);
  const surface=run("transitionSurface"),ink=surface.getContext("2d");
  const view="{width:896,height:512}";
  const pixels=()=>Buffer.from(ink.getImageData(0,0,width,height).data);
  function draw(regions,seed=19061) {
    run(`transitionFloor.appearance={theme:0,seed:${seed},regions:${JSON.stringify(regions)}};
      transitionInk.clearRect(0,0,896,512);
      transitionArt.room(transitionInk,transitionFloor,${view},0,0,0,columns,rows,tileSize)`);
    return pixels();
  }
  const left=[{cx:12,cy:16,material:0}],right=[{cx:44,cy:16,material:2}];
  const a=draw(left),b=draw(right),mixed=draw([...left,...right]);
  const state=run("JSON.stringify(transitionFloor)");
  run(`transitionInk.clearRect(0,0,896,512);
    transitionArt.room(transitionInk,transitionFloor,${view},0,0,0,columns,rows,tileSize)`);
  assert.deepEqual(pixels(),mixed,"Cached frames preserve the same transition");
  run(`globalThis.transitionFresh=createGameplayArt();transitionInk.clearRect(0,0,896,512);
    transitionFresh.room(transitionInk,transitionFloor,${view},0,0,0,columns,rows,tileSize)`);
  assert.deepEqual(pixels(),mixed,"Independent cache rebuild is identical");
  assert.equal(run("JSON.stringify(transitionFloor)"),state,"Rendering cannot change geometry or entities");

  function fraction(buffer,offset) {
    let product=0,norm=0;
    for(let channel=0;channel<3;channel++) {
      const difference=b[offset+channel]-a[offset+channel];
      norm+=difference*difference;
      product+=(buffer[offset+channel]-a[offset+channel])*difference;
    }
    return norm>600 ? product/norm : null;
  }
  let purePixels=0,blendedPixels=0;
  const contour=[];
  for(let y=80;y<464;y+=2) {
    let best=null;
    for(let x=80;x<816;x+=2) {
      const offset=(y*width+x)*4;
      assert.equal(mixed[offset+3],255,"Mixed materials never create transparent seams");
      if(x<240||x>656) {
        const reference=x<240?a:b;
        for(let channel=0;channel<3;channel++)assert(Math.abs(mixed[offset+channel]-reference[offset+channel])<=1,
          `Pure region (${x},${y}): ${mixed[offset+channel]} vs ${reference[offset+channel]}`);
        purePixels++;
      } else if(x>350&&x<546) {
        const weight=fraction(mixed,offset);
        if(weight!==null) {
          if(weight>.08&&weight<.92)blendedPixels++;
          if(best===null||Math.abs(weight-.5)<best.error)best={x,error:Math.abs(weight-.5)};
        }
      }
    }
    if(best?.error<.1)contour.push(best.x);
  }
  assert(blendedPixels>800,"The border contains an actual mixture of both painted materials");
  assert(contour.length>100,"The transition remains traceable along the meeting line");
  const contourVariation=Math.max(...contour)-Math.min(...contour);
  assert(contourVariation>=12,"The edge is irregular rather than a straight column of blocks");
  const changedSeed=draw([...left,...right],77831);
  assert.notDeepEqual(changedSeed,mixed,"The seed changes transition detail");

  // Multiple seeds/materials meeting at a junction must remain opaque and
  // stay within the range of colors of their unmixed sources (no dark seam).
  let junctionChecks=0;
  for(const seed of [1,77831]) {
    const sites=[{cx:14,cy:10,material:0},{cx:42,cy:10,material:2},{cx:28,cy:25,material:4}];
    const controls=sites.map(site=>draw([site],seed));
    const junction=draw(sites,seed);
    for(let y=190;y<270;y+=4)for(let x=390;x<510;x+=4) {
      const offset=(y*width+x)*4;
      assert.equal(junction[offset+3],255);
      for(let channel=0;channel<3;channel++) {
        const colors=controls.map(control=>control[offset+channel]);
        assert(junction[offset+channel]>=Math.min(...colors)-3&&junction[offset+channel]<=Math.max(...colors)+3,
          "Junction colors stay between the sharp source textures");
      }
      junctionChecks++;
    }
  }

  // A regional material arriving after the first frame must rebuild the cache.
  const sourcePath="assets/gameplay-terrain-earth.png",source=loaded.get(sourcePath);
  loaded.delete(sourcePath);
  try {
    run(`globalThis.savedTransitionImage=Image;globalThis.delayedEarth=[];
      Image=class extends savedTransitionImage{set src(path){super.src=path;if(path==='${sourcePath}')delayedEarth.push(this);}};
      globalThis.transitionDelayed=createGameplayArt();Image=savedTransitionImage;`);
    draw([...left,...right]);
    run(`transitionInk.clearRect(0,0,896,512);
      transitionDelayed.room(transitionInk,transitionFloor,${view},0,0,0,columns,rows,tileSize)`);
    assert.notDeepEqual(pixels(),mixed);
    for(const image of run("delayedEarth"))image.surface=source;
    run(`transitionInk.clearRect(0,0,896,512);
      transitionDelayed.room(transitionInk,transitionFloor,${view},0,0,0,columns,rows,tileSize)`);
    assert.deepEqual(pixels(),mixed,"Late regional artwork replaces the fallback on the same floor");
  } finally { loaded.set(sourcePath,source); }

  const board=raster.createCanvas(1000,720),out=board.getContext("2d");
  out.fillStyle="#121918";out.fillRect(0,0,1000,720);
  const cases=[
    ["Pedra e terra",[...left,...right]],
    ["Gelo e vulcão",[{cx:12,cy:16,material:4},{cx:44,cy:16,material:3}]],
    ["Pedra, terra e gelo",[{cx:14,cy:10,material:0},{cx:42,cy:10,material:2},{cx:28,cy:25,material:4}]],
    ["Terra e musgo",[{cx:12,cy:16,material:2},{cx:44,cy:16,material:5}]]
  ];
  for(const [index,[title,regions]]of cases.entries()) {
    draw(regions);
    const x=index%2*500,y=Math.floor(index/2)*360;
    out.drawImage(surface.surface,260,80,380,370,x+12,y+36,476,308);
    out.fillStyle="#edd4a6";out.font="18px sans-serif";out.fillText(title,x+16,y+25);
  }
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/transicoes-materiais-20261128"],{encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  const preview=path.resolve(evidence,"materiais-misturados.png");fs.writeFileSync(preview,board.toBuffer("image/png"));
  run("Math.random=savedTransitionRandom");
  console.log(JSON.stringify({result:"passed",purePixels,blendedPixels,contourVariation,junctionChecks,preview,
    cases:"Mixed irregular borders, sharp pure regions, opaque two/three-material junctions, no dark seam, seeded caches, late material load, no geometry or RNG changes",
    limitation:"Local Canvas render, without native browser verification"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
