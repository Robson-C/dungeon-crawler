"use strict";
// Localize only creation/loading. A language switch preserves selection and run.
(function(){
 const el=id=>document.getElementById(id),screen=el('character-create'),loading=el('character-loading');
 const labels={'character-title':'title','creation-stats-title':'attributes','titles-heading':'titles','creation-race-label':'race','creation-race-legend':'race','creation-class-label':'class','creation-class-legend':'class','back-character':'back','start':'start','creation-test-label':'test','character-loading-label':'loading','character-loading-error':'loadingError','character-loading-retry':'retry','character-loading-back':'back'};
 const attributes=['health','energy','armor','strength','stamina','willpower','power','fireResistance','iceResistance','poisonResistance','lightningResistance'];
 const controls={
  'hero-random':'heroRandom',
  'race-previous':'racePrevious','race-next':'raceNext','race-random':'raceRandom',
  'class-previous':'classPrevious','class-next':'classNext','class-random':'classRandom'
 };
 for(const id of Object.keys(controls))titleView.bindControlTooltip(el(id));
 function apply(){
  const locale=creationText.locale();screen.setAttribute('lang',locale);loading.setAttribute('lang',locale);
  for(const [id,key]of Object.entries(labels))el(id).textContent=creationText.text(key);
  el('creation-stat-panel').setAttribute('aria-label',creationText.text('initial'));
  el('creation-resistance-title').textContent=creationText.text('resistanceHeading');
  el('creation-resistances').setAttribute('aria-label',creationText.text('resistances'));
  el('creation-traits').setAttribute('aria-label',creationText.text('traits'));
  el('title-slots').setAttribute('aria-label',creationText.text('titleChoice'));
  for(const key of attributes)el('creation-label-'+key).textContent=creationText.stat(key);
  for(const [id,key]of Object.entries(controls))el(id).setAttribute('aria-label',creationText.text(key));
  for(const kind of ['race','class']){
   const definitions=kind==='race'?raceDefinitions:classDefinitions;
   for(const option of characterOptions(kind))option.setAttribute?.('aria-label',creationText.origin(kind,option.value,definitions[option.value]).name);
  }
  // Updating creation while a run is active would redraw the HUD from the preview.
  // Defer dynamic preview/traits to its normal opening instead.
  if(!screen.hidden)updateCharacter();
 }
 gameLanguage.subscribe(apply);apply();
})();
