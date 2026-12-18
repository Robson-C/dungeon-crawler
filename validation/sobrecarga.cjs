"use strict";
const assert = require("node:assert/strict");
const {setup} = require("./catalogo-idiomas.cjs");

async function main(){
  const {run,inventory,elements,window}=await setup();
  inventory.close();
  run("stopGameClock();characterLoading.stop();drawMinimap=()=>{};floor.tiles.fill(1);floor.chests=[]");
  const near=(expr,expected)=>{
    const value=run(expr);
    assert(Math.abs(value-expected)<1e-8,expr+" expected "+expected+" got "+value);
  };
  const at=t=>run("gameTime="+t);
  const status=id=>run(`abilities.castStatus(abilityCatalog.find(s=>s.id==='${id}'))`);
  const aim=()=>run("abilities.isAiming()");
  const confirm=()=>run("abilities.confirm({x:176,y:150})");
  const cap=v=>v<=10?v*10:100+(v-10)*5;
  for(const v of [0,1,9,10,10.5,11,20,50,80,100,200])near("heroEnergyFromWillpower("+v+")",cap(v));
  // All title deltas across the threshold, including direct bonuses and Ghost conversion.
  const checks=run(`(()=>{
    const capacity=${cap.toString()};
    let count=0;
    for(const race of Object.keys(raceDefinitions))for(const job of Object.keys(classDefinitions)){
      const base=initialCharacterStats(race,job);
      for(const title of titleCatalog.filter(t=>t.available)){
        const mods=title.effects.stats||{},p=initialCharacterStats(race,job,title.id);
        const energy=capacity(base.willpower+(mods.willpower||0))+(mods.maxEnergy||0);
        const life=capacity(base.stamina+(mods.stamina||0))+(mods.maxHealth||0);
        if(p.maxEnergy!==energy+(race==="ghost"?life:0)||p.energy!==p.maxEnergy)throw Error([race,job,title.id]);
        count++;
      }
    }
    return count;
  })()`);
  assert.equal(checks,3000);
  run(`const originalItems=inventoryView.getEquippedItems;
    Object.assign(player,initialCharacterStats("human","berserker"),{energy:20});
    inventoryView.getEquippedItems=()=>[{baseStat:{stat:"willpower",value:4},extras:[{stat:"maxEnergy",value:7}]}];
    refreshEquipmentBonuses();refreshEquipmentBonuses()`);
  near("player.maxEnergy",117);near("player.energy",20);
  run("grantHeroAttribute(player,'willpower')");near("player.maxEnergy",122);near("player.energy",25);
  run("inventoryView.getEquippedItems=originalItems;refreshEquipmentBonuses()");
  near("player.maxEnergy",90);near("player.energy",25);
  run("grantHeroAttribute(player,'willpower')");near("player.maxEnergy",100);near("player.energy",35);

  function fresh(id,race="human",job="adventurer",will=10,power=9){
    run(`gameTime=0;clearSwings();clearPlayerOrder();doubleUntil=0;
      Object.assign(player,initialCharacterStats("${race}","${job}"),{race:"${race}",characterClass:"${job}",
        x:160,y:160,skillTestMode:true,strength:8,stamina:8,willpower:${will},power:${power},
        energy:1000,maxEnergy:1000,resourceDebt:[],finished:false});
      setIntrinsicAttributes(player);floor.enemies=[{...enemySpawn,x:176,y:160,health:1e6,maxHealth:1e6}];
      abilities.reset();abilities.assign(0,"${id}")`);
  }
  const press=()=>run("abilities.activate(0)");
  const bar=elements.get("ability-slots").children;
  fresh("chain");press();assert(aim());assert(confirm());
  near("player.energy",980);
  for(const [t,cost] of [[0,50],[1250,42.5],[2500,35],[3750,27.5],[5000,20]]){
    at(t);assert.equal(status("chain").cost,cost);
  }
  fresh("chain");press();assert(confirm());at(1250);
  run("player.energy=42.49;abilities.refresh()");press();assert(!aim());
  assert.equal(bar[0].dataset.energyInsufficient,"true");
  bar[0].dispatch("pointerenter");assert.equal(elements.get("ability-tooltip-cost").textContent,"42");
  run("player.energy=42.5");press();assert(aim());
  run("player.energy=42.49");assert(!confirm());assert(!aim());
  near("abilities.inspect().cooldowns.get('chain')",5000);
  run("player.energy=42.5");press();at(2500);assert(confirm());
  near("player.energy",7.5);near("abilities.inspect().cooldowns.get('chain')",7500);
  fresh("circle");press();near("player.energy",982);
  run("abilities.assign(1,'circle')");at(249);bar[1].dispatch("click",{button:0});near("player.energy",982);
  at(250);window.dispatch("keydown",{code:"Digit2"});near("player.energy",982-18*(1+1.5*.9375));
  near("abilities.inspect().cooldowns.get('circle')",4250);
  const left=run("player.energy");
  run("abilities.assign(1,'fire');abilities.assign(1,'circle');abilities.activate(1)");
  near("player.energy",left);
  run("abilities.assign(2,'iron');abilities.activate(2)");near("player.energy",left-15);
  run("abilities.clearFloor();gameTime=499");assert(!status("circle").available);
  at(500);assert(status("circle").available);
  run("abilities.reset()");near("abilities.inspect().cooldowns.size",0);
  fresh("fire");press();assert(confirm());
  run("player.willpower=110;gameTime=2000");assert.equal(status("fire").cost,31.5);
  press();assert(confirm());near("abilities.inspect().cooldowns.get('fire')",4000);
  at(3000);press();assert(aim());
  run("grantHeroAttribute(player,'power')");assert(!confirm());assert(!aim());
  near("abilities.inspect().cooldowns.get('fire')",4000);press();assert(!aim());
  run("grantHeroAttribute(player,'willpower')");press();assert(aim());
  assert(!run("abilities.confirm({x:160,y:150})"));near("abilities.inspect().cooldowns.get('fire')",4000);
  fresh("circle","ghost","monk");press();at(2000);
  near("committedResource(player,'energy')",18);
  run("player.energy=50.49");press();near("committedResource(player,'energy')",18);
  run("player.energy=50.5");press();near("freeResource(player,'energy')",1);
  near("player.energy",50.5);near("committedResource(player,'energy')",49.5);
  fresh("heal");press();near("player.energy",1000);near("abilities.inspect().cooldowns.size",0);
  fresh("circle","skeleton");press();near("abilities.inspect().cooldowns.get('circle')",4000);
  at(2000);assert.equal(status("circle").cost,31.5);
  // Neither a changed slot nor an interrupted animation should bypass the sequence.
  for(const [power,duration,cuts] of [[9,470,2],[50,470,2],[50,705,3]]){
    fresh("double","human","adventurer",cuts===3?49:60,power);
    press();assert(confirm());near("abilities.inspect().scheduled.length",cuts-1);
    if(cuts===3)run("grantHeroAttribute(player,'willpower');grantHeroAttribute(player,'willpower')");
    assert.equal(run("player.specialization"),"overcharge");
    run("clearSwings();abilities.assign(1,'double')");
    at(250);run("abilities.activate(1)");assert(!aim());
    at(duration-1);run("abilities.tick(.05)");press();assert(!aim());
    near("abilities.inspect().scheduled.length",0);near("player.energy",cuts===3?998:988);
    near("floor.enemies[0].health",1e6-cuts*(power+Math.max(0,power-10)));
    at(duration);press();assert(aim());assert(confirm());
    near("abilities.inspect().scheduled.length",1);
  }
  fresh("double","human","adventurer",1000,50);press();assert(confirm());
  at(469);run("abilities.tick(.05)");press();assert(!aim());
  at(470);press();assert(aim());assert(confirm());near("player.energy",988-12*(1+1.5*30/500));
  console.log("PASS Sobrecarga: 3000 origins/titles, gear, costs, aim, timer, slots, Ghost Monk, Skeleton, double/triple");
}
main().catch(error=>{console.error(error);process.exitCode=1;});
