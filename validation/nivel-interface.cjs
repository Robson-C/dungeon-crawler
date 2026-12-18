"use strict";
const assert = require("node:assert/strict");
const path = require("node:path");
const {setup} = require("./catalogo-idiomas.cjs");

async function main() {
  const {run, inventory, elements, raster} = await setup();
  inventory.close();
  run("stopGameClock(); characterLoading.stop()");
  const dialog = elements.get("level-up");
  const el = id => elements.get("level-up-" + id);
  const text = id => el(id).textContent;
  const stats = ["strength", "stamina", "willpower", "power"];
  const panel = await raster.loadImage(path.join(__dirname, "../assets/level-up/panel.webp"));
  assert.deepEqual([panel.width, panel.height], [1671, 941]);
  const ctx = raster.createCanvas(panel.width, panel.height).getContext("2d");
  ctx.drawImage(panel, 0, 0);
  const alpha = (x, y) => ctx.getImageData(x, y, 1, 1).data[3];
  assert.equal(alpha(10, 10), 0);
  for (const x of [734, 1357]) for (const y of [377, 604]) assert(alpha(x, y) >= 250, "Gold button above 98% opacity");

  run("Object.assign(player,{level:7,xp:0}); gainExperience(experiencePerLevel)");
  assert(dialog.open);
  const snapshot = () => run("JSON.stringify([player,levelUpPending,gameTime])");
  const before = snapshot();
  const headers = new Set(), footers = new Set(), counters = new Set();
  const hints = Object.fromEntries(stats.map(key => [key, new Set()]));
  for (const language of ["pt-BR", "en", "es", "ru", "zh-CN", "de", "fr"]) {
    run(`gameLanguage.set('${language}')`);
    assert.equal(dialog.getAttribute("lang"), language);
    assert.match(text("title"), /8/);
    assert.equal(text("points"), "2");
    headers.add(text("title"));
    footers.add(text("prompt"));
    counters.add(text("counter"));
    for (const key of stats) {
      const name = text(key + "-name");
      assert.equal(name, run(`creationText.stat('${key}')`));
      assert.equal(el(key).getAttribute("aria-label"), "+1 " + name);
      assert(text(key + "-tip").length > 4);
      hints[key].add(text(key + "-tip"));
    }
    assert.equal(snapshot(), before);
  }
  for (const phrases of [headers, footers, counters, ...Object.values(hints)]) assert.equal(phrases.size, 7);
  run("gameLanguage.set('pt-BR')");
  assert.equal(text("title"), "Nível 8 alcançado");
  assert.match(text("stamina-tip"), /Vida/);
  const power = Number(text("power-value"));
  el("power").dispatch("click");
  assert.equal(text("points"), "1");
  assert(dialog.open);
  el("power").dispatch("click");
  assert.equal(Number(text("power-value")), power + 2);
  assert(!dialog.open);

  run("player.race='ghost'; player.stamina=10; player.theoreticalMaxHealth=100; gainExperience(experiencePerLevel)");
  const energy = run("player.maxEnergy"), health = run("player.maxHealth");
  assert.match(text("stamina-tip"), /Energia/);
  assert.doesNotMatch(text("stamina-tip"), /Vida/);
  el("stamina").dispatch("click");
  assert.equal(run("player.maxEnergy"), energy + 5);
  assert.equal(run("player.maxHealth"), health);
  el("willpower").dispatch("click");
  assert(!dialog.open);
  run("stopGameClock();characterLoading.stop()");
  console.log("OK: level panel, seven locales, four hints, repeated and split points, ghost.");
}

main().catch(error => {console.error(error); process.exitCode = 1;});
