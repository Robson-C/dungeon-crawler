"use strict";

// Approved floor pools (1–50). Ordering lists eligibility, never dominance.
const enemyPoolRows = [
  ["rat","slime-blue"],
  ["rat","slime-blue","mushroom"],
  ["mushroom","rat","skeleton"],
  ["skeleton","slime-blue","beetle"],
  ["mushroom","beetle","slime"],
  ["skeleton","rat","skeleton-skull"],
  ["slime-blue","mushroom","beetle"],
  ["skeleton-skull","skeleton","slime"],
  ["rat","beetle","mushroom"],
  ["skeleton-skull","slime-blue","slime"],
  ["mushroom","slime","carnivorous-plant"],
  ["carnivorous-plant","beetle","slime-blue"],
  ["beetle","rat","scorpion"],
  ["scorpion","mushroom","carnivorous-plant"],
  ["skeleton-skull","slime-blue","ghost"],
  ["ghost","skeleton","slime"],
  ["carnivorous-plant","beetle","golem-clay"],
  ["golem-clay","scorpion","mushroom"],
  ["skeleton-skull","ghost","skeleton-worn-armor"],
  ["skeleton-worn-armor","golem-clay","slime"],
  ["mushroom","carnivorous-plant","ent"],
  ["golem-clay","scorpion","golem-rock"],
  ["ghost","skeleton-skull","ghost-sword"],
  ["skeleton-worn-armor","beetle","armor"],
  ["golem-clay","scorpion","slime-fire"],
  ["ghost","ghost-sword","slime-ice"],
  ["ent","carnivorous-plant","slime","mushroom"],
  ["golem-rock","golem-clay","slime-fire","beetle"],
  ["armor","skeleton-worn-armor","ghost","slime-ice"],
  ["ent","golem-rock","scorpion","ghost-sword"],
  ["golem-rock","slime-fire","gargoyle"],
  ["golem-clay","ghost","slime-lightning"],
  ["skeleton-worn-armor","ghost-sword","skeleton-full-armor"],
  ["ent","gargoyle","carnivorous-plant","slime-ice"],
  ["golem-rock","slime-fire","golem-magma"],
  ["skeleton-full-armor","scorpion","ghost","slime"],
  ["armor","slime-lightning","golem-iron"],
  ["golem-magma","gargoyle","golem-clay","slime-fire"],
  ["ent","golem-iron","carnivorous-plant","slime-ice"],
  ["ghost","ghost-sword","ghost-knight"],
  ["skeleton-full-armor","skeleton-worn-armor","ghost-sword","slime-ice"],
  ["ent","carnivorous-plant","scorpion","slime"],
  ["golem-iron","golem-clay","slime-lightning","beetle"],
  ["ghost-knight","ghost","armor","slime-blue"],
  ["golem-magma","golem-rock","gargoyle","slime-fire"],
  ["ent","mushroom","ghost-sword","slime-ice"],
  ["skeleton-full-armor","armor","scorpion","slime-lightning"],
  ["golem-iron","golem-magma","golem-clay","slime-blue"],
  ["ghost-knight","gargoyle","ghost","slime"],
  ["ghost-knight","golem-magma","ent","skeleton-full-armor"]
].map(row=>Object.freeze(row));
Object.freeze(enemyPoolRows);

const enemyFirstFloor = Object.freeze(enemyPoolRows.reduce((result,row,index)=>{
  for(const type of row)if(result[type]===undefined)result[type]=index+1;
  return result;
},{}));
const enemyPoolByDepth = Object.freeze(enemyPoolRows.map((row,index)=>Object.freeze({
  from:index+1,to:index+1,entries:Object.freeze(row.map(id=>Object.freeze({id,weight:1}))),
  debut:Object.freeze(row.filter(id=>enemyFirstFloor[id]===index+1))
})));

function enemyEncounter(seed, number, total) {
  if(!Number.isInteger(total)||total<4)throw new Error("Invalid common enemy count");
  const pool=enemyPoolByDepth[number-1];
  if(!pool)throw new Error("Encounter outside the planned 1–50 floors");
  let state=(seed^Math.imul(number,0x85ebca6b)^0x504f4f4c)>>>0;
  const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
  function shuffle(list){
    for(let index=list.length-1;index>0;index--){
      const other=Math.floor(random()*(index+1));[list[index],list[other]]=[list[other],list[index]];
    }
    return list;
  }
  const eligible=pool.entries.map(entry=>entry.id);
  let selected=shuffle([...eligible]);
  if(selected.length===4 && random()<.5)selected=selected.slice(0,3);
  // First-floor types fill the entire encounter. Later debuts are capped at 1–2 commons.
  const debut=number===1?[]:pool.debut;
  for(const type of debut)if(!selected.includes(type))selected[selected.length-1]=type;
  const types=[],reserved={};
  for(const type of selected){
    const count=debut.includes(type)?1+Math.floor(random()*2):1;
    reserved[type]=count;
    for(let index=0;index<count;index++)types.push(type);
  }
  const known=shuffle(selected.filter(type=>!debut.includes(type)));
  const weights={};const levels={2:[60,40],3:[50,30,20],4:[40,30,20,10]};
  const shares=levels[known.length]||[100];
  known.forEach((id,index)=>weights[id]=shares[index]);
  while(types.length<total){
    let roll=random()*shares.reduce((sum,value)=>sum+value,0),chosen=known.at(-1);
    for(const type of known){roll-=weights[type];if(roll<0){chosen=type;break;}}
    types.push(chosen);
  }
  return {types:shuffle(types),selected,debut:[...debut],reserved,weights};
}
