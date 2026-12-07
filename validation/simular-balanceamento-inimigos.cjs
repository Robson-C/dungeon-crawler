"use strict";
const {setup}=require("./harness.cjs");
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const reference=require("./fixtures/enemy-balance-20261206.json");
async function main(){
 const h=await setup();
 assert.deepEqual(JSON.parse(h.run("JSON.stringify(enemyBaseAttributes)")),reference.after);
 h.run("globalThis.enemyAnalysisBefore="+JSON.stringify(reference.before));
 function simulate(){
 const configurations=[
 {id:"Humano/Aventureiro",race:"human",job:"adventurer",cycle:["strength","stamina"],style:"physical"},
 {id:"Robô/Berserker",race:"robot",job:"berserker",cycle:["strength","stamina","strength","power"],style:"physical"},
 {id:"Dragão/Elementalista",race:"draconic",job:"elementalist",cycle:["power","stamina","power","willpower"],style:"power"},
 {id:"Demônio/Alquimista",race:"demon",job:"alchemist",cycle:["power","stamina","power","willpower"],style:"power"},
 {id:"Vampiro/Guardião",race:"vampire",job:"guardian",cycle:["stamina","stamina","stamina","strength"],style:"tank"},
 {id:"Goblin/Acumulador",race:"goblin",job:"accumulator",cycle:["strength","power","stamina","willpower"],style:"hybrid"}];
 const newProfiles={
 "slime-blue":[18,6,1,2,1,0,0,25,-15],"mushroom":[17,4,2,3,1,-25,0,30,0],
 "skeleton-skull":[29,5,3,4,6,0,25,50,0],"skeleton-worn-armor":[31,6,3,4,10,0,25,50,0],
 "skeleton-full-armor":[34,7,4,5,15,0,25,50,0],"scorpion":[28,4,2,4,5,0,0,50,0],
 "ghost":[22,4,5,5,1,-15,25,50,0],"ghost-sword":[29,5,5,5,4,-15,25,50,0],
 "ghost-knight":[35,8,5,8,10,25,-15,50,25],"golem-clay":[24,8,1,2,8,0,0,50,-15],
 "golem-rock":[29,11,1,3,13,25,0,50,0],"golem-magma":[32,10,2,7,11,60,-25,50,0],
 "golem-iron":[34,10,2,5,18,25,0,50,-20],"gargoyle":[31,6,3,5,10,0,0,50,0],
 "ent":[26,10,3,5,6,-25,15,25,0],"carnivorous-plant":[23,6,2,4,2,-25,0,50,0],
 "slime-fire":[23,7,2,5,2,60,-20,25,0],"slime-ice":[22,8,2,5,3,-20,60,25,0],
 "slime-lightning":[25,6,3,6,2,0,0,25,60]};
 const keys=["strength","stamina","willpower","power","armor",...resistanceKeys];
 const bases=JSON.parse(JSON.stringify(enemyBaseAttributes));
 for(const [type,values]of Object.entries(newProfiles))bases[type]=Object.fromEntries(keys.map((k,i)=>[k,values[i]]));
 const avg=r=>r?(r.min+r.max)/2:0;
 const supported=["fire","chain","double","circle","poison"];
 const seeds=[42,701,19061,90001,13017,27182,50021,31337];
 const depths=[1,10,20,30,50],records=[];
 const maps=new Map();
 for(const seed of seeds)for(let d=1;d<=50;d++){const map=generateFloor(seed,d);maps.set(seed+"/"+d,{types:map.enemies.filter(e=>!e.isBoss).map(e=>e.type),chests:map.chests.length});}
 const originalRandom=Math.random,originalEquip=inventoryView.getEquipped;
 let randomState=0;const random=()=>{randomState=(Math.imul(randomState,1664525)+1013904223)>>>0;return randomState/4294967296;};
 Math.random=random;
 function enemyFor(type,d,model){
   if(model==="candidate")return enemyStatsAtLevel(type,d);
   const e={...(model==="current"?enemyAnalysisBefore[type]:enemyBaseAttributes[type]),level:d};
   for(const stat of enemyGrowthStats)e[stat]+=stat==="stamina"?Math.floor(d/2):d-1;
   return withFullResources(e);
 }
 function score(item,c){
   const b=emptyEquipmentBonuses();addEquipmentStat(b,item.baseStat);for(const e of item.extras||[])addEquipmentStat(b,e);
   return avg(item.damage)*1.5 + b.strength*(c.style==="physical"?2:c.style==="hybrid"?1.5:.4)+b.power*(c.style==="power"?2:c.style==="hybrid"?1.5:.3)+b.stamina*(c.style==="tank"?2:.35)+b.willpower*(c.style==="power"?.6:.15)+b.armor*(c.style==="tank"?.8:.25)+b.maxHealth*.025+b.maxEnergy*.015+Object.values(b.elementalDamage).reduce((s,r)=>s+avg(r),0)*2+(supported.includes(item.grantedAbility)?(c.style==="power"?8:5):0);
 }
 function makeHero(c,level,gear){
   const hero={...initialCharacterStats(c.race,c.job),race:c.race,characterClass:c.job,level,titleId:null};
   const initialVigor=hero.stamina;
   for(let i=0;i<(level-1)*2;i++)hero[c.cycle[i%c.cycle.length]]++;
   hero.armor+=(hero.stamina-initialVigor)/5;
   const b=emptyEquipmentBonuses();for(const item of Object.values(gear)){addEquipmentStat(b,item.baseStat);for(const e of item.extras||[])addEquipmentStat(b,e);}
   for(const stat of equipmentNumericStats)if(!["maxHealth","maxEnergy"].includes(stat))hero[stat]+=b[stat]*(c.job==="elementalist"&&resistanceKeys.includes(stat)?2:1);
   hero.armor+=b.stamina/5;Object.assign(hero,resourceMaximums(hero));hero.maxHealth+=b.maxHealth;hero.maxEnergy+=b.maxEnergy;
   hero.health=hero.maxHealth;hero.energy=hero.maxEnergy;hero.equipmentBonuses=b;hero.overload=0;
   return hero;
 }
 function duel(profile,heroBase,gear,skills,seed){
   randomState=seed;const e={...profile,type:"analysis"},p=JSON.parse(JSON.stringify(heroBase));player=p;inventoryView.getEquipped=k=>gear[k]||null;
   let attackAt=150,castAt=50,hits=0,casts=0;const cds={},delayed=[];
   const damage=(raw,type="physical")=>e.health=Math.max(0,e.health-(type==="physical"?physicalDamageAfterArmor(raw,e.armor):elementalDamageAfterResistance(raw,e[type+"Resistance"]||0)));
   for(let t=50;t<=120000;t+=50){
     if(t>=attackAt){
       for(const hit of rollBasicAttackHits(e,t))e.health=Math.max(0,e.health-hit.damage);
       if(p.characterClass==="alchemist")applyAlchemistPoison(e,t);
       hits++;attackAt+=basicAttackIntervalMs;
     }
     if(e.health<=0)return {seconds:t/1000,hits,casts,timeout:false};
     if(t>=castAt){
       for(const id of skills){const s=abilityCatalog.find(x=>x.id===id);if(t<(cds[id]||0)||!canSpendEnergy(p,s.cost))continue;
         spendEnergy(p,s.cost,t);cds[id]=t+abilityCooldown(p,s,Object.values(gear))*1000;castAt=t+200;casts++;
         const power=p.power*abilityPotency(p,s,Object.values(gear))*outgoingDamageMultiplier(p,t);
         if(id==="fire")damage(power*fireBreathValues(p,s).factor,"fire");
         if(id==="chain")damage(power*chainLightningValues(p,s).factors[0],"lightning");
         if(id==="circle")damage(power*circularAttackValues(p,s).factor);
         if(id==="double"){for(let k=0;k<doubleAttackCuts(p);k++)delayed.push({at:t+k*doubleCutDelayMs,raw:power,type:"physical"});attackAt=Math.max(attackAt,t+doubleAttackCuts(p)*170);}
         if(id==="poison")for(let k=1;k<=poisonFlaskValues(p,s).durationPC;k++)delayed.push({at:t+350+k*500,raw:power*s.factor,type:"poison"});
         break;
       }
     }
     for(let i=delayed.length-1;i>=0;i--)if(t>=delayed[i].at){damage(delayed[i].raw,delayed[i].type);delayed.splice(i,1);}
     const a=e.alchemistPoison;if(a&&a.tick<=Math.min(t,a.until)){e.health=Math.max(0,e.health-Math.max(0,a.power*a.levels*(1-effectiveResistance(e,"poisonResistance")/100)));a.tick+=500;}
     if(e.health<=0)return {seconds:t/1000,hits,casts,timeout:false};
     if(t%500===0){regenerateActorResources(e,.05);regenerateActorResources(p,.05);}
   }
   return {seconds:120,hits,casts,timeout:true};
 }
 for(const c of configurations)for(const mode of ["full","rush"])for(const seed of seeds){
   randomState=seed;let level=1,xp=0;const gear={weapon:{...gameItems.shortSword}};
   function consider(item){const slot=item.category,old=gear[slot];if(!old||score(item,c)>score(old,c)){gear[slot]=item;if(c.race==="goblin"&&["ring","necklace"].includes(slot)&&old&&(!gear.extra||score(old,c)>score(gear.extra,c)))gear.extra=old;}else if(c.race==="goblin"&&["ring","necklace"].includes(slot)&&(!gear.extra||score(item,c)>score(gear.extra,c)))gear.extra=item;}
   for(let d=1;d<=50;d++){
     const map=maps.get(seed+"/"+d);
     if(depths.includes(d)){
       const hero=makeHero(c,level,gear),sources=[...initialFixedAbilities(c.race,c.job),...Object.values(gear).map(x=>x.grantedAbility).filter(Boolean)];
       const skills=supported.filter(id=>sources.includes(id)).sort((a,b)=>supported.indexOf(a)-supported.indexOf(b));
       const saved=randomState;
       for(const model of ["current","bases","candidate"]){
         let weightedTime=0,timeouts=0,hit=0,incoming=0,hp=0,ar=0;
         for(const type of map.types){const e=enemyFor(type,d,model),fight=duel(e,hero,gear,skills,saved^d);
           weightedTime+=fight.seconds;timeouts+=fight.timeout?1:0;hit+=fight.hits;incoming+=physicalDamageAfterArmor(e.strength,hero.armor)/1.2;hp+=e.maxHealth;ar+=e.armor;}
         records.push({build:c.id,mode,seed,d,model,level,heroHP:hero.maxHealth,heroArmor:hero.armor,F:hero.strength,P:hero.power,V:hero.stamina,heroRegen:hero.maxHealth*healthRegenerationPerSecond(hero.stamina)*(raceDefinitions[c.race].healthRegenerationMultiplier||1),
           skills:skills.join(","),ttk:weightedTime/map.types.length,timeouts,incoming:incoming/map.types.length,enemyHP:hp/map.types.length,enemyArmor:ar/map.types.length,basicHits:hit/map.types.length});
       }
       randomState=saved;
     }
     const killed=mode==="full"?map.types.length:Math.max(1,Math.ceil(map.types.length*.25));
     for(let i=0;i<killed;i++){xp+=calculateEnemyExperience(d,level,random());while(xp>=experiencePerLevel){xp-=experiencePerLevel;level++;}if(random()<enemyDropChance)consider(createItemInstance(createDroppedItem(d,random),random));}
     for(let k=0;k<map.chests;k++)if(mode==="full"||random()<.25)for(let i=0;i<chestRules.items;i++)consider(createItemInstance(createDroppedItem(d,random),random));
   }
 }
 inventoryView.getEquipped=originalEquip;Math.random=originalRandom;
 const mean=(rows,k)=>rows.reduce((s,r)=>s+r[k],0)/rows.length;
 const round=x=>+x.toFixed(2);
 const summary=[];
 for(const c of configurations)for(const mode of ["full","rush"])for(const d of depths){
   const row={build:c.id,mode,d};
   for(const model of ["current","bases","candidate"]){const rows=records.filter(r=>r.build===c.id&&r.mode===mode&&r.d===d&&r.model===model);row[model]=[round(mean(rows,"ttk")),rows.reduce((s,r)=>s+r.timeouts,0),round(mean(rows,"incoming")),round(mean(rows,"enemyHP"))];if(model==="current")Object.assign(row,{level:round(mean(rows,"level")),HP:round(mean(rows,"heroHP")),armor:round(mean(rows,"heroArmor")),regen:round(mean(rows,"heroRegen")),F:round(mean(rows,"F")),P:round(mean(rows,"P")),V:round(mean(rows,"V"))});}
   summary.push(row);
 }
 const floors=[1,10,20,30,50].map(d=>({d,current:round(mean(records.filter(r=>r.d===d&&r.model==="current"),"ttk")),bases:round(mean(records.filter(r=>r.d===d&&r.model==="bases"),"ttk")),candidate:round(mean(records.filter(r=>r.d===d&&r.model==="candidate"),"ttk"))}));
 return {progressions:configurations.length*2*seeds.length,seeds,profiles:Object.keys(bases).length,assumptions:"Numeric progressions only: prior floor common kills and real drops/chests, no bosses/titles/reforge/consumable strategy. Greedy gear choice. Full clear vs 25% kills/chests. Snapshot duels at full resources, stationary reachable target, all poison pulses land, one-target lightning, five supported offense skills only when granted/fixed, no utility/control/healing damage benefit, no incoming damage or navigation in TTK, full-health Berserker no fury. No mortality/survival rates. Other racial basic passives and attribute/resource/defense rules actual. 8 seeds x6 builds x2 routes. Candidate new19 bases then linear multipliers by base: strength/power +12% of base per additional floor; vigor/will +6% of base; armor +2% of base. Each resulting attribute floored, health/energy still x10; all hypothetical.",floors,summary,newProfiles,
 stress:[50,100,200,500].map(d=>{const e=enemyStatsAtLevel("skeleton",d),raw=(12+d-1)+avg(scaleWeaponDamage(d));return {d,HP:e.maxHealth,armor:e.armor,regen:round(e.maxHealth*healthRegenerationPerSecond(e.stamina)),basicDPS:round(physicalDamageAfterArmor(raw,e.armor)/.7)};})};
 }
 const report=h.run("("+simulate.toString()+")()");report.models={current:"Historical profiles and additive growth before this task",bases:"24 complete profiles with historical additive growth",candidate:"Applied profiles and linear percent growth, actual enemyStatsAtLevel"};
 const out=path.resolve(__dirname,"../docs/inimigos/balanceamento-20261206");fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,"simulacao.json"),JSON.stringify(report,null,2));
 console.log(JSON.stringify({progressions:report.progressions,models:report.models,floors:report.floors,stress:report.stress,result:"completed",report:path.relative(path.resolve(__dirname,".."),path.join(out,"simulacao.json")),limits:report.assumptions}));
}
main().catch(e=>{console.error(e);process.exitCode=1});
