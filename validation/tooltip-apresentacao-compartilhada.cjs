"use strict";
const fs=require("node:fs"),path=require("node:path"),Module=require("node:module"),assert=require("node:assert/strict");
// Real entry and event handlers; omit decoding every atlas for a DOM-only test.
const file=path.join(__dirname,"harness.cjs"),root=path.resolve(__dirname,"..");
async function main(){
 const src=fs.readFileSync(file,"utf8"),m=new Module(file,module);m.filename=file;m.paths=module.paths;
 m._compile(src.replace('for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {','for (const file of []) {').replace('elements.get("start").dispatch("click");','run("gameplayArt.prepareScene=async()=>{};characterLoading.prepare=async()=>{};drawRoom=()=>{}");elements.get("start").dispatch("click");'),file);
 const h=await m.exports.setup(),{run,elements}=h;
 try{
   run("stopGameClock();characterLoading.stop()");h.inventory.close();
   const popup=elements.get("ability-tooltip"),slot=elements.get("ability-slots").children[0];
   const expected={double:"17 × 2",hook:"17",circle:"26",iron:"4",fire:"26",poison:"5",ice:"17",chain:"35 → 26 → 17 → 8",snowball:"17 → 53",aura:"3",weakness:"17",rage:"+4",mind:"4 s",decoy:"2 golpes",heal:"17"};
   let count=0;
   for(const skill of run("abilityCatalog")){
     h.equipAbility(skill.id);run(`abilities.assign(0,'${skill.id}');Object.assign(player,{power:17.8,strength:11.9,health:100,energy:100});abilities.refresh()`);
     const before=run("JSON.stringify({player,ability:abilities.inspect()})");
     slot.dispatch("pointerenter");assert(!popup.hidden);assert.equal(elements.get("ability-tooltip-power").textContent,expected[skill.id]);
     assert.equal(elements.get("ability-tooltip-name").textContent,skill.name);assert.equal(elements.get("ability-tooltip-cost").textContent,String(skill.cost));
     assert.equal(before,run("JSON.stringify({player,ability:abilities.inspect()})"));slot.dispatch("pointerleave");assert(popup.hidden);
     run("player.power=50;abilities.refresh()");slot.dispatch("focus");assert(!popup.hidden);
     const model=run(`describeAbilityTooltip(abilityCatalog.find(s=>s.id==='${skill.id}'),player,{items:inventoryView.getEquippedItems(),time:gameTime,key:'1'})`);
     for(const key of ["description","evolution","power","power-label","note","cooldown"])assert.equal(elements.get("ability-tooltip-"+key).textContent,model[key]);
     slot.dispatch("blur");assert(popup.hidden);count+=2;
   }
   h.inventory.show();const weapon=h.equipment.find(button=>button.dataset.equipment==="weapon");weapon.dispatch("pointerenter");
   assert(!elements.get("item-tooltip").hidden);assert.equal(elements.get("item-tooltip-name").textContent,"Espada de guarda reta");
   assert(elements.get("item-tooltip-stats").textContent.includes("Dano 1–5"));
   assert(elements.get("item-tooltip-status-list").children[0].children[0].src.startsWith("data:image/svg+xml,"));
   weapon.dispatch("pointerleave");assert(elements.get("item-tooltip").hidden);h.inventory.close();
   slot.dispatch("focus");run("player.finished=true;abilities.refresh()");assert(popup.hidden);
   const result={passed:true,liveCards:count,actualEntryAndEvents:true,unchangedExpectedValues:true,readOnlyInspection:true,baseAndEvolved:true,deathHides:true,inventoryIconsAndHover:true,nativeBrowser:false};
   fs.mkdirSync(path.join(root,"docs/ranking/tooltips-20261211"),{recursive:true});fs.writeFileSync(path.join(root,"docs/ranking/tooltips-20261211/live-tooltip.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify(result));
 }finally{run("stopGameClock();characterLoading.stop()");}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
