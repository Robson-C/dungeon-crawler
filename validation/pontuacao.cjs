const assert = require("node:assert/strict");
const { setup, itemName } = require("./harness.cjs");

async function main() {
  const { run, elements, inventory, bag, drag, equipAbility } = await setup();
  function fresh() {
    inventory.close();run("startRun();floor.enemies=[];floor.drops=[];Math.random=()=>.99");
  }
  function defeat() {
    run("globalThis.scoreEnemy={...enemySpawn,type:'skeleton',health:0,x:160,y:160};dropEnemyItem(scoreEnemy)");
  }
  function points(floors,enemies,sales) {
    const value=run("calculateRunScore()");
    assert.equal(value.floorPoints,floors);assert.equal(value.enemyPoints,enemies);assert.equal(value.salePoints,sales);
    assert.equal(value.total,floors+enemies+sales);
    return value;
  }
  function sellOne() {
    inventory.show();run("inventoryView.addItem(gameItems.curvedSabre)");
    const source=bag.find(slot=>itemName(slot)!=="vazio");
    drag(source,elements.get("sell-dropzone"));inventory.close();
    return source;
  }

  fresh();points(0,0,0);assert.equal(run("runStats.result"),null);
  const initial=run("JSON.stringify(runStats)");points(0,0,0);assert.equal(run("JSON.stringify(runStats)"),initial,"Reading the score cannot award points");
  run("enterFloor(1)");points(0,0,0);
  run("enterFloor(2);enterFloor(2)");points(100,0,0);
  run("enterFloor(1)");points(100,0,0,"A repeated/lower floor does not duplicate or remove advancement points");
  run("enterFloor(3)");points(200,0,0);

  fresh();defeat();points(0,10,0);assert.equal(run("player.xp"),run("scoreEnemy.experienceReward"));
  assert.equal(run("floor.drops.length"),0,"A kill scores even when it drops nothing");
  run("dropEnemyItem(scoreEnemy)");points(0,10,0);
  run("enterFloor(5);dropEnemyItem(scoreEnemy)");points(400,10,0);
  const xpBeforeSecond=run("player.xp");
  defeat();points(400,60,0);assert.equal(run("player.xp"),xpBeforeSecond+run("scoreEnemy.experienceReward"),"Score and relative XP use independent rewards");
  run("enterFloor(20)");points(1900,60,0,"Old kills retain the depth where they happened");

  fresh();run("inventoryView.addItem(gameItems.curvedSabre)");points(0,0,0,"Unsold items do not award sale points");
  inventory.show();const unsold=bag.find(slot=>itemName(slot)!=="vazio");drag(unsold,bag[4]);points(0,0,0);
  drag(bag[4],elements.get("sell-dropzone"));points(0,0,1);
  assert.equal(run("player.manaPearls"),1);assert.equal(itemName(bag[4]),"vazio","A sale also frees bag space");
  drag(bag[4],elements.get("sell-dropzone"));points(0,0,1,"Repeating a sale gesture cannot credit twice");
  inventory.close();run("enterFloor(2)");points(100,0,1,"Sale earnings remain part of the run after descending");

  fresh();inventory.show();
  for(const rarity of ["normal","rare","epic"]) {
    run(`inventoryView.addItem({...gameItems.curvedSabre,rarity:'${rarity}',level:99})`);
    drag(bag.find(slot=>itemName(slot)!=="vazio"),elements.get("sell-dropzone"));
  }
  points(0,0,6);inventory.close();run("enterFloor(2);finishRun()");
  assert.equal(elements.get("end-sale-score").textContent,"6");assert.equal(elements.get("end-score").textContent,"106","Normal + Rare + Epic sales add 1 + 2 + 3 to the final run score");

  // A real basic attack and a real damaging skill use the same once-only kill event.
  fresh();run(`floor.tiles.fill(1);Object.assign(player,{x:160,y:160,strength:10});
    floor.enemies=[{...enemySpawn,type:'skeleton',x:178,y:160,health:1,armor:0}];
    swing={direction:0,started:0,checked:0,hit:false,x:160,y:160};checkSwordHit(150);checkSwordHit(200);`);
  points(0,10,0);assert.equal(run("runStats.defeated"),1);
  fresh();run("floor.tiles.fill(1);Object.assign(player,{x:160,y:160,intellect:10});floor.enemies=[{...enemySpawn,type:'skeleton',x:180,y:160,health:1}]");
  equipAbility("fire");
  run("abilities.assign(0,'fire');abilities.activate(0);abilities.confirm({x:200,y:160})");
  points(0,10,0);assert.equal(run("runStats.defeated"),1);

  // Complete run: 200 advancement + (10 + 20 + 20 + 30) kills + 2 sales.
  fresh();defeat();run("enterFloor(2)");defeat();defeat();sellOne();sellOne();
  run("enterFloor(3)");defeat();points(200,80,2);
  const beforeWaiting=run("JSON.stringify(calculateRunScore())");run("gameTime=36000000");
  assert.equal(run("JSON.stringify(calculateRunScore())"),beforeWaiting,"Elapsed time never changes the score");
  run(`floor.tiles.fill(1);Object.assign(player,{x:160,y:160,health:1,armor:0});
    floor.enemies=[{...enemySpawn,type:'skeleton',x:176,y:160,health:100,strength:18,
      state:'windup',direction:Math.PI,remaining:0}];updateEnemy(floor.enemies[0],gameTime,.01);`);
  assert.equal(run("player.finished"),true,"The actual lethal enemy attack finalizes the result");
  const result=run("runStats.result");assert(Object.isFrozen(result));
  assert.equal(result.total,282);assert.equal(result.floorsPassed,2);assert.equal(result.defeated,4);assert.equal(result.pearls,2);
  assert.equal(elements.get("end-depth").textContent,"03");assert.equal(elements.get("end-defeated").textContent,"4");
  for(const [id,value]of [["end-floor-score","200"],["end-enemy-score","80"],["end-sale-score","2"],["end-score","282"]])assert.equal(elements.get(id).textContent,value);
  const xpAtDeath=run("player.xp");defeat();assert.equal(run("player.xp"),xpAtDeath);points(200,80,2,"Late kills after death cannot award anything");
  run("runStats.maxDepth=90;runStats.enemyPoints=99999;player.manaPearls=99999;finishRun()");
  assert.equal(run("runStats.result"),result,"Repeated completion reuses the same final result");
  assert.equal(elements.get("end-score").textContent,"282");assert.equal(elements.get("end-depth").textContent,"03");
  elements.get("back-menu").dispatch("click");assert.equal(elements.get("menu").hidden,false);
  fresh();points(0,0,0);assert.equal(run("runStats.result"),null);assert.equal(run("runStats.enemyPoints"),0);
  assert.equal(run("player.manaPearls"),0);assert.equal(run("runStats.defeated"),0);
  run("finishRun()");assert.equal(elements.get("end-score").textContent,"0");
  elements.get("reset").dispatch("click");points(0,0,0);assert.equal(run("runStats.result"),null);
  console.log(JSON.stringify({result:"passed",exampleTotal:282,
    cases:"Floor 1 zero/repeated advancement, depth-specific kills independent of XP/drop, actual weapon/skill deaths, sale bag space and duplication, time independence, real death, immutable result, late events, zero-point death and both restart paths",
    limitation:"Local DOM/events and game simulation; native score-panel layout remains unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
