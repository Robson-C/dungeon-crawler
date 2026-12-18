"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const {setup,all,text}=require("./ranking-idiomas.cjs");
const root=path.resolve(__dirname,".."),read=f=>fs.readFileSync(path.join(root,f),"utf8");
const locales=["pt-BR","en","es","ru","zh-CN","de","fr"];
const templateKey=value=>{let i=0;return value.replace(/\d+(?:,\d+)?/g,()=>`{${i++}}`);};
const cls=(node,name)=>all(node,n=>(n.className||"").split(" ").includes(name));
async function main(){
 const h=setup(),{run,el,document}=h;await run("ranking.ready");run(read("validation/ranking-fixture.js"));
 run('globalThis.fixture=rankingFixtureRecord("hover",{race:"goblin",job:"accumulator"});fixture.mastery=true;fixture.stats.power=30;fixture.stats.willpower=30;fixture.skills=[...abilityCatalog.slice(0,4),abilityCatalog.find(s=>s.id==="heal")].map(s=>({id:s.id,name:s.name,fixed:false}));fixture.equipment.forEach(i=>i.details.push("Habilidade: Golpe Duplo"));');
 // A single recorded skill per equipment item; do not count the weapon's Heal
 // and Double twice. Repeated actual grants test the Accumulator multiplier.
 run('fixture.equipment[0].details=fixture.equipment[0].details.filter(s=>s!=="Habilidade: Cura");ranking.record(fixture)');await run("ranking.flush()");
 const snapshot=run("ranking.exportText()"),keys=Object.keys(run('rankingTooltipLocales.en'));
 for(const locale of locales.slice(1))assert.deepEqual(Object.keys(run(`rankingTooltipLocales[${JSON.stringify(locale)}]`)),keys);
 const item=()=>cls(document.body,"game-item-tooltip")[0],skill=()=>cls(document.body,"game-ability-tooltip")[0];
 item().bounds={width:280,height:390};skill().bounds={width:354,height:435};
 let cards=0;
 for(const locale of locales){
   el("menu").setAttribute("lang",locale);await el("open-ranking").fire("click");
   const equipment=cls(el("ranking-detail"),"ranking-equipment-tile"),skills=cls(el("ranking-detail"),"ranking-skill-tile");
   assert.equal(equipment.length,7);assert.equal(skills.length,5);
   for(const button of equipment){
     assert(!button.title);await button.fire("pointerenter");
     assert(!item().hidden,"Synchronous hover, no timer or native title");assert(skill().hidden);
     assert.equal(button.getAttribute("aria-describedby"),"ranking-item-tooltip");
     assert.equal(item().getAttribute("lang"),locale);assert(text(item()).includes(run(`rankingContentLocales[${JSON.stringify(locale)}].rarity['Épico']`)));
     assert(cls(item(),"ranking-tooltip-item-icon")[0].src);assert(!text(item()).includes("Reforjar"));
     await button.fire("pointerleave");assert(item().hidden);assert.equal(button.getAttribute("aria-describedby"),undefined);cards++;
   }
   const recorded=run("fixture"),catalog=run("abilityCatalog");
   for(const [index,button]of skills.entries()){
     const definition=catalog.find(s=>s.id===recorded.skills[index].id);assert(!button.title);await button.fire("focus");assert(!skill().hidden);assert(item().hidden);
     assert.equal(cls(skill(),"ability-tooltip-name")[0].textContent,run(`rankingContentLocales[${JSON.stringify(locale)}].skill.${definition.id}`));
     const actor={...recorded.stats,specialization:"mastery",race:recorded.race.id,characterClass:recorded.characterClass.id};
     const model=run(`describeAbilityTooltip(abilityCatalog.find(s=>s.id===${JSON.stringify(definition.id)}),${JSON.stringify(actor)},{items:fixture.equipment.map(item=>({grantedAbility:tr.savedAbility(item)})),key:'${index+1}'})`);
     assert.equal(cls(skill(),"ability-tooltip-cost")[0].textContent,model.cost);
     assert.equal(cls(skill(),"ability-tooltip-cooldown")[0].textContent,model.cooldown);
     for(const [field,css]of [["description","description"],["evolution","evolution"],["power-label","power-label"],["power","value"],["note","note"],["type","type"]]){
       const expected=run(`translateRankingTooltip(${JSON.stringify(model[field])},${JSON.stringify(locale)})`);
       assert.equal(cls(skill(),"ability-tooltip-"+css)[0].textContent,expected);
       if(locale!=="pt-BR"&&model[field]&&!/^[+\d ×→s.,]+$/.test(model[field]))assert(Object.hasOwn(run(`rankingTooltipLocales[${JSON.stringify(locale)}]`),templateKey(model[field])),locale+" missing "+field+": "+model[field]);
     }
     await button.fire("blur");assert(skill().hidden);cards++;
   }
   // Clicking icons no longer navigates away or opens another sheet.
   await equipment[0].fire("pointerenter");await equipment[0].fire("click");assert(!item().hidden);
   assert.equal(el("ranking-sheet"),undefined);
   await el("ranking-back").fire("click");assert(item().hidden&&skill().hidden);
 }
 // Lifecycle, switching cards, screen edges and isolated stored values.
 el("menu").setAttribute("lang","pt-BR");await el("open-ranking").fire("click");
 let button=cls(el("ranking-detail"),"ranking-equipment-tile")[0];await button.fire("pointerenter");
 assert(text(item()).includes("Dano 12–30"));assert(text(item()).includes("Força +8"));assert(text(item()).includes("Dano de fogo 3–5"));
 for(const [target,event,values]of [[h,"scroll",{}],[h,"blur",{}],[h,"keydown",{code:"Escape"}]]){
   // Escape also closes ranking through its real handler.
   await button.fire("pointerenter");await target.emit(event,{preventDefault(){},...values});assert(item().hidden);
   if(event==="keydown")await el("open-ranking").fire("click");
   button=cls(el("ranking-detail"),"ranking-equipment-tile")[0];
 }
 const sb=cls(el("ranking-detail"),"ranking-skill-tile")[0];await button.fire("pointerenter");await sb.fire("pointerenter");assert(item().hidden&&!skill().hidden);assert.equal(button.getAttribute("aria-describedby"),undefined);
 for(const b of [{left:0,right:64,top:0,bottom:64,width:64,height:64},{left:1220,right:1280,top:660,bottom:720,width:60,height:60}]){
   sb.bounds=b;await sb.fire("pointerenter");const x=parseFloat(skill().style.left),y=parseFloat(skill().style.top);assert(x>=8&&x+354<=1272);assert(y>=8&&y+435<=712);
 }
 document.documentElement.clientWidth=400;document.documentElement.clientHeight=500;await h.emit("resize",{});assert(parseFloat(skill().style.left)+354<=392);assert(parseFloat(skill().style.top)+435<=492);
 await el("ranking-order-history").fire("click");assert(skill().hidden);assert.equal(sb.getAttribute("aria-describedby"),undefined);
 const selected=cls(el("ranking-detail"),"ranking-equipment-tile")[0];await selected.fire("pointerenter");run("gameLanguage.set('en')");assert(item().hidden&&skill().hidden,"Language render dismisses stale localized cards");
 assert.equal(run("ranking.exportText()"),snapshot,"Tooltip inspection never edits snapshots or storage");
 // Exact game model cases for both evolution levels, including Healer/Ghost.
 assert.equal(run('describeAbilityTooltip(abilityCatalog.find(s=>s.id==="double"),{power:17.8,willpower:10}).power'),"25 × 2");
 assert.equal(run('describeAbilityTooltip(abilityCatalog.find(s=>s.id==="double"),{power:50,willpower:10,legacySkillRules:true}).power'),"50 × 3");
 assert.equal(run('describeAbilityTooltip(abilityCatalog.find(s=>s.id==="heal"),{power:20,characterClass:"healer"}).power'),"60");
 assert.equal(run('describeAbilityTooltip(abilityCatalog.find(s=>s.id==="heal"),{power:20,race:"ghost",characterClass:"healer"}).power'),"0");
 assert.equal(run('describeAbilityTooltip(abilityCatalog.find(s=>s.id==="double"),{power:30,specialization:"mastery",characterClass:"accumulator"},{items:[{grantedAbility:"double"},{grantedAbility:"double"}]}).power'),"60 × 3");
 // Base and evolved copy must be translated even on skills absent from fixture.
 for(const power of [10,50])for(const ghost of [false,true])for(const def of run("abilityCatalog")){
   const model=run(`describeAbilityTooltip(abilityCatalog.find(s=>s.id==='${def.id}'),{power:${power},specialization:${power===50?"'mastery'":"null"},race:'${ghost?'ghost':'human'}',willpower:10})`);
   for(const locale of locales.slice(1))for(const field of ["type","description","evolution","power-label","note","power"]){
     const value=model[field];if(!value||/^[+\d ×→s.,]+$/.test(value))continue;
     assert(Object.hasOwn(run(`rankingTooltipLocales[${JSON.stringify(locale)}]`),templateKey(value)),locale+" / "+def.id+" / "+field);
   }
 }
 const result={passed:true,immediateCards:cards,languages:7,skills:15,fullSheetRemoved:true,immutableSnapshots:true,sharedGameModel:true,recordedAccumulatorGrants:true,healerAndGhost:true,baseAndEvolvedTranslations:true,edgesResizeDismissal:true,nativeBrowser:false};
 const out=process.env.CHAOS_VALIDATION_OUT||path.join(root,"docs/ranking/rolagem-20261211");fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,"validation.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify(result));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
