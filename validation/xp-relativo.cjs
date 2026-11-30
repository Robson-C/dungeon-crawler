const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const {run,inventory,elements,stats,equipAbility}=await setup();
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawHudPortrait=()=>{};drawInventoryFigure=()=>{}");
  assert.equal(run("experiencePerLevel"),1000);
  const table=[[-100,10],[-10,16],[-5,40],[-3,57],[-1,83],[0,100],[1,120],[3,172],[5,248],[7,300],[100,300]];
  for(const [difference,expected]of table)
    assert.equal(run(`calculateEnemyExperience(${101+difference},101,.5)`),expected,`Difference ${difference}`);
  const seen=new Set();let sum=0;
  for(let index=0;index<61;index++) {
    const reward=run(`calculateEnemyExperience(10,10,${(index+.5)/61})`);
    assert.equal(reward,70+index);seen.add(reward);sum+=reward;
    let previous=0;
    for(let difference=-20;difference<=20;difference++) {
      const adjusted=run(`calculateEnemyExperience(${21+difference},21,${(index+.5)/61})`);
      assert(Number.isInteger(adjusted)&&adjusted>=10&&adjusted<=300);
      assert(adjusted>=previous,"Every base roll scales monotonically with enemy level");previous=adjusted;
    }
  }
  assert.equal(sum/61,100);assert.equal(seen.size,61);
  const pacing=run(`(()=>{let total=0,min=Infinity,max=0;
    for(let seed=1;seed<=1000;seed++){let state=seed>>>0,xp=0,kills=0;
      while(xp<1000){state=(Math.imul(state,1664525)+1013904223)>>>0;
        xp+=calculateEnemyExperience(10,10,state/4294967296);kills++;}
      total+=kills;min=Math.min(min,kills);max=Math.max(max,kills);}
    return {runs:1000,meanKills:total/1000,min,max};})()`);
  assert(pacing.meanKills>=10&&pacing.meanKills<=11.2);
  assert(pacing.min>=8&&pacing.max<=15);
  for(const [roll,expected]of [[0,70],[.999999999,130],[1,130],[-1,70]])
    assert.equal(run(`calculateEnemyExperience(1,1,${roll})`),expected);
  assert.equal(run("calculateEnemyExperience(1000000,1,1)"),300);
  assert.equal(run("calculateEnemyExperience(1,1000000,0)"),10);
  assert.equal(run("calculateEnemyExperience(NaN,Infinity,NaN)"),100);

  function fresh(level=1) {
    run(`startRun();floor.tiles.fill(1);floor.chests=[];floor.enemies=[];floor.drops=[];
      floor.stairs={left:800,right:832,top:800,bottom:832};
      Object.assign(player,{x:160,y:160,level:${level},xp:0,health:100,maxHealth:100,energy:100,maxEnergy:100,
        strength:20,intellect:10,stamina:0,willpower:0,finished:false});
      gameTime=0;previous=null;globalThis.xpLootCalls=0;Math.random=()=>{xpLootCalls++;return .99};updateCamera();`);
    inventory.close();
  }
  const xpField=stats.find(field=>field.dataset.stat==="xp"),bar=elements.get("experience");

  // One living enemy consumes neither XP randomness nor loot; one death consumes one of each.
  fresh(10);run("globalThis.xpEnemy={health:1,level:10,x:178,y:160};globalThis.beforeXpState=experienceRandomState;dropEnemyItem(xpEnemy)");
  assert.equal(run("player.xp"),0);assert.equal(run("experienceRandomState"),run("beforeXpState"));assert.equal(run("xpLootCalls"),0);
  run("xpEnemy.health=0;dropEnemyItem(xpEnemy);globalThis.firstXpState=experienceRandomState");
  const first=run("xpEnemy.experienceReward");assert(first>=70&&first<=130&&Number.isInteger(first));
  assert.equal(run("player.xp"),first);assert.equal(run("xpLootCalls"),1);
  for(let index=0;index<5;index++)run("dropEnemyItem(xpEnemy)");
  assert.equal(run("player.xp"),first);assert.equal(run("xpLootCalls"),1);
  assert.equal(run("experienceRandomState"),run("firstXpState"));assert.equal(run("runStats.defeated"),1);
  assert.equal(xpField.textContent,`${first}/1000`);
  assert.equal(bar.getAttribute("aria-valuemax"),"1000");assert.equal(bar.getAttribute("aria-valuenow"),String(first));
  assert.equal(elements.get("experience-fill").style.transform,`scaleX(${first/1000})`);

  // The actual target level, rather than depth, determines the multiplier.
  fresh();run("depth=30;dropEnemyItem({health:0,level:1,x:178,y:160})");assert(run("player.xp>=70&&player.xp<=130"));
  fresh();run("depth=30;dropEnemyItem({health:0,x:178,y:160})");assert.equal(run("player.xp"),300,"Missing legacy fixture level falls back to current floor");
  fresh(30);run("dropEnemyItem({health:0,level:1,x:178,y:160})");assert.equal(run("player.xp"),10);

  // Same seed/reset reproduces XP. Descending preserves its own stream and does not draw it.
  fresh();const series=[];
  for(let index=0;index<4;index++) {
    run("globalThis.seriesEnemy={health:0,level:1,x:178,y:160};dropEnemyItem(seriesEnemy)");series.push(run("seriesEnemy.experienceReward"));
  }
  fresh();const again=[];
  for(let index=0;index<4;index++) {
    run("globalThis.seriesEnemy={health:0,level:1,x:178,y:160};dropEnemyItem(seriesEnemy)");again.push(run("seriesEnemy.experienceReward"));
  }
  assert.deepEqual(again,series);assert(new Set(series).size>1,"XP actually varies between kills");
  const stream=run("experienceRandomState"),xp=run("player.xp");run("enterFloor(2)");
  assert.equal(run("experienceRandomState"),stream);assert.equal(run("player.xp"),xp);
  const snapshot=run("JSON.stringify(floor)");run("for(let i=0;i<100;i++){nextExperienceRoll();Math.random()}");
  assert.equal(run("JSON.stringify(floor)"),snapshot,"Random draws cannot mutate maps/loot already placed");
  fresh();const state=run("experienceRandomState");
  const expectedNext=run("{const saved=experienceRandomState;const value=nextExperienceRoll();experienceRandomState=saved;value}");
  run("for(let i=0;i<100;i++)Math.random()");
  assert.equal(run("experienceRandomState"),state);assert.equal(run("nextExperienceRoll()"),expectedNext);

  // XP alone never advances global Math.random, even for a large batch.
  fresh();run("Math.random=()=>{throw Error('XP stream must not touch loot RNG')};for(let i=0;i<10000;i++)nextExperienceRoll()");
  assert.equal(run("player.xp"),0);

  // One area activation kills two enemies. The second reward uses the new hero level.
  fresh(10);equipAbility("circle");
  const rolls=Array.from(run("{const saved=experienceRandomState;const values=[nextExperienceRoll(),nextExperienceRoll()];experienceRandomState=saved;values}"));
  const expectedFirst=70+Math.floor(rolls[0]*61),expectedSecond=Math.floor((70+Math.floor(rolls[1]*61))/1.2+1e-9);
  run(`player.xp=999;floor.enemies=[{...enemySpawn,health:1,level:10,x:178,y:160},
    {...enemySpawn,health:1,level:10,x:176,y:170}];abilities.assign(0,'circle');abilities.activate(0)`);
  assert(run("floor.enemies.every(enemy=>enemy.health===0)"));
  assert.equal(run("floor.enemies[0].experienceReward"),expectedFirst);
  assert.equal(run("floor.enemies[1].experienceReward"),expectedSecond);
  assert.equal(run("player.level"),11);assert.equal(run("player.xp"),expectedFirst+expectedSecond-1);
  assert.equal(run("levelUpPending"),2);assert(run("levelUpDialog.open"));
  const resolved=run("JSON.stringify({xp:player.xp,state:experienceRandomState,defeated:runStats.defeated})");
  run("for(const enemy of floor.enemies)dropEnemyItem(enemy);frame(90000)");
  assert.equal(run("JSON.stringify({xp:player.xp,state:experienceRandomState,defeated:runStats.defeated})"),resolved);
  elements.get("level-up-strength").dispatch("click");elements.get("level-up-intellect").dispatch("click");
  assert(!run("levelUpDialog.open"));

  // Only XP is quantized: other gameplay resources keep their fractions.
  fresh();run("player.health=73.75;player.energy=47.25;gainExperience(325.9)");
  assert.equal(run("player.xp"),325);assert.equal(run("player.health"),73.75);assert.equal(run("player.energy"),47.25);
  for(const value of ["NaN","Infinity","-1",".9"]){run(`gainExperience(${value})`);assert.equal(run("player.xp"),325);}
  run("gainExperience(2800)");assert.equal(run("player.level"),4);assert.equal(run("player.xp"),125);assert.equal(run("levelUpPending"),6);
  assert.equal(xpField.textContent,"125/1000");
  run("player.finished=true;globalThis.finishedXpState=experienceRandomState;dropEnemyItem({health:0,level:99,x:178,y:160});gainExperience(1000)");
  assert.equal(run("player.xp"),125);assert.equal(run("experienceRandomState"),run("finishedXpState"));
  run("startRun()");assert.equal(run("player.level"),1);assert.equal(run("player.xp"),0);

  console.log(JSON.stringify({result:"passed",baseValues:61,relativeCases:61*41,meanEqualLevelXp:sum/61,pacing,series,
    cases:"Integer 70–130, multiplier/limits, single death, independent XP/drop streams, floor/reset, UI 1000, area kills across level-up, pooled points/overflow, no post-finish XP, fractions outside XP preserved",
    limitation:"Local game rules/DOM/Canvas; no layout change or native browser needed"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
