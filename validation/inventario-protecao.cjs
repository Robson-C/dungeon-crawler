"use strict";
const assert = require("node:assert/strict");
const {setup} = require("./catalogo-idiomas.cjs");

async function main() {
  const {elements, run, document, inventory, equipment, weaponSlot, bag, drag} = await setup();
  const get = id => elements.get(id);
  const sale = get("sell-dropzone"), hint = get("sell-hint");
  const donor = get("reforge-sacrifice"), confirm = get("reforge-confirm");
  const locked = button => button.getAttribute("data-protected") != null;
  const occupied = button => button.getAttribute("data-occupied") != null;
  const money = () => run("player.manaPearls");
  const right = button => button.dispatch("pointerdown",{button:2,pointerId:2,isPrimary:true});
  const add = expr => assert(run("inventoryView.addItem("+expr+")"));
  const text = id => run("inventoryText.t('"+id+"')");
  run("stopGameClock();characterLoading.stop();floor.enemies=[];floor.drops=[]");
  const catalog = run("JSON.stringify(itemCatalog)");
  right(bag[0]);assert(!locked(bag[0]));
  // Deliberately add the same object twice, not just two rolls of the same model.
  add("gameItems.shortSword");add("gameItems.shortSword");
  right(bag[0]);assert(locked(bag[0]) && !locked(bag[1]) && !locked(weaponSlot));
  drag(bag[0],bag[1]);assert(locked(bag[1]) && !locked(bag[0]));
  drag(bag[1],weaponSlot);assert(locked(weaponSlot) && !locked(bag[1]));
  inventory.close();run("enterFloor(depth+1)");inventory.show();assert(locked(weaponSlot));
  const before = money();
  drag(weaponSlot,sale);assert(locked(weaponSlot) && occupied(weaponSlot));assert.equal(money(),before);
  drag(weaponSlot,bag[2]);assert(locked(bag[2]) && !locked(weaponSlot));
  drag(bag[0],sale);assert.equal(money(),before+1);
  let languages=0;
  for (const lang of run("creationLanguages")) {
    run("gameLanguage.set("+JSON.stringify(lang)+")");
    assert(bag[2].getAttribute("aria-label").includes(text("protected")));
    assert(!bag[2].getAttribute("title"));
    bag[2].dispatch("pointerdown",{button:0,isPrimary:true,pointerId:1,clientX:0,clientY:0});
    document.hit=sale;
    inventory.dispatch("pointermove",{pointerId:1,clientX:20,clientY:20});
    assert.equal(hint.textContent,text("protected"));
    assert(!sale.classList.contains("inventory-drop-target"));
    right(bag[2]);assert(locked(bag[2]),"cannot unlock mid-drag");
    inventory.dispatch("pointerup",{pointerId:1,button:0,clientX:20,clientY:20});
    assert(occupied(bag[2]));assert.equal(money(),before+1);
    assert.equal(hint.textContent,text("drop"));
    right(bag[2]);assert(!locked(bag[2]));
    assert(get("inventory-feedback").textContent.includes(text("unprotected")));
    right(bag[2]);languages++;
  }
  right(bag[2]);drag(bag[2],sale);assert(!occupied(bag[2]));assert.equal(money(),before+2);
  run('gameLanguage.set("pt-BR");inventoryView.reset();inventoryView.setExtraAccessory(true)');
  const extra=equipment.find(button=>button.dataset.equipment==="accessory");
  add("itemCatalog.find(i=>i.category==='ring')");drag(bag[0],extra);right(extra);
  assert(locked(extra));drag(extra,sale);assert(locked(extra));drag(extra,bag[0]);assert(locked(bag[0]));
  run("inventoryView.clearBag()");assert(!locked(bag[0]));
  run(`player.characterClass="blacksmith";
    globalThis.targetGear={...gameItems.shortSword,level:11,rarity:"rare",
      extras:[copyItemStat(itemDropRulesByCategory.weapon.extraStats[0],11)]};
    globalThis.spareGear={...gameItems.shortSword,level:1,rarity:"epic"};
    globalThis.originalExtra=targetGear.extras[0];`);
  add("targetGear");add("spareGear");
  right(bag[0]);right(bag[1]);bag[0].dispatch("pointerenter");
  const die = get("item-tooltip-status-list").children.flatMap(row=>row.children)
    .find(child=>child.className==="reforge-die");
  die.dispatch("click",{detail:1});
  assert(!get("item-reforge").hidden);
  run("globalThis.rolls=0;Math.random=()=>{rolls++;return .5}");
  drag(bag[1],donor);
  assert(confirm.disabled && !occupied(donor));assert.equal(get("reforge-hint").textContent,text("protected"));
  right(bag[1]);drag(bag[1],donor);assert(!confirm.disabled && occupied(donor));
  run('gameLanguage.set("fr")');
  assert(!confirm.disabled && occupied(donor));
  right(bag[1]);assert(confirm.disabled && !occupied(donor) && !bag[1].classList.contains("reforge-reserved"));
  assert(!get("item-reforge").hidden);
  assert.equal(get("reforge-hint").textContent,text("protected"));
  run('gameLanguage.set("pt-BR")');
  assert.equal(run("rolls"),0);assert(run("targetGear.extras[0]===originalExtra"));
  add("spareGear");drag(bag[2],donor);assert(!confirm.disabled);
  drag(bag[1],donor);assert(confirm.disabled && !occupied(donor) && occupied(bag[2]));
  right(bag[1]);drag(bag[1],donor);confirm.dispatch("click");
  assert.equal(run("rolls"),1);assert(run("targetGear.extras[0]!==originalExtra"));
  assert(!occupied(bag[1]) && locked(bag[0]) && occupied(bag[0]));
  drag(bag[0],sale);assert(occupied(bag[0]));
  right(weaponSlot);assert(locked(weaponSlot));
  run("inventoryView.reset()");
  assert(occupied(weaponSlot) && [...bag,...equipment].every(slot=>!locked(slot)));
  assert.equal(run("JSON.stringify(itemCatalog)"),catalog);
  console.log(JSON.stringify({passed:true,languages,identicalCopies:true,sale:true,extraSlot:true,
    protectedTarget:true,cancelReservation:true,reset:true}));
}
main().catch(e=>{console.error(e);process.exit(1)});
