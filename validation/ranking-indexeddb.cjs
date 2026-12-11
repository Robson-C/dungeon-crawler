"use strict";
// Isolated IndexedDB API implementation, not a browser or a production dependency.
// Pass the test-only fake-indexeddb package directory as the first argument.
const fs=require("fs"),path=require("path"),vm=require("vm"),assert=require("assert/strict");
if(!process.argv[2])throw Error("Pass the test-only fake-indexeddb package directory");
const {IDBFactory}=require(path.resolve(process.argv[2]));
const root=path.resolve(__dirname,".."),factory=new IDBFactory();
const context=vm.createContext({console,crypto:require("crypto").webcrypto,indexedDB:factory,setTimeout,clearTimeout,structuredClone});
for(const file of ["titles.js","character-rules.js","abilities.js","items.js","ranking-store.js","ranking.js","validation/ranking-fixture.js"])
  vm.runInContext(fs.readFileSync(path.join(root,file),"utf8"),context,{filename:file});
const run=source=>vm.runInContext(source,context);
function model(name){context.dbName=name;const repository=run("createRankingStore({name:dbName})");context.testRepository=repository;return {repository,model:run("createPersonalRanking({repository:testRepository})")};}
function entry(id,options={}){context.fixtureArgs={id,options};return run("rankingFixtureRecord(fixtureArgs.id,fixtureArgs.options)");}
async function main(){
  const started=performance.now(),ties=model("ties");await ties.model.ready;
  ties.model.record(entry("z-first",{date:1}));ties.model.record(entry("a-second",{date:1}));await ties.model.flush();
  const tiesReload=model("ties");await tiesReload.model.ready;
  assert.equal(tiesReload.model.list("score")[0].id,"z-first");assert.equal(tiesReload.model.list("history")[0].id,"a-second");
  assert(!tiesReload.model.exportText().includes("__rankingOrder"));
  const before=tiesReload.model.exportText();
  await assert.rejects(tiesReload.repository.commit([entry("abort-first"),{...entry("z-first",{date:1}),level:99}],rows=>rows));
  const afterAbort=model("ties");await afterAbort.model.ready;assert.equal(afterAbort.model.exportText(),before);
  const cap=model("cap");await cap.model.ready;
  const records=Array.from({length:5000},(_,i)=>entry("cap-"+i,{date:i,points:i===0?999999:3000+i,full:false}));
  cap.model.importText(JSON.stringify({kind:"chaos-crawl.personal-ranking",version:1,records}));await cap.model.flush();
  cap.model.record(entry("new-cap",{date:7000,points:9999,full:false}));await cap.model.flush();
  const left=model("cap"),right=model("cap");await Promise.all([left.model.ready,right.model.ready]);
  left.model.record(entry("concurrent-left",{date:8000,points:10000,full:false}));right.model.record(entry("concurrent-right",{date:8001,points:10001,full:false}));await Promise.all([left.model.flush(),right.model.flush()]);
  const capReload=model("cap");await capReload.model.ready;
  assert.equal(capReload.model.summary().count,5000);assert(capReload.model.get("cap-0"));assert.equal(capReload.model.get("cap-1"),null);
  assert(capReload.model.get("concurrent-left")&&capReload.model.get("concurrent-right"));
  const denied=run("createRankingStore({factory:null})");await assert.rejects(denied.load());
  context.silentFactory={open:()=>({})};const timed=run("createRankingStore({factory:silentFactory,timeout:10})");await assert.rejects(timed.load(),/timeout/);
  context.blockedFactory={open:()=>{const request={};queueMicrotask(()=>request.onblocked());return request;}};
  const blocked=run("createRankingStore({factory:blockedFactory,timeout:100})");await assert.rejects(blocked.load(),/blocked/);
  ties.repository.close();await assert.rejects(ties.repository.load(),/closed/);
  for(const db of [tiesReload,afterAbort,cap,left,right,capReload])db.repository.close();
  const result={passed:true,engine:"fake-indexeddb",records:5000,inserted:5003,asyncTransactionCommit:true,stableTiesAfterReload:true,privateMetadata:true,atomicRollback:true,concurrentWrites:true,protectedRecords:true,unavailableBlockedTimeoutAndClosed:true,elapsedMs:Math.floor(performance.now()-started),nativeBrowser:false};
  fs.writeFileSync(path.join(root,"docs/ranking/indexeddb-5000-20261210/indexeddb-api.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1});
