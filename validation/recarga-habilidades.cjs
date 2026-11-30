const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, inventory, window, clickWorld, elements, equipAbility } = await setup();
  const bar = elements.get("ability-slots");
  const point = { x: 178, y: 150 };
  let blockedAttempts = 0;

  function fresh() {
    inventory.close();

    run(`abilities.reset();clearPlayerOrder();clearSwings();
      gameTime=0;previous=null;doubleUntil=0;regenerationElapsedMs=0;
      Object.assign(player,{x:160,y:160,health:100,maxHealth:100,energy:100,maxEnergy:100,
        strength:20,intellect:10,stamina:0,willpower:0,armor:10,finished:false});
      floor.tiles.fill(1);floor.drops=[];
      floor.stairs={left:800,right:832,top:400,bottom:432};
      floor.enemies=[{...enemySpawn,x:178,y:160,health:100,state:'recovery',remaining:1000}];
      game.hidden=false;updateCamera();`);
  }

  function activate(slot) {
    window.dispatch("keydown", { code: "Digit" + (slot + 1) });
  }

  function confirmIfAiming() {
    if (run("abilities.isAiming()")) clickWorld(point.x, point.y);
  }

  for (const skill of run("abilityCatalog")) {
    fresh();equipAbility(skill.id);
    if (skill.healing) run("player.health=50");
    for (let slot = 0; slot < 5; slot++) {
      run(`abilities.assign(${slot},'${skill.id}')`);
    }
    activate(0);
    confirmIfAiming();
    const deadline = skill.cooldown * 1000;
    const energy = 100 - skill.cost;
    const damageState = run(`JSON.stringify({
      scheduled:abilities.inspect().scheduled,effects:abilities.inspect().effects,
      missiles:abilities.inspect().missiles,health:floor.enemies[0].health,
      swingStarted:swing?.started,doubleUntil,doubleAnimationUntil
    })`);
    assert.equal(run(`abilities.inspect().cooldowns.get('${skill.id}')`), deadline);
    assert.equal(run("player.energy"), energy);

    for (const time of [0, 1, deadline - 1, deadline - .001]) {
      run(`gameTime=${time};playerOrder={type:'move',target:{x:220,y:190}}`);
      for (let slot = 0; slot < 5; slot++) {
        activate(slot);
        assert.equal(run("abilities.isAiming()"), false, skill.name + " cannot reopen its aim during cooldown");
        assert.equal(elements.get("game-feedback").textContent, "Habilidade em recarga.");
        assert.equal(run(`abilities.confirm(${JSON.stringify(point)})`), false);
        assert.equal(run("player.energy"), energy);
        assert.equal(run(`abilities.inspect().cooldowns.get('${skill.id}')`), deadline);
        assert.equal(run("playerOrder.type"), "move", "Rejected activation preserves movement");
        assert.equal(run(`JSON.stringify({
          scheduled:abilities.inspect().scheduled,effects:abilities.inspect().effects,
          missiles:abilities.inspect().missiles,health:floor.enemies[0].health,
          swingStarted:swing?.started,doubleUntil,doubleAnimationUntil
        })`), damageState, "Rejected activation cannot restart effects or attack animation");
        assert.equal(bar.children[slot].dataset.cooling, "true");
        blockedAttempts++;
      }
    }

    run(`gameTime=${deadline};abilities.tick(0)`);
    activate(0);
    confirmIfAiming();
    assert.equal(run("player.energy"), energy - skill.cost, "Skill becomes usable exactly at its deadline");
    assert.equal(run(`abilities.inspect().cooldowns.get('${skill.id}')`), deadline * 2);
  }

  // Confirmation also checks the authoritative cooldown if it changes after aiming.
  fresh();equipAbility("double");run("abilities.assign(0,'double')");
  activate(0);
  assert(run("abilities.isAiming()"));
  run("abilities.inspect().cooldowns.set('double',3000)");
  assert.equal(run(`abilities.confirm(${JSON.stringify(point)})`), false);
  assert.equal(run("abilities.isAiming()"), false);
  assert.equal(run("player.energy"), 100);
  assert.equal(run("floor.enemies[0].health"), 100);
  assert.equal(run("abilities.inspect().scheduled.length"), 0);

  fresh();equipAbility("double");run("abilities.assign(0,'double')");
  activate(0);
  confirmIfAiming();
  window.dispatch("keydown", { code: "KeyR" });
  assert.equal(run("player.energy"), 88, "The removed shortcut never refills energy");
  run("player.energy=100"); // Isolate cooldown checks from the resource supply.
  run("abilities.assign(4,'double')");
  window.dispatch("keydown", { code: "Numpad5" });
  assert.equal(run("abilities.isAiming()"), false, "Refill and another slot cannot bypass the cooldown");
  window.dispatch("keydown", { code: "KeyI" });
  assert(inventory.open);
  window.dispatch("keydown", { code: "KeyI" });
  assert(!inventory.open);
  assert.equal(run("abilities.inspect().cooldowns.get('double')"), 3000);
  run("enterFloor(depth+1)");
  window.dispatch("keydown", { code: "Numpad5" });
  assert.equal(run("abilities.isAiming()"), false, "Changing floors preserves the cooldown");
  assert.equal(run("abilities.inspect().cooldowns.get('double')"), 3000);
  elements.get("reset").dispatch("click");
  assert.equal(run("abilities.inspect().cooldowns.size"), 0, "A new run resets cooldowns");

  console.log(JSON.stringify({
    result: "passed",
    skills: 11,
    blockedAttempts,
    cases: "Shared cooldown across five slots, activation and confirmation guards, exact deadline, one cost, preserved effects/movement, removed refill guard, inventory, floor transition and new run",
    limitation: "Local DOM/events and Canvas validation"
  }, null, 2));
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
