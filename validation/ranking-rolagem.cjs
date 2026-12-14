"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const {setup,all,text}=require("./ranking-idiomas.cjs");
const root=path.resolve(__dirname,".."),read=file=>fs.readFileSync(path.join(root,file),"utf8");
async function main(){
 const h=setup(),{run,el}=h;await run("ranking.ready");run(read("validation/ranking-fixture.js"));
 const panel=el("ranking-list-panel"),page=el("personal-ranking");page.clientWidth=1672;panel.clientHeight=376;panel.scrollTop=0;
 run(`globalThis.entries=Array.from({length:5000},(_,i)=>rankingFixtureRecord('scroll-'+i,{points:6000+i,depth:1+i%50,date:i,full:false}));
 ranking.importText(JSON.stringify({kind:personalRankingRules.kind,version:1,records:entries}));`);await run("ranking.flush()");
 const snapshot=run("ranking.exportText()");await el("open-ranking").fire("click");
 const records=()=>el("ranking-list").children.filter(row=>row.dataset.recordId);
 const checkWindow=()=>{
   const visible=records();assert(visible.length<=24,"Bounded row DOM, even at 5000 records");
   let extent=visible.length*60;
   for(const spacer of el("ranking-list").children.filter(row=>row.className==="ranking-scroll-spacer"))extent+=parseFloat(spacer.children[0].style.height);
   assert.equal(extent,5000*60,"Virtual spacers preserve full scroll extent, no page gaps");
   for(let i=1;i<visible.length;i++)assert.equal(Number(visible[i].getAttribute("aria-rowindex")),Number(visible[i-1].getAttribute("aria-rowindex"))+1);
   return visible;
 };
 assert.equal(el("ranking-table").getAttribute("aria-rowcount"),"5001");
 let visible=checkWindow();assert.equal(visible[0].dataset.recordId,"scroll-4999");
 assert.equal(visible[0].children[1].children[0].children[0].children[0].loading,"lazy");
 for(const index of [1,200,1000,2500,4975,4999]){
   panel.scrollTop=46+index*60;await panel.fire("scroll");visible=checkWindow();
   assert(visible.some(row=>Number(row.getAttribute("aria-rowindex"))===index+2),"Scrolled-to row is reachable: "+index);
 }
 const last=visible.find(row=>row.dataset.recordId==="scroll-0");assert(last);await last.fire("click");assert.equal(last.dataset.selected,"true");
 assert(text(el("ranking-detail")).includes("Nível 14"));
 const selected=last.dataset.recordId,savedScroll=panel.scrollTop;
 run("gameLanguage.set('de')");assert.equal(panel.scrollTop,savedScroll);assert.equal(records().find(row=>row.dataset.recordId===selected).dataset.selected,"true");checkWindow();
 // Scroll alone never changes the inspected build.
 panel.scrollTop=0;await panel.fire("scroll");assert(text(el("ranking-detail")).includes("Stufe 14"));
 // Keyboard leaves the current window unchanged. Scroll and click still select records.
 await records()[0].children[1].children[0].fire("keydown",{key:"End"});assert.equal(panel.scrollTop,0);panel.scrollTop=savedScroll;await panel.fire("scroll");visible=checkWindow();
 assert(visible.some(row=>row.dataset.recordId==="scroll-0"&&row.dataset.selected==="true"));
 const bottom=visible.find(row=>row.dataset.selected==="true").children[1].children[0];
 await bottom.fire("keydown",{key:"ArrowUp"});assert.equal(records().find(row=>row.dataset.selected==="true").dataset.recordId,"scroll-0");await records().find(row=>row.dataset.recordId==="scroll-1").fire("click");assert(records().some(row=>row.dataset.recordId==="scroll-1"&&row.dataset.selected==="true"));
 await records().find(row=>row.dataset.selected==="true").children[1].children[0].fire("keydown",{key:"Home"});assert.equal(panel.scrollTop,savedScroll);assert(records().some(row=>row.dataset.recordId==="scroll-1"&&row.dataset.selected==="true"));
 await el("ranking-order-history").fire("click");assert.equal(panel.scrollTop,0);assert.equal(records()[0].dataset.recordId,"scroll-4999");
 await el("ranking-order-history").fire("click");assert.equal(records()[0].dataset.recordId,"scroll-0");
 // Smaller viewport keeps exact physical spacer scale without mounting more rows.
 page.clientWidth=836;panel.clientHeight=188;panel.scrollTop=21+1200*30;await h.emit("resize",{});
 visible=records();assert(visible.length<=24);assert(visible.some(row=>Number(row.getAttribute("aria-rowindex"))===1202));
 let extent=visible.length*30;for(const row of el("ranking-list").children.filter(row=>row.className==="ranking-scroll-spacer"))extent+=parseFloat(row.children[0].style.height);assert.equal(extent,150000);
 assert.equal(run("ranking.exportText()"),snapshot);assert.equal(el("ranking-sheet"),undefined);assert.equal(el("ranking-navigation"),undefined);
 // Fixed lower layout is content-independent. Test the declared production
 // geometry across sizes; this is code/math, not computed native CSS.
 const css=read("ranking.css");assert(!css.includes("overflow-y:auto;overflow-x:hidden"));assert(!css.includes("ranking-sheet"));
 assert(css.includes("grid-template-rows:calc(32 * var(--ru)) minmax(0,1fr) minmax(0,1fr)"));assert(css.includes("-webkit-line-clamp:2"));
 const dimensions=[];
 for(const width of [560,700,836,984,1160,1672]){
   const unit=width/1672,panelHeight=(width-12)*4/7+12,available=(panelHeight-2)*.32,row=(available-32*unit-24*unit)/2;
   assert(113.4*unit<=row);assert(103.4*unit<=row);
   dimensions.push({width,equipmentHeight:113.4*unit,skillHeight:103.4*unit,nameHeight:37.4*unit,availableRow:row});
 }
 const result={passed:true,records:5000,maximumMountedRows:24,continuousExtent:true,middleAndLastReachable:true,keyboardNavigationDisabled:true,lazyPortraits:true,selectionScrollLanguagePreserved:true,sortBothDirections:true,snapshotUnchanged:true,sheetAndPaginationRemoved:true,fixedRows:dimensions,nativeBrowser:false};
 const out=path.join(root,"docs/ranking/altura-skill-20261211");fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,"scroll-validation.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
