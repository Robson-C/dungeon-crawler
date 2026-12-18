const assert=require("node:assert/strict");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,inventory,elements,bag,equipment,drag,clickWorld,window}=await setup();
  const near=(actual,expected)=>assert(Math.abs(actual-expected)<1e-7,`${actual} != ${expected}`);
  const hp=(vigor,max,seconds=.5)=>max*.05*(Math.min(100,Math.max(0,vigor))/100)**.2*seconds;
  const bases={
    skeleton:{strength:27,stamina:4,willpower:2,power:2,armor:5,health:40,energy:20},
    slime:{strength:21,stamina:7,willpower:1,power:2,armor:2,health:70,energy:10},
    "slime-blue":{strength:18,stamina:5,willpower:1,power:2,armor:1,health:50,energy:10},
    rat:{strength:26,stamina:3,willpower:1,power:1,armor:1,health:30,energy:10},
    beetle:{strength:24,stamina:5,willpower:1,power:1,armor:6,health:50,energy:10},
    armor:{strength:30,stamina:7,willpower:2,power:3,armor:7,health:70,energy:20}
  };
  const attributes=["strength","stamina","willpower","power","armor"];
  const percent={strength:12,stamina:6,willpower:6,power:12,armor:2};
  const scaled=(base,stat,level)=>Math.floor(base[stat]*(100+percent[stat]*(level-1))/100);
  const resistances=["fireResistance","iceResistance","poisonResistance","lightningResistance"];
  const original=run("JSON.stringify(enemyBaseAttributes)");
  for(const [type,base]of Object.entries(bases))for(const level of [1,2,5,10,20,50,100,500]){
    const stats=run(`enemyStatsAtLevel('${type}',${level})`);
    for(const stat of attributes){assert.equal(stats[stat],scaled(base,stat,level));assert(Number.isInteger(stats[stat]));}
    assert.equal(stats.level,level);assert.equal(stats.health,stats.stamina*10);assert.equal(stats.maxHealth,stats.health);
    assert.equal(stats.energy,stats.willpower*10);assert.equal(stats.maxEnergy,stats.energy);
    for(const stat of resistances)assert.equal(stats[stat],run(`enemyBaseAttributes["${type}"].${stat}`));
  }
  const variant=run("enemyStatsAtLevel('skeleton',5,{stamina:2,power:2})");
  assert.equal(variant.health,60);assert.equal(variant.power,4);assert.equal(variant.energy,20);
  assert.equal(run("JSON.stringify(enemyBaseAttributes)"),original,"Variant modifiers never mutate the family base");
  let spawns=0;
  for(let seed=0;seed<50;seed++)for(const level of [1,2,5,10,20]){
    const floor=run(`generateFloor(${seed},${level})`);
    const common=floor.enemies.filter(enemy=>!enemy.isBoss);
    assert(common.length>=8&&common.length<=15);assert.equal(floor.enemies.filter(enemy=>enemy.isBoss).length,1);
    for(const enemy of floor.enemies){
      const base=run(`enemyBaseAttributes[${JSON.stringify(enemy.type)}]`);assert.equal(enemy.level,level);
      for(const stat of attributes)assert.equal(enemy[stat],scaled(base,stat,level));
      for(const stat of resistances)assert.equal(enemy[stat],base[stat]);
      assert.equal(enemy.health,scaled(base,"stamina",level)*10*(enemy.isBoss?2:1));assert.equal(enemy.energy,scaled(base,"willpower",level)*10);
      spawns++;
    }
    assert.equal(JSON.stringify(floor),run(`JSON.stringify(generateFloor(${seed},${level}))`));
  }

  async function fresh(){
    await run("startRun()");inventory.close();
    // Isolate the historical resource/duel fixture; current origin tables are covered by origens-dez.
    run("Object.assign(player,{strength:12,power:10,stamina:10,willpower:9,armor:10,maxHealth:100,health:100,maxEnergy:90,energy:90});setIntrinsicAttributes(player)");
    run(`floor.tiles.fill(1);floor.enemies=[];floor.drops=[];floor.stairs={left:800,right:832,top:400,bottom:432};
      player.x=160;player.y=160;gameTime=0;previous=null;regenerationElapsedMs=0;playerMoved=false;
      drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawInventoryFigure=()=>{};updateCamera();`);
  }
  await fresh();assert.equal(run("player.health"),100);assert.equal(run("player.energy"),90);
  inventory.show();run("player.health=40;player.energy=30;inventoryView.addItem({category:'boots',name:'Botas',baseStat:{stat:'armor',value:1},extras:[{stat:'stamina',value:2},{stat:'willpower',value:1},{stat:'maxHealth',value:5},{stat:'maxEnergy',value:5}]})");
  const boots=equipment.find(s=>s.dataset.equipment==="boots");drag(bag[0],boots);
  assert.equal(run("player.maxHealth"),115);assert.equal(run("player.maxEnergy"),105);
  assert.equal(run("player.health"),40);assert.equal(run("player.energy"),30);
  run("refreshEquipmentBonuses();refreshEquipmentBonuses()");assert.equal(run("player.maxHealth"),115);
  run("gainExperience(experiencePerLevel)");elements.get("level-up-stamina").dispatch("click");elements.get("level-up-willpower").dispatch("click");
  assert.equal(run("player.maxHealth"),120);assert.equal(run("player.maxEnergy"),110);
  assert.equal(run("player.health"),45);assert.equal(run("player.energy"),35);
  drag(boots,bag[0]);assert.equal(run("player.maxHealth"),105);assert.equal(run("player.maxEnergy"),100);
  assert.equal(run("player.health"),45);assert.equal(run("player.energy"),35);
  run("player.health=105;player.energy=100");drag(bag[0],boots);
  assert.equal(run("player.health"),105);assert.equal(run("player.energy"),100);
  run("player.health=120;player.energy=110");drag(boots,elements.get("sell-dropzone"));
  assert.equal(run("player.health"),105);assert.equal(run("player.energy"),100);

  await fresh();run(`floor.enemies=[{...enemySpawn,...enemyStatsAtLevel('skeleton',1),x:176,y:160},
    {...enemySpawn,...enemyStatsAtLevel('slime',5),x:240,y:200}];
    floor.enemies.forEach(e=>{e.health=10;e.energy=0});player.health=10;player.energy=0;`);
  run("regenerateResources(499)");assert.equal(run("floor.enemies[0].health"),10);
  run("regenerateResources(1)");near(run("floor.enemies[0].health"),10+hp(4,40));near(run("floor.enemies[0].energy"),hp(2,20));
  near(run("floor.enemies[1].health"),10+hp(8,80));near(run("floor.enemies[1].energy"),hp(1,10));
  near(run("player.health"),10+hp(10,100)*.6);near(run("player.energy"),hp(9,90));
  run("floor.enemies[0].health=0;regenerateResources(1000)");assert.equal(run("floor.enemies[0].health"),0);
  near(run("floor.enemies[0].energy"),hp(2,20),"Dead creatures cannot regenerate energy");
  run("floor.enemies[1].health=floor.enemies[1].maxHealth;floor.enemies[1].energy=floor.enemies[1].maxEnergy;regenerateResources(10000)");
  assert.equal(run("floor.enemies[1].health"),80);assert.equal(run("floor.enemies[1].energy"),10);
  run("floor.enemies[1].health=60;floor.enemies[1].energy=4");
  const capture=()=>run("JSON.stringify({time:gameTime,playerHealth:player.health,enemies:floor.enemies,remainder:regenerationElapsedMs})");
  run("gainExperience(experiencePerLevel)");const frozen=capture();run("regenerateResources(10000);frame(90000)");assert.equal(capture(),frozen);
  elements.get("level-up-strength").dispatch("click");elements.get("level-up-strength").dispatch("click");
  inventory.show();run("regenerateResources(500)");near(run("floor.enemies[1].health"),60+hp(8,80));inventory.close();
  run("frame(0)");const focusHealth=run("floor.enemies[1].health");window.dispatch("blur");run("frame(500)");near(run("floor.enemies[1].health"),focusHealth+hp(8,80));window.dispatch("focus");

  // Controlled level-one duels include real monster regeneration, attack timing and damage.
  const duels=[];
  for(const type of ["skeleton","slime","beetle"])for(const roll of [0,.5,.999999]){
    await fresh();run(`floor.enemies=[{...enemySpawn,...enemyStatsAtLevel('${type}',1),type:'${type}',x:176,y:160,state:'recovery',remaining:1000}];
      Object.assign(player,{health:1000,maxHealth:1000,stamina:0,willpower:0});
      globalThis.actualHits=0;globalThis.recordDamage=addDamageNumber;
      addDamageNumber=(target,amount,...args)=>{if(target===floor.enemies[0]&&amount>0)actualHits++;recordDamage(target,amount,...args)};
      Math.random=()=>${roll};frame(0);`);
    clickWorld(176,150);let time=50;
    for(;time<=20000&&run("floor.enemies[0].health>0");time+=50)run(`frame(${time})`);
    run("addDamageNumber=recordDamage");assert.equal(run("floor.enemies[0].health"),0);assert.equal(run("player.xp"),run("floor.enemies[0].experienceReward"));
    const hits=run("actualHits");
    if(type==="skeleton")assert(hits>=3&&hits<=4,"The starting skeleton uses the approved K=30 curve with regeneration");
    if(type==="slime")assert(hits>=5&&hits<=7,"The 70-HP slime keeps its tank role");
    if(type==="beetle")assert(hits>=4&&hits<=6,"The 50-HP carapace keeps physical durability");
    duels.push({type,weaponDamage:1+Math.floor(roll*5),hits,seconds:(time-50)/1000});
  }
  console.log(JSON.stringify({result:"passed",spawns,bases,duels,
    cases:"Integer bases, linear percentage growth from each type base (12/6/2), derived resources at ten per point, additive encounter bonuses after scaling, deterministic generated spawns, origin resources, gear/no free healing/removal/sale, level points, shared hero/monster PC regeneration, fractions/maxima/death/pause/focus and real duels",
    limitation:"Local DOM/events and actual simulation/Canvas; no native browser playtest"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
