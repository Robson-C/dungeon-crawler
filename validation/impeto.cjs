"use strict";
const assert = require("node:assert/strict");
const { setup } = require("./catalogo-idiomas.cjs");

async function main() {
  const {run, inventory, elements, equipAbility} = await setup();
  inventory.close();
  run("stopGameClock();characterLoading.stop();drawMinimap=()=>{}");
  const near = (value,expected) => assert(Math.abs(value-expected)<1e-8, value+" != "+expected);
  const state = (level,until) => {
    assert.equal(run("player.momentum?.level ?? 0"),level);
    assert.equal(run("player.momentum?.until ?? 0"),until);
  };
  const target = (props={}) => run(`floor.enemies=[{...enemySpawn,type:"skeleton",level:1,
    health:10000,maxHealth:10000,x:176,y:160,...${JSON.stringify(props)}}]`);
  function fresh(race="human",job="adventurer") {
    run(`clearPlayerOrder();clearSwings();floor.tiles.fill(1);floor.chests=[];
      floor.drops=[];gameTime=0;previous=null;simulationDebtMs=0;stride=0;Math.random=()=>0;
      Object.assign(player,initialCharacterStats("${race}","${job}"),{
        race:"${race}",characterClass:"${job}",titleId:null,x:160,y:160,finished:false,
        overload:0,overloadNextDecay:null,resourceDebt:[],equipmentBonuses:emptyEquipmentBonuses()});
      abilities.reset();
      while(player.specialization!=="momentum" && player.strength<30)grantHeroAttribute(player,"strength");
      player.strength=99;player.power=20;`);
    assert.equal(run("player.specialization"),"momentum");
    assert.equal(run('inventoryView.getEquipped("weapon").damage.min'),1);
    state(0,0);
    target();
  }
  const hp=()=>run("floor.enemies[0].health");
  const strike = time => {
    const before=hp();
    run(`gameTime=${time};swing={direction:0,started:gameTime-150,checked:0,hit:false,x:160,y:160};
      checkSwordHit(gameTime);checkSwordHit(gameTime+20)`);
    return before-hp();
  };

  fresh();
  assert.equal(run("basicAttackIntervalMs"),700);
  near(strike(150),100);state(1,5150);
  near(strike(850),110);state(2,5850);
  target();
  near(strike(1550),120);state(3,6550);
  near(strike(2250),130);state(3,7250);
  near(strike(7249),130);state(3,12249);
  near(strike(12249),100);state(1,17249);
  run("tickCharacterPassives(player,17249)");state(0,0);

  // A preview, a miss, an ally or a dead target cannot build or renew Momentum.
  fresh();
  near(strike(150),100);
  near(run("rollBasicAttackHits({armor:0},500)[0].damage"),110);state(1,5150);
  target({x:300});near(strike(850),0);
  target({controlledFrom:1000,controlledUntil:3000});near(strike(1550),0);
  target({health:0});near(strike(2250),0);state(1,5150);
  const defeated=run("runStats.defeated");
  target({health:5});near(strike(2950),5);state(2,7950);
  assert.equal(run("runStats.defeated"),defeated+1);
  target();near(strike(3650),120);

  // Components use the same pre-hit level, even with Fury and different defenses.
  fresh("human","berserker");
  run(`player.health=player.maxHealth/2;player.equipmentBonuses.elementalSources=[
    {type:"fire",min:20,max:20},{type:"fire",min:20,max:20},{type:"ice",min:10,max:10}]`);
  target({armor:30,fireResistance:50,iceResistance:-20});
  near(strike(150),(50+20+12)*1.5);state(1,5150);
  near(strike(850),(50+20+12)*1.5*1.1);state(2,5850);
  fresh("robot");
  near(strike(150),100);near(strike(850),110);near(strike(1550),145*1.2);
  assert.equal(run("player.overload"),0);state(3,6550);
  fresh("anomaly");
  run('player.equipmentBonuses.elementalSources=[{type:"fire",min:30,max:30}]');
  near(strike(150),130);near(strike(850),143);state(2,5850);

  // Passive damage, shattering ice and abilities are not extra basic attacks.
  fresh("human","alchemist");
  near(strike(150),100);near(strike(850),110);
  const before=hp();
  run("gameTime=900;tickAlchemistPoison(gameTime)");
  near(before-hp(),1.4);state(2,5850);
  fresh();
  near(strike(150),100);
  run("floor.enemies[0].prison={power:20,evolved:false,until:3000}");
  near(strike(850),110+20);state(2,5850);
  equipAbility("circle");
  run('player.power=20;gameTime=1000');
  const oldHealth=hp();
  run('abilities.activate(abilities.inspect().slots.indexOf("circle"))');
  near(oldHealth-hp(),30*1.5);state(2,5850);

  // An open inventory lets simulation time advance. Level allocation freezes it.
  fresh();
  strike(150);
  run("clearSwings();floor.enemies=[];advanceGameClock(0);gainExperience(experiencePerLevel);advanceGameClock(9000)");
  state(1,5150);
  for(let i=0;i<2;i++) elements.get("level-up-strength").dispatch("click");
  inventory.show();
  run("advanceGameClock(9000);for(let t=9100;t<=13900;t+=100)advanceGameClock(t);advanceGameClock(13999)");
  assert.equal(run("gameTime"),5149);state(1,5150);
  run("advanceGameClock(14000)");
  state(0,0);
  inventory.close();

  // Time freezes in the level dialog. Losing the lead even for one point clears the buff.
  fresh();
  near(strike(150),100);
  run("gainExperience(experiencePerLevel);advanceGameClock(30000)");
  assert.equal(run("gameTime"),150);state(1,5150);
  elements.get("level-up-stamina").dispatch("click");
  assert.equal(run("player.specialization"),null);state(0,0);
  elements.get("level-up-strength").dispatch("click");
  assert.equal(run("player.specialization"),"momentum");state(0,0);
  near(strike(850),101);
  run('grantHeroAttribute(player,"strength");enterFloor(2)');
  state(1,5850);
  run('grantHeroAttribute(player,"power");grantHeroAttribute(player,"power");grantHeroAttribute(player,"power")');
  state(0,0);
  run('floor.tiles.fill(1);floor.chests=[];player.x=160;player.y=160;stride=0');
  target();near(strike(1550),102);near(strike(2250),102);state(0,0);
  fresh();
  strike(150);
  await run("startRun()");
  run("stopGameClock();characterLoading.stop()");
  state(0,0);
  console.log("PASS Momentum: real contact, expiry, misses, target changes, multi-component damage, passives, skills, level, floor and reset");
}
main().catch(error=>{console.error(error);process.exitCode=1;});
