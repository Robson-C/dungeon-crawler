"use strict";
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),html=read('index.html');
const locales=['pt-BR','en','es','ru','zh-CN','de','fr'];
function setup({status="ready"}={}){
  const nodes=new Map(),data=new Map([["chaos-crawl.profile","PRESERVE"]]),writes=[],events={};let focus=null,downloaded=false;
  class E {
    constructor(tag="div"){this.tagName=tag;this.children=[];this.attrs={};this.events={};this.dataset={};this.style={setProperty(k,v){this[k]=v;}};this.textContent="";this.hidden=false;}
    contains(target){return target===this||this.children.some(node=>node.contains(target));}
    append(...nodes){this.children.push(...nodes);}replaceChildren(...nodes){this.children=[...nodes];}
    setAttribute(k,v){this.attrs[k]=String(v);}getAttribute(k){return this.attrs[k];}
    removeAttribute(k){delete this.attrs[k];}
    getBoundingClientRect(){return this.bounds||{left:80,right:144,top:500,bottom:564,width:64,height:64};}
    addEventListener(t,f){(this.events[t]??=[]).push(f);}async fire(t,e={}){for(const f of this.events[t]||[])await f({target:this,preventDefault(){},...e});}
    focus(){focus=this;}click(){downloaded=true;}remove(){}
  }
  for(const [,id] of html.matchAll(/\bid="([^"]+)"/g))nodes.set(id,new E());
  const document={getElementById:id=>nodes.get(id),createElement:tag=>new E(tag),body:new E(),addEventListener(t,f){(events[t]??=[]).push(f);}};
  document.documentElement=new E();Object.assign(document.documentElement,{clientWidth:1280,clientHeight:720});
  const window={addEventListener(t,f){(events[t]??=[]).push(f);}};
  const storage={getItem:k=>status==="unreadable"?"{broken":data.get(k)||null,setItem(k,v){if(status==="unavailable")throw Error("denied");writes.push(k);data.set(k,v);}};
  const ctx=vm.createContext({console,document,window,structuredClone,localStorage:storage,crypto:require("crypto").webcrypto,setTimeout:fn=>fn(),characterResolution:{preview:id=>`preview/${id}.png`},Blob:class{constructor(parts){ctx.download=parts.join("");}},URL:{createObjectURL:()=>"blob:ranking",revokeObjectURL(){}}});
  for(const file of ["menu-locales.js","menu-i18n.js","language-test.js","items.js","character-resolution-data.js","titles.js","character-rules.js","abilities.js","validation/ranking-memory-store.js","ranking.js","ranking-locales.js","ranking-content-locales.js","ranking-translation.js","ranking-portraits.js","inventory.js","ranking-tooltip-locales.js","ranking-tooltips.js","ranking-view.js"])vm.runInContext(read(file),ctx);
  ctx.fixtureStorage=storage;
  vm.runInContext("characterResolution.preview=id=>characterResolutionData.characters[id]?.static;globalThis.ranking=createPersonalRanking({storage:fixtureStorage});globalThis.view=createRankingView(ranking);globalThis.tr=createRankingTranslation()",ctx);
  const run=s=>vm.runInContext(s,ctx),el=id=>nodes.get(id);
  el("personal-ranking").hidden=true;el("menu").setAttribute("lang","pt-BR");
  return {ctx,run,el,data,writes,document,focus:()=>focus,downloaded:()=>downloaded,emit:async(t,e)=>{for(const f of events[t]||[])await f(e);}};
}

const text=node=>[node.textContent,...node.children.map(text)].join(' ');
const all=(node,condition)=>[...(condition(node)?[node]:[]),...node.children.flatMap(child=>all(child,condition))];
async function main(){
 const h=setup(),{run,el}=h;await run('ranking.ready');
 run(read('validation/ranking-fixture.js'));
 const ui=run('rankingLocales'),content=run('rankingContentLocales');
 for(const locale of locales)assert.deepEqual(Object.keys(ui[locale]),Object.keys(ui['pt-BR']));
 for(const locale of locales){el('menu').setAttribute('lang',locale);await el('open-ranking').fire('click');assert.equal(el('personal-ranking').getAttribute('lang'),locale);assert(text(el('ranking-list')).includes(ui[locale].empty));await el('ranking-back').fire('click');}
 for(let i=0;i<7;i++)run('ranking.record(rankingFixtureRecord("id-'+i+'",{race:"goblin",job:"scholar",date:'+i+',points:'+(6000+i)+'}))');await run('ranking.flush()');
 const snapshot=run('ranking.exportText()');let views=0;
 for(const locale of locales){
   el('menu').setAttribute('lang',locale);await el('open-ranking').fire('click');
   for(const order of ['history','depth','score']){
     await el('ranking-order-'+order).fire('click');assert.notEqual(el('ranking-sort-'+order).getAttribute('aria-sort'),'none');
     assert.equal(el('ranking-list').children.length,7);assert.equal(el('ranking-page'),undefined);
     const panel=text(el('ranking-detail'));for(const expected of [content[locale].race.goblin,content[locale].class.scholar,ui[locale].attributes,ui[locale].resists,ui[locale].health,ui[locale].energy])assert(panel.includes(expected),locale+'/'+expected);
     assert.equal(all(el('ranking-detail'),node=>node.className==='ranking-stat-row').length,11);
     assert.equal(all(el('ranking-detail'),node=>node.className==='ranking-equipment-tile').length,7);
     assert.equal(all(el('ranking-detail'),node=>node.className==='ranking-skill-tile').length,6);
     assert(!all(el('ranking-detail'),node=>node.className==='ranking-sheet-action').length);
     const images=all(el('ranking-detail'),node=>node.tagName==='img');for(const img of images)assert(fs.existsSync(path.join(root,img.src)));
     views++;
   }
   await el('ranking-order-history').fire('click');const direction=el('ranking-sort-history').getAttribute('aria-sort');await el('ranking-order-history').fire('click');assert.notEqual(el('ranking-sort-history').getAttribute('aria-sort'),direction);
   assert.equal(el('ranking-next'),undefined);assert.equal(el('ranking-previous'),undefined);
   await el('ranking-back').fire('click');assert.equal(run('ranking.exportText()'),snapshot);
 }
 assert(!html.includes('ranking-tab-score'));assert(!html.includes('id="ranking-export"'));assert(!html.includes('id="ranking-import"'));
 const single=setup();single.run(read('validation/ranking-fixture.js'));await single.run('ranking.ready');
 single.run('ranking.record(rankingFixtureRecord("only"))');await single.run('ranking.flush()');
 for(const locale of locales){single.el('menu').setAttribute('lang',locale);await single.el('open-ranking').fire('click');assert(single.el('ranking-summary').textContent.includes(ui[locale].tableSummaryOne.replace(/\{points\}/g,new Intl.NumberFormat(locale).format(5820)).replace(/\{depth\}/g,'24').replace(/\{count\}/g,'1')));await single.el('ranking-back').fire('click');}
 console.log(JSON.stringify({passed:true,languages:locales,translatedViews:views,attributes:11,gearSlots:7,skillSlots:6,realIcons:true,fullSheetRemoved:true,sortBothDirections:true,continuousScroll:true,immutableRecords:true,removedTabs:true}));
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1});
module.exports={setup,text,all};
