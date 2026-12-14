"use strict";
const assert = require("node:assert/strict");
const {setup} = require("./catalogo-idiomas.cjs");

async function main() {
  const {run, document, window, elements, inventory, equipment, bag, drag} = await setup();
  run("stopGameClock();characterLoading.stop()");
  const get = id => elements.get(id);
  function press(target, key, code, options = {}) {
    let prevented = false;
    const event = {key, code, target, preventDefault() { prevented = true; }, ...options};
    document.dispatch("keydown", event);
    window.dispatch("keydown", event);
    return prevented;
  }
  let checks = 0;
  function checkTab(target, blocked) {
    const focused = document.activeElement;
    for (const options of [{}, {shiftKey:true}, {repeat:true}, {ctrlKey:true},
      {ctrlKey:true,shiftKey:true}, {altKey:true}, {metaKey:true}]) {
      const shortcut = options.ctrlKey || options.altKey || options.metaKey;
      assert.equal(press(target, "Tab", "Tab", options), blocked && !shortcut);
      assert.equal(document.activeElement,focused);
      checks++;
    }
  }
  function checkSlots() {
    for (const slot of [...bag,...equipment]) {
      assert(!slot.title && !slot.getAttribute("title"));
      assert(slot.getAttribute("aria-label")?.trim());
    }
  }
  assert.equal(bag.length,30);
  assert.equal(equipment.length,7);
  run("inventoryView.setExtraAccessory(true)");
  for (const lang of run("creationLanguages")) {
    run('gameLanguage.set("'+lang+'")');
    checkSlots();
  }
  run('gameLanguage.set("es")');
  assert.match(bag[14].getAttribute("aria-label"),/^Mochila 15:/);
  bag[14].dispatch("pointerenter");
  assert(get("item-tooltip").hidden);
  checkTab(bag[14],true);
  checkTab(equipment[1],true);
  run("inventoryView.addItem(gameItems.curvedSabre)");
  bag[0].dispatch("pointerenter");
  assert(!get("item-tooltip").hidden && !get("equipped-tooltip").hidden);
  drag(bag[0],equipment[1]);
  drag(equipment[1],bag[14]);
  checkSlots();
  assert(press(inventory,"Escape","Escape"));
  assert(!inventory.open);
  checkTab(get("room"),true);
  assert(press(get("room"),"i","KeyI"));
  assert(inventory.open);
  checkSlots();
  run("showMenu()");
  checkTab(get("play"),true);
  get("play").dispatch("click");
  assert(!get("character-create").hidden);
  for (const target of [get("character-title"),get("race-current"),get("class-current"),
    get("title-slots").children[0],get("start")]) checkTab(target,true);
  get("back-character").dispatch("click");
  checkTab(get("play"),true);
  console.log(JSON.stringify({passed:true,keys:checks,slots:bag.length+equipment.length,languages:7}));
}
main().catch(error=>{console.error(error);process.exit(1)});
