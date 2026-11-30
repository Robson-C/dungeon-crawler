const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { setup, itemName } = require("./harness.cjs");

const plain = value => JSON.parse(JSON.stringify(value));

async function main() {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "items.js"), "utf8"), context);
  const { createDroppedItem, itemDropCategories, itemDropRulesByCategory, itemRarityRules } =
    vm.runInContext("({createDroppedItem,itemDropCategories,itemDropRulesByCategory,itemRarityRules})", context);
  const categories = ["head", "armor", "boots"];
  const rarityCounts = [[50, 50, 0, 0], [20, 50, 30, 0], [0, 30, 50, 20]];
  const expected = {
    head: ["intellect", "willpower", "maxEnergy", "fireResistance", "iceResistance",
      "poisonResistance", "lightningResistance", "strength", "stamina"],
    armor: ["maxHealth", "maxEnergy", "fireResistance", "iceResistance", "poisonResistance",
      "lightningResistance", "strength", "stamina", "willpower", "intellect"],
    boots: ["stamina", "strength", "willpower", "intellect", "maxHealth", "maxEnergy",
      "fireResistance", "iceResistance", "poisonResistance", "lightningResistance"]
  };
  const weights = {
    head: [20, 15, 15, 10, 10, 10, 10, 5, 5],
    armor: [20, 20, 10, 10, 10, 10, 5, 5, 5, 5],
    boots: [20, 10, 10, 5, 10, 5, 10, 10, 10, 10]
  };
  const high = .999999999;
  const categoryRoll = category => (itemDropCategories.indexOf(category) + .5) / itemDropCategories.length;
  function generate(category, { rarity = 0, count = 0, extras = [], appearance = 0, level = 0 } = {}) {
    const queue = [categoryRoll(category), level, rarity, count, ...extras, appearance];
    const item = createDroppedItem(1, () => {
      assert(queue.length, "Generation requested an unexpected random value");
      return queue.shift();
    });
    assert.equal(queue.length, 0, "Every random value belongs to a defined generation stage");
    return item;
  }

  assert.deepEqual(plain(itemRarityRules.map(rule => rule.extraCounts.map(entry => entry.weight))),
    [[50, 50], [20, 50, 30], [30, 50, 20]]);
  for (const category of categories) {
    const rules = itemDropRulesByCategory[category];
    assert.equal(rules.baseStat.stat, "armor");
    assert.equal(rules.baseStat.value, 1);
    assert.deepEqual(plain(rules.extraStats.map(stat => stat.stat)), expected[category]);
    assert.equal(rules.extraStats.reduce((sum, stat) => sum + stat.weight, 0), 100);
    for (const [rarityIndex, counts] of rarityCounts.entries()) {
      const actual = [0, 0, 0, 0];
      for (let step = 0; step < 100; step++) {
        let count = 0, remaining = step;
        while (remaining >= counts[count]) remaining -= counts[count++];
        const item = generate(category, { rarity: [0, .6, .9][rarityIndex], count: (step + .5) / 100,
          extras: Array(count).fill(0) });
        assert.equal(item.baseStat.stat, "armor");
        actual[item.extras.length]++;
      }
      assert.deepEqual(actual, counts, `${category} rarity quantity`);
    }
    for (let index = 0; index < expected[category].length; index++) {
      const chosen = (weights[category].slice(0, index).reduce((sum, value) => sum + value, 0) +
        weights[category][index] / 2) / 100;
      const item = generate(category, { rarity: .9, count: .1, extras: [chosen] });
      assert.equal(item.extras.length, 1);
      assert.equal(item.extras[0].stat, expected[category][index]);
    }
    for (const base of [0, high]) {
      const item = generate(category, { rarity: 0, count: high, extras: [base] });
      assert.equal(item.extras.length, 1);
      assert.equal(item.baseStat.stat, "armor");
    }
    const appearances = new Set();
    for (let index = 0; index < 10; index++) {
      const item = generate(category, { appearance: (index + .5) / 10 });
      appearances.add(item.id);
    }
    assert.equal(appearances.size, 10, `${category} appearances remain reachable`);
  }

  // The live death/drop path now gives an armor item its base and extra status.
  const { run, inventory, bag, equipment, drag, clickWorld, elements } = await setup();
  inventory.close();
  run(`inventoryView.clearBag();floor.tiles.fill(1);floor.drops=[];depth=1;
    floor.stairs={left:800,right:832,top:400,bottom:432};
    Object.assign(player,{x:160,y:160,health:100,finished:false,xp:0,level:1});
    floor.enemies=[{...enemySpawn,x:178,y:160,health:0}];
    globalThis.categoryRolls=[0,.25,0,.4,.5,.1,.5,.99];
    Math.random=()=>{if(!categoryRolls.length)throw Error('Armor loot rerolled');return categoryRolls.shift();};
    dropEnemyItem(floor.enemies[0]);globalThis.generatedHelmet=floor.drops[0].item;
    gameTime=0;previous=null;updateCamera();frame(0);`);
  const drop = run("floor.drops[0]");
  for (let time = 50; time <= 650; time += 50) run(`frame(${time})`);
  clickWorld(drop.x, drop.y - 2);
  for (let time = 700; time <= 1100; time += 50) run(`frame(${time})`);
  assert.equal(run("floor.drops.length"), 0);
  assert.equal(itemName(bag[0]), run("generatedHelmet.name"));
  inventory.show();
  bag[0].dispatch("pointerenter");
  assert.equal(elements.get("item-tooltip-level").textContent, "Nível 1");
  assert.equal(elements.get("item-tooltip-rarity").textContent, "Normal");
  assert.equal(elements.get("item-tooltip-rarity").dataset.rarity, "normal");
  assert.equal(elements.get("item-tooltip-status-list").children.length, 2);
  assert.equal(elements.get("item-tooltip-stats").textContent, "Armadura +1\nIntelecto +1");
  assert(elements.get("item-tooltip-ability").hidden, "The deterministic armor fixture has no skill");
  const helmetSlot = equipment.find(slot => slot.dataset.equipment === "head");
  drag(bag[0], helmetSlot);
  assert.equal(run("inventoryView.getEquipped('head')===generatedHelmet"), true);
  helmetSlot.dispatch("pointerenter");
  assert.equal(elements.get("item-tooltip-stats").textContent, "Armadura +1\nIntelecto +1");

  console.log(JSON.stringify({result: "passed", categories, rarityCounts,
    cases: "Mandatory armor base, shared rarity quantities, weighted extras, repeats/appearances and live helmet tooltip",
    limitation: "Local DOM/events and Canvas; bonus application is covered by bonus-equipamentos.cjs"}, null, 2));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
