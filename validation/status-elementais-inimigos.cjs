const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, inventory } = await setup();
  inventory.close();
  const expected = {
    skeleton: { fireResistance: 0, iceResistance: 25, poisonResistance: 50, lightningResistance: 0 },
    slime: { fireResistance: 25, iceResistance: 0, poisonResistance: 75, lightningResistance: 0 },
    rat: { fireResistance: 0, iceResistance: 0, poisonResistance: 25, lightningResistance: 0 },
    beetle: { fireResistance: 0, iceResistance: 25, poisonResistance: 0, lightningResistance: 25 },
    armor: { fireResistance: 25, iceResistance: 25, poisonResistance: 0, lightningResistance: 50 }
  };
  for (const [type, profile] of Object.entries(expected)) {
    for (const [stat, value] of Object.entries(profile)) {
      assert.equal(run(`enemyBaseStats.${type}.${stat}`), value, `${type} ${stat}`);
    }
  }
  run(`player.equipmentBonuses={elementalDamage:{fire:{min:10,max:10},ice:{min:0,max:0},
    poison:{min:0,max:0},lightning:{min:0,max:0}}}`);
  const results = {};
  for (const [type, profile] of Object.entries(expected)) {
    const fire = run(`rollEquipmentElementalDamage(enemyBaseStats.${type})`);
    run(`player.equipmentBonuses.elementalDamage={fire:{min:0,max:0},ice:{min:10,max:10},
      poison:{min:0,max:0},lightning:{min:0,max:0}}`);
    const ice = run(`rollEquipmentElementalDamage(enemyBaseStats.${type})`);
    run(`player.equipmentBonuses.elementalDamage={fire:{min:10,max:10},ice:{min:0,max:0},
      poison:{min:0,max:0},lightning:{min:0,max:0}}`);
    results[type] = { fire, ice };
    const expectedFire = 10 * (1 - profile.fireResistance / 100);
    assert.equal(results[type].fire, expectedFire, `${type} fire mitigation`);
  }
  assert.equal(results.slime.fire, 7.5);
  assert.equal(results.armor.fire, 7.5);
  assert.equal(results.slime.ice, 10);
  assert.equal(results.armor.ice, 7.5);
  console.log(JSON.stringify({
    result: "passed",
    profiles: expected,
    cases: "Generated family resistances and elemental equipment mitigation per enemy"
  }, null, 2));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
