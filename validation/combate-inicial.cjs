const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, elements, inventory, clickWorld, window } = await setup();
  const near = (actual, expected) => assert(Math.abs(actual - expected) < 1e-6,
    actual + " differs from " + expected);
  // Timing uses the real frame loop and click handlers. Skip scene artwork here.
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};");

  function fresh(roll = 0) {
    elements.get("reset").dispatch("click");
    inventory.close();
    run(`floor.tiles.fill(1);floor.drops=[];
      floor.stairs={left:800,right:832,top:400,bottom:432};
      Object.assign(player,{x:160,y:160,health:100,maxHealth:100,energy:100,
        maxEnergy:100,strength:10,armor:10,stamina:0,willpower:0});
      floor.enemies=[{...enemySpawn,type:'skeleton',x:176,y:160,maxHealth:10000,health:10000,
        strength:18,armor:0,state:'idle',recoveryDuration:enemyRules.recovery}];
      Math.random=()=>${roll};updateCamera();`);
  }

  near(run("enemyRules.windup"), .55 * 2 / 3);
  near(run("enemyRules.windup+enemyRules.recovery"), 1.2);
  assert.equal(run("basicAttackIntervalMs"), 700);
  for (const [roll, expected] of [[0,1],[.2,2],[.4,3],[.6,4],[.999999,5]]) {
    run("Math.random=()=>"+roll);
    assert.equal(run("calculateDamage(0,gameItems.shortSword,0)"), expected);
  }
  assert.equal(run("calculateDamage(18,null,10)"), 13.5);

  let cadenceCases = 0;
  for (const frameMs of [10, 20, 1000 / 60, 50, 100]) {
    fresh();
    clickWorld(176, 150);
    const starts = [];
    const impacts = [];
    let lastStart = -1, health = 100;
    for (let frame = 0; frame * frameMs <= 4800; frame++) {
      const time = frame * frameMs;
      // Spam clicks during the existing order to check the cooldown cannot reset.
      if (frame > 0) clickWorld(176, 150);
      run("frame("+time+")");
      const started = run("swing?.started");
      if (started !== undefined && started !== lastStart) {
        starts.push(started);
        lastStart = started;
      }
      const nextHealth = run("player.health");
      if (nextHealth !== health) {
        near(health - nextHealth, 13.5);
        impacts.push(time);
        health = nextHealth;
      }
    }
    assert(starts.length >= 6);
    for (let i = 1; i < starts.length; i++) {
      const gap = starts[i] - starts[i-1];
      assert(gap >= 700 - 1e-6 && gap <= 700 + frameMs + 1e-6);
    }
    assert(impacts.length >= 4);
    const preparationMs = run("enemyRules.windup") * 1000;
    assert(impacts[0] >= preparationMs - 1e-6 && impacts[0] < preparationMs + frameMs + 1e-6);
    for (let i = 1; i < impacts.length; i++) {
      assert(Math.abs(impacts[i] - impacts[i-1] - 1200) <= frameMs + 1e-6);
    }
    cadenceCases++;
  }

  // Cancel, switch targets and cancel again without bypassing the first deadline.
  fresh();
  clickWorld(176, 150);
  run("frame(0);frame(100)");
  assert.equal(run("basicAttackReadyAt"), 700);
  window.dispatch("keydown", { code: "Escape" });
  run("floor.enemies.push({...floor.enemies[0],x:176,y:164})");
  clickWorld(176, 155);
  run("frame(699)");
  assert.equal(run("swing"), null);
  assert.equal(run("basicAttackReadyAt"), 700);
  run("frame(700)");
  assert.equal(run("swing.started"), 700);
  assert.equal(run("basicAttackReadyAt"), 1400);
  (window.dispatch("blur"),window.dispatch("focus"));
  clickWorld(176, 155);
  run("frame(900)");
  assert.equal(run("swing.started"),700,"The confirmed attack continues through focus changes");
  assert.equal(run("basicAttackReadyAt"),1400);
  run("enterFloor(depth+1)");
  assert.equal(run("basicAttackReadyAt"), 1400);
  elements.get("reset").dispatch("click");
  assert.equal(run("basicAttackReadyAt"), 0);

  const duels = [];
  for (const strength of [10, 12]) for (const roll of [0, .5, .999999]) {
    fresh(roll);
    run("Object.assign(player,{strength:"+strength+"});"+
      "Object.assign(floor.enemies[0],enemyBaseStats.skeleton,{maxHealth:40,stamina:0,willpower:0});");
    clickWorld(176, 150);
    let hits = 0, attacks = 0, health = 40, playerHealth = 100, time = 0;
    for (; time <= 5000 && health > 0; time += 10) {
      run("frame("+time+")");
      const nextHealth = run("floor.enemies[0].health");
      if (nextHealth < health) hits++;
      health = nextHealth;
      const nextPlayerHealth = run("player.health");
      if (nextPlayerHealth < playerHealth) {
        near(playerHealth - nextPlayerHealth, 20.25);
        attacks++;
      }
      playerHealth = nextPlayerHealth;
    }
    assert.equal(health, 0);
    assert.equal(hits, Math.ceil(40 / ((strength + 1 + Math.floor(roll*5)) * 6/7)));
    assert(playerHealth > 0);
    assert.equal(run("player.xp"),run("floor.enemies[0].experienceReward"));
    duels.push({ strength, weaponDamage:1+Math.floor(roll*5), hits, enemyHits:attacks,
      seconds: (time-10)/1000, health:playerHealth });
  }

  // Continuous bar keeps fractional health and maximum health proportional.
  const ctx = elements.get("room").getContext("2d");
  const originalRect = ctx.fillRect;
  const widths = [];
  ctx.fillRect = function(x, y, width, height) {
    if (this.fillStyle === "#c84c43") widths.push(width);
    return originalRect.call(this, x, y, width, height);
  };
  try {
    run("drawEnemyHealth({health:8,maxHealth:40},100,100)");
    assert.equal(widths.length, 1);
    near(widths[0], 3.4);
  } finally {
    ctx.fillRect = originalRect;
  }

  console.log(JSON.stringify({
    result:"passed", cadenceCases, playerIntervalSeconds:.7, enemyIntervalSeconds:1.2,
    skeleton:{health:40,armor:5,strength:27}, duels,
    cases:"Real click/frame intervals at 10–100 FPS, spam/cancel/retarget guards, floor/restart, inclusive sword range, duels and proportional enemy health",
    limitation:"Local DOM/events and Canvas validation"
  }, null, 2));
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
