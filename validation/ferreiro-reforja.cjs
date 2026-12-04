"use strict";
const assert=require("node:assert/strict");
const {setup,itemName}=require("./harness.cjs");
const plain=value=>JSON.parse(JSON.stringify(value));

async function main(){
  const {run,inventory,bag,equipment,elements,document,window,drag,races,classes}=await setup();
  const get=id=>elements.get(id),tip=get("item-tooltip"),panel=get("item-reforge"),slot=get("reforge-sacrifice"),confirm=get("reforge-confirm");
  // The minimal harness parses IDs, not static HTML ancestry. Wire the real
  // relevant ancestry for the document-level click/capture tests below.
  inventory.append(get("bag-slots"),...equipment);
  tip.append(get("item-tooltip-status-list"),get("item-tooltip-art"),panel);
  panel.append(slot,confirm,get("reforge-hint"));
  run("globalThis.smithOriginalRandom=Math.random");
  let ruleCases=0,rollCases=0;
  const categories=run("Object.keys(itemDropRulesByCategory)"),rarities=["normal","rare","epic"];
  for(const category of categories){
    for(const rarity of rarities)for(const other of categories)for(const donorRarity of rarities){
      const actual=run(`(()=>{const rules=itemDropRulesByCategory['${category}'];
        const item={category:'${category}',rarity:'${rarity}',level:11,extras:[copyItemStat(rules.extraStats[0],11)]};
        return canSacrificeForReforge(item,{category:'${other}',rarity:'${donorRarity}'},0)})()`);
      assert.equal(actual,other===category&&rarities.indexOf(donorRarity)>=rarities.indexOf(rarity));ruleCases++;
    }
    const definitions=plain(run(`itemDropRulesByCategory['${category}'].extraStats`));
    for(const index of [0,1,2])for(const level of [1,11,26]){
      const weights=category==="weapon"?definitions.map(()=>1):category==="ring"||category==="necklace"
        ?definitions.map(def=>run(`accessoryDropRules.weightsByExtra[${index}][${JSON.stringify(def.statRarity)}]`))
        :definitions.map(def=>def.weight);
      const total=weights.reduce((a,b)=>a+b,0);let before=0;
      for(const [i,def]of definitions.entries()){
        const roll=(before+weights[i]/2)/total;before+=weights[i];
        const result=run(`(()=>{let calls=0;const item={category:'${category}',rarity:'epic',level:${level},extras:Array.from({length:3},()=>({stat:'${definitions[0].stat}'}))};
          const old=JSON.stringify(item),result=rollReforgedExtra(item,${index},()=>{calls++;return ${roll}});
          return {result,calls,unchanged:JSON.stringify(item)===old};})()`);
        const scale=1+Math.floor((level-1)/5),expected=def.damage?{stat:def.stat,damage:{min:scale,max:scale}}
          :{stat:def.stat,value:def.value*scale*(["maxHealth","maxEnergy","fireResistance","iceResistance","poisonResistance","lightningResistance"].includes(def.stat)?5:1)};
        assert.deepEqual(plain(result.result),expected);assert.equal(result.calls,1);assert(result.unchanged);rollCases++;
      }
    }
  }
  assert(run(`(()=>{const item={category:'ring',level:1,extras:[{stat:'strength'}]};return canSacrificeForReforge(item,{category:'ring'},0)&&!canSacrificeForReforge(item,item,0)&&
    !canSacrificeForReforge(item,{category:'ring',rarity:'unknown'},0)&&!canReforgeExtra(item,-1)&&!canReforgeExtra(item,.5)&&!canReforgeExtra(item,1)&&
    !canReforgeExtra({...item,level:NaN},0)&&rollReforgedExtra(item,0,()=>1)===null&&rollReforgedExtra(item,0,()=>NaN)===null})()`));

  function fresh(job="blacksmith",category="weapon",rarity="rare",donorRarity="epic"){
    run(`Math.random=smithOriginalRandom;inventoryView.reset();Object.assign(player,{characterClass:'${job}',health:100,finished:false});
      game.hidden=false;gameWindowFocused=true;document.hidden=false;levelUpDialog.close();inventory.show();
      globalThis.smithTarget={...itemCatalog.find(item=>item.category==='${category}'),level:11,rarity:'${rarity}',
        baseStat:{stat:'armor',value:3},grantedAbility:'heal',extras:itemDropRulesByCategory['${category}'].extraStats.slice(0,3).map(def=>copyItemStat(def,11))};
      globalThis.smithDonor={...itemCatalog.find(item=>item.category==='${category}'),level:1,rarity:'${donorRarity}'};
      inventoryView.addItem(smithTarget);inventoryView.addItem(smithDonor);`);
    bag[0].dispatch("pointerenter");
  }
  function dice(){return get("item-tooltip-status-list").children.flatMap(row=>row.children.filter(child=>child.className==="reforge-die"));}
  const open=index=>{
    const die=dice()[index];pointerDown(die);assert(inventory.open,"Tooltip controls must not trigger outside-inventory closing");
    die.dispatch("click",{detail:1});document.dispatch("click",{target:die,detail:1});assert(!panel.hidden);
  };
  function pointerDown(target){document.dispatch("pointerdown",{target,isPrimary:true,button:0,pointerId:1});}
  function outside(){pointerDown(inventory);document.dispatch("click",{target:inventory,detail:1,pointerId:1});}
  function drop(source=bag[1],target=slot){
    pointerDown(source);drag(source,target);
    // Real capture can retarget the synthesized click to the source or dialog.
    document.dispatch("click",{target:source,detail:1,pointerId:1});
  }
  for(const job of classes.map(option=>option.value).filter(value=>value!=="blacksmith")){fresh(job);assert.equal(dice().length,0);assert(panel.hidden);}
  fresh();assert.equal(dice().length,3,"One die per extra, none on weapon damage or the base stat");
  bag[0].dispatch("pointerleave");tip.dispatch("pointerenter");
  await new Promise(resolve=>setTimeout(resolve,210));assert(!tip.hidden,"Pointer can cross the tooltip gap to reach its dice");
  open(1);const original=run("JSON.stringify(smithTarget)"),donorName=itemName(bag[1]);
  run("Math.random=()=>{throw Error('No RNG before confirmation')}");
  tip.dispatch("pointerleave");assert(!panel.hidden);
  drop();assert(!panel.hidden,"Drop's click cannot close the forge");assert(!confirm.disabled);assert.equal(itemName(bag[1]),donorName,"Donor is reserved in its original slot");
  assert.equal(run("JSON.stringify(smithTarget)"),original);
  outside();assert(panel.hidden);assert.equal(itemName(bag[1]),donorName);assert.equal(run("JSON.stringify(smithTarget)"),original);
  bag[0].dispatch("pointerenter");open(0);
  pointerDown(get("item-tooltip-art"));document.dispatch("click",{target:get("item-tooltip-art"),detail:1});
  assert(panel.hidden,"Clicking outside the reforge panel cancels even within the item tooltip");
  bag[0].dispatch("pointerenter");open(0);
  // A real short click on an inventory item, without dragging, cancels.
  pointerDown(bag[1]);bag[1].dispatch("pointerdown",{isPrimary:true,button:0,pointerId:1,clientX:0,clientY:0});
  inventory.dispatch("pointerup",{pointerId:1,button:0,clientX:0,clientY:0});
  document.dispatch("click",{target:bag[1],detail:1});assert(panel.hidden);

  fresh();open(1);drop();
  const before=plain(run("smithTarget")),beforeEnergy=run("player.energy"),pearls=run("player.manaPearls"),catalog=run("JSON.stringify(itemCatalog)");
  run("globalThis.smithRolls=0;Math.random=()=>{smithRolls++;return .999999}");
  confirm.dispatch("click",{detail:1});confirm.dispatch("click",{detail:2});
  assert.equal(run("smithRolls"),1);assert(panel.hidden);assert.equal(itemName(bag[1]),"vazio");
  const after=plain(run("smithTarget"));assert.deepEqual({...after,extras:before.extras},before);
  assert.deepEqual(after.extras[0],before.extras[0]);assert.deepEqual(after.extras[2],before.extras[2]);
  assert.equal(run("player.energy"),beforeEnergy);assert.equal(run("player.manaPearls"),pearls);assert.equal(run("JSON.stringify(itemCatalog)"),catalog);
  assert(!bag[1].classList.contains("reforge-reserved"));

  fresh("blacksmith","weapon","epic","rare");open(0);drop();assert(!panel.hidden);assert(confirm.disabled);confirm.dispatch("click");assert(itemName(bag[1])!=="vazio");
  fresh();run("smithDonor.category='ring'");open(0);drop();assert(confirm.disabled);assert(!panel.hidden);
  fresh();open(0);drop(bag[0]);assert(confirm.disabled,"Target cannot sacrifice itself");
  fresh();drag(bag[1],equipment.find(button=>button.dataset.equipment==="weapon"));bag[0].dispatch("pointerenter");open(0);
  drop(equipment.find(button=>button.dataset.equipment==="weapon"));assert(confirm.disabled,"Equipped items cannot be sacrificed");

  for(const action of ["inventory.close()","player.health=0","player.finished=true","player.characterClass='adventurer'","gameWindowFocused=false","game.hidden=true","levelUpDialog.showModal()"]){
    fresh();open(0);drop();const saved=run("JSON.stringify(smithTarget)");run(action);confirm.dispatch("click");
    assert.equal(run("JSON.stringify(smithTarget)"),saved);assert(itemName(bag[1])!=="vazio",action);
  }
  fresh();open(0);drop();window.dispatch("blur");assert(panel.hidden);assert(itemName(bag[1])!=="vazio");
  fresh();open(0);drop();run("inventoryView.reset()");assert(panel.hidden);confirm.dispatch("click");assert(bag.every(button=>itemName(button)==="vazio"));
  fresh();open(0);drop();run("Math.random=()=>{throw Error('test random failure')}");confirm.dispatch("click");assert(itemName(bag[1])!=="vazio");assert(!panel.hidden);
  run("Math.random=smithOriginalRandom");outside();

  // Revalidation protects against stale item references and changed extras.
  for(const mutation of ["smithDonor.rarity='normal'","smithTarget.extras=smithTarget.extras.map(extra=>({...extra}))"]){
    fresh();open(0);drop();run(mutation);const saved=run("JSON.stringify(smithTarget)");confirm.dispatch("click");assert.equal(run("JSON.stringify(smithTarget)"),saved);assert(itemName(bag[1])!=="vazio");
  }
  // Same roll is legal and still consumes exactly one sacrifice.
  fresh();run("smithTarget.extras[0]=copyItemStat(weaponDropRules.extraStats[0],11)");bag[0].dispatch("pointerenter");open(0);drop();
  const identical=run("JSON.stringify(smithTarget.extras)");run("Math.random=()=>0");confirm.dispatch("click");assert.equal(run("JSON.stringify(smithTarget.extras)"),identical);assert.equal(itemName(bag[1]),"vazio");

  // Equipped target: identity, weapon/skill and immediate attribute recalculation.
  fresh();run("smithTarget.extras=[{stat:'strength',value:3}]");
  drag(bag[0],equipment.find(button=>button.dataset.equipment==="weapon"));
  const weapon=equipment.find(button=>button.dataset.equipment==="weapon");weapon.dispatch("pointerenter");
  const strength=run("player.strength");open(0);drop();run("Math.random=()=>.999999");confirm.dispatch("click");
  assert.equal(run("inventoryView.getEquipped('weapon')===smithTarget"),true);assert.equal(run("player.strength"),strength-3);
  assert.equal(run("inventoryView.getEquipped('weapon').grantedAbility"),"heal");assert(run("abilities.inspect().equipmentSkills.includes('heal')"));
  // Resource maxima clamp immediately without granting healing or energy.
  fresh("blacksmith","armor");run("smithTarget.extras=[{stat:'maxHealth',value:15},{stat:'maxEnergy',value:15}]");
  const armor=equipment.find(button=>button.dataset.equipment==="armor");drag(bag[0],armor);
  const maxHealth=run("player.maxHealth"),maxEnergy=run("player.maxEnergy");run("player.health=player.maxHealth;player.energy=player.maxEnergy");
  armor.dispatch("pointerenter");open(0);drop();run("Math.random=()=>.999999");confirm.dispatch("click");
  assert.equal(run("player.maxHealth"),maxHealth-15);assert.equal(run("player.health"),maxHealth-15);assert.equal(run("player.maxEnergy"),maxEnergy);
  // A refresh exception rolls the transaction back, including the same donor instance.
  fresh();open(0);drop();const rollback=run("JSON.stringify(smithTarget)");
  run("globalThis.smithRefresh=refreshEquipmentBonuses;refreshEquipmentBonuses=()=>{throw Error('test refresh failure')};Math.random=()=>.999999");
  confirm.dispatch("click");assert.equal(run("JSON.stringify(smithTarget)"),rollback);assert.equal(run("smithDonor.name"),itemName(bag[1]));
  run("refreshEquipmentBonuses=smithRefresh");
  run("Math.random=smithOriginalRandom");
  console.log(JSON.stringify({result:"passed",ruleCases,rollCases,classes:classes.length,races:races.length,cases:"Per-extra dice; drag/release/click ordering; cancellation and reservation; exact rarity/category restrictions; one consumption/RNG; stale references; invalid state; same result; equipped bonuses and skill preservation"}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
