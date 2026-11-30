const fs = require("node:fs");
const path = require("node:path");
const sharp = require(require.resolve("sharp", { paths: [path.dirname(process.execPath)] }));
const root = path.resolve(__dirname, "..");
const classes = ["adventurer", "guardian", "elementalist", "alchemist"];

// Generated sources have a 9x5 grid. Keep only each cell's main connected
// figure so a stray alpha island or a neighbouring row cannot enter its pose.
function isolate(data, width, height) {
  const seen = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let largest = [];
  for (let start = 0; start < seen.length; start++) {
    if (seen[start] || data[start * 4 + 3] < 24) continue;
    let head = 0, tail = 1;
    queue[0] = start; seen[start] = 1;
    while (head < tail) {
      const p = queue[head++], x = p % width, y = Math.floor(p / width);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy, next = ny * width + nx;
        if (nx < 0 || nx >= width || ny < 0 || ny >= height || seen[next] || data[next * 4 + 3] < 24) continue;
        seen[next] = 1; queue[tail++] = next;
      }
    }
    if (tail > largest.length) largest = Array.from(queue.subarray(0, tail));
  }
  if (largest.length < width * height * .1) throw Error("Missing sprite figure");
  const keep = new Uint8Array(width * height);
  for (const p of largest) {
    const x = p % width, y = Math.floor(p / width);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && nx < width && ny >= 0 && ny < height) keep[ny * width + nx] = 1;
    }
  }
  let bottom = 0;
  for (let p = 0; p < keep.length; p++) {
    if (!keep[p]) data.fill(0, p * 4, p * 4 + 4);
    else if (data[p * 4 + 3] > 192) bottom = Math.max(bottom, Math.floor(p / width) + 1);
  }
  return bottom;
}

async function prepareCharacterAtlases(race, characterClasses = classes) {
  if (!["human", "goblin", "skeleton", "draconic", "demon", "vampire", "ghost"].includes(race)) throw Error("Unsupported character race");
  const report = [];
  for (const characterClass of characterClasses) {
    const source = path.join(root, "assets/characters/sources", `${race}-${characterClass}.png`);
    const metadata = await sharp(source).metadata(), cells = [];
    for (let row = 0; row < 5; row++) {
      let verticalOffset;
      for (let col = 0; col < 9; col++) {
        const left = Math.round(col * metadata.width / 9), top = Math.round(row * metadata.height / 5);
        const width = Math.round((col + 1) * metadata.width / 9) - left;
        const height = Math.round((row + 1) * metadata.height / 5) - top;
        const { data, info } = await sharp(source).extract({ left, top, width, height }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
        const bottom = isolate(data, info.width, info.height);
        // One scale and one idle-derived baseline per view, shared by every
        // motion pose: preserve running lift rather than pinning each foot.
        if (col === 0) verticalOffset = Math.round(132 - bottom / info.height * 130);
        const input = await sharp(data, { raw: { width, height, channels: 4 } }).resize(144, 130, { fit: "fill" }).png().toBuffer();
        cells.push({ input, left: col * 160 + 8, top: row * 144 + verticalOffset });
      }
    }
    const destination = path.join(root, "assets/characters", `${race}-${characterClass}.webp`);
    const pixels = await sharp({ create: { width: 1440, height: 720, channels: 4, background: "#00000000" } }).composite(cells).raw().toBuffer();
    // Transparent texels carry no hidden colour after interpolation/packing.
    for (let p = 0; p < pixels.length; p += 4) if (pixels[p + 3] === 0) pixels.fill(0, p, p + 3);
    await sharp(pixels, { raw: { width: 1440, height: 720, channels: 4 } }).webp({ lossless: true }).toFile(destination);
    report.push({ characterClass, source: path.relative(root, source), destination: path.relative(root, destination), views: 5, posesPerView: 9 });
  }
  console.log(JSON.stringify({ result: "prepared", atlases: report }, null, 2));
}
module.exports = { prepareCharacterAtlases };
