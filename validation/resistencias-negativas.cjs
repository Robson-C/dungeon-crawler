const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, elements, stats, inventory, bag, equipment, drag, equipAbility } = await setup();
  const near = (actual, expected) => assert(Math.abs(actual - expected) < 1e-8,
    `${actual} != ${expected}`);
  const resistanceStats = ["fireResistance", "iceResistance", "poisonResistance", "lightningResistance"];
  const cases = [[-150,250],[-100,200],[-30,130],[-10,110],[-.5,100.5],
    [0,100],[25,75],[99,1],[100,1],[150,1]];
  for (const [resistance, expected] of cases)
    near(run(`elementalDamageAfterResistance(100,${resistance})`), expected);
  near(run("elementalDamageAfterResistance(3,-10)"), 3.3);
  assert.equal(run("elementalDamageAfterResistance(.1,-10)"), 1);
  assert.equal(run("physicalDamageAfterArmor(20,-30)"), 20);
  assert.equal(run("physicalDamageAfterArmor(20,30)"), 10);

  function fresh(extra = {}) {
    run(`startRun(); floor.tiles.fill(1); floor.drops=[];
      Object.assign(player,{x:160,y:160,health:100,maxHealth:100,energy:100,maxEnergy:100,
        strength:12,intellect:10,stamina:0,willpower:0,titleId:null,finished:false});
      floor.enemies=[{...enemySpawn,type:'skeleton',x:178,y:160,health:1000,maxHealth:1000,
        armor:0,state:'recovery',remaining:1000,...${JSON.stringify(extra)}}];
      gameTime=0;previous=null;damageNumbers.length=0;Math.random=()=>.5;updateCamera();`);
    inventory.close();
  }
  function equip(item) {
    inventory.show();
    const index = bag.findIndex(slot => !slot.children.length);
    assert(index >= 0);
    assert(run(`inventoryView.addItem(${JSON.stringify(item)})`));
    drag(bag[index], equipment.find(slot => slot.dataset.equipment === item.category));
    inventory.close();
  }
  function cast(id) {
    equipAbility(id);
    run(`abilities.assign(0,'${id}');abilities.activate(0)`);
    if (run("abilities.isAiming()"))
      assert(run(`abilities.confirm({x:178,y:${id === "poison" ? 160 : 150}})`));
  }
  function hit() {
    run("swing={direction:0,started:gameTime,checked:0,hit:false,x:160,y:160};checkSwordHit(gameTime+150)");
  }

  // Exercise each elemental source through the actual basic-attack path.
  fresh({ fireResistance:-10, iceResistance:-30, poisonResistance:-100, lightningResistance:-5 });
  equip({category:"weapon",name:"Arma elemental de teste",damage:{min:3,max:3},
    extras:["fireDamage","iceDamage","poisonDamage","lightningDamage"].map(stat =>
      ({stat,damage:{min:10,max:10}}))});
  hit();
  near(run("1000-floor.enemies[0].health"), 69.5); // 15 physical + 54.5 elemental.
  assert.deepEqual(Array.from(run("damageNumbers"), number => number.value), [15,11,13,20,10]);
  near(run("floor.enemies[0].health"), 930.5); // No truncation of internal damage.

  fresh(Object.fromEntries(resistanceStats.map(stat => [stat,-100])));
  run("inventoryView.getEquipped('weapon').damage={min:3,max:3}");hit();
  near(run("1000-floor.enemies[0].health"), 15);
  assert.equal(run("damageNumbers.length"), 1, "Weakness cannot create absent elemental components");

  for (const [id, stat, resistance, expected] of [
    ["fire","fireResistance",-30,19.5],
    ["chain","lightningResistance",-10,13.2],
    ["ice","iceResistance",-100,20],
    ["poison","poisonResistance",-50,36]
  ]) {
    fresh({[stat]:resistance});cast(id);
    if (id === "ice") run("abilities.breakIce(floor.enemies[0]);abilities.breakIce(floor.enemies[0])");
    for (let time = 50; time <= (id === "poison" ? 5000 : 500); time += 50)
      run(`gameTime=${time};abilities.tick(.05)`);
    near(run("1000-floor.enemies[0].health"), expected);
    if (id === "poison") assert.equal(run("damageNumbers.length"), 8);
  }

  // Existing creation and sheet formatters must keep signs and floor fractions.
  fresh();
  run(`globalThis.savedHumanModifiers={...raceDefinitions.human.modifiers};
    Object.assign(raceDefinitions.human.modifiers,
      ${JSON.stringify(Object.fromEntries(resistanceStats.map(stat => [stat,-10])))});
    updateCharacter();`);
  for (const stat of resistanceStats)
    assert.equal(elements.get(`creation-${stat}`).textContent, "-10");
  run("raceDefinitions.human.modifiers=globalThis.savedHumanModifiers;updateCharacter()");
  run(`Object.assign(player,${JSON.stringify(Object.fromEntries(resistanceStats.map(stat => [stat,-30])))});showCharacterSheet()`);
  for (const stat of resistanceStats)
    assert.equal(stats.find(field => field.dataset.stat === stat).textContent, "-30");
  equip({category:"boots",name:"Botas de resistência de teste",extras:[{stat:"fireResistance",value:20}]});
  run("refreshEquipmentBonuses();refreshEquipmentBonuses();showCharacterSheet()");
  near(run("player.fireResistance"), -10);
  assert.equal(stats.find(field => field.dataset.stat === "fireResistance").textContent, "-10");
  inventory.show();drag(equipment.find(slot => slot.dataset.equipment === "boots"), bag.find(slot => !slot.children.length));
  near(run("player.fireResistance"), -30);
  run("player.fireResistance=-10.5;showCharacterSheet()");
  assert.equal(stats.find(field => field.dataset.stat === "fireResistance").textContent, "-11");
  near(run("player.fireResistance"), -10.5);

  console.log(JSON.stringify({result:"passed",formulaCases:cases.length,
    cases:"Four weapon elements, physical isolation, absent elements, fire cone, lightning chain, ice break once, eight poison pulses, signed creation/sheet, equipment swaps and fractional state",
    validation:"Local Node/Canvas and simulated DOM; no layout change or browser required"}, null, 2));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
