"use strict";
const assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path");
const crypto = require("node:crypto"), vm = require("node:vm");
const sharp = require(require.resolve("sharp", {paths: [path.dirname(process.execPath)]}));
const {setup} = require("../tools/natural-preview-runtime.cjs");
const root = path.resolve(__dirname, "..");
async function main() {
  const {run, calls, context} = await setup();
  const definitions = run("naturalArtData"), ids = Object.keys(definitions);
  assert.deepEqual(ids, ["mushroom", "carnivorous-plant", "ent"]);
  let checkedFrames = 0, draws = 0;
  for (const [id, definition] of Object.entries(definitions)) {
    const source = await sharp(path.join(root, "assets/enemies/sources", id + ".png")).metadata();
    assert(source.hasAlpha, `${id}: generated source has genuine alpha`);
    const {data, info} = await sharp(path.join(root, definition.image)).ensureAlpha().raw().toBuffer({resolveWithObject: true});
    assert.equal(info.width, 1536); assert.equal(info.height, 960); assert.equal(info.channels, 4);
    assert.equal(definition.frames.length, 40); assert.equal(definition.family, "naturals");
    assert.equal(definition.attack, {mushroom: "headbutt", "carnivorous-plant": "bite", ent: "branch-strike"}[id]);
    for (const [index, frame] of definition.frames.entries()) {
      assert.equal(frame.x, index % 8 * 192); assert.equal(frame.y, Math.floor(index / 8) * 192);
      assert.equal(frame.ground, frame.bounds.bottom + 1); assert.equal(frame.anchorX, 96);
      assert(frame.bounds.left >= 3 && frame.bounds.top >= 3 && frame.bounds.right <= 188 && frame.bounds.bottom <= 188,
        `${id} frame ${index}: complete figure remains inside the cell`);
      let visible = 0, clear = 0, edgeVisible = 0;
      for (let y = 0; y < 192; y++) for (let x = 0; x < 192; x++) {
        const alpha = data[((frame.y + y) * info.width + frame.x + x) * 4 + 3];
        if (alpha > 128) visible++;
        if (alpha < 16) clear++;
        if ((x < 3 || y < 3 || x > 188 || y > 188) && alpha > 32) edgeVisible++;
      }
      assert.equal(visible, frame.visiblePixels); assert(visible > 150);
      assert(clear > 192 * 192 * .5, `${id}/${index}: clear background rather than an opaque matte`);
      assert.equal(edgeVisible, 0, `${id}/${index}: neighboring cells do not bleed across edges`);
      checkedFrames++;
    }
    for (let row = 0; row < 5; row++) {
      const hashes = [];
      for (let pose = 0; pose < 8; pose++) {
        const frame = definition.frames[row * 8 + pose];
        const crop = await sharp(path.join(root, definition.image)).extract({left: frame.x, top: frame.y, width: 192, height: 192}).raw().toBuffer();
        hashes.push(crypto.createHash("sha256").update(crop).digest("hex"));
      }
      assert.equal(new Set(hashes.slice(1, 5)).size, 4, `${id}/${row}: four distinct walking drawings`);
      assert.equal(new Set(hashes.slice(5, 8)).size, 3, `${id}/${row}: preparation, contact and recovery are distinct`);
    }
    for (let direction = 0; direction < 8; direction++) {
      for (const [time, pose] of [[0, 0], [400, 1], [600, 2], [800, 3], [1000, 4], [2000, 5], [2400, 6], [2650, 7], [3150, 0]]) {
        calls.length = 0; context.resetTransform();
        assert(run(`naturalPreviewArt.enemy(previewContext,{...naturalPreviewState(${time}),type:'${id}',x:0,y:0,
          direction:naturalPreviewDirections[${direction}],lookDirection:naturalPreviewDirections[${direction}],health:1,flashUntil:0},${time})`));
        assert.equal(calls.length, 1);
        const row = [0, 3, 1, 3, 0, 4, 2, 4][direction], frame = definition.frames[row * 8 + pose], call = calls[0];
        assert.equal(call.src, definition.image); assert.deepEqual(call.args.slice(0, 4), [frame.x, frame.y, 192, 192]);
        assert.equal(Math.sign(call.matrix[0]), direction >= 3 && direction <= 5 ? -1 : 1);
        draws++;
      }
    }
  }
  for (const [mode, time, expected] of [["idle", 900, "Repouso"], ["run", 100, "Caminhada"],
    ["attack", 100, "Preparação"], ["attack", 500, "Contato"], ["attack", 700, "Recuperação"], ["cycle", -1, "Repouso"]]) {
    calls.length = 0;
    assert.equal(run(`paintNaturalPreview(previewContext,${time},'${mode}').phase`), expected);
    assert.equal(calls.length, 48, "Both scales of all three creatures render in eight directions");
  }
  const animation = await sharp(path.join(root, "previews/naturals/animacoes.webp"), {animated: true}).metadata();
  assert(animation.pages > 8 && animation.pages <= 72); assert.equal(animation.pageHeight, 740); assert.equal(animation.width, 1440);
  assert.equal(animation.delay.reduce((sum, value) => sum + value, 0), 3600); assert.equal(animation.loop, 0);
  const current = vm.runInNewContext(fs.readFileSync(path.join(root, "enemy-art-data.js"), "utf8") + ";enemyArtData");
  assert.equal(Object.keys(current).length, 5, "Original five-atlas file remains separate from active assembly");
  const state = vm.runInNewContext(fs.readFileSync(path.join(root, "enemy-definitions.js"), "utf8") + ";({enemyTypes,availableEnemyTypes})");
  for (const id of ids) {assert.equal(state.enemyTypes[id].available, true); assert(state.availableEnemyTypes.includes(id));}
  const gameHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert(gameHtml.includes('src="natural-art-data.js"'), "Approved art is now loaded by live gameplay");
  const page = fs.readFileSync(path.join(root, "previews/naturals/index.html"), "utf8");
  assert(page.includes('<base href="../../">'));
  for (const match of page.matchAll(/(?:src|href)="([^"#]+)"|url\('([^']+)'\)/g)) {
    const file = match[1] || match[2]; if (file === "../../") continue;
    assert(fs.existsSync(path.join(root, file)), `Offline resource exists: ${file}`);
  }
  console.log(JSON.stringify({result: "passed", types: 3, checkedFrames, draws, directions: 8,
    animationPages: animation.pages, durationMs: 3600,
    cases: "RGBA, cell margins, walk/attack drawings, eight-direction real-renderer crops and mirroring, preview sequences, offline assets and active registration",
    limitation: "Local Canvas/metadata checks; native browser controls and visual playtest unverified"}));
}
main().catch(error => {console.error(error); process.exitCode = 1;});
