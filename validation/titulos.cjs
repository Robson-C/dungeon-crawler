const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const context = vm.createContext({ crypto: globalThis.crypto });
vm.runInContext(fs.readFileSync(path.join(__dirname,"..","character-rules.js"),"utf8"),context);
vm.runInContext(fs.readFileSync(path.join(__dirname,"..","titles.js"),"utf8"),context);
const api = vm.runInContext("({titleCatalog,titleScoreBands,titleBandForScore,getTitleDefinition,statsWithTitle,titleDamage,createTitleProgress,titleProfileKey})",context);
const plain = value => JSON.parse(JSON.stringify(value));
const approx = (actual,expected) => assert(Math.abs(actual-expected)<1e-9,`${actual} != ${expected}`);
function memoryStorage(initial=null) {
  let value=initial,writes=0;
  return {getItem:()=>value,setItem:(key,data)=>{assert.equal(key,api.titleProfileKey);value=data;writes++;},
    value:()=>value,writes:()=>writes};
}

assert.equal(api.titleCatalog.length,30);
assert.equal(new Set(api.titleCatalog.map(title=>title.id)).size,30);
for(const [group,count]of [["initial",5],["initial-family",5],["intermediate",10],["advanced",10]])assert.equal(api.titleCatalog.filter(title=>title.group===group).length,count);
assert.deepEqual(plain(api.titleCatalog.filter(title=>title.group==="initial").map(title=>title.id)),["braco-forte","tenaz","resoluto","erudito","reforcado"]);
assert.deepEqual(plain(api.titleCatalog.filter(title=>title.group==="initial-family").map(title=>title.id)),["quebra-ossos","caca-ratos","racha-cascos","dissolve-gosmas","exorcista"]);
assert(!api.titleCatalog.some(title=>title.group==="mission"||title.id.startsWith("missao-")));
assert(Object.isFrozen(api.titleCatalog));
for(const title of api.titleCatalog) {
  assert(title.name&&title.description&&Object.isFrozen(title.effects));
  assert(!/pontos|requisito|1000|3000/.test(title.description),"Effect text contains no unlock requirement");
  assert.equal(title.available,true);
  assert.equal(title.unlock.kind,"score");
}
for(const [score,band]of [[0,"initial"],[500,"initial"],[501,"initial-family"],[1000,"initial-family"],[1001,"intermediate"],[3000,"intermediate"],[3001,"advanced"],[Number.MAX_SAFE_INTEGER,"advanced"]])assert.equal(api.titleBandForScore(score).id,band);
for(const invalid of [-1,.5,NaN,Infinity,Number.MAX_SAFE_INTEGER+1,"1000",null])assert.equal(api.titleBandForScore(invalid),null);

let draws=0,awards=0;
for(const [group,score,count]of [["initial",0,5],["initial-family",501,5],["intermediate",1001,10],["advanced",3001,10]]) {
  const storage=memoryStorage(),progress=api.createTitleProgress({storage,random:()=>{draws++;return .999999;}});
  for(let index=0;index<count;index++) {
    const result=Object.freeze({total:score});const reward=progress.completeRun(result);
    assert.equal(reward.status,"unlocked");assert.equal(api.getTitleDefinition(reward.titleId).group,group);
    assert.equal(progress.getProfile().unlockedTitles.length,index+1);awards++;
    const previousDraws=draws,previousWrites=storage.writes();
    assert.equal(progress.completeRun(result),reward,"Repeated completion reuses its receipt");
    assert.equal(draws,previousDraws);assert.equal(storage.writes(),previousWrites);
  }
  assert.equal(progress.completeRun({total:score}).status,"exhausted");
  assert.equal(progress.getProfile().unlockedTitles.length,count,"No fallback into another score tier");
  assert(progress.listTitles().filter(title=>title.unlocked).every(title=>title.group===group));
  assert.equal(progress.listTitles().length,30);
}
// One equal interval per missing title in each new five-title band.
for(const [group,score]of [["initial",0],["initial-family",501]]) {
  const pool=api.titleCatalog.filter(title=>title.group===group);
  for(let index=0;index<5;index++) {
    const progress=api.createTitleProgress({storage:memoryStorage(),random:()=>(index+.5)/5});
    assert.equal(progress.completeRun({total:score}).titleId,pool[index].id);
  }
}
// Existing unlocks keep their stable IDs even when their score band changes.
const legacyIds=api.titleCatalog.slice(0,10).map(title=>title.id);
const legacyStorage=memoryStorage(JSON.stringify({version:1,unlockedTitles:legacyIds,selectedTitle:"exorcista",unlockedRaces:[],unlockedClasses:[]}));
const legacy=api.createTitleProgress({storage:legacyStorage});
assert.deepEqual(plain(legacy.getProfile().unlockedTitles),plain(legacyIds));assert.equal(legacy.getProfile().selectedTitle,"exorcista");
assert.equal(legacyStorage.writes(),0);assert(legacy.selectTitle("quebra-ossos"));
const storage=memoryStorage(),progress=api.createTitleProgress({storage,random:()=>0});
assert.equal(storage.writes(),0,"Loading/inspecting a profile never saves a run");
assert.equal(progress.selectTitle("quebra-ossos"),false,"A locked title cannot be selected");
assert.equal(progress.completeRun({total:501}).titleId,"quebra-ossos");
assert.equal(progress.getProfile().selectedTitle,null,"Unlocking does not select a title automatically");
assert(progress.selectTitle("quebra-ossos"));const savedBefore=storage.value();
assert.equal(storage.writes(),1,"Changing selection remains in memory until a run completes");
assert.equal(api.createTitleProgress({storage}).getProfile().selectedTitle,null,"Abandoning does not save the new selection");
assert.equal(storage.value(),savedBefore);
for(const id of ["missao-01","missao-11","missao-12","missing"]){assert.equal(api.getTitleDefinition(id),null);assert.equal(progress.selectTitle(id),false);}
progress.completeRun({total:501});
const reloaded=api.createTitleProgress({storage});assert.equal(reloaded.getProfile().selectedTitle,"quebra-ossos");
assert.deepEqual(plain(reloaded.getProfile().unlockedTitles),["quebra-ossos","caca-ratos"]);
assert.deepEqual(Object.keys(JSON.parse(storage.value())).sort(),["selectedTitle","unlockedClasses","unlockedRaces","unlockedTitles","version"]);
assert(Object.isFrozen(progress.getProfile().unlockedTitles));assert(progress.selectTitle(null));

const dirty=memoryStorage(JSON.stringify({version:1,unlockedTitles:["quebra-ossos","quebra-ossos","unknown","missao-01","missao-11","missao-12",7],selectedTitle:"unknown",
  unlockedRaces:["future-race","future-race",null],unlockedClasses:["future-class"]}));
const sanitized=api.createTitleProgress({storage:dirty,random:()=>0});
assert.deepEqual(plain(sanitized.getProfile()),{version:1,unlockedTitles:["quebra-ossos"],selectedTitle:null,unlockedRaces:["future-race"],unlockedClasses:["future-class"]});
sanitized.completeRun({total:1});assert.equal(JSON.parse(dirty.value()).unlockedRaces[0],"future-race");
const legacyData=JSON.stringify({version:1,unlockedTitles:["tenaz","reforcado"],selectedTitle:"tenaz",unlockedRaces:["future-race"],unlockedClasses:["future-class"]});
const missionRemovalStorage=memoryStorage(legacyData),missionRemovalProfile=api.createTitleProgress({storage:missionRemovalStorage});
assert.deepEqual(plain(missionRemovalProfile.getProfile()),JSON.parse(legacyData),"Removing mission reserves preserves existing score titles and selection in a version-1 profile");
assert.equal(missionRemovalStorage.writes(),0);assert.equal(missionRemovalStorage.value(),legacyData);
const future=memoryStorage('{"version":2,"unlockedTitles":["future"]}'),futureBefore=future.value();
const futureProgress=api.createTitleProgress({storage:future,random:()=>0});
assert.equal(futureProgress.completeRun({total:0}).saved,false);assert.equal(future.value(),futureBefore,"An unsupported future schema is never overwritten");
const corrupt=memoryStorage("{invalid");const corruptProgress=api.createTitleProgress({storage:corrupt,random:()=>0});
assert.equal(corruptProgress.getProfile().unlockedTitles.length,0);assert.equal(corruptProgress.completeRun({total:0}).saved,false);
assert.equal(corrupt.value(),"{invalid","Unreadable storage is preserved for recovery");
const denied=api.createTitleProgress({storage:{getItem(){throw Error("blocked");},setItem(){throw Error("blocked");}},random:()=>0});
assert.equal(denied.completeRun({total:0}).saved,false);assert.equal(denied.getProfile().unlockedTitles.length,1,"Storage failure cannot crash a completed run");
const quota=api.createTitleProgress({storage:{getItem:()=>null,setItem(){throw Error("quota");}},random:()=>0});
const failedResult={total:0},failedReceipt=quota.completeRun(failedResult);
assert.equal(failedReceipt.saved,false);assert.equal(quota.storageStatus(),"write-failed");assert.equal(quota.completeRun(failedResult),failedReceipt);
const noStorage=api.createTitleProgress({storage:null,random:()=>0});assert.equal(noStorage.completeRun({total:0}).saved,false);
assert.equal(noStorage.completeRun({total:-1}).status,"invalid-score");

const base={health:100,maxHealth:100,energy:100,maxEnergy:100,armor:10,strength:10,stamina:10,willpower:10,intellect:10,
  fireResistance:0,iceResistance:0,poisonResistance:0,lightningResistance:0};
const baseBefore=JSON.stringify(base);let statChecks=0;
for(const title of api.titleCatalog) {
  const hero=api.statsWithTitle(base,title.id),mods=title.effects.stats??{};
  for(const stat of ["armor","strength","stamina","willpower","intellect","fireResistance","iceResistance","poisonResistance","lightningResistance"]) {
    assert.equal(hero[stat],base[stat]+(mods[stat]??0));statChecks++;
  }
  const vigor = mods.stamina ?? 0;
  assert.equal(hero.maxHealth,100+(mods.maxHealth??0)+vigor*(vigor>0?5:10));assert.equal(hero.health,hero.maxHealth);
  assert.equal(hero.maxEnergy,100+(mods.maxEnergy??0)+(mods.willpower??0)*(mods.willpower>0?5:10));assert.equal(hero.energy,hero.maxEnergy);
  assert.equal(JSON.stringify(base),baseBefore,"Stat calculation cannot modify the base or prior hero");
}
approx(api.titleDamage({titleId:"quebra-ossos"},{type:"skeleton"},7.5,{kind:"physical"}),9.75);
approx(api.titleDamage({titleId:"quebra-ossos"},{type:"skeleton-helmet",family:"skeleton"},7.5,{kind:"magic"}),9.75);
assert.equal(api.titleDamage({titleId:"quebra-ossos"},{type:"rat"},7.5),7.5);
for(const [id,element]of [["piromante","fire"],["glacial","ice"],["toxicologista","poison"],["condutor","lightning"]]) {
  approx(api.titleDamage({titleId:id},{type:"rat"},7.5,{element}),9);
  assert.equal(api.titleDamage({titleId:id},{type:"rat"},7.5,{kind:"physical"}),7.5);
}
approx(api.titleDamage({titleId:"duelista"},{type:"rat"},7.5,{kind:"physical"}),8.625);
assert.equal(api.titleDamage({titleId:"duelista"},{type:"rat"},7.5,{kind:"magic"}),7.5);
approx(api.titleDamage({titleId:"devastador"},{type:"rat"},7.5,{kind:"magic"}),8.25);
for(const title of api.titleCatalog)assert.equal(api.titleDamage({titleId:title.id},{type:"skeleton"},0,{element:"fire"}),0);
assert.equal(api.titleDamage({titleId:"unknown"},{type:"rat"},7.5),7.5);
console.log(JSON.stringify({result:"passed",catalog:30,scoreTitles:30,missionSlots:0,awards,draws,statChecks,
  cases:"Exact score bands, equal missing-only draws, exhaustion/no fallback, immutable catalog/profile, once-only finalization, completed-only saves, reload/selection, dirty/future/corrupt/denied/quota storage, future unlock fields, flat stats/resources and fractional damage modifiers"},null,2));
