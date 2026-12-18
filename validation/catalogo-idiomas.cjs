'use strict';
const fs=require('fs'),path=require('path'),Module=require('module'),assert=require('assert/strict');
const canvas=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),out=process.env.CHAOS_VALIDATION_OUT||path.join(root,'docs/catalogo/idiomas-20261211');
if(require.main===module)fs.mkdirSync(out,{recursive:true});
async function setup(){
  canvas.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/lora-variable.ttf'),'Lora');
  canvas.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/catalog-noto-serif-sc.ttf'),'Catalog Noto Serif SC');
  const file=path.join(__dirname,'harness.cjs'),m=new Module(file,module);m.filename=file;m.paths=Module._nodeModulePaths(__dirname);
  m._compile(fs.readFileSync(file,'utf8').replace('for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {','for (const file of []) {').replace('elements.get("start").dispatch("click");','run("gameplayArt.prepareScene=async()=>{};characterLoading.prepare=async()=>{};drawRoom=()=>{}");elements.get("start").dispatch("click");'),file);
  return m.exports.setup();
}
async function main(){
  const h=await setup(),{run,elements,inventory}=h,get=id=>elements.get(id),click=id=>get(id).dispatch('click');
  inventory.close();run('showMenu();drawRoom=()=>{};drawMinimap=()=>{}');click('open-game-catalog');
  const snapshot=run('JSON.stringify({player,floor,runStats,runSeed,itemCatalog,abilityCatalog,enemyTypes,profile:titleProgress.getProfile()})');
  const entries=[],texts=new Set(),controls=[];
  run("stopGameClock();globalThis.catalogOriginalRandom=Math.random;Math.random=()=>{throw Error('Catalog must not consume RNG')}");
  function capture(locale,kind,id){
    const nodes={},sizes={};
    for(const [name,node]of elements)if(name.startsWith('catalog-')){
      function scan(n){if(n.textContent)texts.add(n.textContent);for(const v of [n.title,n.alt,n.getAttribute('aria-label')])if(v)texts.add(v);for(const child of n.children||[])scan(child);}
      scan(node);if(['catalog-item-name','catalog-item-base','catalog-item-extras','catalog-skill-name','catalog-skill-element','catalog-skill-summary','catalog-skill-description','catalog-skill-evolution','catalog-enemy-name','catalog-enemy-growth'].includes(name))nodes[name]=node.textContent;
    }
    for(const key of Object.keys(nodes))sizes[key]=get(key).style.fontSize;
    entries.push({locale,kind,id,nodes,sizes});
  }
  for(const locale of ['pt-BR','en','es','ru','zh-CN','de','fr']){
    run(`gameLanguage.set('${locale}')`);assert.equal(get('game-catalog').getAttribute('lang'),locale);
    assert.equal(get('catalog-back').textContent,run(`rankingLocales['${locale}'].back`));
    click('catalog-tab-items');
    for(const category of ['head','armor','boots','weapon','necklace','ring']){
      const index=['all','weapon','head','armor','boots','necklace','ring'].indexOf(category);
      get('catalog-item-filters').children[index].dispatch('click');
      for(let page=0;page<6;page++){
        for(const b of get('catalog-item-grid').children){b.dispatch('click');capture(locale,'item',b.dataset.itemId);}
        if(get('catalog-items-next').disabled)break;click('catalog-items-next');
      }
    }
    click('catalog-tab-skills');get('catalog-skill-filters').children[0].dispatch('click');
    // Return to first page without depending on a preceding language's state.
    while(!get('catalog-skills-previous').disabled)click('catalog-skills-previous');
    for(let page=0;page<4;page++){
      for(const b of get('catalog-skill-grid').children){b.dispatch('click');capture(locale,'skill',b.dataset.skillId);}
      if(get('catalog-skills-next').disabled)break;click('catalog-skills-next');
    }
    // Rebuilding dynamic galleries preserves the focused item/skill by stable ID.
    const focused=get('catalog-skill-grid').children[0];focused.focus();
    run(`gameLanguage.set('${locale==='en'?'fr':'en'}')`);
    assert.equal(run('document.activeElement.dataset.skillId'),focused.dataset.skillId);
    run(`gameLanguage.set('${locale}')`);
    click('catalog-tab-enemies');
    for(const b of get('catalog-enemy-list').children){b.dispatch('click');for(let index=0;index<6;index++){
      capture(locale,'enemy',run('gameCatalogView.state().enemy'));if(get('catalog-enemy-next').disabled)break;click('catalog-enemy-next');
    }}
    get('catalog-enemy-level').value='80';get('catalog-enemy-level').dispatch('change');
    for(const id of ['catalog-back','catalog-tab-items','catalog-tab-enemies','catalog-tab-skills','catalog-item-category','catalog-item-reference','catalog-item-base-title','catalog-item-extras-title','catalog-item-ability-title','catalog-item-ability','catalog-enemy-kind','catalog-enemy-level-label','catalog-enemy-resistance-title']){
      const node=get(id);controls.push({locale,id,text:node.textContent,size:Number(node.style.fontSize?.match(/calc\((\d+)/)?.[1])});
    }
    for(const id of ['catalog-item-filters','catalog-skill-filters','catalog-enemy-list'])for(const [i,node]of get(id).children.entries()){
      const n=id==='catalog-enemy-list'?node.children[1]:node;controls.push({locale,id:id+'-'+i,text:n.textContent,size:Number(n.style.fontSize?.match(/calc\((\d+)/)?.[1])});
    }
    const state=run('JSON.stringify(gameCatalogView.state())');run(`gameLanguage.set('${locale==='en'?'fr':'en'}')`);assert.equal(run('JSON.stringify(gameCatalogView.state())'),state,'Language preserves selections/page/filter/level');
    run(`gameLanguage.set('${locale}')`);
  }
  assert.equal(run('JSON.stringify({player,floor,runStats,runSeed,itemCatalog,abilityCatalog,enemyTypes,profile:titleProgress.getProfile()})'),snapshot);
  for(const e of entries.filter(e=>e.locale!=='pt-BR')){
    const source=entries.find(x=>x.locale==='pt-BR'&&x.kind===e.kind&&x.id===e.id);
    for(const field of (e.kind==='item'?['catalog-item-base','catalog-item-extras']:e.kind==='skill'?['catalog-skill-summary','catalog-skill-description','catalog-skill-evolution']:['catalog-enemy-growth'])){
      assert.deepEqual(e.nodes[field].match(/\d+(?:[.,]\d+)?/g),source.nodes[field].match(/\d+(?:[.,]\d+)?/g),`Numeric preservation ${e.locale} ${e.id} ${field}`);
    }
  }
  run('Math.random=catalogOriginalRandom');
  const missing=run('gameCatalogView.translation.missing()');
  assert.equal(missing.length,0,JSON.stringify(missing));
  const mastery={'pt-BR':'Maestria',en:'Mastery',es:'Maestría',ru:'Мастерство','zh-CN':'精通',de:'Meisterschaft',fr:'Maîtrise'};
  const skills=entries.filter(x=>x.kind==='skill');
  assert.equal(skills.length,105);
  for(const {nodes,locale,id} of skills){
    assert.equal(nodes['catalog-skill-evolution'].split('\n')[0],mastery[locale]);
    if(['mind','decoy'].includes(id))assert.match(nodes['catalog-skill-description'],/40.*70/);
  }
  fs.writeFileSync(path.join(out,'controls.json'),JSON.stringify(controls,null,2));
  fs.writeFileSync(path.join(out,'missing.json'),JSON.stringify(missing,null,2));
  fs.writeFileSync(path.join(out,'entries.json'),JSON.stringify(entries,null,2));fs.writeFileSync(path.join(out,'rendered-strings.json'),JSON.stringify([...texts],null,2));
  run('stopGameClock();characterLoading.stop()');
  const report={entries:entries.length,items:entries.filter(x=>x.kind==='item').length,skills:entries.filter(x=>x.kind==='skill').length,enemies:entries.filter(x=>x.kind==='enemy').length,missing:missing.length,gameStateUnchanged:true,languagePreservesState:true,nativeBrowser:false};
  fs.writeFileSync(path.join(out,'functional.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
  assert.equal(missing.length,0,'Missing catalog translations; see missing.json');
}
if(require.main===module)main().catch(error=>{console.error(error);process.exitCode=1});
module.exports={setup};
