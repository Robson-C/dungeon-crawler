const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, inventory, bag, equipment, drag } = await setup();
  const slot = category => equipment.find(button => button.dataset.equipment === category);
  const addAndEquip = item => {
    const index = bag.findIndex(button => !button.children.length);
    assert(index >= 0, "The equipment test needs an empty bag slot");
    assert(run(`inventoryView.addItem(globalThis.bonusItem)`));
    drag(bag[index], slot(item.category));
  };
  const items = [
    { category: "head", name: "Elmo de teste", baseStat: { stat: "armor", value: 1 },
      extras: [{ stat: "power", value: 2 }, { stat: "maxEnergy", value: 4 }] },
    { category: "armor", name: "Armadura de teste", baseStat: { stat: "armor", value: 1 },
      extras: [{ stat: "maxHealth", value: 3 }] },
    { category: "boots", name: "Botas de teste", baseStat: { stat: "armor", value: 1 },
      extras: [{ stat: "stamina", value: 2 }, { stat: "fireResistance", value: 15 }] },
    { category: "necklace", name: "Colar de teste", baseStat: null,
      extras: [{ stat: "strength", value: 2 }, { stat: "fireDamage", damage: { min: 1, max: 1 } }] },
    { category: "ring", name: "Anel de teste", baseStat: { stat: "willpower", value: 1 },
      extras: [{ stat: "lightningDamage", damage: { min: 1, max: 1 } }] },
    { category: "weapon", name: "Arma de teste", damage: { min: 1, max: 1 },
      extras: [{ stat: "armor", value: 1 }] }
  ];

  run("Object.assign(player,{health:40,maxHealth:100,energy:30,maxEnergy:90,armor:10,strength:12,stamina:10,willpower:9,power:11})");
  for (const item of items) {
    run("globalThis.bonusItem=" + JSON.stringify(item));
    addAndEquip(item);
  }
  assert.deepEqual(JSON.parse(JSON.stringify(run(`({armor:player.armor,strength:player.strength,stamina:player.stamina,
    willpower:player.willpower,power:player.power,fireResistance:player.fireResistance,
    maxHealth:player.maxHealth,maxEnergy:player.maxEnergy,health:player.health,energy:player.energy})`))),
    { armor: 14.4, strength: 14, stamina: 12, willpower: 10, power: 13,
      fireResistance: 15, maxHealth: 123, maxEnergy: 104, health: 40, energy: 30 });
  assert.equal(run("player.equipmentBonuses.elementalDamage.fire.min"), 1);
  assert.equal(run("player.equipmentBonuses.elementalDamage.lightning.max"), 1);
  run("refreshEquipmentBonuses();refreshEquipmentBonuses()");
  assert.deepEqual(JSON.parse(JSON.stringify(run("[player.armor,player.strength,player.maxHealth,player.maxEnergy]"))), [14.4,14,123,104]);
  run(`inventoryView.getEquipped("weapon").damage={min:1,max:1};floor.tiles.fill(1);
    floor.enemies=[{...enemySpawn,x:178,y:160,health:100,armor:0,fireResistance:50,lightningResistance:0}];
    player.x=160;player.y=160;swing={direction:0,started:0,checked:0,hit:false,x:160,y:160};checkSwordHit(150)`);
  assert.equal(run("floor.enemies[0].health"), 83,
    "Basic attack includes physical and matching elemental equipment damage");

  // Removing a gear piece removes only its contribution and never heals/recharges.
  drag(slot("armor"), bag.find(button => !button.children.length));
  assert.deepEqual(JSON.parse(JSON.stringify(run("[player.maxHealth,player.health,player.maxEnergy,player.energy]"))), [120,40,104,30]);
  // A resistance on an enemy mitigates only the matching elemental contribution.
  assert.equal(run("rollEquipmentElementalDamage({fireResistance:50,lightningResistance:0})"), 2);

  console.log(JSON.stringify({
    result: "passed",
    equippedCategories: items.map(item => item.category),
    cases: "Base stats, repeated aggregation, maxima without free healing, elemental ranges, idempotent refresh and matching resistance"
  }, null, 2));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
