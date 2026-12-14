"use strict";
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
// Reuse the existing no-decode production entry fixture, not a second game model.
const {setup}=require('./catalogo-idiomas.cjs');
async function main(){
 const h=await setup(),{run,elements,races,classes}=h,el=id=>elements.get(id);
 h.inventory.close();run('stopGameClock();characterLoading.stop();showMenu()');el('play').dispatch('click');h.backgroundClock.flushFrame(h.backgroundClock.now()+1500);
 assert.equal(el('character-create').hidden,false);
 const slots=Array.from(el('title-slots').children),buttons=slots.filter(b=>b.dataset.titleId),vacant=slots.slice(30);
 assert.equal(slots.length,35);assert.equal(vacant.length,5);assert.equal(buttons.length,30);assert(buttons.some(b=>b.disabled));
 assert.deepEqual(slots.slice(28,30).map(b=>b.dataset.titleId),['sobrevivente','equilibrado']);
 const locked=buttons.find(b=>b.disabled);locked.dispatch('pointerenter');assert(el('title-tooltip').hidden);assert.equal(locked.textContent,'');
 run('for(const score of [0,501,1001,3001])for(let i=0;i<10;i++)titleProgress.completeRun(Object.freeze({total:score})); titleProgress.selectTitle("sobrevivente")');
 races.forEach(o=>o.checked=o.value==='snowman');classes.forEach(o=>o.checked=o.value==='accumulator');run('updateCharacter()');
 const sourceSnapshot=()=>run('JSON.stringify({race:characterSelection().race.value,job:characterSelection().characterClass.value,selected:titleProgress.getProfile().selectedTitle,stats:initialCharacterStats("snowman","accumulator",titleProgress.getProfile().selectedTitle),profile:titleProgress.getProfile(),player,floor,runStats})');
 const before=sourceSnapshot(),profile=h.profileStorage.getItem('chaos-crawl.profile'),image=el('preview').style.backgroundImage,rows=[];
 run('globalThis.savedCreationRandom=Math.random;Math.random=()=>{throw Error("Translation must not roll anything")};');
 for(const locale of ['pt-BR','en','es','ru','zh-CN','de','fr']){
  run(`gameLanguage.set(${JSON.stringify(locale)})`);assert.equal(sourceSnapshot(),before);assert.equal(h.profileStorage.getItem('chaos-crawl.profile'),profile);assert.equal(el('preview').style.backgroundImage,image);
  assert.equal(el('character-create').getAttribute('lang'),locale);assert.equal(el('character-loading').getAttribute('lang'),locale);
  assert.equal(el('character-title').textContent,run('creationText.text("title")'));assert.equal(el('creation-label-health').textContent,run('creationText.text("health")'));assert(!el('creation-label-health').textContent.includes('máxima'));
  assert.equal(el('race-current').textContent,run(`rankingContentLocales[${JSON.stringify(locale)}].race.snowman`));assert.equal(el('class-current').textContent,run(`rankingContentLocales[${JSON.stringify(locale)}].class.accumulator`));
  assert.equal(el('start').textContent,run('creationText.text("start")'));assert.equal(el('creation-test-label').textContent,run('creationText.text("test")'));
  for(const [id,key]of [['hero-random','heroRandom'],['race-previous','racePrevious'],['class-random','classRandom']])assert.equal(el(id).getAttribute('aria-label'),run(`creationText.text(${JSON.stringify(key)})`));
  assert.equal(el('creation-resistance-title').textContent,run('creationText.text("resistanceHeading")'));
  for(const slot of vacant){
   assert(slot.disabled&&!slot.dataset.titleId);assert.equal(slot.dataset.state,'vacant');
   const label=run('creationText.text("vacantTitle")');assert.equal(slot.textContent,label);
   if(locale==='pt-BR')assert.equal(label,'Livre');
   slot.dispatch('pointerenter');assert.equal(el('title-tooltip').textContent,label);
   slot.dispatch('pointerleave');assert(el('title-tooltip').hidden);
   slot.dispatch('click');assert.equal(sourceSnapshot(),before);assert.equal(h.profileStorage.getItem('chaos-crawl.profile'),profile);
  }
  const selected=buttons.find(b=>b.dataset.titleId==='sobrevivente');assert.equal(selected.getAttribute('aria-pressed'),'true');selected.dispatch('focus');assert.equal(el('title-tooltip').textContent,run('creationText.title(getTitleDefinition("sobrevivente")).description'));assert.equal(el('title-tooltip').getAttribute('lang'),locale);
  const titles=run('titleCatalog.map(t=>({id:t.id,...creationText.title(t)}))');assert.equal(titles.length,30);assert(titles.every(t=>t.name&&t.description&&!/undefined/.test(t.description)));
  const origins=run('Object.entries(raceDefinitions).map(([id,d])=>({id,...creationText.origin("race",id,d)})).concat(Object.entries(classDefinitions).map(([id,d])=>({id,...creationText.origin("class",id,d)})))');assert.equal(origins.length,20);assert(origins.every(o=>o.name&&o.description));
  const custom=run('creationText.title({id:"tenaz",name:"Novo nome",description:"+7 Vigor.",effects:{stats:{stamina:7}}})');assert(custom.description.includes('7'));if(locale==='pt-BR')assert.equal(custom.name,'Novo nome');
  rows.push({locale,heading:el('character-title').textContent,attributes:11,titles:titles.length,origins:origins.length,loadError:el('character-loading-error').textContent});
 }
 assert.equal(run('creationText.missing().length'),0);run('Math.random=savedCreationRandom');
 // The same title toggles off and back on, retaining its stable ID.
 const selected=buttons.find(b=>b.dataset.titleId==='sobrevivente');selected.dispatch('click');assert.equal(run('titleProgress.getProfile().selectedTitle'),null);selected.dispatch('click');assert.equal(run('titleProgress.getProfile().selectedTitle'),'sobrevivente');
 const startRace=run('characterSelection().race.value');el('race-next').dispatch('click');assert.notEqual(run('characterSelection().race.value'),startRace);el('race-previous').dispatch('click');assert.equal(run('characterSelection().race.value'),startRace);
 // Exercise every circular position through real option click handlers.
 const offsets=['far-previous','neighbor-previous','current','neighbor-next','far-next'];
 let clicks=0;
 for(const locale of run("creationLanguages")){
   run('gameLanguage.set('+JSON.stringify(locale)+')');
   for(const [kind,choices] of [['race',races],['class',classes]]){
     const other=kind==='race'?classes:races;
     const stable=other.find(o=>o.checked).value;
     const labels=run('Object.fromEntries(Object.entries('+kind+'Definitions).map(([id,d])=>[id,{...creationText.origin("'+kind+'",id,d),icon:d.fixedAbility}]))');
     for(let index=0;index<choices.length;index++){
       run('setCharacterOption("'+kind+'",'+index+');updateCharacter()');
       const expected=labels[choices[index].value],icon=el(kind+'-trait-icon');
       assert.equal(el(kind+'-trait-name').textContent,expected.name);
       assert.equal(el(kind+'-trait-description').textContent,expected.description);
       assert.equal(icon.hidden,!expected.icon);
       if(expected.icon)assert.equal(icon.src,'assets/abilities/'+expected.icon+'.webp');
       for(let j=0;j<5;j++){
         const button=el(kind+'-'+offsets[j]);
         const next=choices[(index+j-2+choices.length)%choices.length];
         assert.equal(button.textContent,labels[next.value].name);
         assert.equal(button.getAttribute('aria-pressed'),String(j===2));
         button.dispatch('click');
         assert(next.checked);assert.equal(el(kind+'-current').textContent,labels[next.value].name);
         assert.equal(other.find(o=>o.checked).value,stable);
         run('setCharacterOption("'+kind+'",'+index+');updateCharacter()');
         clicks++;
       }
     }
     el(kind+'-next').dispatch('click');assert(choices[0].checked);
     el(kind+'-previous').dispatch('click');assert(choices.at(-1).checked);
     run('Math.random=()=>.45');el(kind+'-random').dispatch('click');run('Math.random=savedCreationRandom');
     assert(choices.at(-1).checked);
     h.backgroundClock.flushFrame(h.backgroundClock.now()+1400);
     assert(choices[4].checked);
   }
   assert(!el('creation-title-row').hidden);selected.dispatch('click');
   assert(el('creation-title-row').hidden);selected.dispatch('click');
   assert(!el('creation-title-row').hidden);
 }
 assert.equal(clicks,700);
 // Exercise the fit order independently of the separate font measurement test.
 const pane=el('creation-traits'),fits=['regular','inline','compact','dense'];
 let need=0;
 Object.defineProperties(pane,{
   clientHeight:{value:100,configurable:true},
   scrollHeight:{get:()=>fits.indexOf(pane.dataset.fit)<need?108:100,configurable:true}
 });
 for(need of [0,1,2,3,0]){
   run('fitCreationTraits()');assert.equal(pane.dataset.fit,fits[need]);
 }
 delete pane.clientHeight;delete pane.scrollHeight;
 // Hidden creation must not disturb an ongoing hero or HUD when language changes.
 run('beginPreparedRun();stopGameClock();characterLoading.stop()');const alive=run('JSON.stringify({player,floor,runStats})'),appearance=el('hud-player-portrait').dataset.appearance;
 for(const l of ['de','pt-BR']){run(`gameLanguage.set(${JSON.stringify(l)})`);assert.equal(run('JSON.stringify({player,floor,runStats})'),alive);assert.equal(el('hud-player-portrait').dataset.appearance,appearance);}
 const result={passed:true,clicks,fitOrder:true,languages:rows,profileAndSelectionPreserved:true,statsAndRunPreserved:true,noTranslationRNG:true,editableTitleCopy:true,lockedTitlePrivate:true,titleToggleAndSelectors:true,nativeBrowser:false};
 const out=path.resolve(__dirname,'../docs/criacao/sorteio-geral-20261212');fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'functional.json'),JSON.stringify({...result,reservedSlots:vacant.length},null,2)+'\n');console.log(JSON.stringify(result));
 run('stopGameClock();characterLoading.stop()');
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1});
module.exports={setup};
