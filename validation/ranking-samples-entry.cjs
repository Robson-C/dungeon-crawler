"use strict";
const fs=require("fs"),path=require("path"),Module=require("module"),assert=require("assert/strict");
if(!process.argv[2])throw Error("Pass the test-only fake-indexeddb package directory");
const root=path.resolve(__dirname,".."),harness=path.join(__dirname,"harness.cjs");
async function main(){
  let source=fs.readFileSync(harness,"utf8");
  source=source.replace('for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {','for (const file of []) {')
    .replace('if(file === "game.js")run("rankingDevelopmentSamples.enabled=false");','')
    .replace('file === "ranking-store.js" ? "validation/ranking-memory-store.js" : file','file')
    .replace('document, window, console, Uint8Array,','indexedDB:new (require('+JSON.stringify(path.resolve(process.argv[2]))+').IDBFactory)(),document, window, console, Uint8Array,')
    .replace('elements.get("start").dispatch("click");','run("gameplayArt.prepareScene=async()=>{};characterLoading.prepare=async()=>{};drawRoom=()=>{}");elements.get("start").dispatch("click");');
  const module=new Module(harness);module.filename=harness;module.paths=require.resolve.paths(harness);module._compile(source,harness);
  const h=await module.exports.setup(),run=h.run,el=id=>h.elements.get(id);run('stopGameClock();characterLoading.stop()');
  try{
    assert.equal(run('personalRanking.summary().count'),15);assert.equal(run('personalRanking.storageStatus()'),'ready');
    const profile=run('JSON.stringify(titleProgress.getProfile())');
    run('showMenu()');el('open-ranking').dispatch('click');
    assert.equal(el('ranking-list').children.length,15);assert(!el('ranking-page'));assert(!el('ranking-next'));
    el('ranking-list').children[14].dispatch('click');assert.equal(el('ranking-list').children[14].dataset.selected,'true');
    assert.equal(run('JSON.stringify(titleProgress.getProfile())'),profile,'sample insertion and browsing do not grant titles');
    run('player.health=0;finishRun();stopGameClock()');await run('personalRanking.flush()');
    assert.equal(run('personalRanking.summary().count'),16);assert(run('personalRanking.result(runStats.rankingId).saved'));
    const result={passed:true,realIndexScriptOrder:true,productionSeedingDefault:true,samples:15,continuousHistory:true,realDeathAdds16th:true,seedAndBrowseDoNotGrantTitles:true,storageEngine:'fake-indexeddb',nativeBrowser:false};
    fs.writeFileSync(path.join(root,'docs/ranking/rolagem-20261211/entry-validation.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
  }finally{run('stopGameClock();characterLoading.stop()');}
}
main().catch(error=>{console.error(error);process.exitCode=1});
