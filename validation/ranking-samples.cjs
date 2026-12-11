"use strict";
const fs=require("fs"),path=require("path"),vm=require("vm"),assert=require("assert/strict");
if(!process.argv[2])throw Error("Pass the test-only fake-indexeddb package directory");
const {IDBFactory}=require(path.resolve(process.argv[2]));
const root=path.resolve(__dirname,".."),factory=new IDBFactory();
const c=vm.createContext({console,indexedDB:factory,setTimeout,clearTimeout,structuredClone,crypto:require("crypto").webcrypto});
for(const file of ["titles.js","character-rules.js","abilities.js","items.js","ranking-store.js","ranking.js","ranking-samples.js","validation/ranking-fixture.js"])
  vm.runInContext(fs.readFileSync(path.join(root,file),"utf8"),c,{filename:file});
const run=s=>vm.runInContext(s,c),opened=[];
function model(name){c.dbName=name;const repository=run("createRankingStore({name:dbName})");opened.push(repository);c.repository=repository;return run("createPersonalRanking({repository,initialSamples:createRankingDevelopmentSamples()})");}
async function main(){
  // Upgrade the previous version rather than creating only a fresh database.
  const old=await new Promise((resolve,reject)=>{const r=factory.open("upgrade",1);r.onupgradeneeded=()=>{const s=r.result.createObjectStore("runs",{keyPath:"id"});s.createIndex("date","endedAt");s.createIndex("score","score.total");s.createIndex("depth","score.maxDepth");};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
  c.real=run('rankingFixtureRecord("real-kept",{points:9900})');
  await new Promise((resolve,reject)=>{const tx=old.transaction("runs","readwrite");tx.objectStore("runs").put(c.real);tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error);});old.close();
  const game=model("upgrade");await game.ready;assert.equal(game.storageStatus(),"ready");assert.equal(game.summary().count,16);assert(game.get("real-kept"));
  const sample=run("createRankingDevelopmentSamples()"),batch=sample.batch;
  assert.equal(sample.entries.length,15);assert.equal(new Set(sample.entries.map(row=>row.id)).size,15);
  for(const record of sample.entries){assert(game.get(record.id));assert.equal(record.stats.maxHealth===0,record.race.id==="ghost");assert(record.equipment.some(item=>item.details.length>2));for(const item of record.equipment)assert(item.level>=1&&item.details.length<=16);}
  assert(sample.entries.some(row=>row.equipment.length===7));assert(sample.entries.some(row=>row.skills.length===6));
  const reload=model("upgrade");await reload.ready;assert.equal(reload.summary().count,16);
  const competing=await Promise.all([model("race").ready,model("race").ready]);const concurrent=model("race");await concurrent.ready;assert.equal(concurrent.summary().count,15);
  assert(await game.removeSamples(batch));assert.equal(game.summary().count,1);assert(game.get("real-kept"));
  const afterRemoval=model("upgrade");await afterRemoval.ready;assert.equal(afterRemoval.summary().count,1,"tombstone prevents reinsertion");
  const failed=run('createPersonalRanking({repository:{load:async()=>[real],seedOnce:async()=>{throw Error("quota")}},initialSamples:createRankingDevelopmentSamples()})');
  await failed.ready;assert(failed.get("real-kept"));assert.equal(failed.storageStatus(),"write-failed");
  run("rankingDevelopmentSamples.enabled=false");assert.equal(run("createRankingDevelopmentSamples()"),null);
  const html=fs.readFileSync(path.join(root,"index.html"),"utf8"),code=fs.readFileSync(path.join(root,"game.js"),"utf8");
  assert(html.includes('src="ranking-samples.js"'));assert(html.includes('src="ranking-portraits.js"'));assert(code.includes('createPersonalRanking({initialSamples:createRankingDevelopmentSamples()})'));
  for(const repository of opened)repository.close();
  const result={passed:true,samples:15,defaultEntryPoint:true,version1To2Upgrade:true,realRecordPreserved:true,reloadWithoutDuplication:true,concurrentSeedWithoutDuplication:true,removalOnlyBatch:true,tombstonePreventsReinsertion:true,seedQuotaKeepsRealHistory:true,disabledMode:true,extraEquipmentAndSkillSlots:true,nativeBrowser:false};
  fs.writeFileSync(path.join(root,"docs/ranking/amostra-testes-20261210/samples-validation.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1});
