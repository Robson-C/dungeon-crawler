"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {setup} = require("./catalogo-idiomas.cjs");
const root = path.resolve(__dirname, "..");

// Exercise the same receipts and language events as a real death, on a disposable profile.
async function main() {
  const h = await setup();
  const {run, elements, inventory, profileStorage, raster} = h;
  const el = id => elements.get(id);
  const label = id => el(id).textContent;
  const records = () => el("end-records").children.map(row=>row.textContent);
  inventory.close();
  run('stopGameClock();characterLoading.stop();Object.assign(player,{race:"draconic",characterClass:"berserker",titleId:"quebra-ossos",level:14,manaPearls:70,health:0});Object.assign(runStats,{maxDepth:24,defeated:39,enemyPoints:3450});finishRun();stopGameClock()');
  await run("personalRanking.flush()");
  assert(!el("end").hidden);
  assert.equal(label("end-origin"), "Dragão · Berserker");
  assert.equal(label("end-equipped-title"), "Quebra-ossos");
  assert.equal(label("end-level"), "Nível 14");
  assert.equal(label("end-score"), "5.820");
  assert.equal(label("end-floor-score"), "2.300");
  assert.equal(label("end-enemy-score"), "3.450");
  assert.equal(label("end-sale-score"), "70");
  assert.equal(records().length, 1);
  assert.match(records()[0], /pontos e andar/);
  assert.equal(el("end-hero").dataset.appearance, "draconic-berserker");
  const before = () => [run("personalRanking.exportText()"), profileStorage.getItem("chaos-crawl.profile"),
    run("JSON.stringify([runStats.result,runStats.titleReward,player.titleId])")];
  const saved = before();
  const headerSet = new Set();
  const titles = run("titleCatalog.map(t=>t.id)");
  const locales = run("creationLanguages");
  for (const locale of locales) {
    run("gameLanguage.set("+JSON.stringify(locale)+")");
    assert.equal(el("end").getAttribute("lang"),locale);
    assert.equal(label("end-score"),new Intl.NumberFormat(locale).format(5820));
    assert.equal(label("end-origin"),run('rankingContentLocales[creationText.locale()].race.draconic + " · " + rankingContentLocales[creationText.locale()].class.berserker'));
    headerSet.add(label("end-title"));
    for (const id of ["end-level","end-title","end-total-label","end-origin","end-equipped-title","end-depth-label","end-defeated-label","end-floor-label","end-enemy-label","end-sale-label","back-menu","reset"]) {
      assert(label(id) && !label(id).includes("undefined"), id);
    }
    for (const id of titles) {
      run('titleView.showReward({status:"unlocked",saved:true,titleId:'+JSON.stringify(id)+'})');
      const expected = run("creationText.title(getTitleDefinition("+JSON.stringify(id)+"))");
      assert.equal(label("end-title-name"),expected.name);
      assert.equal(label("end-title-effect"),expected.description);
      assert(!el("end-title-name").hidden);
    }
    run('titleView.showReward({status:"exhausted",saved:false})');
    assert(el("end-title-name").hidden && !label("end-title-name"));
    assert(!el("end-title-save").hidden && label("end-title-save"));
    assert(label("end-title-label") && label("end-title-effect"));
    run('endScreen.records({saved:true})');
    assert(el("end-records").hidden && !records().length);
    run('endScreen.records({excluded:true})');
    assert.equal(records().length,1);
    run('endScreen.records({newScore:true,newDepth:true,newCombinationScore:true,newCombinationDepth:true,saved:true})');
    assert.equal(records().length,1);
    run('endScreen.records({newScore:true,newCombinationScore:true,newCombinationDepth:true,saved:false})');
    assert.equal(records().length,3);
    assert(records().every(Boolean));
    run('endScreen.records({newCombinationScore:true,newCombinationDepth:true,pending:true})');
    assert.equal(records().length,2);
    run('endScreen.records({newDepth:true,saved:true});titleView.showReward(runStats.titleReward)');
    assert(el("end-title-save").hidden && !label("end-title-save"));
  }
  assert.equal(headerSet.size,7);
  assert.deepEqual(before(),saved);
  el("reset").dispatch("click");await run("startRunPending");
  assert(el("end").hidden && !run("player.finished"));
  assert.equal(run("calculateRunScore().total"),0);
  run('stopGameClock();characterLoading.stop();player.skillTestMode=true;player.titleId=null;finishRun();stopGameClock()');
  assert.equal(label("end-equipped-title"),run('rankingLocales[creationText.locale()].noTitle'));
  assert.equal(label("end-score"),"0");
  assert.equal(run("personalRanking.exportText()"), saved[0]);
  assert.equal(records().length,1);
  el("back-menu").dispatch("click");
  assert(el("end").hidden && !el("menu").hidden);
  // Check the actual source frame, including non-standard silhouettes.
  let count = 0;
  for (const race of h.races) for (const job of h.classes) {
    const id = race.value+"-"+job.value;
    const file = run("characterResolution.preview("+JSON.stringify(id)+")");
    assert(file && fs.existsSync(path.join(root,file)), id);
    const image = await raster.loadImage(path.join(root,file));
    const w = image.width/2, height = image.height;
    assert.equal(w/height,10/9);
    const ctx = raster.createCanvas(w,height).getContext("2d");
    ctx.drawImage(image,-w,0);
    const pixels = ctx.getImageData(0,0,w,height).data;
    let top=height, bottom=0;
    for(let i=3;i<pixels.length;i+=4) if(pixels[i]>96){
      const y=Math.floor(i/4/w);
      top=Math.min(y,top);bottom=Math.max(y,bottom);
    }
    assert(top<bottom && .082 + .584*top/height > .104 && .082 + .584*bottom/height < .655,id);
    count++;
  }
  assert.equal(count,100);
  console.log(JSON.stringify({passed:true,locales:headerSet.size,rewards:titles.length*locales.length,heroFrames:count,nativeBrowser:false}));
}
main().catch(e=>{console.error(e);process.exitCode=1});
