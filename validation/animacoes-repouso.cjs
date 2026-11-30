const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const cp = require("node:child_process");
const sharp = require(require.resolve("sharp", {paths:[path.dirname(process.execPath)]}));
const { setup } = require("./harness.cjs");

function alphaBounds(canvas) {
  const {width,height} = canvas, data = canvas.getContext("2d").getImageData(0,0,width,height).data;
  let left=width,top=height,right=-1,bottom=-1;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(data[(y*width+x)*4+3]>12){
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  return {left,top,right,bottom};
}

async function main(){
  const {run,elements,races,classes,calls,raster,loaded}=await setup();
  const room=elements.get("room"),ctx=room.getContext("2d");
  const renderPlayer=(time,moving=false)=>{
    run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(4,0,0,4,256,256);
      playerMoved=${moving};stride=0;idleStarted=0;swing=null;player.finished=false;drawPlayer(${time});`);
    return Buffer.from(ctx.getImageData(0,0,room.width,room.height).data);
  };
  const frameSize=room.width*room.height*4;
  const combinations=[];
  for(const race of races.map(option=>option.value))for(const characterClass of classes.map(option=>option.value)){
    races.forEach(option=>option.checked=option.value===race);
    classes.forEach(option=>option.checked=option.value===characterClass);
    run(`updateCharacter();Object.assign(player,{race:${JSON.stringify(race)},characterClass:${JSON.stringify(characterClass)},x:160,y:160})`);
    const first=renderPlayer(0),firstBounds=alphaBounds(room.surface),second=renderPlayer(750),secondBounds=alphaBounds(room.surface),moving=renderPlayer(750,true);
    assert.equal(first.length,frameSize);
    assert.notDeepEqual(first,second,`${race}/${characterClass} has idle motion`);
    assert.deepEqual(renderPlayer(0,true),moving,`${race}/${characterClass} moving pose has no idle bob`);
    assert(Math.abs(firstBounds.bottom-secondBounds.bottom)<=1,"Player feet remain anchored while breathing");
    combinations.push(`${race}/${characterClass}`);
  }

  const definitions=run("enemyArtData"), families=Object.keys(definitions);
  const directions=Array.from({length:8},(_,index)=>index*Math.PI/4 > Math.PI ? index*Math.PI/4-Math.PI*2 : index*Math.PI/4);
  let idleChecks=0,lockedChecks=0;
  const preview=raster.createCanvas(1024,512),previewCtx=preview.getContext("2d");
  previewCtx.fillStyle="#172320";previewCtx.fillRect(0,0,1024,512);
  for(const [index,id] of families.entries())for(const direction of directions){
    const target=`globalThis.restEnemy={...enemySpawn,type:'${id}',x:160,y:160,direction:${direction},lookDirection:${direction},state:'idle',moving:false,stride:0,health:25,maxHealth:25,flashUntil:0}`;
    run(target);
    const period=1700+(id.length%3)*220;
    const bob1=run("gameplayArt.enemyIdleBob(restEnemy,0)"),bob2=run(`gameplayArt.enemyIdleBob(restEnemy,${period/4})`);
    assert.notEqual(bob1,bob2,`${id} idle phase changes`);assert(Math.abs(bob1)<=.42&&Math.abs(bob2)<=.42);
    calls.length=0;run("ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);drawTarget(restEnemy,0)");
    const first=calls.find(call=>call.src===definitions[id].image);assert(first);
    calls.length=0;run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);drawTarget(restEnemy,${period/4})`);
    const second=calls.find(call=>call.src===definitions[id].image);assert(second);
    assert.notEqual(first.matrix[5],second.matrix[5],`${id} idle sprite moves vertically`);idleChecks++;
    for(const state of ["windup","recovery"]){
      run(`restEnemy.state='${state}';restEnemy.remaining=.4`);
      assert.equal(run("gameplayArt.enemyIdleBob(restEnemy,500)"),0,`${id} ${state} has no idle bob`);lockedChecks++;
    }
    run("restEnemy.state='idle';restEnemy.moving=true");
    assert.equal(run("gameplayArt.enemyIdleBob(restEnemy,500)"),0,`${id} moving has no idle bob`);lockedChecks++;
    if(direction===0){
      const x=(index%3)*330+35,y=Math.floor(index/3)*245+25;
      previewCtx.save();previewCtx.translate(x,y);previewCtx.fillStyle="#d9c59a";previewCtx.font="16px Georgia";previewCtx.fillText(id,0,-4);previewCtx.restore();
      // Capture the actual renderer at a phase where the idle offset is visible.
      run(`restEnemy.state='idle';restEnemy.moving=false;ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(6,0,0,6,128-160*6,95-160*6);drawTarget(restEnemy,${period/4})`);
      previewCtx.drawImage(room.surface,0,0,256,190,x,y,256,190);
    }
  }
  // One player frame and one moving/resting skeleton scene provide a compact
  // visual record without changing tracked game output.
  run("player.race='goblin';player.characterClass='guardian';playerMoved=false;idleStarted=0;ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(6,0,0,6,128-160*6,95-160*6);drawPlayer(0)");
  previewCtx.drawImage(room.surface,0,0,256,190,690,315,300,190);
  previewCtx.fillStyle="#d9c59a";previewCtx.font="16px Georgia";previewCtx.fillText("goblin idle",690,307);
  const root=path.resolve(__dirname,"..");
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/animacoes-repouso-20261128"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});fs.writeFileSync(path.join(evidence,"repouso.png"),preview.toBuffer("image/png"));
  console.log(JSON.stringify({result:"passed",playerCombinations:combinations.length,idleChecks,lockedChecks,
    cases:"Idle breathing in all race/class combinations; anchored feet; moving pose unchanged; five enemy families across eight directions; deterministic independent idle phases; no bob during movement/windup/recovery",
    evidence,limitation:"Local Canvas/DOM and generated preview; native browser playback remains unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
