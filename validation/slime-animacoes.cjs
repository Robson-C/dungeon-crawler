"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),vm=require("node:vm");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const {setup}=require("../tools/slime-preview-runtime.cjs");
const root=path.resolve(__dirname,"..");
async function main(){
  const {run,calls,context}=await setup();
  const definitions=run("slimeArtData"),ids=Object.keys(definitions);
  assert.equal(ids.length,4);
  let checkedFrames=0,draws=0;
  for(const [id,definition]of Object.entries(definitions)){
    const {data,info}=await sharp(path.join(root,definition.image)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    assert.equal(info.width,1536);assert.equal(info.height,960);assert.equal(info.channels,4);
    assert.equal(definition.frames.length,40);assert.equal(definition.attack,"body");assert.equal(definition.family,"slimes");
    for(const [index,frame]of definition.frames.entries()){
      assert.equal(frame.x,index%8*192);assert.equal(frame.y,Math.floor(index/8)*192);
      assert.equal(frame.ground,frame.bounds.bottom+1);assert.equal(frame.anchorX,96);
      assert(frame.bounds.left>=3&&frame.bounds.top>=3&&frame.bounds.right<=188&&frame.bounds.bottom<=188,
        `${id} frame ${index}: complete figure/weapon remains away from cell edges`);
      let visible=0,clear=0;
      for(let y=0;y<192;y++)for(let x=0;x<192;x++){
        const alpha=data[((frame.y+y)*info.width+frame.x+x)*4+3];
        // Generated RGBA can retain near-zero alpha in otherwise empty pixels.
        if(alpha>128)visible++;if(alpha<16)clear++;
      }
      assert.equal(visible,frame.visiblePixels);assert(visible>150);assert(clear>192*192*.5);
      checkedFrames++;
    }
    for(let row=0;row<5;row++){
      const hashes=[];
      for(let pose=1;pose<=4;pose++){
        const frame=definition.frames[row*8+pose];
        const crop=await sharp(path.join(root,definition.image)).extract({left:frame.x,top:frame.y,width:192,height:192}).raw().toBuffer();
        hashes.push(crypto.createHash("sha256").update(crop).digest("hex"));
      }
      assert.equal(new Set(hashes).size,4,`${id} row ${row} has four distinct running drawings`);
    }
    for(let direction=0;direction<8;direction++)for(const [time,pose]of [[0,0],[400,1],[600,2],[800,3],[1000,4],[2000,5],[2400,6],[2650,7],[3150,0]]){
      calls.length=0;context.resetTransform();
      const result=run(`slimePreviewArt.enemy(previewContext,{...slimePreviewState(${time}),type:'${id}',x:0,y:0,
        direction:slimePreviewDirections[${direction}],lookDirection:slimePreviewDirections[${direction}],health:1,flashUntil:0},${time})`);
      assert(result);
      assert.equal(calls.length,1);
      const row=[0,3,1,3,0,4,2,4][direction],frame=definition.frames[row*8+pose],call=calls[0];
      assert.equal(call.src,definition.image);assert.deepEqual(call.args.slice(0,4),[frame.x,frame.y,192,192]);
      assert.equal(Math.sign(call.matrix[0]),direction>=3&&direction<=5?-1:1);
      draws++;
    }
  }
  let restingEffectChecks=0;
  for(const id of ["slime-fire","slime-lightning"])for(let direction=0;direction<8;direction++)for(let phase=0;phase<4;phase++){
    calls.length=0;context.resetTransform();
    const pose=[0,1,0,4][phase],row=[0,3,1,3,0,4,2,4][direction];
    assert(run(`drawSlimePreviewEnemy(previewContext,{type:'${id}',x:100,y:100,state:'idle',moving:false,health:1,
      direction:slimePreviewDirections[${direction}],lookDirection:slimePreviewDirections[${direction}],flashUntil:0},${phase*240})`));
    assert.equal(calls.length,1);
    const expected=definitions[id].frames[row*8+pose];
    assert.deepEqual(calls[0].args.slice(0,4),[expected.x,expected.y,192,192]);
    assert.notEqual(pose,2,"Rest effects must not use the tall recoil frame");restingEffectChecks++;
  }
  const animation=await sharp(path.join(root,"previews/slimes/animacoes.webp"),{animated:true}).metadata();
  // WebP coalesces consecutive identical drawings without changing duration.
  assert(animation.pages>8&&animation.pages<=72);assert.equal(animation.pageHeight,1080);assert.equal(animation.width,1440);
  assert.equal(animation.delay.reduce((sum,value)=>sum+value,0),3600);assert.equal(animation.loop,0);
  const current=vm.runInNewContext(fs.readFileSync(path.join(root,"enemy-art-data.js"),"utf8")+";enemyArtData");
  assert.equal(Object.keys(current).length,5,"Original five-atlas file remains separate from active assembly");
  const state=vm.runInNewContext(fs.readFileSync(path.join(root,"enemy-definitions.js"),"utf8")+";({enemyTypes,availableEnemyTypes})");
  for(const id of ids){assert.equal(state.enemyTypes[id].available,true);assert(state.availableEnemyTypes.includes(id));}
  const gameHtml=fs.readFileSync(path.join(root,"index.html"),"utf8");
  assert(gameHtml.includes('src="slime-art-data.js"'),"Approved art is now loaded by live gameplay");
  const page=fs.readFileSync(path.join(root,"previews/slimes/index.html"),"utf8");
  assert(page.includes('<base href="../../">'));
  for(const match of page.matchAll(/(?:src|href)="([^"#]+)"|url\('([^']+)'\)/g)){
    const file=match[1]||match[2];if(file==="../../")continue;
    assert(fs.existsSync(path.join(root,file)),`Offline resource exists: ${file}`);
  }
  console.log(JSON.stringify({result:"passed",types:4,checkedFrames,draws,restingEffectChecks,directions:8,animationPages:animation.pages,durationMs:3600,
    cases:"Transparent complete cells, four distinct gel movement poses per view, eight-direction crops/mirroring and idle/windup/contact/recovery using the real game renderer; resting elemental pulses, offline references and active registration",
    limitation:"Local Canvas/metadata checks; native browser controls and visual playtest unverified"}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
