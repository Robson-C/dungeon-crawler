"use strict";

// TEMPORARY DEVELOPMENT CONTENT. Disable before a public release, then remove
// only this batch with personalRanking.removeSamples(rankingDevelopmentBatch).
// A persistent marker prevents re-adding it after a reload or selective cleanup.
const rankingDevelopmentBatch="ranking-dev-20261210-v1";
const rankingDevelopmentSamples={enabled:true};
function createRankingDevelopmentSamples(){
  if(!rankingDevelopmentSamples.enabled)return null;
  const combinations=[
    ["draconic","berserker",24,5820],["skeleton","elementalist",21,4760],
    ["goblin","blacksmith",18,3940],["vampire","healer",16,3120],
    ["human","adventurer",12,2270],["snowman","monk",28,5340],
    ["robot","guardian",17,3560],["anomaly","accumulator",23,4980],
    ["ghost","scholar",14,2680],["demon","alchemist",20,4270],
    ["goblin","scholar",9,1530],["human","guardian",6,890],
    ["vampire","berserker",31,7160],["draconic","elementalist",3,420],
    ["snowman","alchemist",1,70]
  ];
  const entries=combinations.map(([race,job,depth,total],index)=>{
    let state=39061+index*997;
    const random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};
    const slots=["weapon","head","armor","boots","necklace","ring",...(race==="goblin"?["accessory"]:[])];
    const skills=Array.from({length:job==="scholar"?6:5},(_,slot)=>abilityCatalog[(index+slot*2)%abilityCatalog.length]);
    const equipment=slots.map((slot,itemIndex)=>{
      const category=slot==="accessory"?"ring":slot;let item;
      do{item=createDroppedItem(depth,random);}while(item.category!==category);
      const details=[],range=damage=>`${Math.floor(damage.min)}–${Math.floor(damage.max)}`;
      if(item.damage)details.push(`Dano ${range(item.damage)}`);
      const rules=itemDropRulesByCategory[category];
      for(const stat of [...(item.baseStat?[item.baseStat]:[]),...(item.extras||[])]){
        const definition=rules.extraStats.find(entry=>entry.stat===stat.stat)||(rules.baseStat?.stat===stat.stat?rules.baseStat:null);
        const label=definition?.label||rankingStatLabels[stat.stat]||stat.stat;
        details.push(stat.damage?`${label} ${range(stat.damage)}`:`${label} +${Math.floor(stat.value)}`);
      }
      if(itemIndex<skills.length)details.push(`Habilidade: ${skills[itemIndex].name}`);
      return {slot,name:item.name,level:item.level,rarity:itemRarityRules.find(rarity=>rarity.id===item.rarity).name,details};
    });
    const floorPoints=(depth-1)*100,pearls=(total-floorPoints)%10+50,enemyPoints=total-floorPoints-pearls;
    const stats={maxHealth:180+index*10,maxEnergy:120+index*5,armor:16+index,strength:28+index,
      stamina:18+index,willpower:12+index,power:22+index*3,fireResistance:10,iceResistance:0,
      poisonResistance:index%3*10,lightningResistance:index%4*5};
    if(race==="ghost"){stats.maxEnergy+=stats.maxHealth;stats.maxHealth=0;}
    if(race==="demon"){stats.fireResistance=30;stats.iceResistance=-25;}
    if(race==="snowman"){stats.iceResistance=30;stats.fireResistance=-25;}
    return {id:`${rankingDevelopmentBatch}-${String(index+1).padStart(2,"0")}`,
      endedAt:new Date(Date.UTC(2026,11,10-index,18,index*3)).toISOString(),
      race:{id:race,name:raceDefinitions[race].name},characterClass:{id:job,name:classDefinitions[job].name},title:null,
      level:Math.max(1,Math.floor(depth*.6)),seed:322343053+index*1147,rules:"development-sample-20261210; not-a-playtest",testMode:false,
      score:{maxDepth:depth,defeated:Math.max(1,Math.floor(enemyPoints/(depth*5))),floorsPassed:depth-1,pearls,floorPoints,enemyPoints,salePoints:pearls,total},
      stats,equipment,skills:skills.map((skill,slot)=>({id:skill.id,name:skill.name,fixed:slot===0}))};
  });
  return {batch:rankingDevelopmentBatch,entries};
}
