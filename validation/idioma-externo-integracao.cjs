"use strict";
const fs=require("fs"),path=require("path"),Module=require("module"),assert=require("assert/strict");
const root=path.resolve(__dirname,".."),file=path.join(__dirname,"harness.cjs");
async function main(){
  // Real entry point, without decoding unrelated images. No production code is
  // stubbed except scene readiness/drawing: this is a state/persistence test.
  let src=fs.readFileSync(file,"utf8");
  src=src.replace('for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {','for (const file of []) {')
    .replace('elements.get("start").dispatch("click");','run("gameplayArt.prepareScene=async()=>{};characterLoading.prepare=async()=>{};drawRoom=()=>{}");elements.get("start").dispatch("click");');
  const m=new Module(file,module);m.filename=file;m.paths=module.paths;m._compile(src,file);
  const h=await m.exports.setup(),run=h.run,el=id=>h.elements.get(id);
  run("stopGameClock();characterLoading.stop()");
  const state=()=>run('JSON.stringify({player,floor,runStats,runSeed,equipment:Object.fromEntries(Object.keys(rankingSlotLabels).map(slot=>[slot,inventoryView.getEquipped(slot)])),profile:titleProgress.getProfile()})');
  const before=state(),saved=h.profileStorage.getItem("chaos-crawl.personal-ranking"),profile=h.profileStorage.getItem("chaos-crawl.profile");
  for(const locale of ["en","es","ru","zh-CN","de","fr","pt-BR"]){
    el("language-test-select").value=locale;el("language-test-select").dispatch("change");
    assert.equal(run("gameLanguage.get()"),locale);assert.equal(el("menu-language").value,locale);
    assert.equal(state(),before);assert.equal(h.profileStorage.getItem("chaos-crawl.personal-ranking"),saved);assert.equal(h.profileStorage.getItem("chaos-crawl.profile"),profile);
    assert.equal(el("game").hidden,false);assert.equal(run("player.finished"),false);
  }
  run("player.health=0;finishRun();stopGameClock();showMenu()");
  el("open-ranking").dispatch("click");el("ranking-order-history").dispatch("click");
  el("ranking-list-panel").scrollTop=23;
  const records=run("personalRanking.exportText()"),current=el("ranking-list").children[0].dataset.recordId;
  for(const locale of ["fr","zh-CN","de","pt-BR"]){
    el("language-test-select").value=locale;el("language-test-select").dispatch("change");
    assert.equal(el("personal-ranking").getAttribute("lang"),locale);assert.equal(el("ranking-sort-history").getAttribute("aria-sort"),"descending");
    assert.equal(el("ranking-list").children[0].dataset.recordId,current);assert.equal(el("ranking-list-panel").scrollTop,23);assert.equal(run("personalRanking.exportText()"),records);
  }
  const images=[];function walk(node){if(node.tagName==="img"&&node.src)images.push(node.src);for(const child of node.children)walk(child);}walk(el("ranking-detail"));
  assert(images.includes("assets/short-sword.png"));for(const asset of images)assert(fs.existsSync(path.join(root,asset)));
  run("stopGameClock();characterLoading.stop()");
  const result={passed:true,realEntryPoint:true,liveRunUnchangedAcrossSevenLanguages:true,equipmentProfileAndRecordsUnchanged:true,openHistoryTranslatedWithoutReopening:true,selectionAndScrollPreserved:true,initialWeaponIcon:true,nativeBrowser:false};
  const out=path.join(root,"docs/ranking/amostra-testes-20261210");fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,"integration.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
