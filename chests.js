"use strict";

const chestRules = Object.freeze({ emptyFloorChance: .5, oneChestThreshold: .9,
  items: 2, reach: 24, openingMs: 360, releaseMs: 240, spawnTiles: 8, stairsTiles: 4 });

function chestCellBounds(chest) {
  const left = Math.floor(chest.x / tileSize) * tileSize;
  const top = Math.floor(chest.y / tileSize) * tileSize;
  return { left, top, right: left + tileSize, bottom: top + tileSize };
}

function chestBlocksPoint(x, y, padding = 0) {
  return (floor.chests || []).some(chest => {
    const box = chestCellBounds(chest);
    return x + padding >= box.left && x - padding <= box.right &&
      y + padding >= box.top && y - padding <= box.bottom;
  });
}

function chestBlocksPath(a, b, padding = 0, ignoredChest = null) {
  return (floor.chests || []).some(chest => {
    if (chest === ignoredChest) return false;
    const box = chestCellBounds(chest);
    let entry = 0, exit = 1;
    // Sweep the whole footprint: no diagonal shortcut through a cell corner.
    for (const [origin, delta, min, max] of [
      [a.x, b.x - a.x, box.left - padding, box.right + padding],
      [a.y, b.y - a.y, box.top - padding, box.bottom + padding]
    ]) {
      if (Math.abs(delta) < 1e-9) {
        if (origin < min || origin > max) return false;
      } else {
        const t1 = (min - origin) / delta, t2 = (max - origin) / delta;
        entry = Math.max(entry, Math.min(t1, t2));exit = Math.min(exit, Math.max(t1, t2));
        if (entry > exit) return false;
      }
    }
    return true;
  });
}

function chestCount(random) {
  const roll = random();
  return roll < chestRules.emptyFloorChance ? 0 : roll < chestRules.oneChestThreshold ? 1 : 2;
}

function createFloorChests(layout, seed, number) {
  // Independent stream: adding chests never changes existing map/enemy rolls.
  let state = (seed ^ Math.imul(number, 0x85ebca6b) ^ 0x43484553) >>> 0;
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const count = chestCount(random);
  if (!count) return [];
  const candidates = [], distances = distancesFrom(layout.tiles, tileAt(layout.spawn.x, layout.spawn.y));
  const stairs = { x: (layout.stairs.left + layout.stairs.right) / 2,
    y: (layout.stairs.top + layout.stairs.bottom) / 2 };
  for (let row = 2; row < rows - 2; row++) for (let col = 2; col < columns - 2; col++) {
    const id = row * columns + col, point = tileCenter(id);
    if (distances[id] < chestRules.spawnTiles ||
        Math.hypot(point.x - layout.spawn.x, point.y - layout.spawn.y) < chestRules.spawnTiles * tileSize ||
        Math.hypot(point.x - stairs.x, point.y - stairs.y) < chestRules.stairsTiles * tileSize ||
        layout.enemies.some(enemy => !enemy.isBoss && Math.hypot(point.x - enemy.x, point.y - enemy.y) < tileSize * 2)) continue;
    // Only broad, reachable floor areas; never put a chest in a narrow passage.
    let fits = true;
    for (let dy = -1; dy <= 1 && fits; dy++) for (let dx = -1; dx <= 1; dx++)
      if (!layout.tiles[id + dy * columns + dx]) { fits = false; break; }
    if (fits) candidates.push(point);
  }
  const result = [];
  while (result.length < count && candidates.length) {
    const point = candidates.splice(Math.floor(random() * candidates.length), 1)[0];
    if (result.some(chest => Math.hypot(point.x - chest.x, point.y - chest.y) < tileSize * 5)) continue;
    result.push({ ...point, opened: false, openedAt: null, lootReleased: false });
  }
  return result;
}

const chestImage = new Image();
chestImage.src = "assets/gameplay-chests.png";
// Four equal 543px-wide cells, shared body baseline at y=660 in a 2172x724 atlas.
const chestArt = Object.freeze({ cellWidth: 543, cellHeight: 724, baseline: 660, width: 28 });

function drawChest(ctx, chest, now) {
  const frame = chest.opened ? Math.min(3, Math.floor(Math.max(0, now - chest.openedAt) / (chestRules.openingMs / 3))) : 0;
  const scale = chestArt.width / chestArt.cellWidth;
  ctx.save();
  ctx.fillStyle = "#10141166";
  ctx.beginPath();ctx.ellipse(chest.x, chest.y - 1, 10, 3, 0, 0, Math.PI * 2);ctx.fill();
  if (chestImage.complete && chestImage.naturalWidth) {
    ctx.drawImage(chestImage, frame * chestArt.cellWidth, 0, chestArt.cellWidth, chestArt.cellHeight,
      chest.x - chestArt.width / 2, chest.y - chestArt.baseline * scale,
      chestArt.width, chestArt.cellHeight * scale);
  }
  ctx.restore();
}

function chestAt(point) {
  return [...(floor.chests || [])].sort((a, b) => b.y - a.y).find(chest =>
    !chest.opened && Math.abs(point.x - chest.x) <= 12 && point.y >= chest.y - 20 && point.y <= chest.y + 2);
}

function openChest(chest, now) {
  if (!chest || !(floor.chests || []).includes(chest) || chest.opened || player.finished ||
      player.health <= 0 || !gameHasFocus() || levelUpDialog.open || game.hidden ||
      Math.hypot(player.x - chest.x, player.y - chest.y) > chestRules.reach || !clearPath(player, chest, 0)) return false;
  chest.opened = true;chest.openedAt = now;
  tellPlayer("Baú aberto.");
  return true;
}

function updateChests(now) {
  if (player.finished || player.health <= 0) return;
  for (const chest of floor.chests || []) {
    if (!chest.opened || chest.lootReleased || now - chest.openedAt < chestRules.releaseMs) continue;
    // Roll once, retaining exact items if no physical landing is available yet.
    if (!chest.pendingItems) chest.pendingItems = Array.from({ length: chestRules.items },
      () => createItemInstance(createDroppedItem(depth)));
    const direction = Math.atan2(player.y - chest.y, player.x - chest.x);
    while (chest.pendingItems.length) {
      const index = chestRules.items - chest.pendingItems.length;
      if (!launchGroundItem(chest.pendingItems[0], chest, now, direction + (index ? .7 : -.7), 20)) break;
      chest.pendingItems.shift();
    }
    if (!chest.pendingItems.length) {
      chest.lootReleased = true;
      delete chest.pendingItems;
    }
  }
}
