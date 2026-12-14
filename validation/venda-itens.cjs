const assert = require("node:assert/strict");
const { setup } = require("./catalogo-idiomas.cjs");
const { itemName } = require("./harness.cjs");

async function main() {
  const { run, inventory, bag, equipment, weaponSlot, drag, elements, document, window, stats } = await setup();
  const sellArea = elements.get("sell-dropzone"), hint = elements.get("sell-hint");
  const wealth = stats.find(field => field.dataset.stat === "manaPearls");
  sellArea.append(hint); // The minimal DOM does not parse the HTML parent/child relationships.
  const wallet = () => run("player.manaPearls");
  const held = () => document.documentElement.classList.contains("holding-item");
  const highlighted = () => sellArea.classList.contains("inventory-drop-target");
  async function fresh() {
    inventory.close();await run("startRun()");
    run("stopGameClock();characterLoading.stop();floor.enemies=[];floor.drops=[]");
    elements.get("open-inventory").dispatch("click");
    assert(inventory.open);assert.equal(wallet(), 0);
  }
  function add(id = "curved-sabre") {
    run(`inventoryView.addItem(itemCatalog.find(item=>item.id===${JSON.stringify(id)}))`);
    return bag.find(slot => itemName(slot) !== "vazio");
  }
  function begin(slot, target = sellArea, pointerId = 7) {
    slot.dispatch("pointerdown", { pointerId, isPrimary: true, button: 0, clientX: 0, clientY: 0 });
    document.hit = target;
    inventory.dispatch("pointermove", { pointerId, clientX: 30, clientY: 30 });
  }
  function release(pointerId = 7, button = 0) {
    inventory.dispatch("pointerup", { pointerId, button, clientX: 30, clientY: 30 });
  }
  function clean() {
    assert(!held());assert(!highlighted());assert.equal(hint.textContent, "Arraste aqui");
  }

  await fresh();let slot = add();begin(slot, hint);
  assert(highlighted(), "The entire sell area, including its text, accepts the item");
  assert.equal(hint.textContent, "1 Pérola de Mana");
  assert.equal(wallet(), 0, "Hovering cannot sell an item");
  release(99);assert(held(), "Another pointer cannot finish the sale");
  release();clean();
  assert.equal(itemName(slot), "vazio");assert.equal(wallet(), 1);assert.equal(wealth.textContent, "1");
  assert.equal(elements.get("inventory-feedback").textContent, "Sabre de lâmina curva vendido por 1 Pérola de Mana.");
  release();sellArea.dispatch("drop");sellArea.dispatch("click");assert.equal(wallet(), 1, "Repeated/native events cannot credit again");

  // Catalog models without a rarity are normal, across all categories.
  let catalogSales = 0;
  for (const id of run("itemCatalog.map(item=>item.id)")) {
    slot = add(id);const before = wallet();drag(slot, sellArea);
    assert.equal(itemName(slot), "vazio");assert.equal(wallet(), before + 1);catalogSales++;
  }
  // Price depends only on rarity, including a high-level item with extras/ability.
  let raritySales=0;
  const catalogBefore=run("JSON.stringify(itemCatalog)");
  for(const category of ["weapon","head","armor","boots","necklace","ring"]) {
    for(const level of [1,99])for(const [rarity,value]of [["normal",1],["rare",2],["epic",3]]) {
      run(`inventoryView.addItem({...itemCatalog.find(item=>item.category==='${category}'),rarity:'${rarity}',level:${level},
        extras:${level===99?"[{stat:'strength',label:'Força',value:10000}]":"[]"},grantedAbility:${level===99?"'fire'":"null"}})`);
      slot=bag.find(button=>itemName(button)!=="vazio");const before=wallet();begin(slot);
      assert.equal(hint.textContent,`${value} ${value===1?"Pérola":"Pérolas"} de Mana`);
      assert.equal(wallet(),before,"Preview never credits the sale");release();clean();
      assert.equal(wallet(),before+value,`${rarity}/${category}/level ${level}`);
      assert.equal(itemName(slot),"vazio");
      assert.equal(wealth.textContent,String(before+value));
      assert(elements.get("inventory-feedback").textContent.endsWith(`vendido por ${value} ${value===1?"Pérola":"Pérolas"} de Mana.`));
      release();assert.equal(wallet(),before+value,"A repeated release cannot duplicate rare/epic credit");raritySales++;
    }
  }
  assert.equal(run("JSON.stringify(itemCatalog)"),catalogBefore,"Sale and rarity fixtures do not modify the original catalog");
  run("inventoryView.addItem(gameItems.curvedSabre);inventoryView.addItem(gameItems.curvedSabre)");
  const duplicates = bag.filter(slot => itemName(slot) !== "vazio");
  let before = wallet();drag(duplicates[0], sellArea);
  assert.equal(wallet(), before + 1);assert.equal(itemName(duplicates[1]), "Sabre de lâmina curva");
  drag(duplicates[1], sellArea);assert.equal(wallet(), before + 2);

  // The six new slots store real items and support sale, equipment, movement and focus.
  await fresh();assert.equal(bag.length, 30);
  run(`for(let i=0;i<${bag.length};i++)inventoryView.addItem(gameItems.curvedSabre)`);
  assert.equal(run("inventoryView.addItem(gameItems.curvedSabre)"), false, "The 31st item cannot enter a full bag");
  const firstRows = bag.slice(0, 24).map(itemName);
  for (const [index, lastRowSlot] of bag.slice(24).entries()) {
    assert.equal(itemName(lastRowSlot), "Sabre de lâmina curva");
    drag(lastRowSlot, sellArea);
    assert.equal(itemName(lastRowSlot), "vazio");assert.equal(wallet(), index + 1);
  }
  assert.deepEqual(bag.slice(0, 24).map(itemName), firstRows, "Selling the new row preserves the original four rows");
  assert(run("inventoryView.addItem(gameItems.curvedSabre)"));
  drag(bag[24], weaponSlot);
  assert.equal(itemName(weaponSlot), "Sabre de lâmina curva");assert.equal(itemName(bag[24]), "Espada de guarda reta");
  drag(bag[24], bag[29]);assert.equal(itemName(bag[24]), "vazio");
  assert.equal(itemName(bag[29]), "Espada de guarda reta");
  bag[29].focus();assert.equal(elements.get("item-tooltip-name").textContent, "Espada de guarda reta");
  drag(bag[29], sellArea);assert.equal(wallet(), 7);assert.equal(itemName(bag[29]), "vazio");

  // Equipment can be sold directly even with no empty bag space.
  let equippedSales = 0;
  for (const target of equipment) {
    await fresh();
    if (target !== weaponSlot) {
      const extra = target.dataset.equipment === "accessory";
      if (extra) run("inventoryView.setExtraAccessory(true)");
      const id = run(`itemCatalog.find(item=>item.category===${JSON.stringify(extra ? "ring" : target.dataset.equipment)}).id`);
      slot = add(id);drag(slot, target);
    }
    const sold = itemName(target);
    run(`for(let i=0;i<${bag.length};i++)inventoryView.addItem(gameItems.curvedSabre)`);
    assert(bag.every(slot => itemName(slot) !== "vazio"));
    drag(target, sellArea);assert.equal(wallet(), 1);assert.equal(itemName(target), "vazio");
    assert(!target.getAttribute("data-occupied"));assert(target.children[0].className === "equipment-placeholder");
    assert(elements.get("inventory-feedback").textContent.startsWith(sold + " vendido"));
    if (target === weaponSlot) assert.equal(run("inventoryView.getEquipped('weapon')"), null);
    equippedSales++;
  }
  await fresh();run("inventoryView.addItem({...itemCatalog.find(item=>item.category==='head'),rarity:'epic',level:99})");
  const epicHelmet=bag.find(button=>itemName(button)!=="vazio"),head=equipment.find(button=>button.dataset.equipment==="head");
  drag(epicHelmet,head);run(`for(let index=0;index<${bag.length};index++)inventoryView.addItem(gameItems.curvedSabre)`);
  assert(bag.every(slot=>itemName(slot)!=="vazio"));begin(head);assert.equal(hint.textContent,"3 Pérolas de Mana");release();
  assert.equal(wallet(),3);assert.equal(itemName(head),"vazio");equippedSales++;

  // Canceled or incomplete gestures keep their item and never credit pearls.
  let cancelCases = 0;
  for (const end of ["outside", "pointercancel", "lostpointercapture", "blur", "close", "escape", "right-release"]) {
    await fresh();slot = add();begin(slot);assert(highlighted());
    if (end === "outside") { document.hit = undefined;release(); }
    else if (end === "blur") (window.dispatch("blur"),window.dispatch("focus"));
    else if (end === "close") inventory.close();
    else if (end === "escape") window.dispatch("keydown", { code: "Escape" });
    else if (end === "right-release") release(7, 2);
    else inventory.dispatch(end, { pointerId: 7 });
    release();assert.equal(wallet(), 0);assert.equal(itemName(slot), "Sabre de lâmina curva");clean();cancelCases++;
  }
  await fresh();slot = add();
  slot.dispatch("pointerdown", { pointerId: 7, isPrimary: true, button: 0, clientX: 0, clientY: 0 });
  document.hit = sellArea;release();assert.equal(wallet(), 0);assert.equal(itemName(slot), "Sabre de lâmina curva");clean();
  begin(slot);document.hit = bag[1];inventory.dispatch("pointermove", { pointerId: 7, clientX: 35, clientY: 35 });
  assert(!highlighted());assert.equal(hint.textContent, "Arraste aqui");release();
  assert.equal(wallet(), 0);assert.equal(itemName(bag[1]), "Sabre de lâmina curva", "Leaving the sell area can still move the item normally");

  // A late rejection restores the item rather than discarding it.
  await fresh();slot = add();run("player.manaPearls=Number.MAX_SAFE_INTEGER");begin(slot);release();
  assert.equal(wallet(), Number.MAX_SAFE_INTEGER);assert.equal(itemName(slot), "Sabre de lâmina curva");clean();
  await fresh();slot = add();begin(slot);run("finishRun()");release();
  assert.equal(wallet(), 0);assert.equal(itemName(slot), "Sabre de lâmina curva");clean();
  await fresh();slot = add();run("gainExperience(experiencePerLevel)");begin(slot);assert(!highlighted());release();assert.equal(wallet(), 0);

  // Currency persists inside the run and resets with the next run, including after a death.
  await fresh();slot = add();drag(slot, sellArea);run("enterFloor(depth+1)");assert.equal(wallet(), 1);
  inventory.close();elements.get("open-inventory").dispatch("click");assert.equal(wealth.textContent, "1");
  run("finishRun()");elements.get("reset").dispatch("click");await run("startRunPending");run("stopGameClock();characterLoading.stop()");assert.equal(wallet(), 0);
  run("showCharacterSheet()");assert.equal(wealth.textContent, "0");
  assert(bag.every(slot => itemName(slot) === "vazio"));assert.equal(itemName(weaponSlot), "Espada de guarda reta");

  console.log(JSON.stringify({ result: "passed", catalogSales, raritySales, equippedSales, cancelCases,
    cases: "Bag/equipment/full bag, price/highlight/wealth, identical copies, repeated events/pointers, cancel/outside/escape/blur, failed credit rollback, death/level guards, floor and restart",
    limitation: "Local DOM/events; native browser drag appearance and hit areas not measured" }, null, 2));
}
main().catch(error => { console.error(error);process.exitCode = 1; });
