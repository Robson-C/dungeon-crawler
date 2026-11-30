"use strict";

// Offline only. Runtime floor composition never reads pixels from images.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const raster = require(require.resolve("@napi-rs/canvas", { paths: [path.dirname(process.execPath)] }));
const root = path.resolve(__dirname, "..");
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const size = 256;
// Repeat lengths selected by the lowest color error in overlapping atlas edges.
const periods = { slate: [220, 210], limestone: [194, 224], earth: [222, 214], carved: [204, 212] };

function matchedCut(pixels, period, vertical) {
  const overlap = size - period, center = Math.floor(overlap / 2);
  const at = (x, y) => (y * size + x) * 4;
  function difference(a, b) {
    let total = 0;
    for (let channel = 0; channel < 3; channel++) total += (pixels[a + channel] - pixels[b + channel]) ** 2;
    return total;
  }
  const scores = Array.from({ length: period }, () => new Float64Array(overlap).fill(Infinity));
  const previous = Array.from({ length: period }, () => new Int16Array(overlap));
  for (let step = 0; step < period; step++) for (let edge = 4; edge < overlap - 4; edge++) {
    const x = vertical ? edge : step, y = vertical ? step : edge;
    let cost = difference(at(x, y), at(x + (vertical ? period : 0), y + (vertical ? 0 : period)));
    if (step < overlap) cost += vertical
      ? difference(at(x, y + period), at(x + period, y + period))
      : difference(at(x + period, y), at(x + period, y + period));
    cost += 3 * Math.abs(edge - center);
    if (!step) {
      if (edge === center) scores[step][edge] = cost;
      continue;
    }
    for (let delta = -2; delta <= 2; delta++) {
      const from = edge + delta;
      if (from < 4 || from >= overlap - 4) continue;
      const candidate = scores[step - 1][from] + cost + Math.abs(delta) * 4;
      if (candidate < scores[step][edge]) {
        scores[step][edge] = candidate;
        previous[step][edge] = from;
      }
    }
  }
  // Matching endpoints make the cut itself wrap continuously.
  const points = new Uint8Array(period);
  let edge = center;
  for (let step = period - 1; step >= 0; step--) {
    points[step] = edge;
    edge = previous[step][edge];
  }
  return Array.from(points, point => alphabet[point]).join("");
}

async function main() {
  const seams = {};
  for (const [source, lengths] of Object.entries(periods)) {
    const image = await raster.loadImage(path.join(root, "assets", `gameplay-terrain-${source}.png`));
    seams[source] = [];
    for (const [variant, period] of lengths.entries()) {
      const sample = raster.createCanvas(size, size), ink = sample.getContext("2d");
      const swatch = image.width / 2, inset = swatch * .008;
      ink.drawImage(image, variant * swatch + inset, inset, swatch - inset * 2, swatch - inset * 2, 0, 0, size, size);
      const pixels = ink.getImageData(0, 0, size, size).data;
      seams[source].push({ period, x: matchedCut(pixels, period, true), y: matchedCut(pixels, period, false) });
    }
  }
  if (process.argv.includes("--print")) {
    console.log(`const gameplayFloorSeams = ${JSON.stringify(seams, null, 2)};`);
    return;
  }
  const source = fs.readFileSync(path.join(root, "gameplay-art.js"), "utf8");
  const literal = source.match(/const gameplayFloorSeams = ([\s\S]*?);/)[1];
  const current = JSON.parse(JSON.stringify(vm.runInNewContext(`(${literal})`)));
  assert.deepEqual(current, seams, "Atlas artwork or crop changed: regenerate and visually inspect the floor cuts");
  console.log("passed: 8 floor swatches reproduce the stored edge-matching cuts; no files changed");
}

main().catch(error => { console.error(error); process.exitCode = 1; });
