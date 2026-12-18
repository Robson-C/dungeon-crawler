"use strict";

const personalRankingRules = Object.freeze({key:"chaos-crawl.personal-ranking",version:1,
  kind:"chaos-crawl.personal-ranking",pageSize:5,maxRecords:5000,maxImportBytes:100*1024*1024});
const rankingStatLabels = Object.freeze({maxHealth:"Vida máxima",maxEnergy:"Energia máxima",armor:"Armadura",
  strength:"Força",stamina:"Vigor",willpower:"Vontade",power:"Poder",fireResistance:"Fogo",
  iceResistance:"Gelo",poisonResistance:"Veneno",lightningResistance:"Elétrica"});
const rankingSlotLabels = Object.freeze({head:"Elmo",armor:"Armadura",boots:"Botas",weapon:"Arma",
  necklace:"Colar",ring:"Anel",accessory:"Acessório extra"});
let rankingRunSerial=0;
function newRankingRunId(){
  const bytes=new Uint32Array(4);crypto.getRandomValues(bytes);
  return `${Date.now().toString(36)}-${++rankingRunSerial}-${Array.from(bytes,n=>n.toString(16).padStart(8,"0")).join("")}`;
}
function createPersonalRanking({repository=createRankingStore(),initialSamples=null}={}){
  const rules=personalRankingRules;
  let records=[],status="loading",readOnly=false;
  const listeners=new Set(),dirty=new Map();let pending=Promise.resolve();
  const notify=()=>{for(const listener of listeners)listener();};
  const completed=new Map();
  const copy=value=>JSON.parse(JSON.stringify(value));
  function invalid(){throw Error("Arquivo de ranking inválido ou incompatível.");}
  function text(value,max=120){if(typeof value!=="string"||value.length>max)invalid();return value;}
  function integer(value,min=0,max=Number.MAX_SAFE_INTEGER){if(!Number.isSafeInteger(value)||value<min||value>max)invalid();return value;}
  function origin(value,definitions){
    if(!value||!Object.hasOwn(definitions,value.id))invalid();
    return {id:value.id,name:text(value.name)};
  }
  function cleanRecord(value){
    if(!value||typeof value!=="object"||value.testMode!==false)invalid();
    // Bound each build so the retained union can always be exported/imported
    // within the file limit, even with multibyte labels from another PC.
    if(JSON.stringify(value).length>6000)invalid();
    const id=text(value.id);if(!/^[a-zA-Z0-9_-]+$/.test(id))invalid();
    const endedAt=text(value.endedAt,40),date=new Date(endedAt);
    if(!Number.isFinite(date.getTime())||date.toISOString()!==endedAt)invalid();
    const score=value.score;if(!score)invalid();
    const cleanScore=Object.fromEntries(["maxDepth","defeated","floorsPassed","pearls","floorPoints","enemyPoints","salePoints","total"].map(k=>[k,integer(score[k])]));
    if(cleanScore.maxDepth<1||cleanScore.floorsPassed!==cleanScore.maxDepth-1||cleanScore.floorPoints!==cleanScore.floorsPassed*100||
      cleanScore.salePoints!==cleanScore.pearls||cleanScore.enemyPoints%10!==0||
      cleanScore.total!==cleanScore.floorPoints+cleanScore.enemyPoints+cleanScore.salePoints)invalid();
    if(!value.stats||!Array.isArray(value.equipment)||value.equipment.length>7||!Array.isArray(value.skills)||value.skills.length>6)invalid();
    const stats=Object.fromEntries(Object.keys(rankingStatLabels).map(k=>[k,integer(value.stats[k],-Number.MAX_SAFE_INTEGER)]));
    const slots=new Set();
    const equipment=value.equipment.map(item=>{
      if(!item||!Object.hasOwn(rankingSlotLabels,item.slot)||slots.has(item.slot)||!Array.isArray(item.details)||item.details.length>16)invalid();
      slots.add(item.slot);
      return {slot:item.slot,name:text(item.name),level:integer(item.level,1),rarity:text(item.rarity,40),details:item.details.map(line=>text(line,240))};
    });
    const skills=value.skills.map(skill=>{
      if(skill===null)return null;
      if(!skill||typeof skill.fixed!=="boolean")invalid();
      return {id:text(skill.id,80),name:text(skill.name),fixed:skill.fixed};
    });
    return {id,endedAt,race:origin(value.race,raceDefinitions),characterClass:origin(value.characterClass,classDefinitions),
      title:value.title===null?null:{id:text(value.title?.id,80),name:text(value.title?.name)},
      level:integer(value.level,1),seed:integer(value.seed,0,4294967295),rules:text(value.rules),testMode:false,
      score:cleanScore,stats,equipment,skills,...(typeof value.mastery==="boolean"?{mastery:value.mastery}:{})};
  }
  function ordered(source,mode){
    // Stable sort: exact competitive ties keep the first registered result.
    return (mode==="history"?[...source].reverse():[...source]).sort((a,b)=>mode==="history"?Date.parse(b.endedAt)-Date.parse(a.endedAt):
      mode==="depth"?b.score.maxDepth-a.score.maxDepth||b.score.total-a.score.total||b.score.defeated-a.score.defeated:
      b.score.total-a.score.total||b.score.maxDepth-a.score.maxDepth||b.score.defeated-a.score.defeated);
  }
  const combination=record=>record.race.id+"-"+record.characterClass.id;
  function trim(source){
    if(source.length<=rules.maxRecords)return source;
    const keep=new Set();
    for(const mode of ["score","depth"])if(source.length)keep.add(ordered(source,mode)[0].id);
    const groups=new Map();
    for(const row of source){const key=combination(row);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(row);}
    for(const group of groups.values())for(const mode of ["score","depth"])keep.add(ordered(group,mode)[0].id);
    for(const row of ordered(source,"history")){if(keep.size>=rules.maxRecords)break;keep.add(row.id);}
    return source.filter(row=>keep.has(row.id));
  }

  function decode(raw){
    if(typeof raw!=="string"||raw.length>rules.maxImportBytes)invalid();
    const value=JSON.parse(raw);
    if(!value||value.kind!==rules.kind||value.version!==rules.version||!Array.isArray(value.records)||value.records.length>rules.maxRecords)invalid();
    const ids=new Set();
    return value.records.map(record=>{const clean=cleanRecord(record);if(ids.has(clean.id))invalid();ids.add(clean.id);return clean;});
  }
  const encode=()=>JSON.stringify({kind:rules.kind,version:rules.version,records});
  const ready=(async()=>{
    try{
      let saved=(await repository.load()).map(cleanRecord);
      let seedFailed=false;
      if(initialSamples){
        const batch=text(initialSamples.batch,80),entries=initialSamples.entries.map(cleanRecord);
        try{saved=(await repository.seedOnce(batch,entries,source=>trim(source.map(cleanRecord)))).map(cleanRecord);}
        catch{seedFailed=true;} // Optional samples must not hide existing real runs.
      }
      const merged=new Map(saved.map(row=>[row.id,row]));
      for(const row of records)merged.set(row.id,row);
      records=trim([...merged.values()]);status=seedFailed?"write-failed":"ready";
    }catch{status="unavailable";readOnly=true;}
    notify();
  })();
  function persist(){
    pending=pending.then(async()=>{
      await ready;
      if(readOnly){for(const result of completed.values())result.pending=false;notify();return;}
      const entries=[...dirty.values()];if(!entries.length)return;
      status="saving";notify();
      try{
        const saved=await repository.commit(entries,source=>trim(source.map(cleanRecord)));
        for(const row of entries)if(dirty.get(row.id)===row)dirty.delete(row.id);
        const merged=new Map(saved.map(row=>[row.id,row]));
        for(const row of dirty.values())merged.set(row.id,row);
        records=trim([...merged.values()]);status=dirty.size?"saving":"saved";
        for(const row of entries){const result=completed.get(row.id);if(result){result.saved=true;result.pending=false;}}
      }catch{status="write-failed";for(const row of entries){const result=completed.get(row.id);if(result){result.saved=false;result.pending=false;}}}
      notify();
    });
    return false;
  }
  function record(value){
    if(value?.testMode)return {excluded:true,saved:false,newScore:false,newDepth:false,newCombinationScore:false,newCombinationDepth:false};
    const entry=cleanRecord(value);
    if(completed.has(entry.id))return copy(completed.get(entry.id));
    if(records.some(r=>r.id===entry.id))return {duplicate:true,saved:status==="saved"||status==="ready"};
    const group=records.filter(r=>combination(r)===combination(entry));
    const best=(source,key)=>source.length?Math.max(...source.map(r=>r.score[key])):null;
    const beats=(source,key)=>best(source,key)===null||entry.score[key]>best(source,key);
    const result={newScore:beats(records,"total"),newDepth:beats(records,"maxDepth"),
      newCombinationScore:beats(group,"total"),newCombinationDepth:beats(group,"maxDepth")};
    records=trim([...records,entry]);dirty.set(entry.id,entry);result.saved=false;result.pending=!readOnly;completed.set(entry.id,result);persist();return copy(result);
  }
  function importText(raw){
    const incoming=decode(raw);if(readOnly)throw Error("Os dados locais não puderam ser lidos. Eles foram preservados.");
    const merged=[...records],known=new Map(records.map(record=>[record.id,record])),addedEntries=[];
    for(const entry of incoming){
      const existing=known.get(entry.id);
      if(existing){if(JSON.stringify(entry)!==JSON.stringify(existing))throw Error("Há uma partida com o mesmo identificador e dados diferentes. Nada foi importado.");}
      else{merged.push(entry);addedEntries.push(entry);}
    }
    // No write-queue mutation until the entire input has passed validation.
    for(const entry of addedEntries)dirty.set(entry.id,entry);
    records=trim(merged);return {added:addedEntries.length,saved:persist()};
  }
  function summary(){
    return {score:records.length?Math.max(...records.map(r=>r.score.total)):null,
      depth:records.length?Math.max(...records.map(r=>r.score.maxDepth)):null,combinations:new Set(records.map(combination)).size};
  }
  return {record,importText,exportText:encode,ready,flush:async()=>{await ready;await pending;},
    subscribe(listener){listeners.add(listener);return ()=>listeners.delete(listener);},
    async removeSamples(batch){await ready;await pending;if(readOnly)return false;
      try{records=(await repository.removeSamples(text(batch,80))).map(cleanRecord);for(const id of dirty.keys())if(id.startsWith(batch+"-"))dirty.delete(id);status="saved";notify();return true;}
      catch{status="write-failed";notify();return false;}
    },
    result(id){return completed.has(id)?copy(completed.get(id)):null;},
    list(mode="score",{offset=0,limit=rules.pageSize,direction="desc"}={}){const rows=ordered(records,mode);if(direction==="asc")rows.reverse();return copy(rows.slice(offset,offset+limit));},
    get(id){const found=records.find(r=>r.id===id);return found?copy(found):null;},
    combinationRecords(race,job){const group=records.filter(r=>r.race.id===race&&r.characterClass.id===job);return {score:group.length?Math.max(...group.map(r=>r.score.total)):null,depth:group.length?Math.max(...group.map(r=>r.score.maxDepth)):null};},
    summary:()=>({...summary(),count:records.length}),storageStatus:()=>status};
}
