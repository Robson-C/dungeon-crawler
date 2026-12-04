const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), cp = require("node:child_process");
const sharp = require(require.resolve("sharp", { paths: [path.dirname(process.execPath)] }));
const { setup } = require("./harness.cjs");

async function main() {
  const { run, elements, inventory, window, clickWorld, raster, bag, weaponSlot, drag, equipAbility } = await setup();
  const room = elements.get("room"), ink = room.getContext("2d");
  let elapsed = 0;
  function fresh(race = "human", characterClass = "adventurer") {
    inventory.close();
    run(`abilities.reset();inventoryView.reset();clearPlayerOrder();clearSwings();doubleUntil=0;
      gameTime=0;previous=null;regenerationElapsedMs=0;player.resourceDebt=[];playerMoved=false;stride=0;lastDirection=0;idleStarted=null;
      floor.tiles.fill(1);floor.enemies=[];floor.drops=[];floor.stairs={left:800,right:832,top:400,bottom:432};
      Object.assign(player,{race:'${race}',characterClass:'${characterClass}',x:160,y:160,health:100,maxHealth:100,
        energy:100,maxEnergy:100,strength:20,power:20,stamina:0,willpower:0,finished:false,flashUntil:0});
      game.hidden=false;abilities.reset();updateCamera();`);
    elapsed = 0;
  }
  function cast(x = 208, y = 160) {
    equipAbility("decoy");run("abilities.assign(4,'decoy')");
    window.dispatch("keydown", { code: "Digit5" });
    clickWorld(x, y);
    assert(run("abilities.getDecoy()"), "The illusion spawns at a valid point");
    assert.equal(run("freeResource(player,'energy')"), 84);
    assert.equal(run("abilities.inspect().cooldowns.get('decoy')"), run("abilityCooldown(player,abilityCatalog.find(s=>s.id==='decoy'))*1000"));
  }
  function right(x, y) {
    const bounds = room.getBoundingClientRect(), camera = run("camera"), view = run("view");
    room.dispatch("pointerdown", { button: 2, isPrimary: true,
      clientX: bounds.left + (x - camera.left) / view.width * bounds.width,
      clientY: bounds.top + (y - camera.top) / view.height * bounds.height });
  }
  function step(count = 1, movePlayer = false) {
    for (let i = 0; i < count; i++) {
      elapsed += 25;
      run(`gameTime=${elapsed};${movePlayer ? "updatePlayerOrder(gameTime,.025);" : ""}abilities.tick(.025)`);
      assert(run("!abilities.getDecoy()||clearFloor(abilities.getDecoy().x,abilities.getDecoy().y,radius)"), "All movement stays outside walls");
    }
  }
  function arrive(max = 200) {
    for (let i = 0; i < max && run("!!abilities.getDecoy()?.order"); i++) step();
    assert(run("abilities.getDecoy()"), "The test route fits within the six-second lifetime");
    assert.equal(run("abilities.getDecoy().order"), null);
  }
  fresh();cast();
  assert.equal(run("abilities.getDecoy().health"), 2);
  clickWorld(200, 200);
  const playerOrder = run("JSON.stringify(playerOrder)");
  right(260, 190);
  assert.equal(run("JSON.stringify(playerOrder)"), playerOrder, "Right-click does not cancel the player's order");
  const start = run("({x:player.x,y:player.y})");step(10, true);
  assert(run("player.x") > start.x && run("abilities.getDecoy().x") > 208, "Both actors move independently");
  arrive();assert(Math.hypot(run("abilities.getDecoy().x") - 260, run("abilities.getDecoy().y") - 190) < .001);
  const position = run("JSON.stringify({x:abilities.getDecoy().x,y:abilities.getDecoy().y})");
  right(-10, 190);assert.equal(run("JSON.stringify({x:abilities.getDecoy().x,y:abilities.getDecoy().y})"), position);

  // A wall with an opening requires a real detour.
  fresh();cast(160, 160);
  run("for(let row=1;row<12;row++)floor.tiles[row*columns+12]=0");
  right(240, 160);let deepest = 0;
  for (let i = 0; i < 220 && run("!!abilities.getDecoy()?.order"); i++) {
    step();deepest = Math.max(deepest, run("abilities.getDecoy().y"));
  }
  assert(deepest > 192, "The illusion uses the opening below the wall");
  assert.equal(run("abilities.getDecoy().order"), null);
  assert(Math.hypot(run("abilities.getDecoy().x") - 240, run("abilities.getDecoy().y") - 160) < .001);
  // A new destination replaces the old route. Invalid orders preserve it.
  fresh();cast();right(300, 160);step(4);right(208, 210);
  const order = run("JSON.stringify(abilities.getDecoy().order)");
  run("floor.tiles[tileAt(280,160)]=0");right(280, 160);
  assert.equal(run("JSON.stringify(abilities.getDecoy().order)"), order);arrive();
  assert(Math.abs(run("abilities.getDecoy().y") - 210) < .001);
  fresh();cast();run("for(let row=0;row<rows;row++)floor.tiles[row*columns+15]=0");right(280, 160);
  assert.equal(run("abilities.getDecoy().order"), null, "An unreachable point is refused");
  fresh();cast();right(300, 160);step(4);run("floor.tiles[tileAt(256,160)]=0");arrive();
  assert(Math.abs(run("abilities.getDecoy().x") - 300) < .001, "A newly blocked segment is replanned");

  // Canceling another aim takes priority over commanding the illusion.
  fresh();cast();equipAbility("chain","necklace");run("abilities.assign(1,'chain')");window.dispatch("keydown", { code: "Digit2" });
  right(260, 160);assert(!run("abilities.isAiming()"));assert.equal(run("abilities.getDecoy().order"), null);
  right(260, 160);assert(run("abilities.getDecoy().order"));
  elements.get("open-inventory").dispatch("click");
  const savedOrder = run("JSON.stringify(abilities.getDecoy().order)");right(208, 210);
  assert.equal(run("JSON.stringify(abilities.getDecoy().order)"), savedOrder);inventory.close();
  run("gainExperience(experiencePerLevel)");assert(elements.get("level-up").open);right(208, 210);
  assert.equal(run("JSON.stringify(abilities.getDecoy().order)"), savedOrder, "The level choice blocks new clone orders");
  elements.get("level-up-strength").dispatch("click");elements.get("level-up-power").dispatch("click");
  right(208, 210);assert.equal(run("abilities.getDecoy().order.target.y"), 210);
  fresh();clickWorld(220, 180);right(220, 180);assert.equal(run("playerOrder"), null, "Without an illusion right-click keeps its old function");

  // Every enemy family hits twice, regardless of its damage, without hurting the player.
  let hitCases = 0;
  for (const type of run("Object.keys(enemyArtData)")) {
    fresh();cast(210, 160);
    run(`floor.enemies=[{...enemySpawn,type:'${type}',x:200,y:160,health:100,strength:999,direction:0,state:'windup',remaining:.001}]`);
    run("updateEnemy(floor.enemies[0],0,.025)");
    assert.equal(run("abilities.getDecoy().health"), 1);assert.equal(run("player.health"), 100);
    run("Object.assign(floor.enemies[0],{state:'windup',remaining:.001});updateEnemy(floor.enemies[0],0,.025)");
    assert.equal(run("abilities.getDecoy()"), null);assert.equal(run("abilities.inspect().decoy"), null, "The second impact removes the illusion immediately");
    assert.equal(run("player.health"), 100);assert.equal(run("floor.enemies[0].health"), 100);hitCases++;
  }
  fresh();cast(210, 160);
  run("floor.enemies=[{...enemySpawn,x:200,y:160,health:100,direction:Math.PI,state:'windup',remaining:.001}];updateEnemy(floor.enemies[0],0,.025)");
  assert.equal(run("abilities.getDecoy().health"), 2, "A missed strike does not count");
  run("floor.enemies[0].x=300");assert(run("abilities.lure(floor.enemies[0])"), "The attraction radius stays 90");
  run("floor.enemies[0].x=300.01");assert.equal(run("abilities.lure(floor.enemies[0])"), null);
  run("floor.enemies[0].x=290;floor.tiles[tileAt(256,160)]=0");assert.equal(run("abilities.lure(floor.enemies[0])"), null, "Walls still block attraction");
  run("gameTime=5999");assert(run("abilities.getDecoy()"));run("gameTime=6000");assert.equal(run("abilities.getDecoy()"), null);
  fresh();cast();run("enterFloor(depth+1)");assert.equal(run("abilities.getDecoy()"), null);
  fresh();cast();run("finishRun()");assert.equal(run("abilities.getDecoy()"), null);
  fresh();cast();elements.get("reset").dispatch("click");assert.equal(run("abilities.getDecoy()"), null);

  // The clone is the exact existing body/weapon drawing composited at 50%, including overlapping parts.
  const races = run("Object.keys(raceDefinitions)"), classes = run("Object.keys(classDefinitions)");
  const sheet = raster.createCanvas(classes.length * 240, races.length * 210), sheetInk = sheet.getContext("2d");
  let poses = 0;
  for (const [r, race] of races.entries()) for (const [c, characterClass] of classes.entries()) {
    for (const [mode, direction] of [[false, 0], [true, Math.PI / 4], [true, Math.PI], [true, -Math.PI / 2]]) {
      fresh(race, characterClass);cast(160, 160);
      run(`Object.assign(abilities.getDecoy(),{moving:${mode},direction:${direction},stride:18})`);
      ink.resetTransform();ink.clearRect(0, 0, 256, 256);ink.setTransform(4, 0, 0, 4, 128 - 160 * 4, 192 - 160 * 4);
      run("drawDecoy(ctx,abilities.getDecoy())");
      const actual = ink.getImageData(0, 0, 256, 256).data;
      const expected = elements.get("room").surface;
      const baseline = raster.createCanvas(256, 256), baseInk = baseline.getContext("2d");
      // Render an ordinary opaque sprite, then blend it in a separate image as the engine should.
      run(`ctx.resetTransform();ctx.clearRect(0,0,256,256);ctx.setTransform(4,0,0,4,128,192);
        gameplayArt.character(ctx,0,0,'${race}','${characterClass}',${direction},${mode},18,false,null,inventoryView.getEquipped('weapon'));`);
      baseInk.globalAlpha = .5;baseInk.drawImage(expected, 0, 0, 256, 256, 0, 0, 256, 256);
      const reference = baseInk.getImageData(0, 0, 256, 256).data;
      let painted = 0;
      for (let i = 0; i < actual.length; i++) assert(Math.abs(actual[i] - reference[i]) <= 1, race + '/' + characterClass + " keeps its full sprite at half opacity");
      for (let i = 3; i < actual.length; i += 4) { assert(actual[i] <= 128);if (actual[i]) painted++; }
      assert(painted > 500);assert.equal(ink.globalAlpha, 1);poses++;
      if (!mode) {
        sheetInk.fillStyle = "#263638";sheetInk.fillRect(c * 240, r * 210, 240, 210);
        const tile = raster.createCanvas(256, 256);
        tile.getContext("2d").putImageData(new raster.ImageData(new Uint8ClampedArray(actual), 256, 256), 0, 0);
        sheetInk.drawImage(tile, c * 240, r * 210, 240, 210);
        sheetInk.fillStyle = "#e7d5aa";sheetInk.font = "12px sans-serif";sheetInk.fillText(race + ' / ' + characterClass, c * 240 + 8, r * 210 + 17);
      }
    }
  }
  // Equipment changes after casting do not rewrite the copied appearance.
  fresh();cast();const copiedWeapon = run("abilities.getDecoy().appearance.weapon.id");
  run("inventoryView.addItem(itemCatalog.find(item=>item.category==='weapon'&&item.id!==inventoryView.getEquipped('weapon').id))");
  inventory.show();drag(bag[0], weaponSlot);inventory.close();
  assert.equal(run("abilities.getDecoy().appearance.weapon.id"), copiedWeapon);

  fresh();cast();
  const drawCalls = [];
  // Observe the actual frame pipeline rather than only the isolated renderer.
  const originalDrawImage = ink.drawImage.bind(ink);
  ink.drawImage = (source, ...args) => { if (source === run("decoyFigure")) drawCalls.push(ink.globalAlpha);return originalDrawImage(source, ...args); };
  try {
    run("frame(0)");assert.equal(drawCalls.length, 1, "The live frame composites the clone once");
    assert(Math.abs(drawCalls[0] - .5) <= 1 / 255, "Canvas may quantize opacity by one alpha level");
  }
  finally { ink.drawImage = originalDrawImage; }

  const root = path.resolve(__dirname, ".."), evidence = path.resolve(root, cp.execFileSync("git", ["rev-parse", "--git-path", "codex-evidence/isca-controlavel-20261127"], { cwd: root, encoding: "utf8" }).trim());
  fs.mkdirSync(evidence, { recursive: true });
  fs.writeFileSync(path.join(evidence, "combinacoes.png"), sheet.toBuffer("image/png"));
  // A short real render shows independent movement and the two enemy impacts.
  fresh();cast(210, 160);right(235, 178);clickWorld(160, 190);
  const preview = raster.createCanvas(640, 300), previewInk = preview.getContext("2d"), frames = [];
  for (let frame = 0; frame < 60; frame++) {
    const time = frame * 40;elapsed = time;
    run(`gameTime=${time};updatePlayerOrder(gameTime,.04);abilities.tick(.04)`);
    if (frame === 35 || frame === 48) {
      run(`floor.enemies=[{...enemySpawn,type:'skeleton',x:abilities.getDecoy().x-10,y:abilities.getDecoy().y,
        health:100,direction:0,state:'windup',remaining:.001}];updateEnemy(floor.enemies[0],gameTime,.025)`);
    }
    run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(4,0,0,4,140-160*4,140-160*4);
      drawRoom(gameTime,125,125);{const previewIllusion=abilities.getDecoy();
      for(const actor of [player,...floor.enemies,...(previewIllusion?[previewIllusion]:[])].sort((a,b)=>a.y-b.y)){
        if(actor===player)drawPlayer(gameTime);else if(actor===previewIllusion)drawDecoy(ctx,actor);else drawTarget(actor,gameTime);
      }}`);
    previewInk.fillStyle = "#14242b";previewInk.fillRect(0, 0, 640, 300);previewInk.drawImage(room.surface, 0, 0, 640, 260, 0, 38, 640, 260);
    previewInk.fillStyle = "#ead3a3";previewInk.font = "bold 18px Georgia";previewInk.fillText("Isca Ilusória · 50% de transparência", 14, 25);
    if (frame === 25) fs.writeFileSync(path.join(evidence, "isca.png"), preview.toBuffer("image/png"));
    frames.push(Buffer.from(previewInk.getImageData(0, 0, 640, 300).data));
  }
  const gif = path.join(evidence, "isca.gif");
  await sharp(Buffer.concat(frames), { raw: { width: 640, height: 300 * frames.length, channels: 4, pageHeight: 300 } })
    .gif({ delay: Array(60).fill(40), loop: 0, effort: 2 }).toFile(gif);
  const metadata = await sharp(gif, { animated: true }).metadata();
  assert(metadata.pages > 1);assert.equal(metadata.delay.reduce((sum, value) => sum + value, 0), 2400);
  assert.equal(run("abilities.getDecoy()"), null);
  console.log(JSON.stringify({ result: "passed", poses, hitCases, preview: gif,
    cases: "Copied body/weapon, exact half alpha, independent right-click routes and player order, detours, new/invalid/unreachable destinations, aim priority, inventory, miss/two impacts, expiry/floor/death/reset",
    limitation: "Local DOM/events and Canvas; browser interaction not measured" }, null, 2));
}
main().catch(error => { console.error(error);process.exitCode = 1; });
