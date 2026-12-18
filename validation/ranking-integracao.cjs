"use strict";
const fs=require('fs'),path=require('path'),Module=require('module'),assert=require('assert/strict');
const file=path.join(__dirname,'harness.cjs'),src=fs.readFileSync(file,'utf8');
async function main(){
 const actual='for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {';
 const m=new Module(file,module);m.filename=file;m.paths=module.paths;
 m._compile(src.replace(actual,'for (const file of []) {').replace('elements.get("start").dispatch("click");','run("gameplayArt.prepareScene=async()=>{};characterLoading.prepare=async()=>{};drawRoom=()=>{}");elements.get("start").dispatch("click");'),file);
 const h=await m.exports.setup();const run=h.run,el=id=>h.elements.get(id);
 run('stopGameClock();characterLoading.stop();player.power=50.9;player.fireResistance=-10;runStats.maxDepth=3;runStats.enemyPoints=70;runStats.defeated=2;player.manaPearls=4;player.health=0;finishRun();stopGameClock()');
 assert.equal(run('personalRanking.list().length'),1);assert.equal(run('personalRanking.list()[0].score.total'),274);
 assert.equal(run('personalRanking.list()[0].mastery'),run('hasMastery(player)'));
 assert.equal(run('personalRanking.list()[0].stats.power'),50);assert.equal(run('personalRanking.list()[0].equipment[0].name'),'Espada de guarda reta');
 assert(el('end-records').children.some(node=>node.textContent.includes('Novo recorde')));
 const stored=run('personalRanking.exportText()');run('finishRun();stopGameClock()');assert.equal(run('personalRanking.exportText()'),stored,'repeated finish cannot save twice');
 // Record a second origin using its real stats, seven equipment destinations and six skills.
 h.races.forEach(r=>r.checked=r.value==='goblin');h.classes.forEach(c=>c.checked=c.value==='scholar');
 await run('startRun()');run('stopGameClock();characterLoading.stop()');
 const necklace=h.equipment.find(button=>button.dataset.equipment==='accessory');
 h.inventory.show();assert(run('inventoryView.addItem({...itemCatalog.find(item=>item.category==="ring"),level:8,rarity:"epic",extras:[{stat:"strength",value:2}],grantedAbility:"heal"})'));
 h.drag(h.bag.find(button=>button.children.length),necklace);
 run('player.health=0;finishRun();stopGameClock()');
 await run('personalRanking.flush()');assert.equal(run('personalRanking.list("history")[0].race.id'),'goblin');assert.equal(run('personalRanking.list("history")[0].skills.length'),6);
 assert(run('personalRanking.list("history")[0].equipment.some(item=>item.slot==="accessory"&&item.details.includes("Habilidade: Cura"))'));
 const beforeTest=run('personalRanking.exportText()');
 await run('startRun()');run('stopGameClock();characterLoading.stop();player.skillTestMode=true;player.health=0;finishRun();stopGameClock()');
 assert.equal(run('personalRanking.exportText()'),beforeTest);assert(el('end-records').children.some(node=>node.textContent.includes('fora do ranking')));
 run('showMenu()');el('open-ranking').dispatch('click');assert.equal(el('menu').hidden,true);assert.equal(el('personal-ranking').hidden,false);
 assert.equal(el('ranking-list').children.length,2);assert(el('ranking-detail').children.length>0);
 for(const order of ['depth','history','score']){el('ranking-order-'+order).dispatch('click');assert.equal(el('ranking-sort-'+order).attrs['aria-sort'],'descending');}
 el('ranking-list').children[1].dispatch('click');assert.equal(el('ranking-list').children[1].dataset.selected,'true');
 assert(!fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').includes('id="ranking-export"'));
 assert(!fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').includes('id="ranking-import"'));
 assert.equal(run('personalRanking.exportText()'),beforeTest,'browsing preserves records');
 h.window.dispatch('keydown',{code:'Escape',preventDefault(){}});assert.equal(el('personal-ranking').hidden,true);assert.equal(el('menu').hidden,false);
 // Every real origin combination must remain able to finish and snapshot.
 for(const race of h.races)for(const job of h.classes){
  h.races.forEach(r=>r.checked=r===race);h.classes.forEach(c=>c.checked=c===job);
  await run('startRun()');run('stopGameClock();characterLoading.stop();player.health=0;player.energy=0;finishRun();stopGameClock()');
  await run('personalRanking.flush()');assert.equal(run('personalRanking.result(runStats.rankingId).saved'),true,`${race.value}/${job.value}`);
 }
 assert.equal(run('personalRanking.summary().combinations'),100);
 run('stopGameClock();characterLoading.stop()');
 console.log(JSON.stringify({passed:true,realFinishAndScore:true,oncePerDeath:true,integerStats:true,buildAndGoblinAccessory:true,sixSkillSlots:true,testModeExcluded:true,tableSortDetailsBack:true,importExportUIRemoved:true,storedRecordsPreserved:true,originCombinationsEnded:100,nativeBrowser:false}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
