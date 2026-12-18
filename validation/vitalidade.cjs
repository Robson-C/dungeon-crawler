"use strict";
const assert = require("node:assert/strict");
const {setup} = require("./catalogo-idiomas.cjs");

async function main() {
  const {run,inventory,equipment,bag,drag} = await setup();
  inventory.close();
  run("stopGameClock();characterLoading.stop();drawMinimap=()=>{};floor.enemies=[];gameTime=0");
  const near = (expr,expected) => {
    const value = run(expr);
    assert(Math.abs(value-expected)<1e-8, expr+" expected "+expected+", got "+value);
  };
  const factor = a => (Math.max(0,Math.min(100,a))/100)**.2;
  const fresh = (race,job) => run(`Object.assign(player,initialCharacterStats("${race}","${job}"),{
    race:"${race}",characterClass:"${job}",resourceDebt:[],overlife:0,combatUntil:0,finished:false});
    regenerationElapsedMs=0;`);

  // Equipment can change the effective rate without changing the intrinsic lead.
  fresh("ghost","adventurer");
  const boots=equipment.find(button=>button.dataset.equipment==="boots");
  inventory.show();
  assert(run(`inventoryView.addItem({...itemCatalog.find(i=>i.category==="boots"),
    baseStat:{stat:"stamina",value:20},extras:[]})`));
  drag(bag[0],boots);
  near("player.stamina",31);
  assert.equal(run("player.specialization"),null);
  run("player.energy=10;regenerateResources(500);regenerateResources(499)");
  near("player.energy",10+run("player.maxEnergy")*.03*factor(11)*.5);
  const before = run("player.energy");
  run("grantHeroAttribute(player,'stamina')");
  assert.equal(run("player.specialization"),"vitality");
  near("player.energy",before+5);
  near("regenerationElapsedMs",499);
  run("registerHeroCombat(player,0);regenerateResources(1)");
  near("player.energy",before+5+run("player.maxEnergy")*.03*factor(32)*.5);
  const previous = run("player.energy");
  run("grantHeroAttribute(player,'strength');grantHeroAttribute(player,'strength');regenerateResources(500)");
  assert.equal(run("player.specialization"),null);
  near("player.energy",previous+run("player.maxEnergy")*.03*factor(11)*.5);
  near("player.health",0);
  drag(boots,bag[0]);inventory.close();

  let cases=0;
  for (const race of ["human","vampire","ghost"]) {
    for (const [job,vitality] of [["adventurer",false],["guardian",true]]) {
      fresh(race,job);
      assert.equal(run("player.specialization")==="vitality",vitality);
      for (const stamina of [-1,0,1,5,10,20,40,60,80,99.5,100,150]) {
        const will=100-Math.min(stamina,100);
        for (const now of [2999,3000]) {
          const ghost=race==="ghost";
          run(`Object.assign(player,{health:${ghost?0:10},maxHealth:${ghost?0:1000},energy:10,
            maxEnergy:1000,stamina:${stamina},willpower:${will},combatUntil:3000});
            regenerateActorResources(player,.1,${now})`);
          const hp=(vitality ? 50 : 30)*factor(stamina)*(race==="vampire"?1.5:1);
          near("player.health",ghost ? 0 : 10+hp*(now<3000 ? .5 : 1));
          near("player.energy",10+(ghost?30:50)*factor(ghost && vitality ? stamina : will));
          cases++;
        }
      }
    }
  }
  fresh("ghost","monk");
  run("spendEnergy(player,20,0);receiveEnemyHit(player,30,0);regenerateResources(500)");
  near("committedResource(player,'energy')",50-run("player.maxEnergy")*.03*factor(12)*.5);
  near("player.energy",run("player.maxEnergy"));
  near("receiveAbilityHealing(player,50)",0);
  fresh("snowman","guardian");
  run("player.health-=.1;player.snowReadyAt=null;tickCharacterPassives(player,500);regenerateResources(500)");
  near("player.health",run("player.maxHealth"));
  run("tickCharacterPassives(player,3499)");near("player.overlife",0);
  run("tickCharacterPassives(player,3500)");near("player.overlife",run("player.maxHealth")*.1);
  run(`floor.enemies=[{...enemyStatsAtLevel("ghost",1),health:1,maxHealth:1000,
    energy:1,maxEnergy:1000,stamina:100,willpower:100,type:"ghost"}];regenerateResources(1000)`);
  near("floor.enemies[0].health",51);near("floor.enemies[0].energy",51);
  console.log("PASS Vitalidade:",cases,"curve checks, equipment, partial tick, tie, Monk, snow shield, ghost enemy");
}
main().catch(error=>{console.error(error);process.exitCode=1;});
