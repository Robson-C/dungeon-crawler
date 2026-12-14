"use strict";
// Read-only presentation. Never translate IDs, change effects, or write a profile.
globalThis.creationText = (() => {
 const missing=new Set(),index=()=>Math.max(0,creationLanguages.indexOf(gameLanguage.get()));
 const locale=()=>creationLanguages[index()],content=()=>rankingContentLocales[locale()];
 const text=(key,params={})=>(creationLabelRows[key]?.[index()]??key).replace(/\{(\w+)\}/g,(all,k)=>params[k]??all);
 const stat=key=>key==='health'||key==='energy'?text(key):key==='maxHealth'?text('maximumHealth'):key==='maxEnergy'?text('maximumEnergy'):content().stat[key]??key;
 function origin(kind,id,definition){
  const row=creationOriginRows.find(r=>r[0]===kind&&r[1]===id);
  let description=definition.description;
  if(index()>0){if(row&&row[2]===definition.description)description=row[index()+2];else missing.add(kind+':'+id);}
  return {name:index()===0?definition.name:content()[kind][id]??definition.name,description};
 }
 const signed=n=>(n<0?'−':'+')+String(Math.abs(n));
 function effectDescription(title){
  if(index()===0)return title.description;
  const effects=title.effects??{},parts=[];
  const resistanceKeys=['fireResistance','iceResistance','poisonResistance','lightningResistance'],stats=effects.stats??{};
  const allResistances=Object.keys(stats).length===4&&resistanceKeys.every(k=>stats[k]===stats.fireResistance);
  if(allResistances)parts.push(text('allResistances',{value:signed(stats.fireResistance)}));
  for(const [key,value]of Object.entries(allResistances?{}:stats)){
   const label=key.endsWith('Resistance')?content().stat[key.replace('Resistance','ResistDetail')]:stat(key);
   parts.push(signed(value)+' '+(label??stat(key)));
  }
  for(const [family,value]of Object.entries(effects.familyDamage??{}))parts.push(text('familyDamage',{value:signed(Math.round(value*100)),family:creationFamilyNames[family]?.[index()]??family}));
  for(const [element,value]of Object.entries(effects.elementDamage??{}))parts.push(signed(Math.round(value*100))+'% '+content().stat[element+'Damage']);
  for(const [key,label]of [['physicalDamage','physicalDamage'],['allDamage','allDamage']])if(effects[key])parts.push(signed(Math.round(effects[key]*100))+'% '+text(label));
  if(Object.keys(effects).some(k=>!['stats','familyDamage','elementDamage','physicalDamage','allDamage'].includes(k))||!parts.length){missing.add('title:'+title.id);return title.description;}
  return parts.join(locale()==='zh-CN'?'；':'; ')+(locale()==='zh-CN'?'。':'.');
 }
 return {locale,text,stat,origin,title:title=>({name:index()===0?title.name:content().title[title.id]??title.name,description:effectDescription(title)}),missing:()=>[...missing]};
})();
