"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),cp=require("node:child_process"),crypto=require("node:crypto"),Module=require("node:module");
const root=path.resolve(__dirname,".."),out=process.env.CHAOS_VALIDATION_OUT||path.join(root,"docs/interface/cabecalhos-ranking-20261211/instrucoes");
const read=n=>fs.readFileSync(path.join(root,n),"utf8"),sha=n=>crypto.createHash("sha256").update(fs.readFileSync(n)).digest("hex");
// Exercise real menu handlers without decoding unrelated animation atlases.
const file=path.join(__dirname,"harness.cjs"),m=new Module(file,module);m.filename=file;m.paths=Module._nodeModulePaths(__dirname);
m._compile(read("validation/harness.cjs").replace('for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {','for (const file of []) {').replace('elements.get("start").dispatch("click");','run("gameplayArt.prepareScene=async()=>{};characterLoading.prepare=async()=>{};drawRoom=()=>{}");elements.get("start").dispatch("click");'),file);
async function main(){
 const h=await m.exports.setup(),{run,elements,document,inventory,profileStorage}=h,get=id=>elements.get(id),click=id=>get(id).dispatch("click");
 try {
 inventory.close();run("showMenu();drawRoom=()=>{};drawMinimap=()=>{}");
 const before=run("JSON.stringify({player,floor,runStats,runSeed,itemCatalog,abilityCatalog,profile:titleProgress.getProfile()})");
 const base=run("JSON.stringify(instructionTopics)"),visits=[],states=[];
 run("globalThis.savedGuideRandom=Math.random;Math.random=()=>{throw Error('Guide must not use RNG')}");
 for(const locale of ["pt-BR","en","es","ru","zh-CN","de","fr"]){
   run(`gameLanguage.set('${locale}')`);click("help");
   assert.equal(get("instructions").getAttribute("lang"),locale);
   const topics=run("instructionsView.topics"),buttons=get("instructions-topics").children;
   assert.equal(topics.length,7);assert.equal(document.activeElement,buttons[0]);
   for(let ti=0;ti<topics.length;ti++){
     buttons[ti].dispatch("click");assert(get("instructions-previous").disabled);
     assert.equal(buttons[ti].children[1].textContent,topics[ti].label);
     for(let pi=0;pi<topics[ti].pages.length;pi++){
       const p=topics[ti].pages[pi];assert.equal(get("instructions-heading").textContent,p.title);assert.equal(get("instructions-lead").textContent,p.lead);
       assert.equal(get("instructions").dataset.page,p.id);assert.equal(get("instructions-next").disabled,pi===topics[ti].pages.length-1);
       const serialized=JSON.stringify(p);assert(!/\{(?:xp|drop|ability|range|total|floorPoints)/.test(serialized));
       const count=get("instructions-page");assert.equal(count.children.length,3);assert.equal(count.children[0].textContent,String(pi+1));assert.equal(count.children[1].className,"catalog-page-divider");assert.equal(count.children[2].textContent,String(topics[ti].pages.length));assert(count.getAttribute("aria-label"));assert.equal(get("instructions-next").getAttribute("aria-label"),run("localizeInstructions(instructionTopics,instructionRules,gameLanguage.get()).labels.next"));
       visits.push({locale,page:p.id});states.push({locale,topic:topics[ti],page:p,labels:run("localizeInstructions(instructionTopics,instructionRules,gameLanguage.get()).labels")});click("instructions-next");
     }
     assert.equal(run("instructionsView.state().page"),topics[ti].pages.length-1);
   }
   document.dispatch("keydown",{code:"Escape"});assert(get("instructions").hidden&&!get("menu").hidden);assert.equal(document.activeElement,get("help"));
 }
 assert.equal(visits.length,119);assert.equal(run("JSON.stringify(instructionTopics)"),base);
 assert.equal(run("JSON.stringify({player,floor,runStats,runSeed,itemCatalog,abilityCatalog,profile:titleProgress.getProfile()})"),before);
 // Switching live does not reset the current topic/page or keyboard focus.
 run("gameLanguage.set('pt-BR')");click("help");const bs=get("instructions-topics").children;bs[1].dispatch("click");document.dispatch("keydown",{code:"ArrowRight"});assert.equal(run("instructionsView.state().page"),0);click("instructions-next");
 const old=JSON.stringify(run("instructionsView.state()"));bs[1].focus();run("gameLanguage.set('fr')");assert.equal(JSON.stringify(run("instructionsView.state()")),old);assert.equal(document.activeElement,bs[1]);assert.equal(get("instructions-heading").textContent,"Lisez ce qui vous entoure");
 document.dispatch("keydown",{code:"ArrowLeft"});assert.equal(run("instructionsView.state().page"),1);click("instructions-previous");assert.equal(run("instructionsView.state().page"),0);document.dispatch("keydown",{code:"ArrowDown",target:bs[1]});assert.equal(run("instructionsView.state().topic"),1);bs[2].dispatch("click");assert.equal(run("instructionsView.state().topic"),2);click("instructions-back");
 run("Math.random=savedGuideRandom");
 // Values come from changed input rules, not frozen translated numbers.
 for(const locale of ["en","es","ru","zh-CN","de","fr"]){
 const sample=run(`localizeInstructions(instructionTopics,{...instructionRules,levelXp:2345,dropChance:.37,abilityChance:.43,floorPoints:123,enemyPoints:17,pearlPoints:3,itemRange:()=>({min:7,max:11})},'${locale}')`);
 const all=JSON.stringify(sample);assert(all.includes("37%"));assert(all.includes("43%"));assert(all.includes("7–11"));assert(all.includes("146"));
 }
 const css=read("instructions.css");assert(css.includes('#instructions-keyboard { display:none; }'));assert(css.includes('left:8.8%'));assert(css.includes('height:8.1%'));assert(!css.includes('border-inline:1px'));assert(css.includes('assets/catalog/items/filter.png'));assert(read('index.html').includes('instructions-pagination catalog-pagination'));
 const catalogCSS=read('catalog.css');assert(catalogCSS.includes('grid-template-columns:calc(88 * var(--cu)) calc(176 * var(--cu)) calc(88 * var(--cu))'));assert(catalogCSS.includes('assets/catalog/items/badge.png'));assert(css.includes('--cu:var(--iu)'));assert(!css.includes('border-inline:1px'));assert(!css.includes('assets/instructions/title-basalt-v2.webp'));assert(read('screen-header.css').includes('assets/catalog/skills/divider.png'));assert(read('index.html').includes('class="instructions-backdrop" src="assets/instructions/background-v2.webp"'));assert(css.includes('Instructions Noto Serif SC'));
 const result={passed:true,localizedPages:visits.length,locales:7,liveLanguagePreservesStateFocus:true,catalogPagerShared:true,accessibleLocalizedPager:true,centralOrnamentedTitle:true,sourceUnchanged:true,gameStateUnchanged:true,ruleValuesDynamic:true,keyboardAndReturn:true,nativeBrowser:false};
 fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,"functional.json"),JSON.stringify(result,null,2));fs.writeFileSync(path.join(out,"states.json"),JSON.stringify(states,null,2));console.log(JSON.stringify(result));
 }finally{run("Math.random=globalThis.savedGuideRandom||Math.random;stopGameClock();characterLoading.stop()");}
}
main().catch(e=>{console.error(e);process.exitCode=1});
