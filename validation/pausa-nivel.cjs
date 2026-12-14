const assert = require("node:assert/strict");
const {setup} = require("./harness.cjs");

async function main() {
  const {run,inventory,elements,clickWorld,equipAbility} = await setup();
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawInventoryFigure=()=>{};abilities.draw=()=>{}");
  async function fresh() {
    await run("startRun()");
    inventory.close();
    run(`floor.tiles.fill(1);floor.drops=[];floor.stairs={left:800,right:832,top:400,bottom:432};
      Object.assign(player,{x:160,y:160,health:70,maxHealth:100,energy:200,maxEnergy:200,
        stamina:10,willpower:10,strength:12,power:10,armor:10,finished:false});
      floor.enemies=[{...enemySpawn,type:'skeleton',x:176,y:160,health:100,state:'recovery',remaining:1000},
        {...enemySpawn,type:'skeleton',x:230,y:160,health:100,state:'recovery',remaining:1000}];
      Math.random=()=>0;gameTime=0;previous=null;playerMoved=false;frame(0);`);
  }
  function spend(stat="strength",count=2) {
    for(let index=0;index<count;index++)elements.get("level-up-"+stat).dispatch("click");
  }
  function capture() {
    return run(`JSON.stringify((()=>{const state=abilities.inspect();return {
      time:gameTime,health:player.health,energy:player.energy,x:player.x,y:player.y,
      enemies:floor.enemies,drops:floor.drops.map(drop=>dropPose(drop,gameTime)),
      regeneration:regenerationElapsedMs,basicReady:basicAttackReadyAt,swing,order:playerOrder,
      effects:state.effects,missiles:state.missiles,scheduled:state.scheduled,iron:state.iron,
      orbs:state.orbs,decoy:state.decoy,cooldowns:[...state.cooldowns]};})())`);
  }
  await fresh();run("frame(100)");
  for(const [id,category,point]of [
    ["iron","ring",null],["decoy","necklace",{x:210,y:200}],
    ["hook","weapon",{x:160,y:60}],["poison","armor",{x:220,y:190}],
    ["ice","head",{x:230,y:150}]
  ]) {
    equipAbility(id,category);run(`abilities.assign(0,'${id}');abilities.activate(0)`);
    if(point)assert(run(`abilities.confirm(${JSON.stringify(point)})`));
  }
  run(`commandDecoy(abilities.getDecoy(),{x:250,y:200});regenerationElapsedMs=490;
    floor.enemies[0].state='windup';floor.enemies[0].remaining=.1;floor.enemies[0].direction=Math.PI;
    floor.drops=[{item:gameItems.shortSword,x:190,y:180,originX:180,originY:180,startedAt:gameTime}];
    gainExperience(experiencePerLevel);`);
  assert(run("levelUpDialog.open"));assert.equal(run("levelUpPending"),2);
  const frozen=capture();
  for(const time of [1000,10000,60000,60016]){run(`frame(${time})`);assert.equal(capture(),frozen);}
  run("regenerateResources(10000);abilities.tick(10)");assert.equal(capture(),frozen,"Direct timer entry points also respect the level pause");
  let canceled=false;elements.get("level-up").dispatch("cancel",{preventDefault(){canceled=true;}});
  assert(canceled);assert(run("levelUpDialog.open"));
  spend("strength",1);assert(run("levelUpDialog.open"));
  assert.equal(elements.get("level-up-points").textContent,"1");
  const partial=capture();run("frame(90000)");assert.equal(capture(),partial);
  spend("power",1);assert(!run("levelUpDialog.open"));
  run("frame(120000)");assert.equal(run("gameTime"),100,"The first resumed frame does not count the pause");
  assert.equal(run("abilities.inspect().missiles[0].traveled"),0);
  run("frame(120050)");assert.equal(run("gameTime"),150);
  assert.equal(run("abilities.inspect().missiles[0].traveled"),11);
  assert.equal(run("abilities.inspect().iron.end"),4100,"Timed effects retain their original simulation deadline");

  // Six freely assignable points remain paused through the first five allocations.
  await fresh();run("floor.enemies=[];gainExperience(experiencePerLevel*3)");
  assert.equal(run("levelUpPending"),6);assert.equal(elements.get("level-up-points").textContent,"6");
  assert.equal(elements.get("level-up-title").textContent,"Nível 4 alcançado");
  for(let point=0;point<5;point++){
    spend("strength",1);run(`frame(${(point+1)*10000})`);assert(run("levelUpDialog.open"));assert.equal(run("gameTime"),0);
  }
  spend("strength",1);assert.equal(run("player.strength"),18);assert(!run("levelUpDialog.open"));
  spend("strength",1);assert.equal(run("player.strength"),18);

  // The kill that levels up resolves before another enemy's ready hit in that same frame.
  await fresh();run(`player.xp=experiencePerLevel-1;player.health=20;player.armor=0;player.stamina=0;player.willpower=0;
    floor.enemies=[{...enemySpawn,x:178,y:160,health:1,state:'recovery',remaining:1000},
      {...enemySpawn,x:144,y:160,health:100,strength:99,state:'recovery',direction:0,remaining:1000}];`);
  // Put the blade at impact so both events are due in the same physics step.
  clickWorld(178,150);run("frame(50);swing.started=-100;floor.enemies[1].state='windup';floor.enemies[1].remaining=.001;frame(100)");
  assert(run("levelUpDialog.open"));assert.equal(run("floor.enemies[0].health"),0);
  assert.equal(run("player.health"),20);assert.equal(run("floor.enemies[1].remaining"),.001);
  run("frame(60000)");assert.equal(run("player.health"),20);
  spend("stamina",2);assert.equal(run("player.health"),40);assert.equal(run("player.maxHealth"),120);
  run("frame(90000)");assert.equal(run("player.health"),40);assert(!run("player.finished"));
  run("frame(90050)");assert(run("player.finished"),"The existing almost-ready attack resumes after real simulation time advances");

  // A poison pulse is one event; later pulses and the enemy stage wait for allocation.
  await fresh();equipAbility("poison");run(`player.xp=experiencePerLevel-1;player.stamina=0;player.willpower=0;
    floor.enemies=[{...enemySpawn,x:190,y:160,health:1,state:'recovery',remaining:1000},
      {...enemySpawn,x:176,y:160,health:1000,strength:99,state:'recovery',remaining:1000}];
    abilities.assign(0,'poison');abilities.activate(0);abilities.confirm({x:190,y:160});frame(350);
    floor.enemies[1].state='windup';floor.enemies[1].remaining=.451;floor.enemies[1].direction=Math.PI;
    frame(850);`);
  assert(run("levelUpDialog.open"));assert.equal(run("player.health"),70);
  assert.equal(run("floor.enemies[1].health"),997);
  const pulse=capture();run("frame(50000)");assert.equal(capture(),pulse);
  spend();run("frame(90000)");assert.equal(run("floor.enemies[1].health"),997,"A frozen poison pulse cannot execute again on resume");

  // A level gained on the first cut preserves the scheduled second cut exactly once.
  await fresh();equipAbility("double");run(`player.power=12;player.xp=experiencePerLevel-1;player.stamina=0;player.willpower=0;
    floor.enemies=[{...enemySpawn,x:178,y:160,health:1,state:'recovery',remaining:1000},
      {...enemySpawn,x:184,y:166,health:100,state:'recovery',remaining:1000}];
    abilities.assign(0,'double');abilities.activate(0);abilities.confirm({x:190,y:150});`);
  assert(run("levelUpDialog.open"));assert.equal(run("abilities.inspect().scheduled.length"),1);
  const secondHealth=run("floor.enemies[1].health");run("frame(30000)");assert.equal(run("floor.enemies[1].health"),secondHealth);
  spend("power");run("frame(60000);frame(60169)");assert.equal(run("floor.enemies[1].health"),secondHealth);
  run("frame(60170)");assert.equal(run("abilities.inspect().scheduled.length"),0);
  assert(Math.abs(run("floor.enemies[1].health")-(secondHealth-14))<1e-8);
  run("frame(60200)");assert(Math.abs(run("floor.enemies[1].health")-(secondHealth-14))<1e-8);

  // Inventory remains live: the clock, regeneration and an enemy's attack still progress.
  await fresh();inventory.show();run(`floor.enemies=[{...enemySpawn,x:176,y:160,health:100,strength:18,
    state:'windup',remaining:.01,direction:Math.PI}];regenerationElapsedMs=490;frame(500);`);
  assert.equal(run("gameTime"),500);assert(Math.abs(run("player.health")-(70-13.5+100*.05*.1**.2*.5))<1e-8,"Inventory permits K=30 damage and the approved HP pulse");
  assert.equal(run("regenerationElapsedMs"),490);
  console.log(JSON.stringify({result:"passed",pointsPerLevel:2,pooledPoints:6,
    cases:"Full world/clock/timer pause, partial choice, repeated points, cancel guard, no catch-up, lethal enemy frame, poison, scheduled second cut, resources and live inventory",
    limitation:"Local DOM/events and actual simulation; native browser layout/interaction unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
