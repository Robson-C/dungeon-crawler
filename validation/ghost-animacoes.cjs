"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),vm=require("node:vm");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const {setup}=require("../tools/ghost-preview-runtime.cjs");
const root=path.resolve(__dirname,"..");
async function main(){
  const {run,calls,context}=await setup();
  const definitions=run("ghostArtData"),ids=Object.keys(definitions);
  assert.equal(ids.length,3);
  let checkedFrames=0,draws=0;
  for(const [id,definition]of Object.entries(definitions)){
    const {data,info}=await sharp(path.join(root,definition.image)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    assert.equal(info.width,1536);assert.equal(info.height,960);assert.equal(info.channels,4);
    assert.equal(definition.frames.length,40);assert.equal(definition.attack,id==="ghost-knight"?"axe":id==="ghost-sword"?"sword":"swipe");assert.equal(definition.family,"ghosts");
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
      const result=run(`ghostPreviewArt.enemy(previewContext,{...ghostPreviewState(${time}),type:'${id}',x:0,y:0,
        direction:ghostPreviewDirections[${direction}],lookDirection:ghostPreviewDirections[${direction}],health:1,flashUntil:0},${time})`);
      assert(result);
      const idle=run(`ghostPreviewState(${time}).state==='idle'`);
      assert.equal(calls.length,id==="ghost-knight"&&idle?16:1);
      const row=[0,3,1,3,0,4,2,4][direction],frame=definition.frames[row*8+pose],call=calls[0];
      assert.equal(call.src,definition.image);assert.deepEqual(call.args.slice(0,4),[frame.x,frame.y,192,192]);
      assert.equal(Math.sign(call.matrix[0]),direction>=3&&direction<=5?-1:1);
      draws++;
    }
  }
  let flameChecks=0;
  for(let direction=0;direction<8;direction++){
    let body=null;
    const fireCrops=new Set();
    for(let phase=0;phase<5;phase++){
      calls.length=0;context.resetTransform();
      assert(run(`drawGhostPreviewEnemy(previewContext,{type:'ghost-knight',x:100,y:170,state:'idle',moving:false,health:1,
        direction:ghostPreviewDirections[${direction}],lookDirection:ghostPreviewDirections[${direction}],flashUntil:0},${phase*140})`));
      assert.equal(calls.length,16,"Idle knight combines stable body, upper fire and fourteen feathered bands");
      const [figure,fire]=calls;
      const bodyCrop=JSON.stringify(figure.args.slice(0,4));
      if(body!==null)assert.equal(bodyCrop,body,"Flames cannot advance the walking body pose");
      body=bodyCrop;
      assert.equal(fire.src,figure.src);
      assert.equal(fire.args[2],192);assert(fire.args[3]>0&&fire.args[3]<100);
      assert(calls.slice(2).every(band=>band.args[3]===1),"The helmet transition uses thin fade bands");
      fireCrops.add(fire.args[0]);flameChecks++;
    }
    assert.equal(fireCrops.size,5,"Idle fire cycles through five upper-atlas crops");
  }
  const animation=await sharp(path.join(root,"previews/ghost/animacoes.webp"),{animated:true}).metadata();
  // WebP coalesces consecutive identical drawings without changing duration.
  assert(animation.pages>8&&animation.pages<=72);assert.equal(animation.pageHeight,880);assert.equal(animation.width,1440);
  assert.equal(animation.delay.reduce((sum,value)=>sum+value,0),3600);assert.equal(animation.loop,0);
  const current=vm.runInNewContext(fs.readFileSync(path.join(root,"enemy-art-data.js"),"utf8")+";enemyArtData");
  assert.equal(Object.keys(current).length,5,"Original five-atlas file remains separate from active assembly");
  const state=vm.runInNewContext(fs.readFileSync(path.join(root,"enemy-definitions.js"),"utf8")+";({enemyTypes,availableEnemyTypes})");
  for(const id of ids){assert.equal(state.enemyTypes[id].available,true);assert(state.availableEnemyTypes.includes(id));}
  const gameHtml=fs.readFileSync(path.join(root,"index.html"),"utf8");
  assert(gameHtml.includes('src="ghost-art-data.js"'),"Approved art is now loaded by live gameplay");
  const page=fs.readFileSync(path.join(root,"previews/ghost/index.html"),"utf8");
  assert(page.includes('<base href="../../">'));
  for(const match of page.matchAll(/(?:src|href)="([^"#]+)"|url\('([^']+)'\)/g)){
    const file=match[1]||match[2];if(file==="../../")continue;
    assert(fs.existsSync(path.join(root,file)),`Offline resource exists: ${file}`);
  }
  console.log(JSON.stringify({result:"passed",types:3,checkedFrames,draws,flameChecks,directions:8,animationPages:animation.pages,durationMs:3600,
    cases:"Transparent complete cells, four distinct movement poses per view, eight-direction crops/mirroring and idle/windup/contact/recovery using the real game renderer; independent idle fire, offline references and active registration",
    limitation:"Local Canvas/metadata checks; native browser controls and visual playtest unverified"}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
