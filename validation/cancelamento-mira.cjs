const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, window, elements, inventory, clickWorld, equipAbility } = await setup();
  const room = elements.get("room"), ctx = room.getContext("2d");
  const bar = elements.get("ability-slots");
  let invalidCases = 0, validCases = 0, cancelCases = 0;
  function fresh(id) {
    inventory.close();
    run(`abilities.reset();clearPlayerOrder();clearSwings();doubleUntil=0;gameTime=0;previous=null;
      floor.tiles.fill(1);floor.enemies=[];floor.drops=[];regenerationElapsedMs=0;
      Object.assign(player,{x:160,y:160,health:100,maxHealth:100,energy:100,maxEnergy:100,
        strength:20,intellect:20,stamina:0,willpower:0,finished:false});game.hidden=false;
      floor.stairs={left:800,right:832,top:400,bottom:432};updateCamera();`);
    equipAbility(id);run(`abilities.assign(0,'${id}')`);
  }
  function aim() {
    window.dispatch("keydown", { code: "Digit1" });
    assert(run("abilities.isAiming()"));
  }
  function drawAim(point) {
    ctx.resetTransform();ctx.clearRect(0, 0, 640, 360);ctx.setTransform(2, 0, 0, 2, -200, -180);
    run(`abilities.draw(ctx,${JSON.stringify(point)})`);
    const data = ctx.getImageData(0, 0, 640, 360).data;
    let red = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] > 16 && Math.abs(data[i] - 237) < 10 &&
          Math.abs(data[i + 1] - 132) < 10 && Math.abs(data[i + 2] - 126) < 10) red++;
    }
    return red;
  }
  function unchanged(energy = 100) {
    assert(!run("abilities.isAiming()"), "Invalid click closes the aim");
    assert(bar.children.every(button => button.dataset.aiming === "false"), "Slot highlights are cleared");
    assert.equal(run("player.energy"), energy);
    assert.equal(run("abilities.inspect().cooldowns.size"), 0);
    assert.equal(run("abilities.inspect().effects.length"), 0);
    assert.equal(run("abilities.inspect().missiles.length"), 0);
    assert.equal(run("abilities.inspect().scheduled.length"), 0);
    assert.equal(run("playerOrder"), null, "The canceling click cannot become a world command");
    assert.equal(run("swing"), null);
    assert.equal(run("pendingSwingDirection"), null);
    assert(run("floor.enemies.every(e=>e.health===100||e.health===0)"), "No damage on cancellation");
  }
  function enemy(x = 220, health = 100) {
    run(`floor.enemies=[{...enemySpawn,x:${x},y:160,health:${health},state:'recovery',remaining:1000}]`);
  }
  const skills = run("abilityCatalog.filter(skill=>skill.mode!=='instant')");
  for (const skill of skills) {
    const cases = skill.mode === "direction" ? [
      { point: { x: 160, y: 150 } }
    ] : skill.mode === "target" ? [
      { point: { x: 220, y: 150 } },
      { point: { x: 220, y: 150 }, prepare: () => enemy(220, 0) },
      { point: { x: 300, y: 150 }, prepare: () => enemy(300) },
      { point: { x: 220, y: 150 }, prepare: () => { enemy();run("floor.tiles[tileAt(192,160)]=0"); } },
      { point: { x: 220, y: 150 }, prepare: () => { enemy();run("floor.tiles[tileAt(220,160)]=0"); } }
    ] : [
      { point: { x: 220, y: 160 }, prepare: () => run("floor.tiles[tileAt(192,160)]=0") },
      { point: { x: 220, y: 160 }, prepare: () => run("floor.tiles[tileAt(220,160)]=0") },
      { point: { x: -10, y: 100 }, direct: true }
    ];
    for (const test of cases) {
      fresh(skill.id);test.prepare?.();aim();
      if (!test.direct) assert(drawAim(test.point) > 0, skill.name + " shows a red aim at the rejected location");
      if (test.direct) assert.equal(run(`abilities.confirm(${JSON.stringify(test.point)})`), false);
      else clickWorld(test.point.x, test.point.y);
      unchanged();assert.equal(elements.get("game-feedback").textContent, "Mira cancelada.");
      assert.equal(drawAim(test.point), 0, "No aiming shape remains after cancellation");
      invalidCases++;
    }
    // Even if energy drops after selecting the skill, a red click still cancels.
    fresh(skill.id);const invalid = cases[0];invalid.prepare?.();aim();run("player.energy=0");
    clickWorld(invalid.point.x, invalid.point.y);unchanged(0);invalidCases++;

    // A fresh selection and a valid click still cast exactly once.
    fresh(skill.id);enemy();aim();
    const valid = { x: 220, y: skill.mode === "ground" ? 160 : 150 };
    assert.equal(drawAim(valid), 0, skill.name + " has no red invalid-aim pixels at a valid destination");
    clickWorld(valid.x, valid.y);
    assert(!run("abilities.isAiming()"));assert.equal(run("player.energy"), 100 - skill.cost);
    assert.equal(run(`abilities.inspect().cooldowns.get('${skill.id}')`), skill.cooldown * 1000);
    assert.equal(run("playerOrder"), null);validCases++;

    fresh(skill.id);aim();room.dispatch("pointerdown", { button: 2 });unchanged();cancelCases++;
    fresh(skill.id);aim();window.dispatch("keydown", { code: "Escape" });unchanged();cancelCases++;
  }

  // A separate deliberate click after cancellation can issue a normal movement order.
  fresh("chain");aim();clickWorld(220, 160);unchanged();clickWorld(220, 160);
  assert.equal(run("playerOrder.type"), "move");
  console.log(JSON.stringify({ result: "passed", skills: skills.length, invalidCases, validCases, cancelCases,
    cases: "Red aim pixels, empty/dead/distant/blocked targets, invalid floor and direction, zero energy, no cost/cooldown/damage/effects/world order, fresh valid cast, right click/Esc and later movement",
    limitation: "Local DOM/events and Canvas validation" }, null, 2));
}
main().catch(error => { console.error(error);process.exitCode = 1; });
