"use strict";
const assert = require("node:assert/strict");
const { setup } = require("./catalogo-idiomas.cjs");
const { itemName } = require("./harness.cjs");

async function main() {
  const {run, inventory, bag, equipment, elements, drag, document} = await setup();
  const get = id => elements.get(id), text = id => get(id).textContent;
  const change = code => run('gameLanguage.set("' + code + '")');
  run("stopGameClock();characterLoading.stop()");
  const languages = run("creationLanguages"), items = run("itemCatalog"), skills = run("abilityCatalog");
  const initial = run("JSON.stringify([itemCatalog,abilityCatalog,player])");
  assert.equal(languages.length,7);
  assert.equal(bag.length,30);
  assert.equal(items.length,75);
  assert.equal(skills.length,15);
  const dict = run("rankingContentLocales");
  for (const lang of languages) {
    change(lang);
    assert.equal(get("open-inventory").getAttribute("lang"),lang);
    assert.equal(text("inventory-button-label"),run('inventoryText.t("inventory")'));
    for (const k of ["health","energy","armor","strength","stamina","willpower","power",...run("resistanceKeys")]) {
      const label = text("inventory-label-"+k);
      assert.ok(label && !/undefined|\{/.test(label),lang+" "+k);
      if (k.endsWith("Resistance")) assert.equal(label,dict[lang].stat[k.replace("Resistance","ResistDetail")]);
    }
    for (const button of equipment) assert.ok(!button.getAttribute("aria-label").includes("undefined"));
    assert.equal(itemName(bag[29]),run('inventoryText.t("empty")'));
    assert.ok(run(`(() => {
      const drop={x:player.x,y:player.y,originX:player.x,originY:player.y,item:itemCatalog[0],startedAt:gameTime-5000};
      floor.drops.push(drop);
      return collectGroundDrop(drop,gameTime) && !floor.drops.includes(drop);
    })()`));
    assert.ok(text("game-feedback").includes(dict[lang].item[items[0].id]));
    assert.equal(get("game-feedback").getAttribute("lang"),lang);
    for (const [i,item] of items.entries()) {
      const rarity = ["normal","rare","epic"][i%3], ability = skills[i%skills.length];
      run(`inventoryView.clearBag();inventoryView.addItem({...itemCatalog[${i}],level:11,rarity:"${rarity}",
        grantedAbility:"${ability.id}", extras:[{stat:"strength",value:3}]})`);
      bag[0].dispatch("pointerenter");
      assert.ok(dict[lang].item[item.id] && dict[lang].skill[ability.id]);
      assert.equal(itemName(bag[0]),dict[lang].item[item.id]);
      assert.equal(text("item-tooltip-name"),dict[lang].item[item.id]);
      assert.equal(text("item-tooltip-level"),run("inventoryText.level(11)"));
      assert.equal(text("item-tooltip-rarity"),dict[lang].rarity[["Normal","Raro","Épico"][i%3]]);
      assert.equal(text("item-tooltip-ability-name"),dict[lang].skill[ability.id]);
      assert.ok(text("item-tooltip-stats").includes(dict[lang].stat.strength+" +3"));
      if (item.damage) assert.ok(text("item-tooltip-stats").startsWith(dict[lang].stat.damage+" "));
    }
    for (const stat of run("Object.values(itemDropRulesByCategory).flatMap(rule=>rule.extraStats.map(e=>e.stat))")) {
      assert.ok(run('inventoryText.stat("'+stat+'")'),lang+" "+stat);
    }
    run("inventoryView.clearBag()");
  }
  assert.equal(run("JSON.stringify([itemCatalog,abilityCatalog,player])"), initial);
  run("player.spells=abilityCatalog.map(s=>s.name);showInventorySpells()");
  for (const lang of languages) {
    change(lang);
    for (const [i,skill] of skills.entries()) assert.equal(get("inventory-spells").children[i].title,dict[lang].skill[skill.id]);
  }

  // Switch languages between pressing the die and confirming the sacrifice.
  run(`inventoryView.reset();player.characterClass="blacksmith";
    inventoryView.addItem({...itemCatalog[0],level:5,rarity:"rare",extras:[{stat:"strength",value:1}]});
    inventoryView.addItem({...itemCatalog[1],level:5,rarity:"epic"})`);
  bag[0].focus();
  const die = get("item-tooltip-status-list").children.at(-1).children[2];
  die.dispatch("click",{detail:1});
  assert.equal(get("item-reforge").hidden,false);
  drag(bag[1],get("reforge-sacrifice"));
  for (const lang of languages) {
    change(lang);
    assert.ok(inventory.open && !get("reforge-confirm").disabled);
    assert.ok(bag[1].classList.contains("reforge-reserved"));
    assert.equal(text("reforge-sacrifice-name"),dict[lang].item[items[1].id]);
    assert.equal(text("reforge-extra"),dict[lang].stat.strength+" +1");
    assert.equal(text("reforge-hint"),run('inventoryText.t("confirm")'));
    assert.equal(die.getAttribute("aria-label"),text("reforge-confirm")+" "+text("reforge-extra"));
  }
  get("reforge-confirm").dispatch("click");
  assert.equal(itemName(bag[1]),run('inventoryText.t("empty")'));
  assert.equal(itemName(bag[0]),dict.fr.item[items[0].id]);
  // Hover and change language before releasing the same pointer.
  const before = run("player.manaPearls"), point = {pointerId:8,button:0,isPrimary:true,clientX:0,clientY:0};
  bag[0].dispatch("pointerdown",point);
  document.hit = get("sell-dropzone");
  inventory.dispatch("pointermove",{...point,clientX:30,clientY:30});
  for (const lang of languages) {
    change(lang);
    assert.equal(text("sell-hint"),run("inventoryText.price(2)"));
    assert.equal(run("player.manaPearls"),before);
  }
  inventory.dispatch("pointerup",{...point,clientX:30,clientY:30});
  assert.equal(run("player.manaPearls"),before+2);
  assert.ok(text("inventory-feedback").includes(dict.fr.item[items[0].id]));
  console.log(JSON.stringify({passed:true,cards:languages.length*items.length,spells:languages.length*skills.length,slots:bag.length,pickups:languages.length,liveReforge:true,liveSale:true}));
}
main().catch(error=>{console.error(error);process.exit(1)});
