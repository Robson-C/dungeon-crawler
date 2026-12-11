"use strict";
// Browser-only fixture on a separate DB; production never loads this file.
const characterResolution={preview:id=>characterResolutionData.characters[id]?.static};
const fixtureRepository=createRankingStore({name:"chaos-crawl.validation.ranking-preview"});
const personalRanking=createPersonalRanking({repository:fixtureRepository,initialSamples:createRankingDevelopmentSamples()});
const rankingView=createRankingView(personalRanking);
document.getElementById("run-storage-test").addEventListener("click",async()=>{
  const output=document.getElementById("storage-test-output"),button=document.getElementById("run-storage-test");button.disabled=true;
  output.textContent="Executando…";const name="chaos-crawl.validation.cap-"+Date.now();
  const repository=createRankingStore({name}),model=createPersonalRanking({repository});
  const assert=(value,message)=>{if(!value)throw Error(message);};
  try{
    const started=performance.now();await model.ready;assert(model.storageStatus()==="ready","DB open");
    const tiesName=name+"-ties",tiesRepository=createRankingStore({name:tiesName});
    const ties=createPersonalRanking({repository:tiesRepository});await ties.ready;
    ties.record(rankingFixtureRecord("z-first",{date:1}));ties.record(rankingFixtureRecord("a-second",{date:1}));await ties.flush();
    const tiesReloadRepository=createRankingStore({name:tiesName}),tiesReload=createPersonalRanking({repository:tiesReloadRepository});await tiesReload.ready;
    assert(tiesReload.list("score")[0].id==="z-first"&&tiesReload.list("history")[0].id==="a-second","stable ties after reload");
    assert(!tiesReload.exportText().includes("__rankingOrder"),"storage metadata is private");
    tiesRepository.close();tiesReloadRepository.close();
    const records=Array.from({length:5000},(_,i)=>rankingFixtureRecord("cap-"+i,{date:i,points:i===0?999999:3000+i,full:false}));
    model.importText(JSON.stringify({kind:personalRankingRules.kind,version:1,records}));await model.flush();
    assert(model.storageStatus()==="saved","5000 commit");
    model.record(rankingFixtureRecord("cap-new",{date:7000,points:9999,full:false}));await model.flush();
    assert(model.summary().count===5000&&model.get("cap-0")&&!model.get("cap-1"),"retention");
    const freshRepository=createRankingStore({name}),fresh=createPersonalRanking({repository:freshRepository});await fresh.ready;
    assert(fresh.summary().count===5000&&fresh.get("cap-new"),"reload");
    const db=await new Promise((resolve,reject)=>{const r=indexedDB.open(name);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
    const indexes=[...db.transaction("runs").objectStore("runs").indexNames];db.close();assert(["score","depth","date"].every(k=>indexes.includes(k)),"indexes");
    const left=createPersonalRanking({repository:createRankingStore({name})}),right=createPersonalRanking({repository:createRankingStore({name})});await Promise.all([left.ready,right.ready]);
    left.record(rankingFixtureRecord("concurrent-left",{date:9000,points:10000,full:false}));right.record(rankingFixtureRecord("concurrent-right",{date:9001,points:10001,full:false}));await Promise.all([left.flush(),right.flush()]);
    const check=createPersonalRanking({repository:createRankingStore({name})});await check.ready;assert(check.get("concurrent-left")&&check.get("concurrent-right")&&check.summary().count===5000,"concurrent writes");
    output.textContent=JSON.stringify({passed:true,nativeIndexedDB:true,records:5000,inserted:5003,reload:true,indexes,concurrentWrites:true,stableTiesAfterReload:true,privateMetadata:true,elapsedMs:Math.floor(performance.now()-started),jsonBytes:new Blob([check.exportText()]).size});
    freshRepository.close();
  }catch(error){output.textContent="FAIL: "+error.message;}
  finally{repository.close();button.disabled=false;}
});
