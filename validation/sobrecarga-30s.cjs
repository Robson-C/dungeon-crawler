"use strict";
const {setup}=require("./catalogo-idiomas.cjs");
const assert=require("node:assert/strict");

// Fixed 30-second rotation isolates Energy use from map navigation and incoming damage.
async function main(){
  const {run,inventory}=await setup();
  inventory.close();
  run("stopGameClock();characterLoading.stop();drawMinimap=()=>{};floor.tiles.fill(1);floor.chests=[]");
  const rows=run(`(()=>{
    const results=[];
    for(const powerPoints of [100,75,50,25,0])for(const allowAdvance of [false,true]){
      gameTime=0;clearSwings();clearPlayerOrder();
      Object.assign(player,initialCharacterStats("human","adventurer"),{race:"human",characterClass:"adventurer",
        skillTestMode:true,level:51,x:160,y:160,resourceDebt:[],finished:false});
      for(let i=0;i<100;i++)grantHeroAttribute(player,i<powerPoints?"power":"willpower");
      const enemy={...enemySpawn,x:176,y:160,armor:0,fireResistance:0,lightningResistance:0,
        health:1e6,maxHealth:1e6,stamina:0};
      floor.enemies=[enemy];
      abilities.reset();
      const ids=["chain","fire","circle"];
      const skills=ids.map((id,i)=>{abilities.assign(i,id);return abilityCatalog.find(s=>s.id===id);});
      let spent=0,used=0,advanced=0,first5=0,energyBlocked=0,cooldownBlocked=0;
      const timers=abilities.inspect().cooldowns;
      for(let t=0;t<30000;t+=250){
        gameTime=t;
        if(t && t%500===0)regenerateActorResources(player,.05,t);
        const ready=s=>(timers.get(s.id)||0)<=t;
        let slot=skills.findIndex(s=>ready(s)&&canSpendEnergy(player,s.cost));
        if(slot<0 && allowAdvance && abilities.castStatus)
          slot=skills.findIndex(s=>abilities.castStatus(s).available);
        if(slot<0){
          if(skills.some(ready) || (allowAdvance && abilities.castStatus && player.specialization==="overcharge"))
            energyBlocked++;
          else cooldownBlocked++;
          continue;
        }
        const start=player.energy;
        if(!ready(skills[slot]))advanced++;
        abilities.activate(slot);
        if(abilities.isAiming())abilities.confirm({x:176,y:150});
        if(player.energy>=start)throw Error("Invalid rotation");
        used++;spent+=start-player.energy;
        if(t<5000)first5++;
      }
      gameTime=30000;regenerateActorResources(player,.05,gameTime);
      results.push({powerPoints,allowAdvance,specialization:player.specialization,max:player.maxEnergy,
        damage:1e6-enemy.health,spent,energy:player.energy,used,first5,advanced,energyBlocked,cooldownBlocked});
    }
    return results;
  })()`);
  for(const r of rows){
    assert.equal(r.used+r.energyBlocked+r.cooldownBlocked,120);
    assert(r.damage>0 && r.energy>=0 && r.energy<=r.max);
    if(!r.allowAdvance||r.specialization!=="overcharge")assert.equal(r.advanced,0);
  }
  console.log(JSON.stringify(rows,null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
