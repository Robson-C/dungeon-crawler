"use strict";
const assert = require("node:assert/strict");
const {setup} = require("./catalogo-idiomas.cjs");

async function main() {
  const {run, inventory, elements, equipment, drag, bag} = await setup();
  inventory.close();
  const stop = () => run("stopGameClock();characterLoading.stop()");
  stop();
  const check = (expected) => assert.equal(run("player.specialization"), expected);
  const point = stat => elements.get("level-up-" + stat).dispatch("click");
  const own = () => JSON.parse(run("JSON.stringify(player.intrinsicAttributes)"));
  const ids = ["momentum","vitality","overcharge","mastery"];
  const keys = ["strength","stamina","willpower","power"];

  // All sets of tied leaders, plus every unique leader with a one-point margin.
  for (let mask=1; mask<=15; mask++) {
    const values = {armor:999, maxEnergy:999, fireResistance:99};
    for (const [i,key] of keys.entries()) values[key] = 50 + ((mask>>i)&1);
    const expected = (mask & (mask-1)) === 0 ? ids[Math.log2(mask)] : null;
    assert.equal(run(`specializationFor(${JSON.stringify(values)})`), expected);
  }
  const pairs = [
    ["human","adventurer",null,null],
    ["robot","adventurer",null,"momentum"],
    ["human","guardian",null,"vitality"],
    ["skeleton","adventurer",null,"overcharge"],
    ["draconic","adventurer",null,"mastery"],
    ["human","adventurer","tenaz","vitality"],
    ["human","adventurer","reforcado",null]
  ];
  for (const [race,job,title,expected] of pairs) {
    const preview = run(`initialCharacterStats("${race}","${job}",${JSON.stringify(title)})`);
    assert.equal(preview.specialization,expected);
    for (const key of keys) assert.equal(preview.intrinsicAttributes[key],preview[key]);
  }

  // Human Adventurer starts tied at 11. Equipment + Rage must not influence the next point.
  check(null);
  const initial = own();
  assert.deepEqual(initial,{strength:11,stamina:11,willpower:11,power:11});
  inventory.show();
  const ring = equipment.find(button=>button.dataset.equipment==="ring");
  assert(run(`inventoryView.addItem({...itemCatalog.find(i=>i.category==="ring"),
    baseStat:{stat:"power",value:60},extras:[],grantedAbility:"rage"})`));
  drag(bag[0],ring);
  inventory.close();
  assert.equal(run("player.power"),71);
  check(null);
  run('abilities.activate(abilities.inspect().slots.indexOf("rage"))');
  assert(run("player.strength>player.stamina && abilities.inspect().rage!==null"));
  run("gainExperience(2*experiencePerLevel)");
  for (const key of keys) assert.equal(elements.get("level-up-"+key+"-value").textContent,"11");
  point("stamina"); check("vitality");
  point("willpower"); check(null);
  point("willpower"); check("overcharge");
  point("willpower"); check("overcharge");
  assert.deepEqual(own(),{strength:11,stamina:12,willpower:14,power:11});
  inventory.show(); drag(ring,bag[0]); inventory.close();
  assert.equal(run("player.power"),11);
  check("overcharge");
  run("abilities.reset();enterFloor(2)");
  assert.equal(run("player.strength"),11);
  check("overcharge");
  const before = own();
  run('gainExperience(experiencePerLevel);chooseLevelUpAttribute("armor")');
  assert.deepEqual(own(),before);
  point("strength"); point("strength");
  check("overcharge");
  run("gainExperience(experiencePerLevel)");
  point("strength"); check(null);
  point("strength"); check("momentum");
  point("power"); check("momentum");
  assert.equal(own().power,11);

  await run("startRun()"); stop();
  check(null);
  assert.deepEqual(own(), initial);
  run(`showMenu();
    for(let i=0;i<5;i++) titleProgress.completeRun(Object.freeze({total:0}));
    if(!selectHeroTitle("erudito")) throw Error("title selection");`);
  await run("startRun()"); stop();
  check("mastery");
  assert.equal(own().power,12);
  // Title grants Mastery immediately. Effective Power alone never grants it.
  assert.equal(run("doubleAttackCuts(player)"),3);
  assert.equal(run("doubleAttackCuts({power:50})"),2);
  assert.equal(run("player.overload"),0);
  assert.equal(run("selectHeroTitle('tenaz')"),false);
  check("mastery");
  console.log("PASS: 15 leader sets, 7 previews, real item and Rage, individual points, floor, restart, title, existing evolution threshold");
}
main().catch(error=>{console.error(error);process.exitCode=1;});
