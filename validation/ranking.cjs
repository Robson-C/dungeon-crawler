"use strict";
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
function memoryRepository(rows=[]){let data=structuredClone(rows),writes=0;return {load:async()=>structuredClone(data),commit:async(entries,retain)=>{writes++;const all=new Map(data.map(r=>[r.id,r]));for(const r of entries)all.set(r.id,structuredClone(r));data=retain([...all.values()]);return structuredClone(data);},get writes(){return writes;}};}
function setup(repository=memoryRepository()){
 const c=vm.createContext({console,crypto:require('crypto').webcrypto,repository});
 for(const f of ['titles.js','character-rules.js','abilities.js','items.js','ranking.js','validation/ranking-fixture.js'])vm.runInContext(fs.readFileSync(require('path').join(__dirname,'..',f),'utf8'),c);
 return {model:vm.runInContext('createPersonalRanking({repository})',c),fixture:(id,options={})=>{c.args={id,options};return vm.runInContext('rankingFixtureRecord(args.id,args.options)',c);},c};
}
async function main(){
 const repository=memoryRepository(),h=setup(repository),a=h.model,r=h.fixture;
 await a.ready;assert.equal(a.storageStatus(),'ready');
 const one=r('first');const result=a.record(one);assert(result.pending&&!result.saved);one.stats.strength=999;assert.equal(a.get('first').stats.strength,28);
 a.record(r('first'));await a.flush();assert.equal(repository.writes,1);assert(a.result('first').saved&&!a.result('first').pending);
 const reload=setup(repository);await reload.model.ready;assert.equal(reload.model.get('first').stats.strength,28);
 const before=a.exportText();a.record({...r('test'),testMode:true});assert.equal(a.exportText(),before);
 for(const [id,options] of [['points',{points:8000,depth:10,date:5}],['depth',{points:6000,depth:30,date:2}],['newest',{points:3000,depth:2,date:10}]])a.record(r(id,options));
 await a.flush();assert.equal(a.list('score')[0].id,'points');assert.equal(a.list('depth')[0].id,'depth');assert.equal(a.list('history')[0].id,'newest');assert.equal(a.list('score',{direction:'asc'})[0].id,'newest');
 const cap=setup();await cap.model.ready;
 const entries=Array.from({length:5000},(_,i)=>cap.fixture('run-'+i,{points:i===0?999999:3000+i,date:i,full:false}));
 cap.model.importText(JSON.stringify({kind:'chaos-crawl.personal-ranking',version:1,records:entries}));await cap.model.flush();
 cap.model.record(cap.fixture('new-one',{date:6000,points:10000,full:false}));cap.model.record(cap.fixture('new-two',{date:6001,points:10001,full:false}));await cap.model.flush();
 assert.equal(cap.model.summary().count,5000);assert(cap.model.get('run-0'));assert.equal(cap.model.get('run-1'),null);assert(cap.model.get('new-two'));assert.equal(cap.model.list('history',{offset:4995}).length,5);
 const failed=setup({load:async()=>[],commit:async()=>{throw Error('QuotaExceededError')}});await failed.model.ready;failed.model.record(failed.fixture('quota'));await failed.model.flush();assert(!failed.model.result('quota').saved&&!failed.model.result('quota').pending);assert.equal(failed.model.storageStatus(),'write-failed');assert(failed.model.get('quota'));
 const denied=setup({load:async()=>{throw Error('denied')},commit:async()=>{throw Error('must not write')}});denied.model.record(denied.fixture('early'));await denied.model.flush();assert.equal(denied.model.storageStatus(),'unavailable');assert(!denied.model.result('early').pending);
 const corrupt=JSON.parse(a.exportText());corrupt.records[0].stats.power=1.5;assert.throws(()=>a.importText(JSON.stringify(corrupt)));assert.equal(a.summary().count,4);
 const snap=a.exportText();assert.throws(()=>a.importText(JSON.stringify({...JSON.parse(snap),records:[{...JSON.parse(snap).records[0],level:99}]})),/identificador/);assert.equal(a.exportText(),snap);
 const partiallyValid={...JSON.parse(snap),records:[r('must-not-leak'),{...JSON.parse(snap).records[0],level:99}]};
 assert.throws(()=>a.importText(JSON.stringify(partiallyValid)),/identificador/);
 a.record(r('after-rejected-import'));await a.flush();const persisted=setup(repository);await persisted.model.ready;
 assert.equal(persisted.model.get('must-not-leak'),null,'rejected input must not leak into the next commit');
 console.log(JSON.stringify({passed:true,asyncCommit:true,reload:true,oncePerId:true,immutableSnapshot:true,testExcluded:true,sortAndPagination:true,maxRecords:5000,recordsInserted:5002,recordRetention:true,quotaAndDenied:true,invalidAtomic:true,nativeIndexedDB:'separate browser test'}));
}
main().catch(e=>{console.error(e);process.exitCode=1});
