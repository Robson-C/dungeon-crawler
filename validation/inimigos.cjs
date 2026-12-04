const cp=require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const near=(actual,expected)=>assert(Math.abs(actual-expected)<1e-8,actual+" != "+expected);
const sharp = require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const {setup} = require("./harness.cjs");
const root=path.resolve(__dirname,"..");

async function main() {
  const {run,calls,loaded,elements,raster}=await setup();
  // Original five atlas/pose regressions; pool-50 covers all 24 active types.
  const definitions=run("Object.fromEntries(['skeleton','slime','rat','beetle','armor'].map(type=>[type,enemyArtData[type]]))");
  const ids=Object.keys(definitions);
  assert.equal(ids.length,5);
  const poolRanges=run("legacyEnemyPoolByDepth");
  assert.equal(JSON.stringify(poolRanges.map(pool=>[pool.from,pool.to])),JSON.stringify([[1,2],[3,4],[5,6],[7,8],[9,10]]));
  for(const pool of poolRanges){
    assert(pool.entries.length>0);
    assert(pool.entries.every(entry=>ids.includes(entry.id)&&entry.weight>0));
    assert.equal(new Set(pool.entries.map(entry=>entry.id)).size,pool.entries.length);
  }
  const expectedPool = {
    1:["skeleton","slime"], 2:["skeleton","slime"],
    3:["skeleton","slime","rat"], 4:["skeleton","slime","rat"],
    5:["skeleton","slime","rat","beetle"], 6:["skeleton","slime","rat","beetle"],
    7:["skeleton","slime","rat","beetle","armor"], 8:["skeleton","slime","rat","beetle","armor"],
    9:["skeleton","slime","rat","beetle","armor"], 10:["skeleton","slime","rat","beetle","armor"],
    11:["skeleton","slime","rat","beetle","armor"]
  };
  for(const [depth,allowed] of Object.entries(expectedPool)){
    assert.equal(JSON.stringify(run("legacyEnemyPoolByDepth.find(pool=>"+depth+">=pool.from&&"+depth+"<=pool.to)?.entries.map(entry=>entry.id)||legacyEnemyPoolByDepth.at(-1).entries.map(entry=>entry.id)")),JSON.stringify(allowed));
    const sampled=new Set();
    for(let seed=0;seed<256;seed++) for(let index=0;index<10;index++) sampled.add(run("enemyTypeAt("+seed+","+(50+Number(depth))+","+index+")"));
    assert.equal(JSON.stringify([...sampled].sort()),JSON.stringify(["skeleton","slime","rat","beetle","armor"].sort()),"Legacy pool above 50 reaches every original type");
  }
  let sourceFrames=0,draws=0;
  for(const [id,definition] of Object.entries(definitions)) {
    const sheet=loaded.get(definition.image);
    assert(sheet,definition.image);
    assert.equal(sheet.width,1536);assert.equal(sheet.height,960);
    assert.equal(definition.frames.length,40);
    const {data,info}=await sharp(path.join(root,definition.image)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    for(const [index,frame]of definition.frames.entries()) {
      assert(frame.visiblePixels>150);
      assert.equal(frame.x,index%8*192);assert.equal(frame.y,Math.floor(index/8)*192);
      assert(frame.ground>=1&&frame.ground<=192);
      assert(frame.bounds.right<192&&frame.bounds.bottom<192);
      let clear=0;
      for(let y=0;y<192;y++)for(let x=0;x<192;x++)if(data[((frame.y+y)*info.width+frame.x+x)*4+3]<16)clear++;
      assert(clear>192*192*.1,"Real transparency in "+id+" frame "+index);
      sourceFrames++;
    }
  }
  const directions=[0,Math.PI/4,Math.PI/2,3*Math.PI/4,Math.PI,-3*Math.PI/4,-Math.PI/2,-Math.PI/4];
  const expectedRows=[0,3,1,3,0,4,2,4];
  const poses=[{state:"idle",moving:false,stride:0,pose:0},
    ...[0,3.5,7,10.5].map(stride=>({state:"chase",moving:true,stride,pose:1+Math.floor(stride/3.5)})),
    {state:"windup",remaining:.3,pose:5},
    {state:"recovery",remaining:.7,pose:6},
    {state:"recovery",remaining:.4,pose:7},
    {state:"recovery",remaining:.1,pose:0}];
  for(const id of ids)for(const [octant,direction]of directions.entries())for(const test of poses)for(const hit of [false,true]) {
    run(`globalThis.poseEnemy={...enemySpawn,type:'${id}',x:100,y:100,direction:${direction},lookDirection:${direction},
      recoveryDuration:.75,flashUntil:${hit?200:0},moving:false,...${JSON.stringify(test)}};
      ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);`);
    calls.length=0;run("drawTarget(poseEnemy,100)");
    const sprite=calls.find(call=>call.src===definitions[id].image);
    assert(sprite,"Chosen enemy sheet drawn");
    assert.equal(sprite.args[0],test.pose*192);
    assert.equal(sprite.args[1],expectedRows[octant]*192);
    assert.equal(sprite.matrix[0],octant>=3&&octant<=5?-1:1,"Left views mirror");
    assert(!calls.some(call=>call.src==="assets/gameplay-props.png"),"New types never receive the old spear");
    draws++;
  }
  run("globalThis.poseEnemy.health=0");calls.length=0;run("drawTarget(poseEnemy,100)");
  assert.equal(calls.length,0,"Dead enemies disappear");
  // A missing atlas still draws the existing fallback rather than crashing.
  const missing=loaded.get(definitions.rat.image);loaded.delete(definitions.rat.image);
  run("globalThis.fallbackArt=createGameplayArt();globalThis.fallbackEnemy={...enemySpawn,type:'rat',x:100,y:100};");
  assert.equal(run("fallbackArt.enemy(ctx,fallbackEnemy,0)"),false);
  loaded.set(definitions.rat.image,missing);

  // Generated enemies use the type profile while keeping the seeded count and layout.
  const seen=new Set();
  const expectedProfiles={
    skeleton:[40,27,5,0,25,50,0],slime:[70,21,2,25,0,75,0],rat:[30,23,1,0,0,25,0],
    beetle:[50,24,6,0,25,0,25],armor:[70,30,7,25,25,0,50]
  };
  for(let seed=0;seed<100;seed++) {
    run(`globalThis.actualFloor=generateFloor(${seed},${seed%12+1});`);
    assert(run("actualFloor.enemies.filter(enemy=>!enemy.isBoss).length")>=8&&run("actualFloor.enemies.filter(enemy=>!enemy.isBoss).length")<=15);
    assert.equal(run("actualFloor.enemies.filter(enemy=>enemy.isBoss).length"),1);
    for(const enemy of run("actualFloor.enemies")) {
      const expected=expectedProfiles[enemy.type]||[10,1,1,1,1,1,1];
      const growth=seed%12;assert.equal(enemy.level,growth+1);
      const health=(expected[0]+Math.floor((growth+1)/2)*10)*(enemy.isBoss?2:1);
      assert.equal(enemy.health,health);assert.equal(enemy.maxHealth,health);
      assert.equal(enemy.health,enemy.stamina*10*(enemy.isBoss?2:1));assert.equal(enemy.energy,enemy.willpower*10);
      assert.equal(enemy.strength,expected[1]+growth);assert.equal(enemy.armor,expected[2]+growth);
      assert.equal(enemy.fireResistance,expected[3]);assert.equal(enemy.iceResistance,expected[4]);
      assert.equal(enemy.poisonResistance,expected[5]);assert.equal(enemy.lightningResistance,expected[6]);
      assert(run(`actualFloor.tiles[tileAt(${enemy.x},${enemy.y})]`));
    }
    const types=run("actualFloor.enemies.map(e=>e.type)");types.forEach(id=>{assert(run(`availableEnemyTypes.includes('${id}')`));seen.add(id);});
    assert.equal(run(`JSON.stringify(generateFloor(${seed},${seed%12+1}))`),run("JSON.stringify(actualFloor)"),"Seed reproduces the map, positions and variants");
  }
  assert.equal(seen.size,8,"All eight types introduced through floor 12 are reachable");

  run("floor.tiles.fill(1);player.finished=false;player.x=200;player.y=200;clearPlayerOrder();clearSwings();");
  for(const id of ids)for(const direction of directions) {
    run(`globalThis.motionEnemy={...enemySpawn,type:'${id}',x:200-Math.cos(${direction})*30,y:200-Math.sin(${direction})*30,
      moving:false,stride:0,lookDirection:0};floor.enemies=[motionEnemy];updateEnemy(motionEnemy,10,.02);`);
    assert(run("motionEnemy.moving"));
    assert(Math.abs(run("motionEnemy.stride")-.98)<1e-6,"Distance controls cycle");
    assert(Math.abs(run("motionEnemy.lookDirection")-direction)<1e-6,"Actual motion faces correct direction");
    run("motionEnemy.x=500;motionEnemy.y=400;updateEnemy(motionEnemy,20,.02)");
    assert.equal(run("motionEnemy.moving"),false);
    assert.equal(run("gameplayArt.enemyPose(motionEnemy)"),0,"Idle does not walk in place");

    run(`globalThis.hitEnemy={...enemySpawn,type:'${id}',x:200-Math.cos(${direction})*16,y:200-Math.sin(${direction})*16,
      strength:7,direction:${direction},state:'idle'};floor.enemies=[hitEnemy];player.health=100;player.armor=2;
      updateEnemy(hitEnemy,0,.01);`);
    assert.equal(run("hitEnemy.state"),"windup");assert.equal(run("player.health"),100);
    run("updateEnemy(hitEnemy,100,.2)");assert.equal(run("player.health"),100,"Preparation does not damage early");
    const locked=run("hitEnemy.direction");
    run("updateEnemy(hitEnemy,370,.17)");
    near(run("player.health"),(100-7*30/32));
    assert.equal(run("hitEnemy.state"),"recovery");
    assert.equal(run("gameplayArt.enemyPose(hitEnemy)"),6);
    run("updateEnemy(hitEnemy,600,.04)");near(run("player.health"),(100-7*30/32));
    assert.equal(run("hitEnemy.direction"),locked,"Attack direction stays locked");
    run("hitEnemy.remaining=.4");assert.equal(run("gameplayArt.enemyPose(hitEnemy)"),7);
    run("hitEnemy.remaining=.1");assert.equal(run("gameplayArt.enemyPose(hitEnemy)"),0);

    // Moving out of the locked strike direction dodges the attack.
    run(`player.x=200;player.y=200;player.health=100;hitEnemy.x=200-Math.cos(${direction})*16;
      hitEnemy.y=200-Math.sin(${direction})*16;hitEnemy.state='windup';hitEnemy.remaining=.01;
      player.x=hitEnemy.x+Math.cos(${direction}+Math.PI/2)*30;
      player.y=hitEnemy.y+Math.sin(${direction}+Math.PI/2)*30;updateEnemy(hitEnemy,900,.02);`);
    assert.equal(run("player.health"),100,"Dodge misses");
    run("player.x=200;player.y=200");
  }
  // Blocked chase freezes the stride; walls and enemy separation remain enforced.
  run(`player.x=250;player.y=200;globalThis.blockedEnemy={...enemySpawn,type:'rat',x:225,y:200,stride:7,state:'chase'};
    floor.enemies=[blockedEnemy];floor.tiles.fill(0);updateEnemy(blockedEnemy,0,.02);`);
  assert.equal(run("blockedEnemy.moving"),false);assert.equal(run("blockedEnemy.stride"),7);
  assert.equal(run("gameplayArt.enemyPose(blockedEnemy)"),0);
  run(`floor.tiles.fill(1);player.x=200;player.y=200;globalThis.wallEnemy={...enemySpawn,type:'armor',x:216,y:200,
    direction:Math.PI,state:'windup',remaining:.01,strength:99};floor.enemies=[wallEnemy];player.health=100;
    floor.tiles[tileAt(208,200)]=0;updateEnemy(wallEnemy,0,.02);`);
  assert.equal(run("player.health"),100,"No hit through wall");
  // All types can be killed by the real player sword hit routine.
  for(const id of ids) {
    run(`floor.tiles.fill(1);player.x=160;player.y=160;player.strength=10;player.finished=false;
      floor.enemies=[{...enemySpawn,type:'${id}',x:178,y:160}];
      swing={direction:0,started:0,checked:0,hit:false,x:160,y:160};checkSwordHit(150);`);
    assert.equal(run("floor.enemies[0].health"),0,id+" receives sword damage");
  }
  // Real frame loop includes all available types without repeating source updates.
  run(`player.x=400;player.y=240;player.finished=false;player.health=100;floor.tiles.fill(1);clearSwings();
    floor.enemies=availableEnemyTypes.map((type,i)=>({...enemySpawn,type,x:350+i*22,y:270,stride:0}));
    floor.stairs={left:800,right:830,top:400,bottom:430};gameTime=0;previous=null;clearPlayerOrder();frame(0);frame(50);`);
  assert.equal(run("floor.enemies.length"),24);
  const result={result:"passed",sourceFrames,draws,seedComparisons:100,directions:8,types:5,
    cases:"Directional sprites, mirrored left views, stride/stop, impact/recovery, single hit, dodge, walls, sword kills, seeded pool/count and all five approved combat profiles",
    limitation:"Local Canvas/DOM tests; browser visual verification pending"};
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/integracao-frentes-20261203/tests"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});fs.writeFileSync(path.join(evidence,"validacao-animacoes.json"),JSON.stringify(result,null,2)+"\n");
  console.log(JSON.stringify(result,null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
