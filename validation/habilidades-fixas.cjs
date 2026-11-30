const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, elements, races, classes, inventory, window, clickWorld, equipAbility } = await setup();
  const bar = elements.get("ability-slots");
  const picker = elements.get("ability-picker");
  const hookChoice = elements.get("ability-choices").children.find(button =>
    button.dataset.ability === "hook");
  const json = expression => JSON.stringify(run(expression));
  let combinations = 0;
  let lockedAttempts = 0;
  let casts = 0;

  for (const race of races) for (const characterClass of classes) {
    inventory.close();
    races.forEach(option => option.checked = option === race);
    classes.forEach(option => option.checked = option === characterClass);
    run("updateCharacter()");
    elements.get("start").dispatch("click");

    const expectedFixed = [];
    if (race.value === "draconic") expectedFixed.push("fire");
    if (race.value === "demon") expectedFixed.push("iron");
    if (race.value === "ghost") expectedFixed.push("decoy");
    if (characterClass.value === "alchemist") expectedFixed.push("poison");
    if (characterClass.value === "healer") expectedFixed.push("heal");
    const expectedNames = expectedFixed.map(id =>
      ({fire:"Sopro de Fogo",poison:"Frasco Venenoso",iron:"Pele de Ferro",decoy:"Isca Ilusória",heal:"Cura"})[id]);
    assert.equal(bar.children.length, 5);
    assert.equal(json("abilities.inspect().slots"),
      JSON.stringify(Array.from({length:5},(_,index)=>expectedFixed[index]||null)));
    assert.equal(json("abilities.inspect().fixedSlots"), JSON.stringify(expectedFixed));
    assert.equal(json("player.spells"), JSON.stringify(expectedNames));
    run("showCharacterSheet()");
    assert.equal(elements.get("no-spells").hidden, expectedFixed.length > 0);
    assert.deepEqual(elements.get("inventory-spells").children.map(item => item.getAttribute("aria-label")), expectedNames);
    assert.deepEqual(elements.get("inventory-spells").children.map(item => item.children[0].src),
      expectedFixed.map(id => `assets/abilities/${id}.webp`));

    for (let slot = 0; slot < 5; slot++) {
      const fixed = slot < expectedFixed.length;
      const button = bar.children[slot];
      assert.equal(button.dataset.fixed, String(fixed));
      assert.equal(button.getAttribute("aria-haspopup"), String(!fixed));
      if (!fixed) continue;
      assert(!button.title,"Ability details use the game tooltip instead of a browser title");
      assert(button.getAttribute("aria-label").includes("Habilidade fixa"));
      assert.equal(button.getAttribute("aria-controls"), undefined);
      button.dispatch("click");
      assert(picker.hidden, "A fixed slot cannot open the picker");
      assert(!run("abilities.isAiming()"), "Clicking the icon retains the numeric activation controls");
      for (const id of ["double", "hook", "iron", "fire", "poison"]) {
        run("abilities.assign(" + slot + ",'" + id + "')");
        assert.equal(run("abilities.inspect().slots[" + slot + "]"), expectedFixed[slot]);
        assert.equal(json("abilities.inspect().fixedSlots"), JSON.stringify(expectedFixed));
        lockedAttempts++;
      }
    }

    // A free slot still changes through the same picker handlers.
    equipAbility("hook");
    const freeSlot = expectedFixed.length;
    bar.children[freeSlot].dispatch("click");
    assert(!picker.hidden);
    hookChoice.dispatch("click");
    assert(picker.hidden);
    assert.equal(run("abilities.inspect().slots[" + freeSlot + "]"), "hook");
    assert.equal(json("abilities.inspect().slots.slice(0," + expectedFixed.length + ")"),
      JSON.stringify(expectedFixed));

    run(`floor.tiles.fill(1);floor.drops=[];
      floor.enemies=[{...enemySpawn,type:'skeleton',x:180,y:160,health:200,armor:0,
        fireResistance:0,poisonResistance:0,state:'recovery',remaining:1000}];
      floor.stairs={left:800,right:832,top:400,bottom:432};
      Object.assign(player,{x:160,y:160,health:player.maxHealth,energy:player.maxEnergy,intellect:10,
        stamina:0,willpower:0,finished:false});
      gameTime=0;previous=null;regenerationElapsedMs=0;updateCamera();`);
    let expectedEnergy = run("player.energy");
    for (let slot = 0; slot < expectedFixed.length; slot++) {
      const id = expectedFixed[slot];
      const cost = ({fire:18,poison:22,iron:15,decoy:16,heal:20})[id];
      const deadline = ({fire:4000,poison:6000,iron:8000,decoy:7000,heal:6000})[id];
      if (id === "heal") run("player.health=player.maxHealth-30");
      const beforeHealth = run("player.health");
      const beforeArmor = run("player.armor");
      const target = { x: 180, y: 150 };
      // Both number rows activate the appropriate fixed slot.
      window.dispatch("keydown", { code: (slot === 0 ? "Digit" : "Numpad") + (slot + 1) });
      if (id === "iron") {
        assert(!run("abilities.isAiming()"));
        assert.equal(run("player.armor"),beforeArmor+run("player.strength")*.5);
      } else if (id === "heal") {
        assert(!run("abilities.isAiming()"));
        assert.equal(run("player.health"),beforeHealth+20);
      } else {
        assert.equal(run("abilities.inspect().aiming"), id);
        clickWorld(target.x, target.y);
      }
      assert(!run("abilities.isAiming()"));
      if (id === "decoy") {
        assert.equal(run("abilities.getDecoy().appearance.race"), "ghost");
        assert.equal(run("abilities.getDecoy().appearance.characterClass"),characterClass.value);
        assert.equal(run("abilities.getDecoy().health"),2);
      }
      expectedEnergy -= cost;
      assert.equal(run("player.energy"), expectedEnergy);
      assert.equal(run("abilities.inspect().cooldowns.get('" + id + "')"), deadline);
      const effects = json("abilities.inspect().effects");
      window.dispatch("keydown", { code: "Digit" + (slot + 1) });
      assert(!run("abilities.isAiming()"));
      assert.equal(run("abilities.confirm({x:180,y:150})"), false);
      assert.equal(run("player.energy"), expectedEnergy);
      assert.equal(json("abilities.inspect().effects"), effects);
      // A granted equipment copy in a free slot shares the fixed cooldown.
      equipAbility(id,"necklace");
      run("abilities.assign(4,'" + id + "')");
      window.dispatch("keydown", { code: "Digit5" });
      assert(!run("abilities.isAiming()"));
      assert.equal(run("player.energy"), expectedEnergy);
      casts++;
    }
    if (expectedFixed.includes("fire")) assert.equal(run("floor.enemies[0].health"), 185);
    if (expectedFixed.includes("poison")) {
      run("gameTime=1350;abilities.tick(0)");
      assert.equal(run("floor.enemies[0].health"), expectedFixed.includes("fire") ? 179 : 194);
    }

    const expectedAvailable = json("player.spells");
    const beforeFloor = json("abilities.inspect().slots");
    const cooldowns = json("[...abilities.inspect().cooldowns]");
    run("gainExperience(experiencePerLevel)");
    elements.get("level-up-strength").dispatch("click");
    elements.get("level-up-intellect").dispatch("click");
    assert.equal(run("player.level"), 2);
    assert.equal(json("abilities.inspect().slots"), beforeFloor);
    assert.equal(json("[...abilities.inspect().cooldowns]"), cooldowns);
    assert.equal(json("player.spells"), expectedAvailable);
    run("enterFloor(depth+1)");
    assert.equal(json("abilities.inspect().slots"), beforeFloor);
    assert.equal(json("[...abilities.inspect().cooldowns]"), cooldowns);
    assert.equal(json("abilities.inspect().fixedSlots"), JSON.stringify(expectedFixed));
    assert.equal(json("player.spells"), expectedAvailable);

    // Death/restart restores both origins and removes cooldowns and test choices.
    run("finishRun()");
    elements.get("reset").dispatch("click");
    assert.equal(run("player.race"), race.value);
    assert.equal(run("player.characterClass"), characterClass.value);
    assert.equal(run("abilities.inspect().cooldowns.size"), 0);
    assert.equal(json("abilities.inspect().fixedSlots"), JSON.stringify(expectedFixed));
    assert.equal(json("abilities.inspect().slots"),
      JSON.stringify(Array.from({length:5},(_,index)=>expectedFixed[index]||null)));
    combinations++;
  }

  // Returning to an origin with no fixed skills releases all five slots.
  races.forEach(option => option.checked = option.value === "human");
  classes.forEach(option => option.checked = option.value === "adventurer");
  run("showMenu()");
  elements.get("start").dispatch("click");
  assert.equal(json("abilities.inspect().fixedSlots"), "[]");
  assert.equal(json("player.spells"), "[]");
  for (const button of bar.children) {
    assert.equal(button.dataset.fixed, "false");
    assert.equal(button.getAttribute("aria-controls"), "ability-picker");
  }

  console.log(JSON.stringify({
    result: "passed", combinations, lockedAttempts, casts,
    cases: "Fixed race/class slots, both origins, numeric shortcuts, real cost/effect, shared cooldown, picker/direct assignment guards, inventory, level-up, floor, death/restart and release after origin change",
    limitation: "Local DOM/events and Canvas validation"
  }, null, 2));
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
