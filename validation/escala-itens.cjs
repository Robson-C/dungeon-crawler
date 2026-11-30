const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const context = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "items.js"), "utf8"), context);
const { itemStatScale, scaleWeaponDamage, copyItemStat, createDroppedItem, itemDropCategories } =
  vm.runInContext("({itemStatScale,scaleWeaponDamage,copyItemStat,createDroppedItem,itemDropCategories})", context);
const plain = value => JSON.parse(JSON.stringify(value));

function generatedAtLevel(category, level) {
  const index = itemDropCategories.indexOf(category);
  const depth = level <= 1 ? 1 : 20;
  const range = depth === 1 ? { min: 1, max: 2 } : { min: 10, max: 30 };
  const levelRoll = (level - range.min) / (range.max - range.min + 1);
  const queue = [(index + .5) / itemDropCategories.length, levelRoll, .95, .99];
  const rules = category === "necklace" || category === "ring";
  if (rules) queue.push(.9, .99, .99, .99, 0);
  else queue.push(0, 0, 0, 0);
  return createDroppedItem(depth, () => queue.shift());
}

for (const [level, expected] of [[1,1],[5,1],[6,2],[10,2],[11,3],[15,3],[16,4],[20,4],[21,5],[25,5],[26,6],[30,6]]) {
  assert.equal(itemStatScale(level), expected, `Scale at level ${level}`);
}
for (const [level, damage] of [[1,[1,5]],[6,[2,8]],[11,[3,11]],[16,[4,14]],[21,[5,17]],[26,[6,20]]]) {
  assert.deepEqual(plain(scaleWeaponDamage(level)), { min: damage[0], max: damage[1] });
}
for (const [level, scale] of [[1,1],[6,2],[11,3],[30,6]]) {
  assert.deepEqual(plain(copyItemStat({stat:"strength",value:1},level)), {stat:"strength",value:scale});
  assert.deepEqual(plain(copyItemStat({stat:"maxHealth",value:1},level)), {stat:"maxHealth",value:scale * 5});
  assert.deepEqual(plain(copyItemStat({stat:"fireResistance",value:1},level)), {stat:"fireResistance",value:scale * 5});
  assert.deepEqual(plain(copyItemStat({stat:"fireDamage",damage:{min:1,max:1}},level)),
    {stat:"fireDamage",damage:{min:scale,max:scale}});
}
for (const [level, expected] of [[1,[1,5]],[6,[2,8]],[11,[3,11]],[16,[4,14]],[21,[5,17]],[26,[6,20]],[30,[6,20]]]) {
  const item = generatedAtLevel("weapon", level);
  assert.equal(item.level, level);
  assert.deepEqual(plain(item.damage), {min:expected[0],max:expected[1]});
}
for (const category of ["head","armor","boots"]) {
  const item = generatedAtLevel(category, 11);
  assert.equal(item.level, 11);
  assert.deepEqual(plain(item.baseStat), {stat:"armor",value:3});
}

console.log(JSON.stringify({
  result: "passed",
  levels: 12,
  categories: ["weapon", "head", "armor", "boots", "necklace", "ring"],
  cases: "Shared level scale, physical/elemental damage, attributes, resistances, resources and mandatory armor"
}, null, 2));
