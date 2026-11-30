const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const cp = require("node:child_process");
const { performance } = require("node:perf_hooks");
const sharp = require(require.resolve("sharp", { paths: [path.dirname(process.execPath)] }));
const { setup } = require("./harness.cjs");

async function main() {
  const { run, elements, inventory, window, clickWorld, raster, equipAbility } = await setup();
  const room = elements.get("room"), ctx = room.getContext("2d");
  const root = path.resolve(__dirname, "..");
  const evidence = path.resolve(root, cp.execFileSync("git", ["rev-parse", "--git-path",
    "codex-evidence/veneno-20261127"], { cwd: root, encoding: "utf8" }).trim());
  fs.mkdirSync(evidence, { recursive: true });
  const point = { x: 220, y: 180 };
  const fresh = () => {
    inventory.close();
    run(`abilities.reset();clearPlayerOrder();clearSwings();gameTime=0;previous=null;doubleUntil=0;
      floor.tiles.fill(1);floor.drops=[];regenerationElapsedMs=0;game.hidden=false;
      Object.assign(player,{x:160,y:180,race:'human',characterClass:'adventurer',health:100,maxHealth:100,
        energy:100,maxEnergy:100,intellect:20,strength:20,stamina:0,willpower:0,finished:false,flashUntil:0});
      floor.stairs={left:800,right:832,top:400,bottom:432};floor.enemies=[];
      playerMoved=false;stride=0;lastDirection=0;idleStarted=null;updateCamera();
      `);
  };
  const cast = () => {
    equipAbility("poison");run("abilities.assign(0,'poison')");
    window.dispatch("keydown", { code: "Digit1" });
    assert(run("abilities.isAiming()"));
    clickWorld(point.x, point.y);
    assert(!run("abilities.isAiming()"));
  };
  const tick = time => run(`gameTime=${time};abilities.tick(0)`);
  const snapshot = () => run(`JSON.stringify({player,health:floor.enemies.map(e=>e.health),
    effects:abilities.inspect().effects,cooldowns:[...abilities.inspect().cooldowns]})`);
  const paintEffect = () => {
    ctx.resetTransform();ctx.clearRect(0, 0, 620, 340);
    ctx.setTransform(4, 0, 0, 4, 120 - 160 * 4, 215 - 180 * 4);
    const state = snapshot(), transform = ctx.getTransform();
    run(`abilities.drawGround(ctx);abilities.draw(ctx,${JSON.stringify(point)})`);
    assert.equal(snapshot(), state, "Rendering cannot change combat state");
    assert.equal(ctx.globalAlpha, 1);
    assert.equal(ctx.globalCompositeOperation, "source-over");
    assert.equal(ctx.filter, "none");
    assert.deepEqual(ctx.getTransform(), transform, "Effects restore the Canvas transform");
    return Buffer.from(ctx.getImageData(0, 0, 620, 340).data);
  };

  fresh();cast();
  assert.equal(run("player.energy"), 78);
  assert.equal(run("abilities.inspect().cooldowns.get('poison')"), 6000);
  tick(175);const flight = paintEffect();
  tick(349);assert(!run("abilities.inspect().effects.some(e=>e.kind==='poison')"));
  tick(350);assert.equal(run("abilities.inspect().effects.length"), 1);
  assert.equal(run("abilities.inspect().effects[0].r"), 28);
  assert.equal(run("abilities.inspect().effects[0].end"), 4350);
  tick(600);const puddle = paintEffect();
  ctx.resetTransform();ctx.clearRect(0,0,620,340);
  run(`abilities.draw(ctx,${JSON.stringify(point)})`);
  assert(ctx.getImageData(0,0,620,340).data.every(value=>value===0),
    "An active puddle cannot paint in the foreground pass");
  tick(1000);const animatedPuddle = paintEffect();
  assert(!puddle.equals(animatedPuddle), "Bubbles and vapor animate while the footprint stays in place");
  tick(600);assert(puddle.equals(paintEffect()), "Drawing the same time is deterministic");
  assert(!flight.equals(puddle), "The bottle transitions into a distinct ground effect");

  // The substantial ground coverage must remain near the real radius; vapor can rise above it.
  let groundPixels = 0, remotePixels = 0;
  for (let y = 0; y < 340; y++) for (let x = 0; x < 620; x++) {
    const alpha = puddle[(y * 620 + x) * 4 + 3];
    if (alpha > 60 && y >= 215) {
      groundPixels++;
      if (Math.hypot(x - 360, y - 215) > 28 * 4 + 6) remotePixels++;
    }
  }
  assert(groundPixels > 7000, "The puddle reads as a filled area at gameplay scale");
  assert.equal(remotePixels, 0, "Ground coverage cannot imply a larger damage radius");

  fresh();run(`floor.enemies=[
    {...enemySpawn,x:220,y:180,health:100,poisonResistance:25},
    {...enemySpawn,x:248,y:180,health:100,poisonResistance:0},
    {...enemySpawn,x:248.01,y:180,health:100,poisonResistance:0}];`);cast();
  tick(849);assert.equal(run("floor.enemies[0].health"), 100, "The flight and splash add no damage");
  tick(850);assert.equal(run("floor.enemies[0].health"), 95.5);
  assert.equal(run("floor.enemies[1].health"), 94, "An enemy at the radius is still affected");
  assert.equal(run("floor.enemies[2].health"), 100, "Particles outside the pool do not deal damage");
  run("floor.enemies[0].x=260");tick(1350);assert.equal(run("floor.enemies[0].health"), 95.5);
  run("floor.enemies[0].x=220");tick(4350);
  assert.equal(run("floor.enemies[0].health"), 68.5, "Resistance and eight PC preserve the radius boundary and skip the outside pulse");
  assert.equal(run("floor.enemies[1].health"), 52);
  assert.equal(run("abilities.inspect().effects.length"), 0);
  assert(paintEffect().every(value => value === 0), "Expiration leaves no residual effect");

  fresh();cast();tick(500);run("abilities.clearFloor()");
  assert.equal(run("abilities.inspect().effects.length"), 0, "Floor changes clear all poison visuals");
  fresh();cast();tick(500);run("abilities.reset()");
  assert.equal(run("abilities.inspect().effects.length"), 0);

  // Exercise the actual frame loop, not just a manually composed preview.
  fresh();cast();tick(600);
  run(`floor.enemies=[{...enemySpawn,type:'skeleton',x:220,y:180,health:100,maxHealth:100,
    state:'recovery',remaining:1000,flashUntil:0}];
    globalThis.poisonLayerOrder=[];
    globalThis.poisonLayerSaved={room:drawRoom,player:drawPlayer,enemy:drawTarget,ground:abilities.drawGround,front:abilities.draw};
    drawRoom=(...args)=>{poisonLayerOrder.push('floor');return poisonLayerSaved.room(...args)};
    drawPlayer=(...args)=>{poisonLayerOrder.push('player');return poisonLayerSaved.player(...args)};
    drawTarget=(...args)=>{poisonLayerOrder.push('enemy');return poisonLayerSaved.enemy(...args)};
    abilities.drawGround=(...args)=>{poisonLayerOrder.push('puddle');return poisonLayerSaved.ground(...args)};
    abilities.draw=(...args)=>{poisonLayerOrder.push('front');return poisonLayerSaved.front(...args)};`);
  let order;
  try {run("frame(0)");order=run("poisonLayerOrder.slice()");}
  finally {run(`drawRoom=poisonLayerSaved.room;drawPlayer=poisonLayerSaved.player;drawTarget=poisonLayerSaved.enemy;
    abilities.drawGround=poisonLayerSaved.ground;abilities.draw=poisonLayerSaved.front;`);}
  assert(order.indexOf('floor')<order.indexOf('puddle'));
  for(const actor of ['player','enemy']) {
    assert(order.indexOf('puddle')<order.indexOf(actor),"The puddle must stay under "+actor);
    assert(order.indexOf(actor)<order.indexOf('front'),"Other effects stay above "+actor);
  }

  // Capture a complete cast using the actual floor, actors and effect renderer.
  fresh();run(`Object.assign(player,{x:210,y:190});floor.enemies=[{...enemySpawn,type:'skeleton',x:231,y:178,health:100,maxHealth:100,
    state:'recovery',remaining:1000,flashUntil:0}];`);
  const background = raster.createCanvas(620, 340), backgroundInk = background.getContext("2d");
  run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(4,0,0,4,120-160*4,215-180*4);drawRoom(0,130,126.25);`);
  backgroundInk.drawImage(room.surface, 0, 0, 620, 340, 0, 0, 620, 340);
  cast();
  const preview = raster.createCanvas(620, 390), ink = preview.getContext("2d");
  const phases = raster.createCanvas(1240, 1170), phaseInk = phases.getContext("2d");
  const samples = [150, 450, 900, 1800, 3300, 5150];
  const frames = [], durations = [], drawTimes = [];
  const sequence = Array.from({ length: 117 }, (_, index) => index * 50);
  for (const time of sequence) {
    tick(time);
    ctx.resetTransform();ctx.clearRect(0, 0, 620, 340);ctx.drawImage(background, 0, 0);
    ctx.setTransform(4, 0, 0, 4, 120 - 160 * 4, 215 - 180 * 4);
    const beforeGround=performance.now();
    run("abilities.drawGround(ctx)");
    const groundMs=performance.now()-beforeGround;
    run(`drawPlayer(${time});for(const enemy of floor.enemies)drawTarget(enemy,${time});`);
    const before = performance.now();
    run(`abilities.draw(ctx,${JSON.stringify(point)})`);
    drawTimes.push(groundMs + performance.now() - before);
    ink.fillStyle = "#14242b";ink.fillRect(0, 0, 620, 390);
    ink.drawImage(room.surface, 0, 0, 620, 340, 0, 36, 620, 340);
    ink.fillStyle = "#efd7a4";ink.font = "bold 19px Georgia";ink.fillText("Frasco Venenoso", 16, 25);
    ink.font = "13px sans-serif";ink.fillStyle = "#bfd0ad";
    ink.fillText(time < 350 ? "Frasco em voo" : time < 4350 ? "Poça ativa · bolhas e vapor" : "Efeito dissipado", 370, 25);
    frames.push(Buffer.from(ink.getImageData(0, 0, 620, 390).data));durations.push(50);
    if (samples.includes(time)) {
      const sample = samples.indexOf(time);
      phaseInk.drawImage(preview, sample % 2 * 620, Math.floor(sample / 2) * 390);
    }
    if (time === 900) fs.writeFileSync(path.join(evidence, "veneno.png"), preview.toBuffer("image/png"));
  }
  const gif = path.join(evidence, "veneno.gif");
  await sharp(Buffer.concat(frames), { raw: { width: 620, height: 390 * frames.length, channels: 4, pageHeight: 390 } })
    .gif({ delay: durations, loop: 0, effort: 2 }).toFile(gif);
  fs.writeFileSync(path.join(evidence, "fases.png"), phases.toBuffer("image/png"));
  const metadata = await sharp(gif, { animated: true }).metadata();
  assert(metadata.pages > 1);assert.equal(metadata.delay.reduce((sum, value) => sum + value, 0), 5850);
  drawTimes.sort((a, b) => a - b);
  console.log(JSON.stringify({ result: "passed", cases: "Ground pass before player/enemies in actual frame; no puddle in foreground; flight, footprint, time-based animation, renderer purity, Canvas isolation, approved PC damage with preserved radius/resistance/cost/cooldown, expiry/floor/reset",
    preview: gif, phases: path.join(evidence, "fases.png"), durationMs: 5850,
    drawMs: { mean: +(drawTimes.reduce((a, b) => a + b, 0) / drawTimes.length).toFixed(2), p95: +drawTimes[Math.floor(drawTimes.length * .95)].toFixed(2) },
    limitation: "Local Canvas timings and captures; browser GPU and interaction not measured" }, null, 2));
}

main().catch(error => { console.error(error);process.exitCode = 1; });
