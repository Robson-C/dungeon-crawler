"use strict";
const assert=require("node:assert/strict");
const {setup}=require("./catalogo-idiomas.cjs");

async function main(){
  const {run,inventory,elements}=await setup();
  inventory.close();
  run("stopGameClock();characterLoading.stop();floor.tiles.fill(1);floor.chests=[]");
  const near=(expr,want)=>{const got=run(expr);assert(Math.abs(got-want)<1e-8,expr+" gave "+got+" expected "+want)};
  const fresh=(job="adventurer",id="chain")=>run(`
    gameTime=0;clearSwings();clearPlayerOrder();doubleUntil=0;
    Object.assign(player,initialCharacterStats("skeleton","${job}"),{
      race:"skeleton",characterClass:"${job}",x:160,y:160,skillTestMode:true,
      health:100,maxHealth:100,energy:100,maxEnergy:100,resourceDebt:[],finished:false});
    floor.enemies=[{...enemySpawn,x:176,y:160,health:500,maxHealth:500}];
    abilities.reset();abilities.assign(0,"${id}");
  `);
  const slot=elements.get("ability-slots").children[0];
  const cost="abilities.castStatus(abilityCatalog.find(s=>s.id==='chain')).cost";
  const press=()=>run("abilities.activate(0)");
  const confirm=()=>run("abilities.confirm({x:176,y:150})");
  const aiming=()=>run("abilities.isAiming()");
  fresh();
  for(const [hp,expected] of [[105,20],[100,20],[50,10],[33,6.6],[5,1],[1,1],[.1,1]]){
    run("player.health="+hp);near(cost,expected);
  }
  near("abilityEnergyCost(player,500)",5);
  near("abilityEnergyCost({race:'skeleton',maxHealth:100},20)",20);
  near("abilityEnergyCost({race:'human',health:1,maxHealth:100},20)",20);
  assert(run("abilityCatalog.every(s=>abilities.castStatus(s).cost===1)"));
  run("player.health=33;player.energy=6.59");press();assert(!aiming());
  run("player.energy=6.61");press();assert(aiming());
  run("player.health=40");assert(!confirm());near("player.energy",6.61);
  run("player.health=33");press();run("player.health=25");assert(confirm());near("player.energy",1.61);
  near(cost,12.5);
  const duration=run("abilities.inspect().cooldowns.get('chain')");
  assert(Math.abs(duration-5000*100/104)<1e-8);
  run("gameTime="+duration/2+";player.health=50;player.energy=17.49");near(cost,17.5);
  press();assert(!aiming());
  const descriptions=new Map(["skeleton","ghost"].map(r=>[r,new Set()]));
  for(const lang of ["pt-BR","en","es","ru","zh-CN","de","fr"]){
    run(`gameLanguage.set("${lang}");abilities.refresh()`);
    slot.dispatch("pointerenter");
    assert.equal(elements.get("ability-tooltip-cost").textContent,"17");
    for(const [race,seen] of descriptions){
      const text=run(`creationText.origin("race","${race}",raceDefinitions.${race}).description`);
      assert(text.includes(race==="ghost"?"−20":"99"));seen.add(text);
      if(lang==="pt-BR")assert.equal(text,run("raceDefinitions."+race+".description"));
      if(lang==="zh-CN")for(const c of text)assert(require("../assets/creation-localized/font-source.json").text.includes(c),c);
    }
  }
  for(const seen of descriptions.values())assert.equal(seen.size,7);
  run("player.health=1;player.energy=1;abilities.refresh()");
  assert.equal(elements.get("ability-tooltip-cost").textContent,"1");
  press();assert(confirm());near("player.energy",0);
  fresh("healer","heal");
  run("player.health=30");press();near("player.energy",94);near("player.health",50);
  near(cost,10);
  fresh("berserker");run("player.health=20");near(cost,4);near("outgoingDamageMultiplier(player)",1.5);
  fresh("monk");run("receiveEnemyHit(player,80,0)");near(cost,20);
  run("tickCharacterPassives(player,2000)");near(cost,12);
  run("receiveAbilityHealing(player,30)");near(cost,12);
  run("receiveAbilityHealing(player,30)");near(cost,16);
  for(const [job,res] of [["adventurer",[-20,-20,-20,-20]],["elementalist",[0,0,0,0]],["alchemist",[-20,-20,10,-20]]]){
    run(`Object.assign(player,initialCharacterStats("ghost","${job}"),{race:"ghost",characterClass:"${job}",resourceDebt:[]})`);
    assert.deepEqual(Array.from(run("resistanceKeys.map(key=>effectiveResistance(player,key))")),res);
    near("elementalDamageAfterResistance(100,effectiveResistance(player,'poisonResistance'))",100-res[2]);
    near("player.health",0);near("receiveAbilityHealing(player,100)",0);
    near("abilityEnergyCost(player,20)",20);
    assert(!run("canSpendEnergy(player,player.energy)"));
  }
  // Actual self-poison tick after spending Energy, without a regeneration pulse.
  fresh("adventurer","rage");
  run('Object.assign(player,initialCharacterStats("ghost","adventurer"),{race:"ghost"})');
  const max=run("player.maxEnergy");
  press();near("player.energy",max-15);
  run("gameTime=combatRules.pcMs;abilities.prepare()");
  near("player.energy",max-15-max*.024);
  run("stopGameClock();characterLoading.stop()");
  console.log("PASS Skeleton, Ghost, 7 locales, 15 skills, aim, Overcharge, Monk, Berserker, healing and resistances");
}
main().catch(error=>{console.error(error);process.exitCode=1});
