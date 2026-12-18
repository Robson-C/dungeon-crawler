"use strict";
const assert = require("node:assert/strict");
const {setup} = require("./catalogo-idiomas.cjs");

async function main() {
  const {run, inventory, window, equipAbility} = await setup();
  inventory.close();
  run("stopGameClock();characterLoading.stop();drawMinimap=()=>{}");
  function fresh() {
    run(`abilities.reset();clearPlayerOrder();clearSwings();floor.enemies=[];floor.tiles.fill(1);
      gameTime=0;previous=null;simulationDebtMs=0;regenerationElapsedMs=0;game.hidden=false;
      Object.assign(player,{race:"human",characterClass:"adventurer",specialization:null,titleId:null,finished:false,
        health:50,energy:30,maxHealth:100,maxEnergy:100,stamina:100,willpower:100,
        combatUntil:0,armor:0,x:160,y:160,resourceDebt:[],overlife:0});`);
  }
  const check = (expr, expected) => {
    const value = run(expr);
    assert(Math.abs(value-expected)<1e-8, expr+" expected "+expected+", got "+value);
  };
  fresh();
  run(`receiveEnemyHit(player,0,1);receiveEnemyHit(player,NaN,2);
    floor.enemies=[{...enemySpawn,x:178,y:160,health:50,maxHealth:100,stamina:100}];
    applyEnemyDamage(floor.enemies[0],0,10)`);
  check("player.combatUntil",0);
  run("applyEnemyDamage(floor.enemies[0],1,100);gameTime=3099;regenerateResources(500)");
  check("player.health",50.75);
  check("player.energy",32.5);
  check("floor.enemies[0].health",51.5);
  run("gameTime=3100;regenerateResources(500)");
  check("player.health",52.25);

  fresh();
  run(`floor.enemies=[{...enemySpawn,x:178,y:160,health:50,strength:5,state:"windup",
    direction:Math.PI,remaining:.01}];updateEnemy(floor.enemies[0],100,.02)`);
  check("player.combatUntil",3100);
  run("applyEnemyDamage(floor.enemies[0],1,3000);player.characterClass='alchemist';applyAlchemistPoison(floor.enemies[0],3000)");
  check("player.combatUntil",6000);
  run("tickAlchemistPoison(3500)");
  check("player.combatUntil",6500);
  run(`const allyFixture={health:100,x:161,y:161,controlledFrom:3500,controlledUntil:8000};
    applyEnemyDamage(allyFixture,2,3600);applyEnemyDamage(floor.enemies[0],1,3700,allyFixture);
    applyEnemyDamage(allyFixture,1,3800,floor.enemies[0]);`);
  check("allyFixture.health",99);
  check("player.combatUntil",6500);
  run("tickAlchemistPoison(5000)");
  check("player.combatUntil",8000);

  fresh();
  run("player.race='vampire';receiveEnemyHit(player,1,0);regenerateResources(500)");
  check("player.health",50.125);
  check("player.energy",32.5);
  check("receiveAbilityHealing(player,10)",10);
  run("gameTime=3000;regenerateResources(500)");
  check("player.health",62.375);
  fresh();
  run("player.characterClass='healer';receiveEnemyHit(player,5,0)");
  check("receiveAbilityHealing(player,10)",20);
  fresh();
  run("player.race='ghost';player.maxHealth=player.health=0;receiveEnemyHit(player,5,0);regenerateResources(500)");
  check("player.energy",26.5);
  check("player.health",0);
  run("player.characterClass='monk';receiveEnemyHit(player,10,50);regenerateResources(500)");
  check("committedResource(player,'energy')",8.5);
  check("receiveAbilityHealing(player,10)",0);
  fresh();
  run("player.race='snowman';player.health=100;player.overlife=10;receiveEnemyHit(player,4,200)");
  check("player.health",100);
  check("player.overlife",6);
  check("player.combatUntil",3200);
  fresh();
  run("player.characterClass='monk';receiveEnemyHit(player,20,0);regenerateResources(500)");
  check("committedResource(player,'health')",19.25);
  check("receiveAbilityHealing(player,10)",10);
  check("committedResource(player,'health')",9.25);
  run("tickCharacterPassives(player,3500)");
  check("player.combatUntil",3000);
  fresh();
  inventory.show();
  equipAbility("rage");
  inventory.close();
  run("abilities.assign(0,'rage');abilities.activate(0);gameTime=500;abilities.tick(.05)");
  assert(run("player.health<50 && !!abilities.inspect().rage"));
  check("player.combatUntil",0);
  run("receiveEnemyHit(player,1,600);gameTime=1000;abilities.tick(.05)");
  check("player.combatUntil",3600);

  fresh();
  run("receiveEnemyHit(player,1,0);advanceGameClock(0);advanceGameClock(500);levelUpDialog.showModal();advanceGameClock(10000)");
  check("gameTime",500);
  check("player.health",49.75);
  run("levelUpDialog.close();advanceGameClock(10000)");
  inventory.show();
  window.dispatch("blur");
  run("advanceGameClock(10500)");
  check("gameTime",1000);
  check("player.health",50.5);
  window.dispatch("focus");
  inventory.close();
  run("enterFloor(2)");
  check("player.combatUntil-gameTime",2000);
  await run("startRun()");
  run("stopGameClock();characterLoading.stop()");
  check("player.combatUntil",0);
  check("gameTime",0);
  console.log("PASS combat regeneration, timing, hits, poison, allies, races, classes, healing, floor and reset");
}
main().catch(error=>{console.error(error);process.exitCode=1;});
