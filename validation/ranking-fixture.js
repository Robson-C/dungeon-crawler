"use strict";
// Synthetic data for isolated tests only; never loaded by index.html.
function rankingFixtureRecord(id,{depth=24,points=5820,race="draconic",job="berserker",date=1,full=true}={}){
  const floors=(depth-1)*100;points=Math.max(floors,points);
  return {id:String(id),endedAt:new Date(Date.UTC(2026,11,10,12)+date*1000).toISOString(),
    race:{id:race,name:raceDefinitions[race].name},characterClass:{id:job,name:classDefinitions[job].name},title:null,
    level:14,seed:322343053,rules:"score-100-10-1/balance-20261206",testMode:false,
    score:{maxDepth:depth,defeated:52,floorsPassed:depth-1,pearls:points-floors,floorPoints:floors,enemyPoints:0,salePoints:points-floors,total:points},
    stats:{maxHealth:180,maxEnergy:120,armor:16,strength:28,stamina:18,willpower:12,power:22,fireResistance:10,iceResistance:-25,poisonResistance:20,lightningResistance:0},
    equipment:(full?["weapon","head","armor","boots","necklace","ring",...(race==="goblin"?["accessory"]:[])]:["weapon"]).map(slot=>{
      const item=itemCatalog.find(item=>item.category===(slot==="accessory"?"ring":slot));
      return {slot,name:item.name,level:12,rarity:"Épico",details:slot==="weapon"?["Dano 12–30","Força +8","Dano de fogo 3–5","Habilidade: Cura"]:["Poder +5","Resistência a fogo +10"]};
    }),
    skills:(full?abilityCatalog.slice(0,job==="scholar"?6:5):[]).map((skill,index)=>({id:skill.id,name:skill.name,fixed:index===0}))};
}
