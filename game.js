"use strict";

// These browser interactions are suppressed across menus, dialogs and the map.
// Pointer events still drive the inventory's own item drag and aiming cancellation.
for (const type of ["contextmenu", "selectstart", "dragstart"]) {
  document.addEventListener(type, event => event.preventDefault(), { capture: true });
}
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && !event.altKey && event.code === "KeyA") event.preventDefault();
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  // Stop native focus traversal, button activation and radio/selection changes on every screen.
  const key = event.key || event.code;
  if (["Tab","Enter","NumpadEnter"," ","Space","Home","End","PageUp","PageDown","ContextMenu"].includes(key) ||
      key?.startsWith("Arrow") || (event.shiftKey && key === "F10") ||
      (event.target?.tagName === "SELECT" && key?.length === 1)) event.preventDefault();
}, { capture: true });

const world = { width: 896, height: 896 };
const tileSize = 16;
const columns = world.width / tileSize, rows = world.height / tileSize;
const radius = 5;
const speed = 72;
const attributeTiming = Object.freeze({ periodMs: 20 * combatRules.pcMs, tickMs: combatRules.pcMs });
const resourcesPerAttribute = 10;
const enemyDropChance = 0.5;
const dropAnimation = { flight: 420, bounce: 180, deathFade: 180 };
const titleProgress = createTitleProgress();
const personalRanking = createPersonalRanking({initialSamples:createRankingDevelopmentSamples()});
const rankingView = createRankingView(personalRanking);
const baseCharacterStats = Object.freeze({
  armor: 10, strength: 10, stamina: 10, willpower: 10, power: 10,
  fireResistance: 0, iceResistance: 0, poisonResistance: 0, lightningResistance: 0
});

function resourceMaximums(attributes, capacity = heroResourceCapacity) {
  return { maxHealth: capacity(attributes.stamina), maxEnergy: capacity(attributes.willpower) };
}

function withFullResources(attributes, capacity) {
  const maximums = resourceMaximums(attributes, capacity);
  return { ...attributes, ...maximums, health: maximums.maxHealth, energy: maximums.maxEnergy };
}
// Resistances store percentage points. Equipment adds to these values after
// the run's race, class and level values have been created.
function initialCharacterStats(race, characterClass, titleId = null) {
  const racial = raceDefinitions[race], job = classDefinitions[characterClass];
  const stats = { ...baseCharacterStats, ...racial.values };
  for (const stat of originStats) stats[stat] += job.values[stat] - 10;
  for (const [index, stat] of resistanceKeys.entries()) {
    stats[stat] = (racial.resists?.[index] || 0) + (job.resists?.[index] || 0);
    if (characterClass === "elementalist") stats[stat] = Math.max(0, stats[stat]);
  }
  const result = statsWithTitle(withFullResources(stats), titleId);
  setIntrinsicAttributes(result);
  if (race === "ghost") {
    result.theoreticalMaxHealth = result.maxHealth;
    result.maxEnergy += result.maxHealth; result.energy = result.maxEnergy;
    result.health = result.maxHealth = 0;
  }
  return result;
}

function initialFixedAbilities(race, characterClass) {
  return [
    raceDefinitions[race]?.fixedAbility,
    classDefinitions[characterClass]?.fixedAbility
  ].filter(Boolean);
}

const targetMaxHealth = 3;
const experiencePerLevel = 1000;
const experienceRules = Object.freeze({ baseMin: 70, baseMax: 130,
  levelMultiplier: 1.2, minimum: 10, maximum: 300 });
const runScoreRules = { perFloor: 100, enemyPerDepth: 10, perPearl: 1 };
const basicAttackIntervalMs = 700;
const enemyAttackIntervalSeconds = 1.2;
const enemyWindupSeconds = 0.55 * 2 / 3;
const enemyRules = { notice: 46, loseInterest: 96, speed: 49, attackRange: 17, reach: 19,
  windup: enemyWindupSeconds, recovery: enemyAttackIntervalSeconds - enemyWindupSeconds };
// Behavior settings are independent of the combat profiles and depth pool.
const enemyBehaviorRules = { alertMs: 2000, alertMultiplier: 2,
  patrolIntervalMs: 10000, patrolChance: .5, patrolMinTiles: 1, patrolMaxTiles: 3,
  patrolReturnTolerance: 2, patrolBlockedMs: 2000 };
const enemySpawn = { radius: 6, health: targetMaxHealth, maxHealth: targetMaxHealth,
  strength: 1, stamina: 0, willpower: 0, power: 0, armor: 0, energy: 0, maxEnergy: 0,
  fireResistance: 0, iceResistance: 0, poisonResistance: 0,
  lightningResistance: 0, flashUntil: 0, state: "idle",
  direction: Math.PI, remaining: 0 };
const enemyBaseAttributes = {
  // Elemental values are percentage points. Zero is the type's open side;
  // resistances are deliberately modest so equipment remains valuable.
  skeleton: { strength: 27, stamina: 4, willpower: 2, power: 2, armor: 5, fireResistance: 0, iceResistance: 25,
    poisonResistance: 50, lightningResistance: 0 },
  slime: { strength: 21, stamina: 7, willpower: 1, power: 2, armor: 2, fireResistance: 25, iceResistance: 0,
    poisonResistance: 75, lightningResistance: 0 },
  rat: { strength: 26, stamina: 3, willpower: 1, power: 1, armor: 1, fireResistance: 0, iceResistance: 0,
    poisonResistance: 25, lightningResistance: 0 },
  beetle: { strength: 24, stamina: 5, willpower: 1, power: 1, armor: 6, fireResistance: 0, iceResistance: 25,
    poisonResistance: 0, lightningResistance: 25 },
  armor: { strength: 30, stamina: 7, willpower: 2, power: 3, armor: 7, fireResistance: 25, iceResistance: 25,
    poisonResistance: 0, lightningResistance: 50 },
  "skeleton-skull": { strength: 29, stamina: 5, willpower: 3, power: 4, armor: 6, fireResistance: 0, iceResistance: 25,
    poisonResistance: 50, lightningResistance: 0 },
  "skeleton-worn-armor": { strength: 31, stamina: 6, willpower: 3, power: 4, armor: 10, fireResistance: 0, iceResistance: 25,
    poisonResistance: 50, lightningResistance: 0 },
  "skeleton-full-armor": { strength: 34, stamina: 7, willpower: 4, power: 5, armor: 15, fireResistance: 0, iceResistance: 25,
    poisonResistance: 50, lightningResistance: 0 },
  "slime-blue": { strength: 18, stamina: 5, willpower: 1, power: 2, armor: 1, fireResistance: 0, iceResistance: 0,
    poisonResistance: 0, lightningResistance: -15 },
  "slime-fire": { strength: 23, stamina: 7, willpower: 2, power: 5, armor: 2, fireResistance: 60, iceResistance: -20,
    poisonResistance: 25, lightningResistance: 0 },
  "slime-ice": { strength: 22, stamina: 8, willpower: 2, power: 5, armor: 3, fireResistance: -20, iceResistance: 60,
    poisonResistance: 25, lightningResistance: 0 },
  "slime-lightning": { strength: 25, stamina: 6, willpower: 3, power: 6, armor: 2, fireResistance: 0, iceResistance: 0,
    poisonResistance: 25, lightningResistance: 60 },
  "scorpion": { strength: 28, stamina: 4, willpower: 2, power: 4, armor: 5, fireResistance: 0, iceResistance: 0,
    poisonResistance: 50, lightningResistance: 0 },
  "ghost": { strength: 22, stamina: 4, willpower: 5, power: 5, armor: 1, fireResistance: -15, iceResistance: 25,
    poisonResistance: 50, lightningResistance: 0 },
  "ghost-sword": { strength: 29, stamina: 5, willpower: 5, power: 5, armor: 4, fireResistance: -15, iceResistance: 25,
    poisonResistance: 50, lightningResistance: 0 },
  "ghost-knight": { strength: 35, stamina: 8, willpower: 5, power: 8, armor: 10, fireResistance: 25, iceResistance: -15,
    poisonResistance: 50, lightningResistance: 25 },
  "golem-clay": { strength: 24, stamina: 8, willpower: 1, power: 2, armor: 8, fireResistance: 0, iceResistance: 0,
    poisonResistance: 50, lightningResistance: -15 },
  "golem-rock": { strength: 29, stamina: 11, willpower: 1, power: 3, armor: 13, fireResistance: 25, iceResistance: 0,
    poisonResistance: 50, lightningResistance: 0 },
  "golem-magma": { strength: 32, stamina: 10, willpower: 2, power: 7, armor: 11, fireResistance: 60, iceResistance: -25,
    poisonResistance: 50, lightningResistance: 0 },
  "golem-iron": { strength: 34, stamina: 10, willpower: 2, power: 5, armor: 18, fireResistance: 25, iceResistance: 0,
    poisonResistance: 50, lightningResistance: -20 },
  "gargoyle": { strength: 31, stamina: 6, willpower: 3, power: 5, armor: 10, fireResistance: 0, iceResistance: 0,
    poisonResistance: 50, lightningResistance: 0 },
  "mushroom": { strength: 17, stamina: 4, willpower: 2, power: 3, armor: 1, fireResistance: -25, iceResistance: 0,
    poisonResistance: 30, lightningResistance: 0 },
  "carnivorous-plant": { strength: 23, stamina: 6, willpower: 2, power: 4, armor: 2, fireResistance: -25, iceResistance: 0,
    poisonResistance: 50, lightningResistance: 0 },
  "ent": { strength: 26, stamina: 10, willpower: 3, power: 5, armor: 6, fireResistance: -25, iceResistance: 15,
    poisonResistance: 25, lightningResistance: 0 }
};
const enemyGrowthStats = ["strength", "stamina", "willpower", "power", "armor"];
// Percent of the type's level-one base per additional floor, never compounded.
const enemyGrowthPercent = Object.freeze({ strength: 12, stamina: 6, willpower: 6, power: 12, armor: 2 });

// A new available type must have a reviewed profile; never silently spawn at 1.
const provisionalEnemyTypes = Object.freeze(availableEnemyTypes.filter(type=>!enemyBaseAttributes[type]));
if (provisionalEnemyTypes.length) throw new Error(`Tipos de inimigos sem perfil: ${provisionalEnemyTypes.join(", ")}`);

// Derive each level directly from its base. Apply optional encounter bonuses
// afterward, without mutating the profile or scaling a bonus a second time.
function enemyStatsAtLevel(type, level = 1, attributeBonuses = {}) {
  const base = enemyBaseAttributes[type];
  if (!base) throw new Error(`Tipo de inimigo sem atributos disponíveis: ${type}`);
  const enemyLevel = Number.isFinite(level) ? Math.max(1, Math.floor(level)) : 1;
  const attributes = { ...base, level: enemyLevel };
  for (const stat of enemyGrowthStats) {
    // Integer percentage arithmetic avoids floating-point loss at whole points.
    const scaled = Math.floor(base[stat] * (100 + enemyGrowthPercent[stat] * (enemyLevel - 1)) / 100);
    attributes[stat] = scaled + (attributeBonuses[stat] || 0);
  }
  // Monsters retain the linear curve for both Vigor and Will.
  return withFullResources(attributes, enemyHealthFromStamina);
}
function enemyHealthFromStamina(stamina = 0) {
  return Math.max(0, stamina) * resourcesPerAttribute;
}
const enemyBaseStats = Object.fromEntries(Object.keys(enemyBaseAttributes)
  .map(type => [type, enemyStatsAtLevel(type)]));

// Edit this table to balance the enemy pool. The first matching depth range is
// used, and the final range continues indefinitely after its upper bound.
// Weights are relative, so they do not need to add up to 100.
const legacyEnemyPoolByDepth = [
  { from: 1, to: 2, entries: [{ id: "skeleton", weight: 60 }, { id: "slime", weight: 40 }] },
  { from: 3, to: 4, entries: [{ id: "skeleton", weight: 40 }, { id: "slime", weight: 35 }, { id: "rat", weight: 25 }] },
  { from: 5, to: 6, entries: [{ id: "skeleton", weight: 30 }, { id: "slime", weight: 20 }, { id: "rat", weight: 35 }, { id: "beetle", weight: 15 }] },
  { from: 7, to: 8, entries: [{ id: "skeleton", weight: 25 }, { id: "slime", weight: 15 }, { id: "rat", weight: 25 }, { id: "beetle", weight: 25 }, { id: "armor", weight: 10 }] },
  { from: 9, to: 10, entries: [{ id: "skeleton", weight: 20 }, { id: "slime", weight: 10 }, { id: "rat", weight: 20 }, { id: "beetle", weight: 30 }, { id: "armor", weight: 20 }] }
];

function enemyPoolFor(number) {
  if (Number.isInteger(number) && number>=1 && number<=50) return enemyPoolByDepth[number-1];
  return legacyEnemyPoolByDepth.find(pool => number >= pool.from && number <= pool.to) ||
    (number < legacyEnemyPoolByDepth[0].from ? legacyEnemyPoolByDepth[0] : legacyEnemyPoolByDepth.at(-1));
}

// A separate cosmetic stream preserves map generation and the number of enemies.
function enemyTypeAt(seed, number, index, total = 15) {
  if (Number.isInteger(number) && number>=1 && number<=50) return enemyEncounter(seed,number,total).types[index%total];
  let value = (seed ^ Math.imul(number, 0x9e3779b1) ^ Math.imul(index + 1, 0x85ebca6b)) >>> 0;
  value = Math.imul(value ^ (value >>> 16), 0x7feb352d) >>> 0;
  const pool = enemyPoolFor(number);
  const totalWeight = pool.entries.reduce((sum, entry) => sum + entry.weight, 0);
  let roll = (value / 4294967296) * totalWeight;
  for (const entry of pool.entries) {
    roll -= entry.weight;
    if (roll < 0) return entry.id;
  }
  return pool.entries.at(-1).id;
}
let runSeed, depth, floor;
let experienceRandomState = 0;

function nextExperienceRoll() {
  // Dedicated stream: XP cannot consume or shift equipment/drop randomness.
  experienceRandomState = (Math.imul(experienceRandomState, 1664525) + 1013904223) >>> 0;
  return experienceRandomState / 4294967296;
}

function calculateEnemyExperience(enemyLevel, heroLevel, roll) {
  const level = value => Number.isFinite(value) ? Math.max(1, Math.floor(value)) : 1;
  const difference = level(enemyLevel) - level(heroLevel);
  const unit = Number.isFinite(roll) ? Math.max(0, Math.min(1, roll)) : .5;
  const base = Math.min(experienceRules.baseMax, experienceRules.baseMin +
    Math.floor(unit * (experienceRules.baseMax - experienceRules.baseMin + 1)));
  const adjusted = base * Math.pow(experienceRules.levelMultiplier, difference);
  // Remove only floating-point noise at whole-number boundaries before flooring.
  return Math.max(experienceRules.minimum, Math.min(experienceRules.maximum, Math.floor(adjusted + 1e-9)));
}
const steps = [-columns, 1, columns, -1];

function tileAt(x, y) {
  return Math.floor(y / tileSize) * columns + Math.floor(x / tileSize);
}

function tileCenter(id) {
  return { x: (id % columns + 0.5) * tileSize, y: (Math.floor(id / columns) + 0.5) * tileSize };
}

// Every walkable tile is inside a solid outer border, including the ends of corridors.
function distancesFrom(tiles, origin) {
  const distance = new Int16Array(tiles.length).fill(-1);
  const queue = [origin];
  distance[origin] = 0;
  for (let i = 0; i < queue.length; i++) {
    const id = queue[i];
    const col = id % columns;
    for (const step of steps) {
      if ((step === -1 && col === 0) || (step === 1 && col === columns - 1)) continue;
      const next = id + step;
      if (next >= 0 && next < tiles.length && tiles[next] && distance[next] === -1) {
        distance[next] = distance[id] + 1;
        queue.push(next);
      }
    }
  }
  return distance;
}

function pointInPolygon(x, y, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const a = polygon[i], b = polygon[j];
    if ((a.y > y) !== (b.y > y) && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}

function carveCell(tiles, col, row) {
  if (col > 0 && row > 0 && col < columns - 1 && row < rows - 1) tiles[row * columns + col] = 1;
}

function carveRoomMask(tiles, room, integer) {
  const { cx, cy, rx, ry, shape } = room;
  const polygon = [];
  if (shape === "blob" || shape === "triangle") {
    const points = shape === "triangle" ? 5 : 9;
    for (let index = 0; index < points; index++) {
      const angle = -Math.PI / 2 + index / points * Math.PI * 2;
      const wobble = .78 + integer(0, 30) / 100;
      polygon.push({ x: cx + Math.cos(angle) * rx * wobble, y: cy + Math.sin(angle) * ry * wobble });
    }
  }
  for (let row = Math.max(1, cy - ry - 1); row <= Math.min(rows - 2, cy + ry + 1); row++) {
    for (let col = Math.max(1, cx - rx - 1); col <= Math.min(columns - 2, cx + rx + 1); col++) {
      const dx = col + .5 - cx, dy = row + .5 - cy;
      let inside;
      if (shape === "circle") inside = dx * dx / (rx * rx) + dy * dy / (ry * ry) <= 1;
      else if (shape === "rounded") inside = (Math.abs(dx / rx) ** 4 + Math.abs(dy / ry) ** 4) <= 1;
      else if (shape === "triangle" || shape === "blob") inside = pointInPolygon(col + .5, row + .5, polygon);
      else inside = Math.abs(dx) <= rx && Math.abs(dy) <= ry;
      if (inside) carveCell(tiles, col, row);
    }
  }
}

function carveCorridor(tiles, points, width) {
  const breadth = Math.max(2, Math.min(5, width));
  const first = -Math.floor((breadth - 1) / 2), last = first + breadth - 1;
  function segment(a, b) {
    const horizontal = a.y === b.y;
    const length = horizontal ? Math.abs(b.x - a.x) : Math.abs(b.y - a.y);
    const direction = horizontal ? Math.sign(b.x - a.x) : Math.sign(b.y - a.y);
    for (let step = 0; step <= length; step++) {
      const along = horizontal ? a.x + step * direction : a.y + step * direction;
      // A square brush preserves the full width at endpoints and turns, including even widths.
      const x = horizontal ? along : a.x, y = horizontal ? a.y : along;
      for (let dy = first; dy <= last; dy++) for (let dx = first; dx <= last; dx++)
        carveCell(tiles, x + dx, y + dy);
    }
  }
  for (let index = 1; index < points.length; index++) segment(points[index - 1], points[index]);
}

function carveLayout(integer, style) {
  const tiles = new Uint8Array(columns * rows), rooms = [];
  const target = style === "halls" ? integer(3, 5) : style === "open" ? integer(3, 6) : integer(6, 12);
  const shapePool = style === "open" ? ["rounded", "circle", "blob"]
    : style === "halls" ? ["rounded", "rectangle", "blob"]
      : ["rectangle", "rounded", "circle", "triangle", "blob"];
  const minimumDistance = style === "open" ? 5 : 6;
  let attempts = 0;
  while (rooms.length < target && attempts++ < target * 24) {
    const rx = style === "open" ? integer(5, 8) : integer(3, 7);
    const ry = style === "open" ? integer(4, 6) : integer(3, 6);
    const room = { cx: integer(rx + 2, columns - rx - 3), cy: integer(ry + 2, rows - ry - 3),
      rx, ry, shape: shapePool[integer(0, shapePool.length - 1)] };
    if (rooms.every(other => Math.hypot(room.cx - other.cx, room.cy - other.cy) >= minimumDistance)) rooms.push(room);
  }
  if (rooms.length < 3) return null;
  const hub = style === "junction" ? rooms.reduce((best, room) =>
    Math.hypot(room.cx - columns / 2, room.cy - rows / 2) < Math.hypot(best.cx - columns / 2, best.cy - rows / 2) ? room : best) : null;
  for (const room of rooms) carveRoomMask(tiles, room, integer);
  const connected = [rooms[0]], remaining = rooms.slice(1);
  while (remaining.length) {
    let best = null;
    for (const from of connected) for (const to of remaining) {
      const distance = Math.hypot(from.cx - to.cx, from.cy - to.cy);
      if (!best || distance < best.distance) best = { from, to, distance };
    }
    const { from, to } = best;
    const horizontalFirst = integer(0, 1) === 0;
    const bend = horizontalFirst ? { x: to.cx, y: from.cy } : { x: from.cx, y: to.cy };
    const points = [{ x: from.cx, y: from.cy }, bend];
    if (integer(0, 100) < 30) {
      const first = horizontalFirst
        ? { x: Math.round((from.cx + to.cx) / 2), y: from.cy }
        : { x: from.cx, y: Math.round((from.cy + to.cy) / 2) };
      const second = horizontalFirst ? { x: first.x, y: to.cy } : { x: to.cx, y: first.y };
      points.splice(1, 1, first, second);
    }
    points.push({ x: to.cx, y: to.cy });
    carveCorridor(tiles, points, style === "halls" ? integer(2, 3) : integer(2, 5));
    connected.push(to); remaining.splice(remaining.indexOf(to), 1);
  }
  const loopCount = style === "halls" ? integer(0, 2) : integer(1, Math.max(2, Math.floor(rooms.length / 2)));
  for (let index = 0; index < loopCount; index++) {
    const from = rooms[integer(0, rooms.length - 1)], to = rooms[integer(0, rooms.length - 1)];
    if (from !== to) carveCorridor(tiles,
      [{ x: from.cx, y: from.cy }, { x: to.cx, y: from.cy }, { x: to.cx, y: to.cy }], integer(2, 4));
  }
  return { tiles, rooms, hub };
}

/* Previous rectangular partition helpers were replaced by the organic masks above. */
/*
function partitionFloor(integer, style) {
  const pad = style === "halls" ? 4 : 3;
  const x = integer(1, pad), y = integer(1, pad);
  const root = { x, y, w: columns - x - integer(1, pad), h: rows - y - integer(1, pad) };
  const parts = [root];
  let hub = null;
  if (style === "junction") {
    const west = integer(9, root.w - 22), north = integer(8, root.h - 17);
    const w = integer(10, root.w - west - 9), h = integer(8, root.h - north - 8);
    hub = { x: x + west, y: y + north, w, h };
    parts.splice(0, 1, hub,
      { x, y, w: west, h: root.h },
      { x: hub.x + w, y, w: root.w - west - w, h: root.h },
      { x: hub.x, y, w, h: north },
      { x: hub.x, y: hub.y + h, w, h: root.h - north - h });
  }
  const count = style === "halls" ? 3 : integer(5, 14);
  while (parts.length < count) {
    const choices = parts.filter(p => p !== hub && (p.w >= 16 || p.h >= 16));
    if (!choices.length) break;
    const p = choices[integer(0, choices.length - 1)];
    const vertical = p.w >= 16 && (p.h < 16 || integer(1, p.w + p.h) <= p.w);
    const cut = integer(8, (vertical ? p.w : p.h) - 8);
    if (vertical) {
      parts.push({ x: p.x + cut, y: p.y, w: p.w - cut, h: p.h });
      p.w = cut;
    } else {
      parts.push({ x: p.x, y: p.y + cut, w: p.w, h: p.h - cut });
      p.h = cut;
    }
  }
  return { parts, hub };
}

function carveLayout(integer, style) {
  const tiles = new Uint8Array(columns * rows);
  const { parts, hub } = partitionFloor(integer, style);
  function carve(x, y, w, h) {
    const left = Math.max(1, x), right = Math.min(columns - 1, x + w);
    for (let row = Math.max(y, 1); row < Math.min(rows - 1, y + h); row++) {
      tiles.fill(1, row * columns + left, row * columns + right);
    }
  }
  const rooms = parts.map(p => {
    const w = style === "halls" ? p.w - 1 : integer(7, p.w - 1);
    const h = style === "halls" ? p.h - 1 : integer(7, p.h - 1);
    const x = p.x + integer(0, p.w - w - 1), y = p.y + integer(0, p.h - h - 1);
    // A corner recess leaves the central five rows and columns unbroken.
    const notchW = integer(0, Math.floor((w - 5) / 2));
    const notchH = integer(0, Math.floor((h - 5) / 2));
    const corner = integer(0, 3);
    for (let j = 0; j < h; j++) {
      const cut = (corner < 2 ? j : h - 1 - j) < notchH ? notchW : 0;
      carve(x + (corner % 2 ? 0 : cut), y + j, w - cut, 1);
    }
    return { p, x, y, w, h, cx: x + Math.floor(w / 2), cy: y + Math.floor(h / 2) };
  });

  function join(a, b, horizontal) {
    const width = style === "halls" ? 1 : integer(1, 5);
    const offset = Math.floor(width / 2);
    const acrossA = horizontal ? a.cy : a.cx, acrossB = horizontal ? b.cy : b.cx;
    const from = horizontal ? a.cx : a.cy, to = horizontal ? b.cx : b.cy;
    const seam = horizontal ? b.p.x - 1 : b.p.y - 1;
    const low = Math.max(acrossA, acrossB) - 2, high = Math.min(acrossA, acrossB) + 2;
    // Adjacent rooms with overlapping faces can share a single-tile doorway.
    const faceStart = horizontal ? Math.max(a.y, b.y) + 1 : Math.max(a.x, b.x) + 1;
    const faceEnd = horizontal ? Math.min(a.y + a.h, b.y + b.h) - 2 : Math.min(a.x + a.w, b.x + b.w) - 2;
    if (style === "halls" && faceStart <= faceEnd) {
      const first = integer(faceStart, faceEnd);
      const innerA = horizontal ? a.x + a.w - 1 : a.y + a.h - 1;
      const innerB = horizontal ? b.x : b.y;
      const tile = (along, cross) => horizontal ? cross * columns + along : along * columns + cross;
      if (tiles[tile(innerA, first)] && tiles[tile(innerB, first)]) {
        if (horizontal) carve(innerA, first, innerB - innerA + 1, 1);
        else carve(first, innerA, 1, innerB - innerA + 1);
        return;
      }
    }
    const start = low <= high ? integer(low, high) : acrossA;
    const end = low <= high ? start : acrossB;
    function strip(along, cross, length, breadth) {
      if (horizontal) carve(along, cross, length, breadth);
      else carve(cross, along, breadth, length);
    }
    strip(from, start - offset, seam - from + 1, width);
    strip(seam - offset, Math.min(start, end) - offset, width, Math.abs(end - start) + width);
    strip(seam, end - offset, to - seam + 1, width);
  }

  // Shuffle adjoining parcels, then connect every component. Extra connections
  // create loops; the junction floor opens all four faces of its central room.
  const edges = [];
  for (const a of rooms) for (const b of rooms) {
    const p = a.p, q = b.p;
    if (p.x + p.w === q.x && Math.min(p.y + p.h, q.y + q.h) > Math.max(p.y, q.y))
      edges.push({ a, b, horizontal: true });
    if (p.y + p.h === q.y && Math.min(p.x + p.w, q.x + q.w) > Math.max(p.x, q.x))
      edges.push({ a, b, horizontal: false });
  }
  const groups = new Map(rooms.map(r => [r, r]));
  const loopChance = integer(12, 72);
  while (edges.length) {
    const { a, b, horizontal } = edges.splice(integer(0, edges.length - 1), 1)[0];
    const groupA = groups.get(a), groupB = groups.get(b);
    if (groupA === groupB && a.p !== hub && b.p !== hub && integer(1, 100) > loopChance) continue;
    join(a, b, horizontal);
    if (groupA !== groupB) {
      for (const r of rooms) if (groups.get(r) === groupB) groups.set(r, groupA);
    }
  }
  return { tiles, rooms, hub };
}
*/

function fillThinIslands(tiles) {
  const seen = new Uint8Array(tiles.length);
  for (let start = 0; start < tiles.length; start++) {
    if (tiles[start] || seen[start]) continue;
    const island = [start];
    seen[start] = 1;
    let keep = false;
    for (let i = 0; i < island.length; i++) {
      const id = island[i], x = id % columns;
      if (x === 0 || x === columns - 1 || id < columns || id >= tiles.length - columns) {
        // Any wall that reaches the outer border belongs to the edge of the map.
        keep = true;
      } else if (!tiles[id + 1] && !tiles[id + columns] && !tiles[id + columns + 1]) {
        keep = true;
      }
      for (const step of steps) {
        const next = id + step;
        if (next < 0 || next >= tiles.length || (step === -1 && x === 0) || (step === 1 && x === columns - 1)) continue;
        if (tiles[next] || seen[next]) continue;
        seen[next] = 1;
        island.push(next);
      }
    }
    if (!keep) for (const id of island) tiles[id] = 1;
  }
}

function generateFloor(seed, number) {
  let state = (seed ^ Math.imul(number, 0x9e3779b1)) >>> 0;
  function integer(min, max) {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return min + Math.floor(state / 4294967296 * (max - min + 1));
  }
  let layout;
  do {
    layout = populateFloor(integer, seed, number);
    if (!layout) continue;
    layout.appearance = gameplayArt.appearance(seed, number, columns, rows);
    layout.chests = createFloorChests(layout, seed, number);
    if (!addFloorBoss(layout, seed, number)) layout = null;
  } while (!layout);
  return layout;
}

function populateFloor(integer, seed, number) {
  const roll = integer(1, 100);
  const style = roll <= 16 ? "halls" : roll <= 31 ? "junction" : roll <= 46 ? "open" : "organic";
  const { tiles, rooms, hub } = carveLayout(integer, style) || {};
  if (!tiles || !rooms?.length) return null;
  fillThinIslands(tiles);
  const entry = hub && integer(0, 1) ? rooms[0] : rooms[integer(0, rooms.length - 1)];
  // Rounded/irregular masks can end in single-cell tips. Start inside a broad
  // part of the same room rather than accepting any isolated walkable cell.
  const fitsSpawn = id => [id, id - 1, id - columns, id - columns - 1].some(origin => {
    const col = origin % columns;
    return origin >= 0 && col >= 0 && col < columns - 1 &&
      tiles[origin] && tiles[origin + 1] && tiles[origin + columns] && tiles[origin + columns + 1];
  });
  let spawnId = (entry.cy + integer(-2, 2)) * columns + entry.cx + integer(-2, 2);
  if (!tiles[spawnId] || !fitsSpawn(spawnId)) {
    const candidates = [];
    for (let row = Math.max(1, entry.cy - 4); row <= Math.min(rows - 2, entry.cy + 4); row++)
      for (let col = Math.max(1, entry.cx - 4); col <= Math.min(columns - 2, entry.cx + 4); col++)
        if (tiles[row * columns + col] && fitsSpawn(row * columns + col)) candidates.push(row * columns + col);
    if (!candidates.length) return null;
    spawnId = candidates[integer(0, candidates.length - 1)];
  }
  const spawn = tileCenter(spawnId);
  const distances = distancesFrom(tiles, tileAt(spawn.x, spawn.y));
  const ordered = distances.filter(d => d >= 0).sort();
  const protectedDistance = ordered[Math.ceil(ordered.length / 4) - 1];
  const landings = [], guardSites = [];
  for (let id = 0; id < tiles.length; id++) {
    if (!tiles[id]) continue;
    const p = tileCenter(id);
    if (Math.hypot(p.x - spawn.x, p.y - spawn.y) > enemyRules.notice + tileSize) guardSites.push(id);
    if (distances[id] <= protectedDistance) continue;
    // A 5×5 landing leaves a walkable ring around the 3×3 stair footprint.
    // Include the extra row touched by the marker above the steps in the distance check.
    let fits = true;
    for (let dy = -2; dy <= 2 && fits; dy++) for (let dx = -2; dx <= 2 && fits; dx++) {
      const cell = id + dy * columns + dx;
      fits = tiles[cell] === 1 && (Math.abs(dx) > 1 || dy === 2 || distances[cell] > protectedDistance);
    }
    if (fits) landings.push(id);
  }
  // Retry with the next layout from the same seed if placement is impossible.
  if (!landings.length) return null;
  const landing = tileCenter(landings[integer(0, landings.length - 1)]);
  const stairs = { left: landing.x - 16, right: landing.x + 16, top: landing.y - 14, bottom: landing.y + 15 };
  const enemies = [], total = integer(8, 15);
  const encounter = number>=1 && number<=50 ? enemyEncounter(seed,number,total) : null;
  while (enemies.length < total && guardSites.length) {
    const p = tileCenter(guardSites.splice(integer(0, guardSites.length - 1), 1)[0]);
    if (Math.hypot(p.x - landing.x, p.y - landing.y) < 36 ||
        enemies.some(e => Math.hypot(p.x - e.x, p.y - e.y) < 35)) continue;
    const type = encounter ? encounter.types[enemies.length] : enemyTypeAt(seed, number, enemies.length);
    const stats = enemyStatsAtLevel(type, number);
    enemies.push({ ...enemySpawn, ...stats, ...p, type, family: enemyTypes[type].family, maxHealth: stats.health,
      moving: false, stride: 0, lookDirection: Math.PI, recoveryDuration: enemyRules.recovery });
  }
  if (enemies.length < total) return null;
  return { tiles, spawn, stairs, enemies, drops: [], pathOrigin: -1, paths: null,
    layoutStyle: style, roomShapes: rooms.map(room => room.shape) };
}

function floorFootprintFits(tiles, x, y, r) {
  if (x - r < 0 || y - r < 0 || x + r >= world.width || y + r >= world.height) return false;
  // Enlarged bosses can cover three rows/columns: corners alone miss a wall in the middle.
  const left = Math.floor((x-r)/tileSize), right = Math.floor((x+r)/tileSize);
  const top = Math.floor((y-r)/tileSize), bottom = Math.floor((y+r)/tileSize);
  for (let row=top;row<=bottom;row++) for (let col=left;col<=right;col++) {
    if (!tiles[row*columns+col]) return false;
  }
  return true;
}

function clearFloor(x, y, r) {
  return floorFootprintFits(floor.tiles, x, y, r);
}

function clearMovementFloor(x, y, padding) {
  return clearFloor(x, y, padding) && !chestBlocksPoint(x, y, padding);
}

function canStand(x, y) {
  return clearMovementFloor(x, y, radius) && floor.enemies.every(enemy =>
    !enemy.health || Math.hypot(x - enemy.x, y - enemy.y) >= radius + enemy.radius);
}

function move(player, dx, dy, seconds) {
  const length = Math.hypot(dx, dy);
  if (!length || player.finished) return;
  const distance = speed * Math.min(seconds, 0.05) / length;
  const x = player.x + dx * distance;
  const y = player.y + dy * distance;
  if (canStand(x, player.y)) player.x = x;
  if (canStand(player.x, y)) player.y = y;
}

const menu = document.getElementById("menu");
const characterCreate = document.getElementById("character-create");
const game = document.getElementById("game");
const levelUpDialog = document.getElementById("level-up");
const levelUpStats = specializationAttributes;
const levelUpOptions = levelUpStats.map(stat =>
  document.getElementById("level-up-" + stat));
const levelUpValues = levelUpStats.map(stat => document.getElementById("level-up-" + stat + "-value"));
const levelUpPoints = document.getElementById("level-up-points");
const levelUpView = createLevelUpView(levelUpDialog, levelUpStats);
const play = document.getElementById("play");
const canvas = document.getElementById("room");
const ctx = canvas.getContext("2d");
characterResolution.enableLazyLoading();
const gameplayArt = createGameplayArt();
const dropImages = new Map();
const zoom = 1.5;
const view = { width: 448 / zoom, height: 256 / zoom };
const pixelsPerUnit = canvas.width / view.width;
const end = document.getElementById("end");
const healthDisplay = document.getElementById("health");
const inventoryHealth = document.getElementById("inventory-health");
const experienceDisplay = document.getElementById("experience");
const experienceFill = document.getElementById("experience-fill");
const inventory = document.getElementById("inventory");
const itemSaleValues = new Map([["normal", 1], ["rare", 2], ["epic", 3]]);
const canSellInventoryItem = () => !!player && !player.finished && !game.hidden && inventory.open &&
  gameHasFocus() && !levelUpDialog.open;
const inventoryView = createInventoryView(inventory, {
  // Starting equipment and catalog models without a rarity count as normal.
  getSaleValue: item => itemSaleValues.get(item.rarity) ?? itemSaleValues.get("normal"),
  canSell: canSellInventoryItem,
  canReforge: () => canSellInventoryItem() && player.characterClass === "blacksmith" && actorAlive(player),
  describeAbility: id => abilityCatalog.find(skill => skill.id === id),
  onChange: () => {
    if (!player) return;
    refreshEquipmentBonuses();
    abilities.syncEquipment();
    showHealth();
    showCharacterSheet();
  },
  onSell: (item, value) => {
    if (!canSellInventoryItem() || !Number.isSafeInteger(value) || value <= 0 ||
        !Number.isSafeInteger(player.manaPearls + value)) return false;
    player.manaPearls += value;
    return true;
  }
});
const inventoryFigure = document.getElementById("inventory-portrait");
const inventoryFigureCanvas = document.createElement("canvas");
inventoryFigureCanvas.width = 160;
inventoryFigureCanvas.height = 144;
inventoryFigureCanvas.hidden = true;
inventoryFigureCanvas.setAttribute("aria-hidden", "true");
inventoryFigure.append(inventoryFigureCanvas);
const reset = document.getElementById("reset");
const inventoryButton = document.getElementById("open-inventory");
const energyDisplay = document.getElementById("energy");
const healthFill = document.getElementById("health-fill");
const energyFill = document.getElementById("energy-fill");
const hudPortrait = document.getElementById("hud-player-portrait");
const hudPortraitCanvas = document.getElementById("hud-portrait-canvas");
const hudPortraitSource = document.createElement("canvas");
hudPortraitSource.width = 160;
hudPortraitSource.height = 144;
// Measured in the 160x144 three-quarter source pose: [left, top, square side].
// Keep these with the character artwork; local-file canvases cannot reliably
// expose image pixels, so portrait framing must never depend on readback.
const hudPortraitCrops = {
  "human-adventurer": [66, 12, 41],
  "human-guardian": [66, 12, 41],
  "human-elementalist": [66, 12, 41],
  "human-alchemist": [66, 12, 41],
  "goblin-adventurer": [52.38, 16.28, 75.24],
  "goblin-guardian": [42.68, 17.22, 86.64],
  "goblin-elementalist": [39.68, 19.52, 86.64],
  "goblin-alchemist": [36.12, 14.16, 95.76],
  "skeleton-adventurer": [60.14, 20.64, 65.72],
  "skeleton-guardian": [61.52, 18.52, 66.96],
  "skeleton-elementalist": [61.52, 20.52, 66.96],
  "skeleton-alchemist": [59.95, 23.7, 65.1],
  "draconic-adventurer": [47.31, 7.98, 76.38],
  "draconic-guardian": [53.06, 2.56, 76.88],
  "draconic-elementalist": [46.89, 8.56, 83.22],
  "draconic-alchemist": [55.03, 10.62, 80.94],
  "demon-adventurer": [47, 10, 80],
  "demon-guardian": [45, 8, 82],
  "demon-elementalist": [45, 9, 82],
  "demon-alchemist": [43, 8, 86],
  "vampire-adventurer": [48, 13, 76],
  "vampire-guardian": [48, 12, 76],
  "vampire-elementalist": [47, 12, 78],
  "vampire-alchemist": [47, 10, 80],
  "ghost-adventurer": [47, 12, 78],
  "ghost-guardian": [47, 11, 78],
  "ghost-elementalist": [46, 11, 80],
  "ghost-alchemist": [46, 10, 82],
  "human-berserker": [66, 12, 41],
  "goblin-berserker": [42, 10, 86],
  "skeleton-berserker": [45, 10, 82],
  "draconic-berserker": [44, 8, 86],
  "demon-berserker": [45, 8, 84],
  "vampire-berserker": [46, 10, 82],
  "ghost-berserker": [46, 10, 82],
  "human-healer": [66, 12, 41],
  "goblin-healer": [42, 10, 86],
  "skeleton-healer": [45, 10, 82],
  "draconic-healer": [44, 8, 86],
  "demon-healer": [45, 8, 84],
  "vampire-healer": [46, 10, 82],
  "ghost-healer": [46, 10, 82],
  "human-blacksmith": [66, 12, 41],
  "goblin-blacksmith": [42, 10, 86],
  "skeleton-blacksmith": [45, 10, 82],
  "draconic-blacksmith": [44, 8, 86],
  "demon-blacksmith": [45, 8, 84],
  "vampire-blacksmith": [46, 10, 82],
  "ghost-blacksmith": [46, 10, 82]
};
let hudPortraitAppearance = null;
canvas.addEventListener("contextrestored", () => {
  gameplayArt.invalidateTerrain();
  hudPortraitAppearance = null;
});
for (const surface of [hudPortraitCanvas, hudPortraitSource]) {
  surface.addEventListener("contextrestored", () => { hudPortraitAppearance = null; });
}
const minimapCanvas = document.getElementById("minimap-canvas");
const minimapCtx = minimapCanvas.getContext("2d");
const gameFeedback = document.getElementById("game-feedback");
const camera = { left: 0, top: 0 };
const attackDistance = 18;
let playerOrder = null;
let ignoreWorldClick = false;
let feedbackUntil = 0;
let player;
let previous = null;
let simulationDebtMs = 0;
let renderFrameId = null;
let backgroundTimerId = null;
let clockGeneration = 0;
const gameClockRules = Object.freeze({ stepMs:50, maxSteps:1200, backgroundIntervalMs:250 });
let gameWindowFocused = document.hasFocus?.() ?? true;
function gameHasFocus() { return gameWindowFocused && !document.hidden; }
let gameTime = 0;
let regenerationElapsedMs = 0;
let levelUpPending = 0; // Unspent points: two for every level gained.

const equipmentNumericStats = ["armor", "strength", "stamina", "willpower", "power",
  "fireResistance", "iceResistance", "poisonResistance", "lightningResistance",
  "maxHealth", "maxEnergy"];
const elementalDamageStats = [
  ["fireDamage", "fire"], ["iceDamage", "ice"], ["poisonDamage", "poison"],
  ["lightningDamage", "lightning"]
];

function emptyEquipmentBonuses() {
  return {
    armor: 0, strength: 0, stamina: 0, willpower: 0, power: 0,
    fireResistance: 0, iceResistance: 0, poisonResistance: 0, lightningResistance: 0,
    maxHealth: 0, maxEnergy: 0, elementalSources: [],
    elementalDamage: Object.fromEntries(elementalDamageStats.map(([, element]) =>
      [element, { min: 0, max: 0 }]))
  };
}

function addEquipmentStat(bonuses, entry) {
  if (!entry?.stat) return;
  const elemental = elementalDamageStats.find(([stat]) => stat === entry.stat);
  if (elemental && entry.damage) {
    bonuses.elementalSources.push({type:elemental[1], ...entry.damage});
    const range = bonuses.elementalDamage[elemental[1]];
    range.min += Number.isFinite(entry.damage.min) ? entry.damage.min : 0;
    range.max += Number.isFinite(entry.damage.max) ? entry.damage.max : 0;
    return;
  }
  if (equipmentNumericStats.includes(entry.stat)) {
    bonuses[entry.stat] += Number.isFinite(entry.value) ? entry.value : 0;
  }
}

function collectEquipmentBonuses() {
  const bonuses = emptyEquipmentBonuses();
  for (const item of inventoryView.getEquippedItems()) {
    addEquipmentStat(bonuses, item.baseStat);
    for (const extra of item.extras || []) addEquipmentStat(bonuses, extra);
  }
  return bonuses;
}

function rollEquipmentElementalHits(target) {
  const bonuses = player?.equipmentBonuses?.elementalDamage;
  if (!bonuses || !target) return [];
  const hits = [];
  for (const [element, resistance] of [["fire", "fireResistance"], ["ice", "iceResistance"],
    ["poison", "poisonResistance"], ["lightning", "lightningResistance"]]) {
    const range = bonuses[element];
    if (!range || range.max <= 0) continue;
    const raw = range.min + Math.floor(Math.random() * (range.max - range.min + 1));
    hits.push({ type: element, damage: titleDamage(player, target,
      elementalDamageAfterResistance(raw * outgoingDamageMultiplier(player), target[resistance] || 0), { kind: "elemental", element }),
      color: damageColors[element] });
  }
  return hits;
}

function rollEquipmentElementalDamage(target) {
  return rollEquipmentElementalHits(target).reduce((total, hit) => total + hit.damage, 0);
}

// Roll each source before conversion or defense. Anomaly delivers one type only.
function rollBasicAttackHits(target, now = gameTime) {
  // Keep this calculator usable with a plain defense profile as well as a live
  // creature. Actual contacts/deaths are validated in checkSwordHit/damage.
  if(isControlledAlly(target,now))return [];
  const range = inventoryView.getEquipped("weapon")?.damage;
  const physical = Math.max(0, player.strength + (range ? range.min + Math.floor(Math.random() * (range.max - range.min + 1)) : 0));
  const raw = {physical};
  for (const source of player.equipmentBonuses.elementalSources || []) {
    raw[source.type] = (raw[source.type] || 0) + source.min + Math.floor(Math.random() * (source.max - source.min + 1));
  }
  if (player.race === "demon") raw.fire = (raw.fire || 0) + (player.strength + player.power) * .2 * (.7 + Math.random() * .6);
  if (player.race === "robot") {
    tickCharacterPassives(player, now);
    player.overload = (player.overload || 0) + 1;
    player.overloadNextDecay = now + 1000;
    if (player.overload >= 3) { raw.lightning = (raw.lightning || 0) + physical * .45; player.overload = 0; }
  }
  const types = ["physical","fire","ice","poison","lightning"];
  let components = raw;
  if (player.race === "anomaly") {
    const type = types[Math.min(4, Math.floor(Math.random() * 5))];
    components = {[type]:Object.values(raw).reduce((total, amount) => total + amount, 0)};
  }
  const multiplier = outgoingDamageMultiplier(player,now) *
    (1 + momentumLevel(player,now) * momentumRules.bonusPerLevel);
  return types.filter(type => components[type] > 0).map(type => {
    const value = components[type] * multiplier;
    const damage = type === "physical" ? physicalDamageAfterArmor(value, target.armor) :
      elementalDamageAfterResistance(value, effectiveResistance(target,type + "Resistance"));
    return {type, damage:titleDamage(player,target,damage,{kind:type === "physical" ? "physical" : "elemental",element:type === "physical" ? null : type}), color:damageColors[type]};
  });
}

// Count one contact after calculating every damage component at the previous level.
function confirmedBasicAttackHits(target, now) {
  if (!isHostileTarget(target, now)) return [];
  const hits = rollBasicAttackHits(target, now);
  if (hits.some(hit => hit.damage > 0)) registerMomentumHit(player, now);
  return hits;
}

function applyAlchemistPoison(target, now) {
  if (player.characterClass !== "alchemist" || !isHostileTarget(target,now)) return;
  const old = target.alchemistPoison;
  target.alchemistPoison = {levels:Math.min(3,(old && old.until > now ? old.levels : 0) + 1),
    until:now + 2000, tick:old && old.until > now ? old.tick : now + 500,
    power:player.power * .05 * (.7 + Math.random() * .6)};
}
function tickAlchemistPoison(now) {
  for (const target of floor.enemies) {
    const poison = target.alchemistPoison;
    if (!poison || target.health <= 0) continue;
    while (poison.tick <= Math.min(now, poison.until)) {
      if(isControlledAlly(target,now)||isControlledAlly(target,poison.tick)){poison.tick+=500;continue;}
      const raw = poison.power * poison.levels * outgoingDamageMultiplier(player,now);
      const damage = titleDamage(player,target,Math.max(0,raw * (1 - effectiveResistance(target,"poisonResistance") / 100)),{kind:"elemental",element:"poison"});
      const firstRow = damage > 0 && abilities.breakIce(target) ? 1 : 0;
      if (target.health > 0) {
        applyEnemyDamage(target,damage,now,player,damageColors.poison,firstRow);
      }
      poison.tick += 500;
      if (target.health === 0) { dropEnemyItem(target,now); break; }
      if (levelUpDialog.open) return;
    }
    if (now >= poison.until) target.alchemistPoison = null;
  }
}

function refreshEquipmentBonuses() {
  if (!player) return;
  const previous = player.equipmentBonuses || emptyEquipmentBonuses();
  const oldStamina = player.stamina;
  const oldWillpower = player.willpower;
  // Remove only prior gear contributions: Rage's temporary Strength stays.
  // Pele de Ferro keeps its separate cast-time protection as well.
  for (const stat of equipmentNumericStats) {
    if (stat === "maxHealth" || stat === "maxEnergy") continue;
    const factor = player.characterClass === "elementalist" && resistanceKeys.includes(stat) ? 2 : 1;
    player[stat] -= (previous[stat] || 0) * factor;
  }

  const next = collectEquipmentBonuses();
  for (const stat of equipmentNumericStats) {
    if (stat === "maxHealth" || stat === "maxEnergy") continue;
    const factor = player.characterClass === "elementalist" && resistanceKeys.includes(stat) ? 2 : 1;
    player[stat] += (next[stat] || 0) * factor;
  }
  player.maxEnergy += heroEnergyFromWillpower(player.willpower) - heroEnergyFromWillpower(oldWillpower)
    + (next.maxEnergy || 0) - (previous.maxEnergy || 0);
  applyHeroHealthChange(player, oldStamina, (next.maxHealth || 0) - (previous.maxHealth || 0));
  clampCharacterResources(player);
  player.equipmentBonuses = next;
}
const runStats = { maxDepth: 1, defeated: 0, enemyPoints: 0, result: null, titleReward: null };

// Backend entry point for the future creation screen. It does not save or
// change an existing hero; the title is copied into the next run only.
function selectHeroTitle(id) {
  if (player && !game.hidden && !player.finished) return false;
  stopCharacterRoll("title");
  return titleProgress.selectTitle(id);
}
const titleView = createTitleView({ progress: titleProgress, select: selectHeroTitle,
  changed: () => updateCharacter(), canInspect: () => !characterCreate.hidden });
const damageNumbers = [];
let damageNumberSerial = 0;
const damageNumberDuration = 700;

function formatResource(value) {
  return String(Math.floor(value));
}

function calculateRunScore() {
  const floorsPassed = Math.max(0, runStats.maxDepth - 1);
  const floorPoints = floorsPassed * runScoreRules.perFloor;
  const enemyPoints = runStats.enemyPoints;
  const salePoints = player.manaPearls * runScoreRules.perPearl;
  return { maxDepth: runStats.maxDepth, defeated: runStats.defeated,
    floorsPassed, pearls: player.manaPearls, floorPoints, enemyPoints, salePoints,
    total: floorPoints + enemyPoints + salePoints };
}

function resetLevelUpChoice() {
  levelUpPoints.textContent = formatResource(levelUpPending);
  for (const [index, stat] of levelUpStats.entries()) {
    levelUpValues[index].textContent = player ? formatResource(player.intrinsicAttributes[stat]) : "0";
    levelUpOptions[index].disabled = !levelUpPending;
  }
}

function openLevelUpChoice() {
  specializationHud.hide();
  if (!levelUpPending || player.finished) return;
  resetLevelUpChoice();
  levelUpView.update(formatResource(player.level), player.race);
  if (levelUpDialog.open) return;
  previous = null;
  levelUpDialog.showModal();
  simulationDebtMs = 0;
  scheduleBackgroundTick();
  levelUpView.fit();
}

// Equipment changes capacity only. Level points also grant the exact capacity gained.
function applyHeroHealthChange(hero, oldStamina, flatChange = 0) {
  const delta = heroHealthFromStamina(hero.stamina) - heroHealthFromStamina(oldStamina) + flatChange;
  if (hero.race === "ghost") {
    hero.theoreticalMaxHealth += delta;
    hero.maxEnergy += delta;
  } else hero.maxHealth += delta;
  return delta;
}

function grantHeroAttribute(hero, stat) {
  const own = hero.intrinsicAttributes;
  setIntrinsicAttributes(hero, { ...own, [stat]: own[stat] + 1 });
  hero[stat] += 1;
  if (stat === "stamina") {
    const gained = applyHeroHealthChange(hero, hero.stamina - 1);
    hero[livingResource(hero)] += gained;
  } else if (stat === "willpower") {
    const gained = heroEnergyFromWillpower(hero.willpower) - heroEnergyFromWillpower(hero.willpower - 1);
    hero.maxEnergy += gained;
    hero.energy += gained;
  }
}

function chooseLevelUpAttribute(stat) {
  if (!levelUpDialog.open || !levelUpPending || player.finished || !levelUpStats.includes(stat)) return;
  grantHeroAttribute(player, stat);
  levelUpPending -= 1;
  resetLevelUpChoice();
  if (levelUpPending) levelUpView.fit();
  showHealth();
  showCharacterSheet();
  if (!levelUpPending) {
    previous = null;
    levelUpDialog.close();
    canvas.focus();
    scheduleBackgroundTick();
  }
}

function gainExperience(amount) {
  if (!player || player.finished || !Number.isFinite(amount)) return;
  amount = Math.floor(amount);
  if (amount <= 0) return;
  player.xp += amount;
  while (player.xp >= experiencePerLevel) {
    player.xp -= experiencePerLevel;
    player.level += 1;
    levelUpPending += 2;
  }
  showExperience();
  showCharacterSheet();
  resetLevelUpChoice();
  openLevelUpChoice();
}

levelUpOptions.forEach((button, index) => {
  button?.addEventListener("click", () =>
    chooseLevelUpAttribute(levelUpStats[index]));
});
levelUpDialog.addEventListener("cancel", event => event.preventDefault());
levelUpDialog.addEventListener("close", () => {
  // Native close events may arrive after the clock has already resumed.
  // Never reset that resumed timestamp or lose the next background interval.
  if (previous === null) scheduleBackgroundTick();
});

function healthRegenerationPerSecond(attribute, coefficient = .05) {
  return coefficient * Math.pow(Math.min(100, Math.max(0, attribute)) / 100, .2);
}

function resourceRegenerationPerSecond(actor, resource) {
  const vitality = actor.specialization === specializationByAttribute.stamina;
  if (resource === "energy") {
    if (actor.race === "ghost") {
      return healthRegenerationPerSecond((vitality ? actor.stamina : actor.willpower) || 0, .03);
    }
    return healthRegenerationPerSecond(actor.willpower || 0);
  }
  // Only heroes have intrinsic attributes. Enemies keep their original curve.
  const coefficient = actor.intrinsicAttributes && !vitality ? .03 : .05;
  return healthRegenerationPerSecond(actor.stamina || 0, coefficient);
}

const heroCombatWindowMs = 3000;

function registerHeroCombat(hero, now) {
  hero.combatUntil = now + heroCombatWindowMs;
}

function receiveEnemyHit(hero, damage, now) {
  // Includes hits absorbed by ice or deferred by Monk. Self-damage bypasses this path.
  const hit = receiveCharacterDamage(hero, damage, now);
  if (hit > 0) registerHeroCombat(hero, now);
  return hit;
}

function combatHealthMultiplier(actor, now) {
  return now < actor.combatUntil ? .5 : 1;
}

function regenerateActorResources(actor, fraction, now = gameTime) {
  if (!actorAlive(actor)) return;
  for (const [resource, maximum] of [["health", "maxHealth"], ["energy", "maxEnergy"]]) {
    const limit = actor[maximum] || 0;
    if (limit <= 0) continue;
    const rate = resourceRegenerationPerSecond(actor, resource);
    if (rate <= 0) continue;
    const recovery = rate * fraction * attributeTiming.periodMs / 1000 *
      (resource === "health" ? (raceDefinitions[actor.race]?.healthRegenerationMultiplier ?? 1) *
        combatHealthMultiplier(actor, now) *
        healingRegenerationMultiplier(actor, now, fraction * attributeTiming.periodMs) : 1);
    recoverResource(actor, resource, limit * recovery);
  }
}

function regenerateResources(elapsedMs) {
  if (!player || player.finished || !actorAlive(player) || game.hidden || levelUpDialog.open ||
      !Number.isFinite(elapsedMs) || elapsedMs <= 0) return;
  regenerationElapsedMs += elapsedMs;
  const ticks = Math.floor((regenerationElapsedMs + 1e-7) / attributeTiming.tickMs);
  if (!ticks) return;
  regenerationElapsedMs = Math.max(0, regenerationElapsedMs - ticks * attributeTiming.tickMs);
  const fraction = ticks * attributeTiming.tickMs / attributeTiming.periodMs;
  regenerateActorResources(player, fraction);
  for (const enemy of floor.enemies) regenerateActorResources(enemy, fraction);
  showHealth();
  abilities.refresh();
  if (inventory.open) showCharacterSheet();
}
let facing = 1;
let stride = 0;
let playerMoved = false;
let idleStarted = null;
let lastDirection = 0;
let swing = null;
let pendingSwingDirection = null;
const swingDuration = 300;
let basicAttackReadyAt = 0;
let mousePoint = null;
let doubleUntil = 0;
let doubleAnimationUntil = 0;
// Composite the complete body and weapon once, then apply 50% opacity uniformly.
const decoyFigure = document.createElement("canvas");
decoyFigure.width = decoyFigure.height = 256;
const abilities = createAbilitySystem({
  player: () => player, enemies: () => floor?.enemies || [], time: () => gameTime,
  paused: () => levelUpDialog.open,
  fixedAbilities: () => initialFixedAbilities(player?.race, player?.characterClass),
  equippedItems: () => inventoryView.getEquippedItems(),
  equipmentAbilities: () => inventoryView.getEquippedItems().map(item => item.grantedAbility).filter(Boolean),
  availableChanged: ids => { if (player) player.spells = ids.map(id => abilityCatalog.find(skill => skill.id === id).name); },
  active: () => !game.hidden && gameHasFocus() && !inventory.open && !levelUpDialog.open,
  notice: text => tellPlayer(text),
  stop: () => { clearPlayerOrder(); clearSwings(); }, focus: () => canvas.focus(),
  line: (a, b, r) => clearPath(a, b, r), floorClear: (x, y, r) => clearMovementFloor(x, y, r),
  damageNumber: (target, amount, color) => addDamageNumber(target, amount, color),
  damageEnemy: (target, amount, color) => applyEnemyDamage(target,amount,gameTime,player,color),
  selfDamage: (amount,time,color) => {
    receiveCharacterDamage(player,amount,time);addDamageNumber(player,amount,color);showHealth();
    if(!actorAlive(player))finishRun();
  },
  controlChanged: enemy => {
    enemy.state="idle";enemy.remaining=0;enemy.moving=false;enemy.lastSeenPlayer=null;
    enemyPursuitRoutes.delete(enemy);
    const behavior=enemyBehaviors.get(enemy);
    if(behavior){behavior.patrol=null;behavior.nextPatrolAt=gameTime+enemyBehaviorRules.patrolIntervalMs;}
    if(playerOrder?.type==="attack"&&playerOrder.target===enemy)clearPlayerOrder();
  },
  enemyDamaged: (target, amount) => alertEnemyFromDamage(target, amount, gameTime),
  enemyHeight: enemy => (enemyArtData[enemy.type]?.height??25)*(enemy.visualScale||1),
  modifyDamage: (target, amount, component) => titleDamage(player, target, amount, component),
  enemyCanStand: (enemy, x, y) => clearMovementFloor(x, y, enemy.radius) &&
    !chestBlocksPath(enemy, { x, y }, enemy.radius) &&
    Math.hypot(x - player.x, y - player.y) >= enemy.radius + radius &&
    floor.enemies.every(other => other === enemy || !other.health ||
      Math.hypot(x - other.x, y - other.y) >= enemy.radius + other.radius),
  face: angle => { lastDirection = angle; facing = Math.cos(angle) < 0 ? -1 : 1; },
  heading: () => lastDirection,
  decoyRadius: radius,
  decoyAppearance: () => ({race:player.race,characterClass:player.characterClass,weapon:inventoryView.getEquipped("weapon")}),
  commandDecoy, updateDecoy,
  drawWeapon: (context, x, y, angle) => gameplayArt.equippedWeapon(context,
    inventoryView.getEquipped("weapon"), x, y, angle),
  beginDouble: (angle, cuts = 2) => {
    clearSwings(); doubleUntil = gameTime + doubleCutDelayMs * cuts;
    doubleAnimationUntil = gameTime + (doubleCutDelayMs + swingDuration) * cuts / 2;
    swing = { direction: angle, started: gameTime, checked: 0, hit: true, ability: true,
      sequenceStarted: gameTime, cuts,
      x: player.x, y: player.y };
    return doubleAnimationUntil;
  },
  defeat: target => dropEnemyItem(target, gameTime), targetAt: point => enemyAt(point),
  refresh: () => { showHealth(); if (inventory.open) showCharacterSheet(); }
});

const specializationHud = createSpecializationHud(canvas, () =>
  !game.hidden && player && !player.finished && gameHasFocus() && !inventory.open &&
  !levelUpDialog.open && !abilities.isAiming() && !abilities.isPicking()
);

function rect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function addDamageNumber(target, amount, color = damageColors.physical, stackIndex = 0) {
  if (!target || !Number.isFinite(amount) || amount <= 0) return;
  const value = Math.floor(amount);
  if (value <= 0) return;
  const isPlayer = target === player;
  const height = isPlayer ? 18 : (enemyArtData[target.type]?.height ?? 12) * (target.visualScale || 1);
  const lane = (damageNumberSerial++ % 3 - 1) * 3;
  damageNumbers.push({
    x: target.x + lane,
    y: target.y - height - 3 - stackIndex * 5.5,
    value,
    color,
    start: gameTime,
    end: gameTime + damageNumberDuration
  });
}

function expireDamageNumbers(now) {
  for (let index=damageNumbers.length-1;index>=0;index--) {
    if (now>=damageNumbers[index].end) damageNumbers.splice(index,1);
  }
}

function drawDamageNumbers(now) {
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "700 5px Georgia, serif";
  ctx.lineWidth = .9;
  ctx.strokeStyle = "#071116e8";
  for (const number of damageNumbers) {
    const progress = Math.max(0, Math.min(1, (now - number.start) / damageNumberDuration));
    const fade = progress < .16 ? progress / .16 : Math.max(0, 1 - (progress - .16) / .84);
    ctx.globalAlpha = fade;
    const y = number.y - progress * 8;
    ctx.strokeText(String(number.value), number.x, y);
    ctx.fillStyle = number.color;
    ctx.fillText(String(number.value), number.x, y);
  }
  ctx.restore();
  expireDamageNumbers(now);
}

// Stable stone texture for each tile position.
function grain(col, row) {
  return ((col * 197 + row * 367 + col * row * 53) >>> 0) % 101;
}

// A narrow wall has no 2×2 patch of rock touching any of its four corners.
// The solid outer border adjoins the void beyond the map.
function isThinWall(tiles, id, col, row) {
  if (col === 0 || row === 0 || col === columns - 1 || row === rows - 1) return false;
  for (const vertical of [-columns, columns]) {
    if (tiles[id + vertical]) continue;
    for (const side of [-1, 1]) {
      if (!tiles[id + side] && !tiles[id + vertical + side]) return false;
    }
  }
  return true;
}

function drawRoom(now, left, top) {
  if (gameplayArt.room(ctx, floor, view, left, top, now, columns, rows, tileSize)) return;
  const stones = ["#3b4849", "#3f4c4c", "#3c4949", "#414c4b", "#3b4749"];
  const { tiles, stairs } = floor;
  rect(left, top, view.width, view.height, "#131b1d");
  for (let row = Math.max(0, Math.floor(top / tileSize) - 1); row < Math.min(rows, Math.ceil((top + view.height) / tileSize) + 1); row++) {
    for (let col = Math.max(0, Math.floor(left / tileSize) - 1); col < Math.min(columns, Math.ceil((left + view.width) / tileSize) + 1); col++) {
      const id = row * columns + col;
      const x = col * tileSize, y = row * tileSize;
      if (tiles[id]) {
        const half = (row + col) % 2;
        const n = grain(Math.floor((col + row % 2) / 2), row);
        rect(x, y, 16, 16, "#2a3637");
        rect(x + (half ? 0 : 1), y + 1, half ? 16 : 15, 15, stones[n % stones.length]);
        rect(x + (half ? 0 : 2), y + 1, half ? 16 : 14, 1, "#4a5653");
        if (n % 5 === 0 && half) rect(x + 3, y + 8, 3, 1, "#53605a");
        if (!tiles[id - columns]) rect(x, y, 16, 3, "#14212060");
      } else if (tiles[id + columns]) {
        rect(x, y, 16, 16, "#333e3c");
        rect(x + 1, y + 2, 15, 4, "#65716a");
        rect(x + 1, y + 2, 14, 1, "#849080");
        rect(x + 1, y + 7, 15, 7, "#49534e");
        if ((col + row) % 7 === 0) {
          rect(x + 6, y + 7, 4, 6, "#7a5536");
          rect(x + 6, y + 4, 4, 5, "#d3934c");
          rect(x + 7, y + 2 + (Math.floor(now / 200) % 2), 2, 6, "#f7cf86");
        }
      } else {
        if (isThinWall(tiles, id, col, row)) {
          rect(x, y, 16, 16, "#505b55");
          rect(x + 1, y + 1, 14, 1, "#707b70");
        }
        if (tiles[id - columns]) rect(x, y, 16, 4, "#606d64");
        if (col > 0 && tiles[id - 1]) rect(x, y, 4, 16, "#50605a");
        if (col + 1 < columns && tiles[id + 1]) rect(x + 12, y, 4, 16, "#657168");
      }
    }
  }
  rect(stairs.left - 3, stairs.top - 4, 38, 36, "#a89976");
  rect(stairs.left - 1, stairs.top - 2, 34, 32, "#182224");
  for (let i = 0; i < 5; i++) {
    const y = stairs.top + 2 + i * 5;
    rect(stairs.left + 3, y, 26, 4, ["#354043", "#485251", "#626761", "#7e8072", "#969681"][i]);
    rect(stairs.left + 3, y + 3, 26, 1, "#253033");
  }
  rect(stairs.left + 13, stairs.top - 16, 5, 7, "#ecc083");
  rect(stairs.left + 11, stairs.top - 12, 9, 2, "#ecc083");
  rect(stairs.left + 14, stairs.top - 9, 3, 2, "#ecc083");
}

// Each sprite pixel is half a world unit. The feet anchor movement and depth.
const adventurer = document.getElementById("equipped-character");
const sprite = adventurer.getContext("2d");
const dyes = { o: "#22232a", r: "#754036", c: "#b65b3f", h: "#e48d52",
  d: "#513a35", s: "#cd8e63", f: "#ffd3a0", w: "#ffead0",
  t: "#395450", a: "#618178", g: "#e7bb64", b: "#745542", l: "#a68259" };
const humanHead = [
  "           ooooooo",
  "        ooocccccccoo",
  "       occhhhhhhccrro",
  "      occchhhcccccrrro",
  "     orcccchhcccrrrddoo",
  "     orrcccccdddddsfffo",
  "     orrrccdddsffffssso",
  "     orrrcddssffffooddo",
  "     orrcdddssffffwodso",
  "      orrdssdsfffffffffo",
  "      orrdsffsfffffffsso",
  "       orddsssssffddffo",
  "       orrdddsffffssso",
  "      orccrdddsssssso"
];
const cloakedBody = [
  "     orcchccrrddddoo",
  "    orccchhhccccrrccoo",
  "   orrccchhccccggcaatto",
  "   orrcchcccrrrggtaaato",
  "  orrcccrrcrrdtttaattto",
  "  orcccrrcrrdtttaatttboo",
  "  orccrrccrdtaaaatttolso",
  " orrcrrccrdtaatattttoffso",
  " orrcrccrdtttaatttttoffso",
  " orrcccrdbbbbggbbbbboddo",
  "orrcccrdbblllgglbblbo",
  "orrcchrdtttaatattttto",
  "orcccrrdttatttattttto",
  " orrrrrdtttttttttdddo",
  "  ooooddbbbbooodbbbbo",
  "      odbbbbo  obbbbo",
  "      odbllbo  oblbbbo",
  "      odbbbbo  obbbbbo",
  "     odlllbbbo oblllbbo",
  "     oooooooo  oooooooo"
];
const goblinHead = [
  "            ooooo", "         ooovvvvvvoo", "       oovvkkkknnkkvo",
  "  oo  ovvkkknnnnnnnkvo", "  onvovvkkknnnnnnnnkkvo", "   okknvkkknnnnvvkkvvvo",
  "   ovknnvvkknnkkvvggvo", "    ovknkvkkknnnnnogvo", "     ovvvvvkkknnnnnnnkoo",
  "       ovvkkknnnnnnnnnkko", "        ovvkkknnvvvvvvo", "         ovvkkknnwknwo",
  "          ovvkkknnkkko", "           oovvvvvvo"
];
const armoredBody = [
  "       oooiiiiiooo", "     ooimmmllmmiiioo", "    oimlllllmmmilmmioo",
  "   oimllmimmmmmillmmio", "   oimmmiillllmiiimmio", "   oooiimmmmmlmioooio",
  "    ooiilmmmmmmiioimio", "     oiilllllmmioommmio", "     oiimmmmmmiiooimmio",
  "     obbbbbggbbbboimio", "     obllbbggbblbooooo", "    oimlmmiimmlmio",
  "    oimmiiooimmmiio", "    oiiioo  oiimioo", "     ommio  oimmmio",
  "     oimio  oiimmio", "     obbbo   obbbbo", "     oblbbo  oblbbbo",
  "    odlllbo  oblllbbo", "    ooooooo  oooooooo"
];
Object.assign(dyes, { v: "#425a43", k: "#779353", n: "#a9bd73", i: "#38474e", m: "#80949a" });
const hurtSprite = document.createElement("canvas");
hurtSprite.width = adventurer.width;
hurtSprite.height = adventurer.height;
const hurtCtx = hurtSprite.getContext("2d");
function characterSelection() {
  return {
    race: characterCreate.querySelector('[name="race"]:checked'),
    characterClass: characterCreate.querySelector('[name="class"]:checked')
  };
}

const selectorPositions = [
  ["far-previous", -2], ["neighbor-previous", -1], ["current", 0],
  ["neighbor-next", 1], ["far-next", 2]
];
const traitPanel = document.getElementById("creation-traits");

// Try the roomy setting first. A long translated combination can use inline
// headings before reducing the body text. The outer panel never changes size.
function fitCreationTraits() {
  if (characterCreate.hidden || !traitPanel.clientHeight) return;
  for (const fit of ["regular", "inline", "compact", "dense"]) {
    traitPanel.dataset.fit = fit;
    if (traitPanel.scrollHeight <= traitPanel.clientHeight) break;
  }
}
if (typeof ResizeObserver !== "undefined") new ResizeObserver(fitCreationTraits).observe(traitPanel);
// Changing the language can load a different font after the panel was measured.
document.fonts?.addEventListener?.("loadingdone", fitCreationTraits);

function characterOptions(type) {
  return Array.from(characterCreate.querySelectorAll(`[name="${type}"]`));
}

// Moving labels and title highlights are previews. Only settled results
// can change the portrait, attributes and equipment.
const characterRolls = new Map();

function showSelectorNames(type, options, index) {
  const definitions = type === "race" ? raceDefinitions : classDefinitions;
  for (const [suffix, offset] of selectorPositions) {
    const optionIndex = (index + offset + options.length) % options.length;
    const button = document.getElementById(`${type}-${suffix}`);
    const id = options[optionIndex].value;
    button.textContent = creationText.origin(type, id, definitions[id]).name;
    button.dataset.optionIndex = optionIndex;
    button.setAttribute("aria-pressed", String(offset === 0));
  }
}

// A group keeps its results pending until the last die stops. Individual
// rolls started outside a group still settle independently.
let drawingHero = false;
const heroDie = document.getElementById("hero-random");

function stopCharacterRoll(type) {
  const roll = characterRolls.get(type);
  if (!roll) return;
  cancelAnimationFrame(roll.frame);
  roll.die.style.setProperty("--die-motion", "");
  if (type === "title") titleView.highlightRoll(null);
  characterRolls.delete(type);
}

function finishDraw(apply) {
  for (const [type, roll] of characterRolls) {
    stopCharacterRoll(type);
    if (!apply) continue;
    if (type === "title") {
      if (roll.ids.length) titleProgress.selectTitle(roll.ids[roll.target]);
    } else {
      setCharacterOption(type, roll.target);
    }
  }
  drawingHero = false;
  characterCreate.classList.remove("drawing-hero");
}

function settleCharacterRolls() {
  if (!characterRolls.size) return;
  finishDraw(true);
  updateCharacter();
}

function rollProgress(type, roll, index) {
  roll.index = index;
  if (type === "title") titleView.highlightRoll(roll.ids[index] ?? null);
  else showSelectorNames(type, roll.options, index);
}

function animateRoll(type, target, duration, ids = null) {
  const options = ids ? null : characterOptions(type);
  const count = ids ? ids.length : options.length;
  const start = characterRolls.get(type)?.index ?? (ids
    ? Math.max(0, ids.indexOf(titleProgress.getProfile().selectedTitle))
    : options.findIndex(option => option.checked));
  stopCharacterRoll(type);
  const die = ids ? heroDie : document.getElementById(`${type}-random`);
  const roll = { target, index: start, die, options, ids, frame: 0, done: !duration };
  characterRolls.set(type, roll);
  if (!duration) return;
  rollProgress(type, roll, start);
  const began = performance.now();
  // Travel forward, including a full lap for a repeat. Zero or one available
  // title keeps a steady highlight while the general die spins.
  const distance = count > 1 ? (target - start + count) % count : 0;
  const steps = count < 2 ? 0 : distance + Math.max(0, Math.ceil((7 - distance) / count)) * count;
  function advance(now) {
    if (characterRolls.get(type) !== roll) return;
    const t = Math.max(0, (now - began) / duration);
    if (t >= 1) {
      die.style.setProperty("--die-motion", "");
      roll.done = true;
      if (drawingHero) {
        rollProgress(type, roll, target);
        if ([...characterRolls.values()].some(item => !item.done)) return;
      } else {
        setCharacterOption(type, target);
      }
      updateCharacter();
      return;
    }
    const progress = 1 - (1 - t) ** 1.75;
    const index = count ? (start + Math.floor(progress * steps)) % count : 0;
    if (index !== roll.index) rollProgress(type, roll, index);
    const x = Math.sin(progress * 2 * Math.PI) * (ids ? 2 : 23) * (1 - t);
    const lift = Math.abs(Math.sin(progress * 3 * Math.PI)) * 14 * (1 - t);
    die.style.setProperty("--die-motion", `translate(${x}%, ${-lift}%) rotate(${progress * 2}turn)`);
    roll.frame = requestAnimationFrame(advance);
  }
  roll.frame = requestAnimationFrame(advance);
}

function rollDuration() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 0 : 800 + Math.random() * 600;
}

function rollCharacter(type) {
  const target = Math.floor(Math.random() * characterOptions(type).length);
  const duration = rollDuration();
  if (duration) animateRoll(type, target, duration);
  else {
    setCharacterOption(type, target);
    updateCharacter();
  }
}

function drawHero(includeTitle) {
  finishDraw(false);
  drawingHero = true;
  characterCreate.classList.add("drawing-hero");
  titleView.refresh();
  const race = Math.floor(Math.random() * characterOptions("race").length);
  const job = Math.floor(Math.random() * characterOptions("class").length);
  const ids = includeTitle ? titleProgress.listTitles().filter(t => t.unlocked).map(t => t.id) : [];
  const title = ids.length > 1 ? Math.floor(Math.random() * ids.length) : 0;
  const raceTime = rollDuration(), classTime = rollDuration();
  animateRoll("race", race, raceTime);
  animateRoll("class", job, classTime);
  if (includeTitle) animateRoll("title", title, Math.max(raceTime, classTime), ids);
  if (!raceTime && !classTime) settleCharacterRolls();
}

function setCharacterOption(type, index) {
  stopCharacterRoll(type);
  const options = characterOptions(type);
  const selected = (index + options.length) % options.length;
  options.forEach((option, i) => { option.checked = i === selected; });
}

function changeCharacterOption(type, direction) {
  const options = characterOptions(type);
  const index = characterRolls.get(type)?.index ?? options.findIndex(option => option.checked);
  setCharacterOption(type, index + direction);
  updateCharacter();
}

function updateCharacter() {
  if (drawingHero) {
    if ([...characterRolls.values()].some(roll => !roll.done)) {
      // Manual selections and locale changes can repaint the controls,
      // but must not resolve a sprite for an intermediate combination.
      for (const type of ["race", "class"]) {
        const options = characterOptions(type);
        showSelectorNames(type, options, characterRolls.get(type)?.index ?? options.findIndex(o => o.checked));
      }
      titleView.refresh();
      return;
    }
    finishDraw(true);
  }
  const { race, characterClass } = characterSelection();
  const rows = (race.value === "human" ? humanHead : goblinHead)
    .concat(characterClass.value === "adventurer" ? cloakedBody : armoredBody);
  sprite.clearRect(0, 0, adventurer.width, adventurer.height);
  rows.forEach((row, y) => {
    Array.from(row).forEach((pixel, x) => {
      if (pixel === " ") return;
      sprite.fillStyle = dyes[pixel];
      sprite.fillRect(x, y, 1, 1);
    });
  });
  hurtCtx.globalCompositeOperation = "copy";
  hurtCtx.drawImage(adventurer, 0, 0);
  hurtCtx.globalCompositeOperation = "source-atop";
  hurtCtx.fillStyle = "#ffe8cc";
  hurtCtx.fillRect(0, 0, hurtSprite.width, hurtSprite.height);
  const preview = document.getElementById("preview");
  const inventoryPortrait = document.getElementById("inventory-portrait");
  const visual = characterAppearance(race.value, characterClass.value);
  const appearance = `${visual.race}-${visual.characterClass}`;
  preview.dataset.appearance = inventoryPortrait.dataset.appearance = hudPortrait.dataset.appearance = appearance;
  const existingHuman = visual.race === "human" && ["adventurer","guardian","elementalist","alchemist","berserker","healer","blacksmith"].includes(visual.characterClass);
  const additionalProfile = additionalCharacterProfiles[appearance];
  const customSheet = `url("${characterResolution.preview(appearance)}")`;
  preview.style.backgroundImage = customSheet;
  preview.style.backgroundSize = "200% 100%";
  inventoryPortrait.style.setProperty("--character-sheet", customSheet);
  const stats = initialCharacterStats(race.value, characterClass.value, titleProgress.getProfile().selectedTitle);
  for (const stat of ["health", "energy", ...Object.keys(baseCharacterStats)]) {
    document.getElementById(`creation-${stat}`).textContent = formatResource(resistanceKeys.includes(stat) ? effectiveResistance(stats, stat, characterClass.value) : stats[stat]);
  }
  for (const [type, definitions] of [["race", raceDefinitions], ["class", classDefinitions]]) {
    const options = characterOptions(type);
    const index = options.findIndex(option => option.checked);
    const definition = definitions[options[index].value];
    showSelectorNames(type, options, characterRolls.get(type)?.index ?? index);
    const display = creationText.origin(type, options[index].value, definition);
    document.getElementById(`${type}-trait-name`).textContent = display.name;
    document.getElementById(`${type}-trait-description`).textContent = display.description;
    const icon = document.getElementById(`${type}-trait-icon`);
    icon.hidden = !definition.fixedAbility;
    if (definition.fixedAbility) icon.src = "assets/abilities/" + definition.fixedAbility + ".webp";
    else icon.removeAttribute("src");
  }
  titleView.refresh();
  document.getElementById("creation-title-row").hidden = document.getElementById("title-trait-name").hidden;
  fitCreationTraits();
  const accessibleAppearance = creationText.text('appearance', {
    race: creationText.origin('race', race.value, raceDefinitions[race.value]).name,
    class: creationText.origin('class', characterClass.value, classDefinitions[characterClass.value]).name
  });
  inventoryPortrait.setAttribute("aria-label", accessibleAppearance);
  preview.setAttribute("aria-label", accessibleAppearance);
  hudPortrait.setAttribute("aria-label", accessibleAppearance);
  drawHudPortrait();
}

function drawHudPortrait() {
  const appearance = hudPortrait.dataset.appearance;
  if (!appearance || hudPortraitAppearance === appearance) return;
  hudPortraitAppearance = null;
  const crop = additionalCharacterProfiles[appearance]?.crop || hudPortraitCrops[appearance];
  if (!crop) return;
  const [race, characterClass] = appearance.split("-");
  const ink = hudPortraitCanvas.getContext("2d");
  ink.resetTransform();
  const shade = ink.createRadialGradient(76, 62, 8, 76, 76, 110);
  shade.addColorStop(0, "#26322e");
  shade.addColorStop(1, "#080e10");
  ink.fillStyle = shade;
  ink.fillRect(0, 0, 152, 152);
  ink.imageSmoothingEnabled = true;
  ink.imageSmoothingQuality = "high";
  const source = hudPortraitSource.getContext("2d");
  const detail = ["human-adventurer", "human-guardian", "human-elementalist", "human-alchemist", "human-berserker", "human-healer", "human-blacksmith"].includes(appearance) || additionalCharacterProfiles[appearance] ? 2 : 1;
  hudPortraitSource.width = 160 * detail;
  hudPortraitSource.height = 144 * detail;
  source.resetTransform();
  source.clearRect(0, 0, 160 * detail, 144 * detail);
  const scale = 118 / 21 * detail;
  source.setTransform(scale, 0, 0, scale, 0, 0);
  // Fixed three-quarter pose, without a weapon or a walk animation.
  const painted = characterResolution.high(source, () => gameplayArt.character(source, 80 * detail / scale, 132 * detail / scale, race, characterClass,
    Math.PI / 4, true, 0, false, null, null));
  // Retry on subsequent frames if this character's image is still loading.
  if (!painted) return;
  const [cropX, cropY, side] = crop;
  ink.drawImage(hudPortraitSource, cropX * detail, cropY * detail, side * detail, side * detail, 0, 0, 152, 152);
  hudPortraitAppearance = appearance;
}

function bladePose(x, y, elapsed) {
  const phase = Math.min(1, Math.max(0, elapsed / (swing.duration || swingDuration)));
  const cut = Math.min(1, Math.max(0, (phase - 0.15) / 0.62));
  const sweep = cut * cut * (3 - 2 * cut);
  const angle = swing.direction - 1.08 + 2.16 * sweep;
  const reach = 12 + 5 * Math.sin(Math.PI * cut);
  const cx = x + 2 * Math.cos(swing.direction);
  const cy = y - 8 + 2 * Math.sin(swing.direction);
  return { phase, sweep, angle, reach, cx, cy };
}

function calculateDamage(strength = 0, weapon = null, armor = 0, attacker = null) {
  const range = weapon?.damage;
  const weaponDamage = range ? range.min + Math.floor(Math.random() * (range.max - range.min + 1)) : 0;
  return physicalDamageAfterArmor((strength + weaponDamage) * outgoingDamageMultiplier(attacker,gameTime), armor);
}

// All damage to a floor creature passes this team check, including delayed
// player damage and the new enemy-versus-ally route. Rewards remain exactly once.
function applyEnemyDamage(target, damage, now, source = player, color = damageColors.physical, row = 0) {
  if(!target||target.health<=0||damage<=0||!Number.isFinite(damage)||source===target)return 0;
  const sourceFriendly=source===player||isControlledAlly(source,now);
  if(sourceFriendly===isControlledAlly(target,now))return 0;
  const before=target.health;target.health=Math.max(0,before-damage);
  if (source === player && before > target.health) {
    registerHeroCombat(player, now);
    alertEnemyFromDamage(target,before-target.health,now);
  }
  addDamageNumber(target,before-target.health,color,row);target.flashUntil=now+150;
  if(target.health===0)dropEnemyItem(target,now);
  return before-target.health;
}

// Keep the original sampled trail for the remaining pixel sprites.
function drawSwing(x, y, elapsed) {
  const item = inventoryView.getEquipped("weapon");
  if (!item) return;
  const { phase, sweep, angle, reach, cx, cy } = bladePose(x, y, elapsed);
  if (player.race === "human" && player.characterClass === "adventurer") {
    ctx.save();
    ctx.translate(cx, cy);
    if (phase > .15 && phase < .86) {
      ctx.beginPath();
      ctx.arc(0, 0, reach, angle - Math.min(.6, sweep * 2.16), angle);
      ctx.strokeStyle = "#ffdfa569";
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
    ctx.restore();
    gameplayArt.equippedWeapon(ctx, item, cx, cy, angle);
    return;
  }

  function mark(distance, heading, size, color) {
    rect(Math.round(cx + distance * Math.cos(heading)),
         Math.round(cy + distance * Math.sin(heading)), size, size, color);
  }

  const trail = Math.min(sweep * 2.16, 0.72) * Math.min(1, (1 - phase) / 0.23);
  for (let offset = trail; offset > 0; offset -= 0.055) {
    mark(reach, angle - offset, 1, "#ffe2a9");
    mark(reach - 2, angle - offset, 1, "#aab7a285");
  }
  gameplayArt.equippedWeapon(ctx, item, cx, cy, angle);
}

function clearPath(a, b, padding) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const samples = Math.ceil(Math.hypot(dx, dy) / (tileSize / 4));
  for (let i = 1; i <= samples; i++) {
    if (!clearFloor(a.x + dx * i / samples, a.y + dy * i / samples, padding)) return false;
  }
  return true;
}

const enemyPursuitRoutes = new WeakMap();
const enemyBehaviors = new WeakMap();

function enemyBehaviorRandom(behavior) {
  behavior.randomState = (Math.imul(1664525, behavior.randomState) + 1013904223) >>> 0;
  return behavior.randomState / 4294967296;
}

function enemyBehaviorFor(enemy, now) {
  let behavior = enemyBehaviors.get(enemy);
  if (!behavior || behavior.floor !== floor) {
    behavior = { floor, alertUntil: 0, patrol: null,
      randomState: ((runSeed ?? 0) ^ Math.imul(depth ?? 1, 0x9e3779b1) ^
        Math.imul(floor.enemies.indexOf(enemy) + 1, 0x85ebca6b) ^
        Math.imul(Math.floor(enemy.x), 374761393) ^ Math.imul(Math.floor(enemy.y), 668265263)) >>> 0 };
    // Stagger the first check; subsequent checks are ten seconds apart.
    behavior.nextPatrolAt = now + enemyBehaviorRandom(behavior) * enemyBehaviorRules.patrolIntervalMs;
    enemyBehaviors.set(enemy, behavior);
  }
  return behavior;
}

function alertEnemyFromDamage(enemy, damage, now = gameTime) {
  if (!enemy.health || !Number.isFinite(damage) || damage <= 0) return;
  enemyBehaviorFor(enemy, now).alertUntil = now + enemyBehaviorRules.alertMs;
}

function clearMovementPath(a, b, padding) {
  return clearPath(a, b, padding) && !chestBlocksPath(a, b, padding);
}

function moveEnemyStep(target, goal, dt) {
  const vx = goal.x - target.x, vy = goal.y - target.y;
  const length = Math.hypot(vx, vy);
  if (!length) return false;
  const step = Math.min(enemyRules.speed * Math.min(dt, 0.05), length) / length;
  const x = target.x + vx * step, y = target.y + vy * step;
  if (!clearMovementFloor(x, y, target.radius) || !clearMovementPath(target, { x, y }, target.radius) ||
      Math.hypot(x - player.x, y - player.y) < target.radius + radius ||
      floor.enemies.some(other => other !== target && other.health && Math.hypot(x - other.x, y - other.y) < target.radius + other.radius)) return false;
  target.direction = target.lookDirection = Math.atan2(vy, vx);
  target.stride = (target.stride ?? 0) + Math.hypot(x - target.x, y - target.y);
  target.moving = true;
  target.x = x; target.y = y;
  return step > 0;
}

function patrolDestination(enemy, behavior) {
  const firstDirection = Math.floor(enemyBehaviorRandom(behavior) * 8);
  for (let index = 0; index < 8; index++) {
    const angle = ((firstDirection + index) % 8) * Math.PI / 4;
    const tiles = enemyBehaviorRules.patrolMinTiles + Math.floor(enemyBehaviorRandom(behavior) *
      (enemyBehaviorRules.patrolMaxTiles - enemyBehaviorRules.patrolMinTiles + 1));
    for (let distance = tiles * tileSize; distance >= enemyBehaviorRules.patrolMinTiles * tileSize; distance -= tileSize) {
      const goal = { x: enemy.x + Math.cos(angle) * distance, y: enemy.y + Math.sin(angle) * distance };
      if (clearPatrolPath(enemy, goal, enemy.radius) && Math.hypot(goal.x - player.x, goal.y - player.y) >= enemy.radius + radius &&
          floor.enemies.every(other => other === enemy || !other.health || Math.hypot(goal.x - other.x, goal.y - other.y) >= enemy.radius + other.radius)) return goal;
    }
  }
  return null;
}

function clearPatrolPath(a, b, padding) {
  if (chestBlocksPath(a, b, padding)) return false;
  // Short patrols need finer corner checks than the long sight-line sampler.
  const samples = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / .5);
  for (let index = 1; index <= samples; index++) {
    if (!clearFloor(a.x + (b.x - a.x) * index / samples,
        a.y + (b.y - a.y) * index / samples, padding)) return false;
  }
  return true;
}

function updateEnemyPatrol(enemy, behavior, now, dt) {
  if (!behavior.patrol) {
    if (now < behavior.nextPatrolAt) return;
    // Never replay missed checks after a long frame, combat or blocked path.
    behavior.nextPatrolAt = now + enemyBehaviorRules.patrolIntervalMs;
    if (enemyBehaviorRandom(behavior) >= enemyBehaviorRules.patrolChance) return;
    const destination = patrolDestination(enemy, behavior);
    if (!destination) return;
    behavior.patrol = { origin: { x: enemy.x, y: enemy.y }, destination,
      returning: false, lastProgressAt: now };
  }
  const patrol = behavior.patrol;
  if (!patrol.returning && Math.hypot(enemy.x - patrol.destination.x, enemy.y - patrol.destination.y) <= .35) {
    patrol.returning = true;
    patrol.lastProgressAt = now;
    enemyPursuitRoutes.delete(enemy);
  }
  if (patrol.returning && Math.hypot(enemy.x - patrol.origin.x, enemy.y - patrol.origin.y) <= enemyBehaviorRules.patrolReturnTolerance) {
    behavior.patrol = null;
    enemy.state = "idle";
    enemyPursuitRoutes.delete(enemy);
    return;
  }
  enemy.state = "patrol";
  const goal = pursuitPoint(enemy, patrol.returning ? patrol.origin : patrol.destination,
    (a, b) => clearPatrolPath(a, b, enemy.radius));
  if (goal && moveEnemyStep(enemy, goal, dt)) patrol.lastProgressAt = now;
  else if (!goal || now - patrol.lastProgressAt >= enemyBehaviorRules.patrolBlockedMs) {
    enemyPursuitRoutes.delete(enemy);
    if (!patrol.returning) {
      patrol.returning = true;
      patrol.lastProgressAt = now;
    } else {
      // A newly sealed return route must not force a move through walls/actors.
      behavior.patrol = null;
      enemy.state = "idle";
    }
  }
}

function stopEnemySearch(enemy) {
  enemy.state = "idle";
  enemy.lastSeenPlayer = null;
  enemyPursuitRoutes.delete(enemy);
}

function pursuitPoint(enemy, destination, segmentClear = (a, b) => clearMovementPath(a, b, enemy.radius)) {
  if (segmentClear(enemy, destination)) {
    enemyPursuitRoutes.delete(enemy);
    return destination;
  }
  let pursuit = enemyPursuitRoutes.get(enemy);
  const changed = !pursuit || Math.hypot(destination.x - pursuit.goal.x,
    destination.y - pursuit.goal.y) > 4;
  if (!pursuit?.route?.length || changed || pursuit.floor !== floor ||
      !segmentClear(enemy, pursuit.route[0])) {
    pursuit = { goal: { ...destination }, floor,
      route: findPlayerPath(destination, enemy.radius, enemy, segmentClear,
        (x, y) => clearMovementFloor(x, y, enemy.radius)) };
    enemyPursuitRoutes.set(enemy, pursuit);
  }
  const route = pursuit.route;
  if (!route) return null;
  while (route.length && Math.hypot(route[0].x - enemy.x, route[0].y - enemy.y) <= .35) route.shift();
  for (let index = route.length - 1; index > 0; index--) {
    if (segmentClear(enemy, route[index])) { route.splice(0, index); break; }
  }
  return route[0] || null;
}

function enemyAttackConnects(target, dx, dy) {
  const ux = Math.cos(target.direction), uy = Math.sin(target.direction);
  const forward = dx * ux + dy * uy, side = Math.abs(dx * uy - dy * ux);
  if (enemyArtData[target.type]?.attack === "swipe") {
    return Math.hypot(dx, dy) <= enemyRules.reach + radius && forward >= 0 &&
      side <= Math.max(radius, forward * .8);
  }
  const along = Math.max(0, Math.min(enemyRules.reach, forward));
  return Math.hypot(dx - along * ux, dy - along * uy) <= radius;
}

function reactToEnemyHit(attacker) {
  if (player.finished || !actorAlive(player) || game.hidden || playerMoved || playerOrder ||
      levelUpDialog.open) return;
  playerOrder = { type: "attack", target: attacker };
}

function enemyVictim(target,now){
  const allied=isControlledAlly(target,now);
  const limit=target.state==="idle"||target.state==="patrol"?enemyRules.notice:enemyRules.loseInterest;
  const candidates=floor.enemies.filter(other=>other!==target&&other.health>0&&
    isControlledAlly(other,now)!==allied&&Math.hypot(other.x-target.x,other.y-target.y)<=limit&&clearPath(target,other,0));
  candidates.sort((a,b)=>Math.hypot(a.x-target.x,a.y-target.y)-Math.hypot(b.x-target.x,b.y-target.y));
  if(allied)return candidates[0]||null;
  const illusion=abilities.lure(target);if(illusion)return illusion;
  const ally=candidates[0];
  return ally&&(!clearPath(target,player,0)||Math.hypot(ally.x-target.x,ally.y-target.y)<Math.hypot(player.x-target.x,player.y-target.y))?ally:player;
}

function updateEnemy(target, now, dt) {
  target.moving = false;
  if (!target.health || player.finished) return;
  abilities.syncControl();
  if (abilities.frozen(target) || abilities.hookControlled(target)) return;
  const behavior = enemyBehaviorFor(target, now);
  const victim = enemyVictim(target,now);
  if(!victim){
    target.state="idle";target.remaining=0;
    if(Math.hypot(target.x-player.x,target.y-player.y)>24){
      const goal=pursuitPoint(target,player);if(goal)moveEnemyStep(target,goal,dt);
    }
    return;
  }
  const dx = victim.x - target.x, dy = victim.y - target.y;
  const distance = Math.hypot(dx, dy);
  const remembered = target.lastSeenPlayer;
  const atLastSeen = remembered && Math.hypot(remembered.x - target.x, remembered.y - target.y) <= target.radius;
  const notice = enemyRules.notice * (now < behavior.alertUntil ? enemyBehaviorRules.alertMultiplier : 1);
  const limit = target.state === "idle" || target.state === "patrol" || (victim === player && atLastSeen)
    ? notice : enemyRules.loseInterest;
  const visible = distance <= limit && clearPath(target, victim, 0);
  // Copy only positions actually seen; an occluded player cannot move this destination.
  if (victim === player && visible) target.lastSeenPlayer = { x: player.x, y: player.y };
  if (visible || target.state === "windup" || target.state === "recovery") {
    if (behavior.patrol) enemyPursuitRoutes.delete(target);
    behavior.patrol = null;
    behavior.nextPatrolAt = now + enemyBehaviorRules.patrolIntervalMs;
  }
  let recoveryOverflow = 0;
  if (target.state === "windup" || target.state === "recovery") {
    target.remaining -= dt;
    if (target.remaining > 0) return;
    if (target.state === "windup") {
      if (enemyAttackConnects(target, dx, dy) && clearPath(target, victim, 0)) {
        if (victim !== player) {
          if(victim===abilities.getDecoy())abilities.hitDecoy();
          else applyEnemyDamage(victim,calculateDamage(target.strength??1,target.weapon,victim.armor,target),now,target);
          target.state = "recovery";
          target.remaining += enemyRules.recovery;
          target.recoveryDuration = enemyRules.recovery;
          return;
        }
        const damage = abilities.reducePhysicalDamage(calculateDamage(target.strength ?? 1, target.weapon, player.armor,target));
        receiveEnemyHit(player, damage, now);
        addDamageNumber(player, damage, "#ff8270");
        player.flashUntil = now + 240;
        showHealth();
        if (!actorAlive(player)) finishRun();
        else reactToEnemyHit(target);
      }
      target.state = "recovery";
      // Carry the elapsed fraction into recovery to keep the complete cycle at 1.2s.
      target.remaining += enemyRules.recovery;
      target.recoveryDuration = enemyRules.recovery;
      return;
    }
    recoveryOverflow = -target.remaining;
    target.state = "chase";
  }
  let destination = victim;
  if (victim === player && !visible) {
    destination = target.lastSeenPlayer;
    if (!destination || Math.hypot(destination.x - target.x, destination.y - target.y) > enemyRules.loseInterest ||
        Math.hypot(destination.x - target.x, destination.y - target.y) <= target.radius) {
      if (target.lastSeenPlayer || (target.state !== "idle" && target.state !== "patrol")) stopEnemySearch(target);
      else target.lastSeenPlayer = null;
      updateEnemyPatrol(target, behavior, now, dt); return;
    }
  } else if (!visible) {
    if (target.lastSeenPlayer || (target.state !== "idle" && target.state !== "patrol")) stopEnemySearch(target);
    updateEnemyPatrol(target, behavior, now, dt); return;
  }
  behavior.nextPatrolAt = now + enemyBehaviorRules.patrolIntervalMs;
  if (visible && distance <= enemyRules.attackRange) {
    target.direction = Math.atan2(dy, dx);
    target.state = "windup";
    target.remaining = Math.max(0, enemyRules.windup - recoveryOverflow);
    return;
  }
  target.state = "chase";
  const goal = victim === player ? pursuitPoint(target, destination) : victim;
  if (!goal) { stopEnemySearch(target); return; }
  moveEnemyStep(target, goal, dt);
}

function drawTarget(target, now) {
  const dead = target.health === 0;
  const elapsed = dead ? now - target.diedAt : 0;
  if (dead && (!Number.isFinite(elapsed) || elapsed < 0 || elapsed >= dropAnimation.deathFade)) return;
  ctx.save();
  if (dead) {
    const progress = elapsed / dropAnimation.deathFade;
    ctx.globalAlpha *= 1 - progress;
    ctx.translate(0, progress * 2);
  }
  const scale = target.visualScale || 1;
  if (scale !== 1) {
    ctx.translate(target.x,target.y);ctx.scale(scale,scale);ctx.translate(-target.x,-target.y);
  }
  drawTargetPose(target, dead ? target.diedAt : now, !dead);
  ctx.restore();
}

function drawEnemyHealth(target, x, y, height = 1.2) {
  const maximum = target.maxHealth ?? targetMaxHealth;
  const width = 17;
  const left = x - width / 2;
  const filled = maximum > 0 ? Math.max(0, Math.min(1, target.health / maximum)) : 0;
  rect(left - .8, y - .7, width + 1.6, height + 1.4, "#111a1cdd");
  rect(left, y, width, height, "#263033");
  if (filled > 0) rect(left, y, width * filled, height, "#c84c43");
  if (filled > 0) rect(left, y, width * filled, .45, "#f08a62");
}

function drawTargetPose(target, now, showHealth) {
  const x = Math.round(target.x), y = Math.round(target.y);
  const hit = showHealth && now < target.flashUntil;
  if (gameplayArt.enemy(ctx, showHealth ? target : { ...target, flashUntil: 0 }, now)) {
    const top = y - enemyArtData[target.type].height - 3;
    if (showHealth) drawEnemyHealth(target, x, top);
    return;
  }
  const illustratedPose = target.state === "windup" ? 3
    : target.state === "chase" ? 1 + Math.floor(now / 140) % 2 : 0;
  const illustratedFacing = Math.cos(target.direction) < 0 ? -1 : 1;
  if (gameplayArt.actor(ctx, 1, illustratedPose, target.x, target.y, illustratedFacing, hit)) {
    const thrusting = target.state === "recovery" && target.remaining > enemyRules.recovery - .15;
    const ready = target.state === "windup";
    gameplayArt.weapon(ctx, x, y - 8, ready ? -Math.PI / 2 : target.direction,
      thrusting ? enemyRules.reach : ready ? 14 : 9, ready);
    if (showHealth) drawEnemyHealth(target, x, y - 25);
    return;
  }
  rect(x - 8, y - 1, 16, 3, "#202c2dbb");
  const sign = Math.cos(target.direction) < 0 ? -1 : 1;
  const walking = target.state === "chase" ? Math.floor(now / 110) % 2 : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sign, 1);
  rect(-4, -5, 3, 5 - walking, "#2c2628");
  rect(1, -5, 3, 4 + walking, "#3b3030");
  rect(-5, -10, 10, 7, hit ? "#fff4cb" : "#875246");
  rect(-5, -5, 10, 1, "#c39a65");
  rect(-5, -16, 9, 7, hit ? "#fff4cb" : "#90ab75");
  rect(-8, -15, 4, 3, hit ? "#fff4cb" : "#708359");
  rect(-5, -13, 11, 2, "#43533f");
  rect(2, -13, 2, 1, "#ffe29b");
  rect(3, -10, 1, 2, "#efe0b3");
  ctx.restore();
  const thrust = target.state === "recovery" && target.remaining > enemyRules.recovery - 0.15;
  const ready = target.state === "windup";
  const angle = ready ? -Math.PI / 2 : target.direction;
  const reach = thrust ? enemyRules.reach : ready ? 14 : 9;
  ctx.save();
  ctx.translate(x, y - 8);
  ctx.rotate(angle);
  rect(3, -1, reach - 3, 2, "#876342");
  rect(reach - 4, -1.5, 4, 3, ready ? "#ffd484" : "#d9d9be");
  ctx.restore();
  if (showHealth) drawEnemyHealth(target, x, y - 26, 2);
}

function dropEnemyItem(target, now = gameTime) {
  if (player.finished || target.health !== 0 || target.dropRolled) return;
  // Resolve once even when the roll produces nothing.
  target.dropRolled = true;
  runStats.defeated += 1;
  runStats.enemyPoints += runScoreRules.enemyPerDepth * depth;
  target.experienceReward = calculateEnemyExperience(target.level ?? depth, player.level, nextExperienceRoll());
  gainExperience(target.experienceReward);
  target.diedAt = now;
  if (target.isBoss) {
    const count = bossItemCount();
    const direction = Math.atan2(target.y - player.y, target.x - player.x);
    for (let index=0;index<count;index++) {
      const item=createItemInstance(createDroppedItem(depth));
      launchGroundItem(item,target,now,direction+(index-(count-1)/2)*Math.PI/3,18);
    }
    return;
  }
  if (Math.random() >= enemyDropChance) return;
  const item = createItemInstance(createDroppedItem(depth));
  // Prefer the original toss away from the player except near the stairs.
  const direction = Math.atan2(target.y - player.y, target.x - player.x);
  launchGroundItem(item, target, now, direction);
}

function outsideStairMargin(point, margin = tileSize) {
  const s = floor.stairs;
  return !s || point.x <= s.left - margin || point.x >= s.right + margin ||
    point.y <= s.top - margin || point.y >= s.bottom + margin;
}

// Pickup targets the cell center. The outer ring of the generated 5x5 landing
// gives us walkable centers even when a monster dies right on the steps.
function stairDropLanding(intended, validLanding) {
  const s = floor.stairs;
  const center = tileCenter(tileAt((s.left + s.right) / 2, (s.top + s.bottom) / 2));
  // Compare distances from the actual trigger edges, including near its corners.
  const horizontal = Math.max(s.left - player.x, player.x - s.right) >=
    Math.max(s.top - player.y, player.y - s.bottom);
  const side = Math.sign(horizontal ? player.x - center.x : player.y - center.y);
  const occupied = new Set(floor.drops.map(drop => tileAt(drop.x, drop.y)));
  let best = null, bestRank = Infinity, bestDistance = Infinity;
  function consider(point) {
    if (!validLanding(point)) return;
    const cell = tileAt(point.x, point.y);
    const goal = tileCenter(cell);
    if (!clearMovementFloor(goal.x, goal.y, radius)) return;
    const onPlayerSide = horizontal ? (goal.x - center.x) * side >= 2 * tileSize
      : (goal.y - center.y) * side >= 2 * tileSize;
    // First keep the pickup on the player's side, then spread simultaneous drops.
    const direct = onPlayerSide && clearMovementPath(player, goal, radius);
    const rank = (direct ? 0 : onPlayerSide ? 2 : 4) + (occupied.has(cell) ? 1 : 0);
    const distance = Math.hypot(point.x - intended.x, point.y - intended.y) +
      Math.hypot(goal.x - player.x, goal.y - player.y);
    if (rank < bestRank || (rank === bestRank && distance < bestDistance)) {
      best = point;
      bestRank = rank;
      bestDistance = distance;
    }
  }
  consider(intended);
  for (let row = -2; row <= 2; row++) for (let col = -2; col <= 2; col++) {
    if (Math.max(Math.abs(row), Math.abs(col)) === 2)
      consider({x: center.x + col * tileSize, y: center.y + row * tileSize});
  }
  return best;
}

function launchGroundItem(item, origin, now, direction, distance = 9) {
  const sourceChest = (floor.chests || []).includes(origin) ? origin : null;
  const padding = sourceChest ? radius : 3;
  const validLanding = landing => outsideStairMargin(landing) &&
    clearMovementFloor(landing.x, landing.y, padding) && clearPath(origin, landing, padding) &&
    !chestBlocksPath(origin, landing, padding, sourceChest);
  const toss = angle => ({ x: origin.x + Math.cos(angle) * distance,
    y: origin.y + Math.sin(angle) * distance });
  let destination = null;
  if (!outsideStairMargin(origin, tileSize + distance)) {
    destination = stairDropLanding(toss(direction), validLanding);
  }
  if (!destination) {
    for (const offset of [0, Math.PI / 4, -Math.PI / 4, Math.PI / 2, -Math.PI / 2, Math.PI]) {
      const landing = toss(direction + offset);
      if (validLanding(landing)) { destination = landing; break; }
    }
  }
  if (!destination && sourceChest) {
    for (const [dx, dy] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]]) {
      const landing = { x: origin.x + dx * tileSize, y: origin.y + dy * tileSize };
      if (validLanding(landing)) { destination = landing; break; }
    }
    if (!destination) return false; // The chest retains this exact item for retry.
  }
  if (!destination && outsideStairMargin(origin)) destination = origin;
  if (!destination) {
    // A blocked ring cannot occur in generated rooms. Keep the roll on this floor
    // if the layout ever changes instead of dropping the item inside the exit.
    (floor.pendingDrops ??= []).push({item, origin, direction, distance});
    return false;
  }
  const { x, y } = destination;
  floor.drops.push({ item, x, y, originX: origin.x, originY: origin.y, startedAt: now });
  if (!dropImages.has(item.icon)) {
    const image = new Image();
    image.src = item.icon;
    dropImages.set(item.icon, image);
  }
  return true;
}

function dropPose(drop, now) {
  const elapsed = Math.max(0, now - drop.startedAt);
  const progress = Math.min(1, elapsed / dropAnimation.flight);
  const bounce = Math.min(1, Math.max(0, (elapsed - dropAnimation.flight) / dropAnimation.bounce));
  const inFlight = elapsed < dropAnimation.flight;
  const bounceWave = bounce < 1 ? Math.sin(Math.PI * bounce) : 0;
  const settled = elapsed >= dropAnimation.flight + dropAnimation.bounce;
  const idleFloat = settled ? .7 + .45 * Math.sin((now - drop.startedAt) * Math.PI * 2 / 1300) : 0;
  const height = inFlight ? 10 * (1 - progress) + 40 * progress * (1 - progress)
    : 3 * bounceWave + idleFloat;
  const tilt = (drop.x >= drop.originX ? 1 : -1) *
    (inFlight ? 0.55 * Math.sin(Math.PI * progress) : 0.12 * bounceWave);
  return {
    x: drop.originX + (drop.x - drop.originX) * progress,
    y: drop.originY + (drop.y - drop.originY) * progress,
    height, tilt, airborne: elapsed < dropAnimation.flight + dropAnimation.bounce
  };
}

function dropRarityStyle(item) {
  if (item?.rarity === "epic") return { color: "#f0c85d", glow: "#f0b83d", pulse: 1.18 };
  if (item?.rarity === "rare") return { color: "#62baff", glow: "#328ee8", pulse: 1.08 };
  return { color: "#d6d7cc", glow: "#a7b4ae", pulse: .82 };
}

function drawDrops(now = gameTime, layer = "all") {
  for (const drop of floor.drops) {
    const pose = dropPose(drop, now);
    if (layer !== "air") {
      ctx.save();
      ctx.translate(pose.x, pose.y);
      const scale = 1 - Math.min(20, pose.height) / 40;
      ctx.fillStyle = "#080d1299";
      ctx.beginPath();
      ctx.ellipse(0, 0, 5 * scale, 1.7 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if ((layer === "ground" && pose.airborne) || (layer === "air" && !pose.airborne)) continue;
    const image = dropImages.get(drop.item.icon);
    const rarityStyle = dropRarityStyle(drop.item);
    const pulse = 1 + Math.sin(now * Math.PI * 2 / 850 + drop.startedAt * .01) * .08;
    ctx.save();
    ctx.translate(pose.x, pose.y - 2 - pose.height);
    ctx.rotate(pose.tilt);
    ctx.globalAlpha = .5 * rarityStyle.pulse * pulse;
    ctx.fillStyle = rarityStyle.glow;
    ctx.shadowColor = rarityStyle.glow;
    ctx.shadowBlur = drop.item.rarity === "normal" ? 1.5 : 3.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 9 * pulse, 5.5 * pulse, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    if (image?.complete && image.naturalWidth > 0) {
      const scale = 14 / Math.max(image.naturalWidth, image.naturalHeight);
      const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
      ctx.drawImage(image, -width / 2, -height / 2, width, height);
    } else {
      // Keep the drop visible while its existing item icon loads.
      ctx.fillStyle = "#c8b58e";
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-2, -2, 4, 4);
    }
    ctx.restore();
  }
}

function checkSwordHit(now) {
  if (swing.hit) return;
  const x = Math.round(player.x);
  const y = Math.round(player.y) + Math.floor(stride / 6) % 2;
  const elapsed = now - swing.started;
  // Sweep between frames so a short contact still registers at low frame rates.
  const from = Math.max(swing.checked, swingDuration * 0.15);
  const to = Math.min(elapsed, swingDuration * 0.77);
  for (let t = from; t <= to; t = Math.min(t + 8, to)) {
    const fraction = elapsed > swing.checked ? (t - swing.checked) / (elapsed - swing.checked) : 1;
    const pose = bladePose(swing.x + fraction * (x - swing.x), swing.y + fraction * (y - swing.y), t);
    const ux = Math.cos(pose.angle), uy = Math.sin(pose.angle);
    for (const target of floor.enemies) {
      if (!isHostileTarget(target,now)) continue;
      const dx = target.x - pose.cx, dy = target.y - 8 - pose.cy;
      const along = Math.max(6, Math.min(pose.reach, dx * ux + dy * uy));
      if (Math.hypot(dx - along * ux, dy - along * uy) > target.radius || !clearPath(player, target, 0)) continue;
      const hits = confirmedBasicAttackHits(target, now);
      applyAlchemistPoison(target, now);
      const firstRow = hits.some(hit => hit.damage > 0) && abilities.breakIce(target) ? 1 : 0;
      for (const [index, hit] of hits.entries()) {
        if (target.health <= 0) break;
        applyEnemyDamage(target,hit.damage,now,player,hit.color,firstRow+index);
      }
      if (target.health === 0) dropEnemyItem(target, now);
      target.flashUntil = now + 120;
      swing.hit = true;
      return;
    }
    if (t === to) break;
  }
  swing.checked = elapsed;
  swing.x = x;
  swing.y = y;
}

function drawPlayer(now) {
  const spin = abilities.circularPose();
  abilities.drawCircular(ctx, "back");
  ctx.save();
  const tone = abilities.ironTone();
  if (tone > 0) ctx.filter = `grayscale(${tone * .98}) brightness(${1 + tone * .16}) contrast(${1 + tone * .08})`;
  drawPlayerFigure(now, spin);
  ctx.restore();
  abilities.drawCircular(ctx, "front");
}

function drawDecoy(context, illusion) {
  const ink = decoyFigure.getContext("2d");
  ink.resetTransform();
  ink.clearRect(0, 0, decoyFigure.width, decoyFigure.height);
  ink.setTransform(4, 0, 0, 4, 128, 192);
  const { race, characterClass, weapon } = illusion.appearance;
  gameplayArt.character(ink, 0, 0, race, characterClass, illusion.direction,
    illusion.moving, illusion.stride, false, null, weapon);
  context.save();
  context.globalAlpha *= .5;
  context.drawImage(decoyFigure, illusion.x - 32, illusion.y - 48, 64, 64);
  context.restore();
}

function drawPlayerFigure(now, spin) {
  if (playerMoved || swing || spin || player.finished) {
    idleStarted = null;
    return drawPlayerPose(now, spin);
  }

  idleStarted ??= now;
  const breath = (1 - Math.cos((now - idleStarted) * 2 * Math.PI / 3000)) / 2;
  // Keep the feet planted and the sword in the hand by drawing both in the same transform.
  ctx.save();
  ctx.translate(0, player.y);
  ctx.scale(1, 1 + 0.045 * breath);
  ctx.translate(0, -player.y);
  drawPlayerPose(now);
  ctx.restore();
}

function drawPlayerPose(now, spin = null) {
  const x = Math.round(player.x), y = Math.round(player.y);
  const flashing = now < player.flashUntil && Math.floor((player.flashUntil - now) / 60) % 2 === 1;
  const weapon = spin ? null : inventoryView.getEquipped("weapon");
  const direction = spin ? Math.round(Math.atan2(Math.sin(spin.angle), Math.cos(spin.angle)) / (Math.PI / 4)) * Math.PI / 4
    : swing?.direction ?? lastDirection;
  const currentBlade = spin ? { phase: Math.min(.82, spin.phase), sweep: spin.sweep,
    angle: spin.angle, cx: x, cy: y - 8, reach: 17 }
    : swing && bladePose(x, y + Math.floor(stride / 6) % 2, now - swing.started);
  if (gameplayArt.character(ctx, player.x, player.y, player.race, player.characterClass,
      direction, playerMoved, stride, flashing, currentBlade, weapon)) return;
  if (player.race === "human" && player.characterClass === "guardian") {
    const blade = swing && bladePose(x, y + Math.floor(stride / 6) % 2, now - swing.started);
    if (gameplayArt.guardian(ctx, player.x, player.y, swing?.direction ?? lastDirection,
        playerMoved, stride, flashing, blade, weapon)) return;
  }
  if (player.race === "human" && player.characterClass === "adventurer") {
    const cartoonBlade = swing && bladePose(x, y + Math.floor(stride / 6) % 2, now - swing.started);
    if (gameplayArt.adventurer(ctx, player.x, player.y, swing?.direction ?? lastDirection,
        playerMoved, stride, flashing, cartoonBlade, weapon)) return;
    if (swing) {
      const blade = bladePose(x, y + Math.floor(stride / 6) % 2, now - swing.started);
      const sign = Math.abs(swing.direction) > Math.PI / 2 ? -1 : 1;
      if (gameplayArt.slash(ctx, player.x, player.y, sign, playerMoved, flashing, blade,
          swing.direction)) return;
    }
    const heading = Math.abs(lastDirection);
    if (!swing && heading > 0 && heading < Math.PI) {
      const diagonalFacing = heading === Math.PI / 2 ? 0 : facing;
      if (gameplayArt.directional(ctx, lastDirection < 0, playerMoved ? stride : 0,
          player.x, player.y, flashing, diagonalFacing)) return;
    }
    if (!swing && playerMoved && stride > 0 &&
        gameplayArt.run(ctx, stride, player.x, player.y, facing, flashing)) return;
    const pose = swing ? 3 : 0;
    if (gameplayArt.actor(ctx, 0, pose, player.x, player.y, facing, flashing)) {
      if (swing) drawSwing(x, y + Math.floor(stride / 6) % 2, now - swing.started);
      else {
        // The running sword is in the near hand. Register its idle grip to that
        // fist (188,260) using the same foot anchor and scale as the idle sprite.
        const idle = gameplayActorFrames[0][0];
        const scale = 21 / gameplayActorHeights[0];
        const handX = player.x + facing * (188 - idle.x - idle.anchorX) * scale;
        const handY = player.y + (260 - idle.y - idle.h) * scale;
        // The near elbow is at (169,197). Turn the forearm a quarter turn.
        const angle = Math.atan2(169 - 188, facing * (260 - 197));
        const gripOffset = 2 + 8 * .145;
        const originX = handX - gripOffset * Math.cos(angle);
        const originY = handY - gripOffset * Math.sin(angle);
        if (weapon) gameplayArt.weapon(ctx, originX, originY, angle, 9, false, true);
      }
      return;
    }
  }
  rect(x - 8, y - 2, 16, 4, "#202c2dbb");
  const bob = Math.floor(stride / 6) % 2;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  ctx.drawImage(flashing ? hurtSprite : adventurer, -7, -17 + bob * 0.5, 14, 17);
  if (!swing) {
    const handY = -6 + bob * 0.5;
    gameplayArt.equippedWeapon(ctx, weapon, 5, handY, -Math.PI / 4);
  }
  ctx.restore();
  if (swing) {
    drawSwing(x, y + bob, now - swing.started);
  }
}

function clearPlayerOrder() {
  playerOrder = null;
  pendingSwingDirection = null;
}

function worldPoint(event) {
  const bounds = canvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height || event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) return null;
  return { x: camera.left + (event.clientX - bounds.left) / bounds.width * view.width,
    y: camera.top + (event.clientY - bounds.top) / bounds.height * view.height };
}

function tellPlayer(message, language = "pt-BR") {
  gameFeedback.setAttribute("lang", language);
  gameFeedback.textContent = message;
  gameFeedback.hidden = false;
  feedbackUntil = gameTime + 2200;
}

function playerPathClear(a, b) {
  if (!clearMovementPath(a, b, radius)) return false;
  const dx = b.x - a.x, dy = b.y - a.y, lengthSquared = dx * dx + dy * dy;
  return floor.enemies.every(enemy => {
    if (!enemy.health) return true;
    const t = lengthSquared ? Math.max(0, Math.min(1,
      ((enemy.x - a.x) * dx + (enemy.y - a.y) * dy) / lengthSquared)) : 0;
    return Math.hypot(a.x + dx * t - enemy.x, a.y + dy * t - enemy.y) >= radius + enemy.radius;
  });
}

// A route uses tile centers around walls, then follows the exact clicked point.
// Enemies block routes as well as movement; smoothing never cuts through either.
function findPlayerPath(goal, reach, actor = player, segmentClear = playerPathClear, stand = canStand) {
  const distance = Math.hypot(goal.x - actor.x, goal.y - actor.y);
  const travel = Math.max(0, distance - Math.max(0, reach - 0.5));
  const destination = distance ? { x: actor.x + (goal.x - actor.x) * travel / distance,
    y: actor.y + (goal.y - actor.y) * travel / distance } : { x: actor.x, y: actor.y };
  if (segmentClear(actor, destination) && (!reach || clearPath(destination, goal, 0))) return [destination];
  const origin = tileAt(actor.x, actor.y), goalTile = tileAt(goal.x, goal.y);
  const parents = new Int16Array(floor.tiles.length).fill(-1), queue = [origin];
  parents[origin] = origin;
  for (let index = 0; index < queue.length; index++) {
    const id = queue[index], point = tileCenter(id);
    const arrived = reach ? Math.hypot(point.x - goal.x, point.y - goal.y) <= reach && clearPath(point, goal, 0)
      : id === goalTile && segmentClear(point, goal);
    if (arrived && (id !== origin || segmentClear(actor, point))) {
      const route = [];
      for (let cursor = id; cursor !== origin; cursor = parents[cursor]) route.push(tileCenter(cursor));
      route.reverse();
      if (!route.length && Math.hypot(actor.x - point.x, actor.y - point.y) > 0.35) route.push(point);
      if (!reach) route.push({ x: goal.x, y: goal.y });
      return route;
    }
    const col = id % columns, row = Math.floor(id / columns);
    for (const next of [row > 0 ? id - columns : -1, col + 1 < columns ? id + 1 : -1,
      row + 1 < rows ? id + columns : -1, col > 0 ? id - 1 : -1]) {
      if (next < 0 || parents[next] !== -1 || !floor.tiles[next]) continue;
      const neighbor = tileCenter(next);
      if (!stand(neighbor.x, neighbor.y)) continue;
      if (!segmentClear(id === origin ? actor : point, neighbor)) continue;
      parents[next] = id;
      queue.push(next);
    }
  }
  return null;
}

function shortenPlayerRoute(route) {
  const result = [];
  let from = player;
  for (let index = 0; index < route.length;) {
    let next = index;
    for (let end = route.length - 1; end > index; end--) {
      if (playerPathClear(from, route[end])) { next = end; break; }
    }
    result.push(route[next]);
    from = route[next];
    index = next + 1;
  }
  return result;
}

function playerRouteLength(route) {
  let length = 0, from = player;
  for (const point of route) {
    length += Math.hypot(point.x - from.x, point.y - from.y);
    from = point;
  }
  return length;
}

function movementOrderAt(point) {
  if (!Number.isFinite(point.x) || !Number.isFinite(point.y) || point.x < 0 || point.y < 0 ||
      point.x >= world.width || point.y >= world.height) return null;
  // Valid floor clicks keep their exact destination and the existing pathfinding rules.
  if (canStand(point.x, point.y)) return { type: "move", target: point };
  const tolerance = tileSize * 2;
  const maxRouteLength = Math.hypot(point.x - player.x, point.y - player.y) * 1.75 + tileSize * 2;
  const candidates = [];
  const left = Math.max(1, Math.floor((point.x - tolerance) / tileSize));
  const right = Math.min(columns - 2, Math.floor((point.x + tolerance) / tileSize));
  const top = Math.max(1, Math.floor((point.y - tolerance) / tileSize));
  const bottom = Math.min(rows - 2, Math.floor((point.y + tolerance) / tileSize));
  for (let row = top; row <= bottom; row++) for (let col = left; col <= right; col++) {
    if (!floor.tiles[row * columns + col]) continue;
    const inset = radius + .5;
    const nearest = {
      x: Math.max(col * tileSize + inset, Math.min((col + 1) * tileSize - inset, point.x)),
      y: Math.max(row * tileSize + inset, Math.min((row + 1) * tileSize - inset, point.y))
    };
    for (const target of [nearest, tileCenter(row * columns + col)]) {
      const offset = Math.hypot(target.x - point.x, target.y - point.y);
      if (offset <= tolerance && canStand(target.x, target.y)) candidates.push({ target, offset });
    }
  }
  candidates.sort((a, b) => a.offset - b.offset);
  // All nearby candidates share one reachability search; only their final segment differs.
  const origin = tileAt(player.x, player.y);
  let parents = null;
  function routeTo(target) {
    if (playerPathClear(player, target)) return [target];
    if (!parents) {
      parents = new Int16Array(floor.tiles.length).fill(-1);
      parents[origin] = origin;
      const queue = [origin];
      for (let index = 0; index < queue.length; index++) {
        const id = queue[index], point = id === origin ? player : tileCenter(id);
        const col = id % columns, row = Math.floor(id / columns);
        for (const next of [row > 0 ? id - columns : -1, col + 1 < columns ? id + 1 : -1,
          row + 1 < rows ? id + columns : -1, col > 0 ? id - 1 : -1]) {
          if (next < 0 || parents[next] !== -1 || !floor.tiles[next]) continue;
          const neighbor = tileCenter(next);
          if (!canStand(neighbor.x, neighbor.y) || !playerPathClear(point, neighbor)) continue;
          parents[next] = id;
          queue.push(next);
        }
      }
    }
    const end = tileAt(target.x, target.y);
    if (end === origin || parents[end] === -1 || !playerPathClear(tileCenter(end), target)) return null;
    const route = [];
    for (let id = end; id !== origin; id = parents[id]) route.push(tileCenter(id));
    route.reverse();
    route.push(target);
    return route;
  }
  let best = null, bestScore = Infinity;
  for (const candidate of candidates) {
    if (candidate.offset >= bestScore) break;
    const path = routeTo(candidate.target);
    if (!path) continue;
    const route = shortenPlayerRoute(path), length = playerRouteLength(route);
    if (length > maxRouteLength) continue;
    // Prefer proximity to the click, with a smaller preference for a shorter journey.
    const score = candidate.offset + length * .15;
    if (score < bestScore) {
      bestScore = score;
      best = { type: "move", target: candidate.target, route, maxRouteLength,
        planned: { ...candidate.target }, plannedAt: gameTime };
    }
  }
  return best;
}

function decoyPathClear(a, b) {
  if (!clearMovementFloor(a.x, a.y, radius) || !clearMovementFloor(b.x, b.y, radius) ||
      chestBlocksPath(a, b, radius)) return false;
  const dx = b.x - a.x, dy = b.y - a.y;
  const left = Math.max(0, Math.floor((Math.min(a.x, b.x) - radius) / tileSize));
  const right = Math.min(columns - 1, Math.floor((Math.max(a.x, b.x) + radius) / tileSize));
  const top = Math.max(0, Math.floor((Math.min(a.y, b.y) - radius) / tileSize));
  const bottom = Math.min(rows - 1, Math.floor((Math.max(a.y, b.y) + radius) / tileSize));
  // Sweep the actor's footprint against expanded wall cells, including corners.
  for (let row = top; row <= bottom; row++) for (let col = left; col <= right; col++) {
    if (floor.tiles[row * columns + col]) continue;
    let entry = 0, exit = 1, intersects = true;
    for (const [origin, delta, min, max] of [
      [a.x, dx, col * tileSize - radius, (col + 1) * tileSize + radius],
      [a.y, dy, row * tileSize - radius, (row + 1) * tileSize + radius]
    ]) {
      if (Math.abs(delta) < 1e-9) {
        if (origin < min || origin > max) { intersects = false; break; }
      } else {
        const t1 = (min - origin) / delta, t2 = (max - origin) / delta;
        entry = Math.max(entry, Math.min(t1, t2));exit = Math.min(exit, Math.max(t1, t2));
        if (entry > exit) { intersects = false; break; }
      }
    }
    if (intersects) return false;
  }
  return true;
}

function commandDecoy(illusion, point) {
  if (!Number.isFinite(point.x) || !Number.isFinite(point.y) || !clearMovementFloor(point.x, point.y, radius)) {
    tellPlayer("Destino da isca bloqueado.");
    return false;
  }
  const route = findPlayerPath(point, 0, illusion, decoyPathClear, (x, y) => clearMovementFloor(x, y, radius));
  if (!route) { tellPlayer("Caminho da isca bloqueado."); return false; }
  illusion.order = { target: { x: point.x, y: point.y }, route };
  return true;
}

function updateDecoy(illusion, dt) {
  illusion.moving = false;
  let order = illusion.order;
  if (!order) return;
  if (order.route.length && !decoyPathClear(illusion, order.route[0])) {
    illusion.order = null;
    if (!commandDecoy(illusion, order.target)) return;
    order = illusion.order;
  }
  while (order.route.length && Math.hypot(order.route[0].x - illusion.x, order.route[0].y - illusion.y) < .001) order.route.shift();
  if (!order.route.length) { illusion.order = null; return; }
  for (let index = order.route.length - 1; index > 0; index--) {
    if (decoyPathClear(illusion, order.route[index])) { order.route.splice(0, index); break; }
  }
  const next = order.route[0], dx = next.x - illusion.x, dy = next.y - illusion.y;
  const distance = Math.hypot(dx, dy), travel = Math.min(distance, speed * Math.max(0, Math.min(dt, .05)));
  if (!travel) return;
  const x = illusion.x + dx * travel / distance, y = illusion.y + dy * travel / distance;
  if (!decoyPathClear(illusion, { x, y })) { illusion.order = null; return; }
  illusion.x = x; illusion.y = y;
  illusion.direction = Math.atan2(dy, dx);
  illusion.stride += travel;
  illusion.moving = true;
}

function playerOverDrop(drop) {
  return tileAt(player.x, player.y) === tileAt(drop.x, drop.y) && clearPath(player, drop, 0);
}

function collectGroundDrop(drop, now) {
  const index = floor.drops.indexOf(drop);
  if (index < 0 || player.finished || !actorAlive(player) ||
      !playerOverDrop(drop) || dropPose(drop, now).airborne) return false;
  // Keep the same item instance on the floor unless the bag accepts it.
  if (!inventoryView.addItem(drop.item)) return false;
  floor.drops.splice(index, 1);
  tellPlayer(inventoryText.t("picked", {item:inventoryText.item(drop.item)}), gameLanguage.get());
  return true;
}

function collectPlayerTileDrops(now) {
  for (const drop of [...floor.drops]) {
    if (collectGroundDrop(drop, now) && playerOrder?.type === "pickup" && playerOrder.target === drop)
      clearPlayerOrder();
  }
}

function updatePlayerOrder(now, dt) {
  if (!playerOrder || levelUpDialog.open || player.finished) return;
  const order = playerOrder;
  if ((order.type === "attack" && (!isHostileTarget(order.target,now) || !floor.enemies.includes(order.target))) ||
      (order.type === "chest" && (order.target.opened || !(floor.chests || []).includes(order.target))) ||
      (order.type === "pickup" && !floor.drops.includes(order.target))) { clearPlayerOrder(); return; }
  // Loot is collected in its cell, including when its landing point hugs a wall.
  const goal = order.type === "pickup" ? tileCenter(tileAt(order.target.x, order.target.y)) : order.target;
  const reach = order.type === "attack" ? attackDistance : order.type === "chest" ? chestRules.reach : 0.35;
  const arrived = order.type === "pickup" ? playerOverDrop(order.target)
    : Math.hypot(goal.x - player.x, goal.y - player.y) <= reach && clearPath(player, goal, 0);
  if (arrived) {
    if (order.type === "attack") {
      lastDirection = Math.atan2(goal.y - player.y, goal.x - player.x);
      facing = Math.cos(lastDirection) < 0 ? -1 : 1;
      if (!swing && now >= doubleUntil && now >= basicAttackReadyAt) pendingSwingDirection = lastDirection;
    } else if (order.type === "chest") {
      openChest(order.target, now);
      clearPlayerOrder();
    } else if (order.type === "pickup") {
      if (dropPose(order.target, now).airborne) return;
      if (!collectGroundDrop(order.target, now)) tellPlayer(inventoryText.t("full"), gameLanguage.get());
      clearPlayerOrder();
    } else clearPlayerOrder();
    return;
  }
  const changed = !order.planned || Math.hypot(goal.x - order.planned.x, goal.y - order.planned.y) > 4;
  const blocked = order.route?.length && !playerPathClear(player, order.route[0]);
  if (!order.route?.length || ((changed || blocked) && now - order.plannedAt >= 180)) {
    order.route = findPlayerPath(goal, order.type === "attack" || order.type === "chest" ? reach : 0);
    if (order.route && order.maxRouteLength !== undefined) {
      order.route = shortenPlayerRoute(order.route);
      if (playerRouteLength(order.route) > order.maxRouteLength) order.route = null;
    }
    order.planned = { x: goal.x, y: goal.y };
    order.plannedAt = now;
    if (!order.route) { tellPlayer("Caminho bloqueado."); clearPlayerOrder(); return; }
  }
  while (order.route.length && Math.hypot(order.route[0].x - player.x, order.route[0].y - player.y) <= 0.35) order.route.shift();
  if (!order.route.length) return;
  for (let index = order.route.length - 1; index > 0; index--) {
    if (playerPathClear(player, order.route[index])) { order.route.splice(0, index); break; }
  }
  const next = order.route[0], dx = next.x - player.x, dy = next.y - player.y;
  lastDirection = Math.atan2(dy, dx);
  if (dx) facing = dx < 0 ? -1 : 1;
  // A fresh obstruction waits for the bounded replan instead of sliding into it.
  if (playerPathClear(player, next)) move(player, dx, dy, Math.min(dt, Math.hypot(dx, dy) / speed));
}

function drawPlayerOrder() {
  if (!playerOrder) return;
  const target = playerOrder.target;
  ctx.save();
  ctx.strokeStyle = playerOrder.type === "attack" ? "#dd8060bb" : "#ebc988bb";
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.ellipse(target.x, target.y, playerOrder.type === "attack" ? 9 : 5, 2.5, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function enemyAt(point) {
  return [...floor.enemies].sort((a, b) => b.y - a.y).find(target => {
    const scale = target.visualScale || 1;
    const height = (enemyArtData[target.type]?.height ?? 25) * scale;
    return isHostileTarget(target,gameTime) && Math.abs(point.x - target.x) <= Math.max(10 * scale, height * .55) &&
      point.y >= target.y - height && point.y <= target.y + 3 * scale;
  });
}

canvas.addEventListener("pointermove", event => {
  if (player && !game.hidden) mousePoint = worldPoint(event);
});
canvas.addEventListener("pointerdown", event => {
  if (event.button !== 2 || game.hidden || player.finished || inventory.open || !gameHasFocus() || levelUpDialog.open) return;
  event.preventDefault();
  if (!abilities.isAiming() && !abilities.isPicking() && abilities.getDecoy()) {
    const point = worldPoint(event);
    if (point) abilities.commandDecoy(point);
    return;
  }
  abilities.cancel(); clearPlayerOrder(); clearSwings();
});
canvas.addEventListener("click", event => {
  if (ignoreWorldClick) { ignoreWorldClick = false; return; }
  if (event.button !== 0 || game.hidden || player.finished || inventory.open ||
      !gameHasFocus() || levelUpDialog.open) return;
  const point = worldPoint(event);
  if (!point) return;
  mousePoint = point;
  if (abilities.isAiming()) {
    abilities.confirm(point);
    return;
  }
  const enemy = enemyAt(point);
  // The active double/triple sequence owns its attack input until all animations
  // finish. Movement orders can still be issued during that sequence.
  if (enemy && gameTime < doubleAnimationUntil) return;
  abilities.cancel();
  clearPlayerOrder();
  const drop = enemy ? null : [...floor.drops].reverse().find(target => {
    const pose = dropPose(target, gameTime);
    return Math.abs(point.x - pose.x) <= 8 && Math.abs(point.y - (pose.y - 2 - pose.height)) <= 8;
  });
  const chest = enemy || drop ? null : chestAt(point);
  if (enemy) playerOrder = { type: "attack", target: enemy };
  else if (drop) playerOrder = { type: "pickup", target: drop };
  else if (chest) playerOrder = { type: "chest", target: chest };
  else {
    playerOrder = movementOrderAt(point);
    if (!playerOrder) tellPlayer("Caminho bloqueado.");
  }
  canvas.focus();
});

function drawInventoryFigure() {
  const ink = inventoryFigureCanvas.getContext("2d");
  ink.resetTransform();
  ink.clearRect(0, 0, 160, 144);
  const scale = 118 / 21;
  ink.scale(scale, scale);
  const painted = characterResolution.high(ink, () => gameplayArt.character(ink, 80 / scale, 132 / scale,
    player.race, player.characterClass, 0, false, 0, false, null,
    inventoryView.getEquipped("weapon")));
  inventoryFigure.toggleAttribute("data-rendered", painted);
  inventoryFigureCanvas.hidden = !painted;
}

function updateSimulation(now, dt) {
  expireDamageNumbers(now);
  if (!player.finished) {
    tickCharacterPassives(player, now);
    if (!actorAlive(player)) { showHealth(); finishRun(); return; }
    abilities.prepare();if(player.finished)return;
    tickAlchemistPoison(now);
    if (levelUpDialog.open) return;
  }
  if (!player.finished) {
    const { x, y } = player;
    updatePlayerOrder(now, dt);
    updateChests(now);
    if (floor.pendingDrops?.length) {
      for (const drop of floor.pendingDrops.splice(0))
        launchGroundItem(drop.item, drop.origin, now, drop.direction, drop.distance);
    }
    playerMoved = player.x !== x || player.y !== y;
    stride = playerMoved ? stride + Math.hypot(player.x - x, player.y - y) : 0;
    collectPlayerTileDrops(now);
    const { stairs } = floor;
    if (player.x >= stairs.left && player.x <= stairs.right &&
        player.y >= stairs.top && player.y <= stairs.bottom) enterFloor(depth + 1);
  }
  if (swing) {
    if (!swing.ability) checkSwordHit(now);
    if (levelUpDialog.open) return;
    if (swing.ability && swing.cuts===3) {
      const cut=Math.min(2,Math.floor((now-swing.sequenceStarted)/doubleCutDelayMs));
      swing.started=swing.sequenceStarted+cut*doubleCutDelayMs;
      // Preserve the first two strokes; give the added stroke its recovery so
      // the complete evolved animation lasts exactly 150% of the normal one.
      swing.duration=cut===2?doubleAnimationUntil-swing.started:swingDuration;
      if(now>=doubleAnimationUntil)swing=null;
    } else {
      if (swing.ability && now - swing.started >= doubleCutDelayMs && now < doubleUntil) { swing.started = now; swing.hit = true; }
      if (now - swing.started >= swingDuration) swing = null;
    }
  }
  abilities.tick(Math.min(dt, 0.05));
  if (levelUpDialog.open || player.finished) return;
  for (const enemy of floor.enemies) {
    updateEnemy(enemy, now, dt);
    if (levelUpDialog.open) return;
  }
  regenerateResources(dt * 1000);
  if (!swing && pendingSwingDirection !== null && now >= doubleUntil && now >= basicAttackReadyAt) {
    swing = { direction: pendingSwingDirection, started: now, checked: 0, hit: false,
              x: Math.round(player.x), y: Math.round(player.y) + Math.floor(stride / 6) % 2 };
    pendingSwingDirection = null;
    basicAttackReadyAt = now + basicAttackIntervalMs;
  }
}

function advanceGameClock(timestamp) {
  if (!Number.isFinite(timestamp) || game.hidden || !player || player.finished) return;
  if (levelUpDialog.open) { previous = null;simulationDebtMs = 0;return; }
  if (previous === null) {
    previous = timestamp;
    updateSimulation(gameTime,0);
    return;
  }
  // RAF and the background timer share a monotonic time base. Stale queued
  // callbacks cannot rewind time or count an interval twice.
  if (timestamp > previous) { simulationDebtMs += timestamp-previous;previous = timestamp; }
  for (let count=0;count<gameClockRules.maxSteps && simulationDebtMs>1e-7;count++) {
    if (game.hidden || player.finished || levelUpDialog.open) break;
    const step = Math.min(gameClockRules.stepMs,simulationDebtMs);
    simulationDebtMs = Math.max(0,simulationDebtMs-step);
    gameTime += step;
    updateSimulation(gameTime,step/1000);
  }
  if (levelUpDialog.open) { previous = null;simulationDebtMs = 0; }
  if (player.finished || game.hidden) simulationDebtMs = 0;
}

function scheduleRenderFrame() {
  if (renderFrameId !== null || game.hidden || document.hidden) return;
  const generation = clockGeneration;
  renderFrameId = requestAnimationFrame(timestamp => {
    if (generation !== clockGeneration) return;
    renderFrameId = null;frame(timestamp);
  });
}

function scheduleBackgroundTick() {
  const needed = player && !player.finished && !game.hidden && !levelUpDialog.open &&
    (!gameHasFocus() || simulationDebtMs>1e-7);
  if (!needed) {
    if (backgroundTimerId !== null) window.clearTimeout(backgroundTimerId);
    backgroundTimerId = null;return;
  }
  if (backgroundTimerId !== null) return;
  if (previous === null) previous = performance.now();
  const generation = clockGeneration;
  backgroundTimerId = window.setTimeout(() => {
    if (generation !== clockGeneration) return;
    backgroundTimerId = null;
    advanceGameClock(performance.now());
    scheduleBackgroundTick();
  },simulationDebtMs>1e-7 ? 0 : gameClockRules.backgroundIntervalMs);
}

function stopGameClock() {
  clockGeneration++;
  if (renderFrameId !== null) cancelAnimationFrame(renderFrameId);
  if (backgroundTimerId !== null) window.clearTimeout(backgroundTimerId);
  renderFrameId = backgroundTimerId = null;
  previous = null;simulationDebtMs = 0;
}

function frame(timestamp) {
  if (game.hidden || !player) return;
  advanceGameClock(timestamp);
  scheduleBackgroundTick();
  if (document.hidden) return;
  const now = gameTime;
  showHealth();
  if (now >= feedbackUntil) gameFeedback.hidden = true;
  drawHudPortrait();
  updateCamera();
  drawMinimap();
  const { left, top } = camera;
  // Erase the previous frame even if an offscreen terrain buffer is unavailable.
  ctx.resetTransform();
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  ctx.filter = "none";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#131b1d";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(pixelsPerUnit, 0, 0, pixelsPerUnit, -left * pixelsPerUnit, -top * pixelsPerUnit);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  drawRoom(now, left, top);
  abilities.drawGround(ctx);
  drawPlayerOrder();
  drawDrops(now, "ground");
  const illusion = abilities.getDecoy();
  const chests = floor.chests || [];
  const actors = [player, ...floor.enemies, ...chests, ...(illusion ? [illusion] : [])].sort((a, b) => a.y - b.y);
  for (const actor of actors) {
    if (actor === player) drawPlayer(now);
    else if (actor === illusion) drawDecoy(ctx, illusion);
    else if (chests.includes(actor)) drawChest(ctx, actor, now);
    else drawTarget(actor, now);
  }
  drawDrops(now, "air");
  abilities.draw(ctx, mousePoint || { x: player.x + Math.cos(lastDirection) * 40,
    y: player.y + Math.sin(lastDirection) * 40 });
  drawDamageNumbers(now);
  if (inventory.open) drawInventoryFigure();
  if (!player.finished) scheduleRenderFrame();
}

function clearSwings() {
  swing = null;
  pendingSwingDirection = null;
  doubleAnimationUntil = 0;
}

function showHealth() {
  specializationHud.update(player, gameTime);
  inventoryHealth.textContent = formatResource(player.maxHealth);
  for (const [bar, fill, current, maximum] of [[healthDisplay, healthFill, player.health, player.maxHealth],
    [energyDisplay, energyFill, player.energy, player.maxEnergy]]) {
    const amount = Math.max(0, Math.min(maximum, current));
    bar.setAttribute("aria-valuemax", maximum);
    bar.setAttribute("aria-valuenow", amount);
    const resource = bar === healthDisplay ? "health" : "energy";
    const pending = committedResource(player,resource);
    const free = Math.max(0,amount-pending);
    fill.style.transform = `scaleX(${maximum > 0 ? free / maximum : 0})`;
    const debt = document.getElementById(`${resource}-debt`);
    debt.style.left = `${maximum > 0 ? free / maximum * 100 : 0}%`;
    debt.style.width = `${maximum > 0 ? pending / maximum * 100 : 0}%`;
    bar.dataset.ghost = String(player.race === "ghost" && resource === "health");
    bar.setAttribute("aria-valuetext", `${formatResource(free)} livre; ${formatResource(pending)} pendente`);
  }
  const overlife = document.getElementById("health-overlife");
  overlife.style.width = `${player.maxHealth > 0 ? (player.overlife || 0) / player.maxHealth * 100 : 0}%`;
  showExperience();
}

function showExperience() {
  const amount = Math.max(0, Math.min(experiencePerLevel, player.xp));
  experienceDisplay.setAttribute("aria-valuemax", experiencePerLevel);
  experienceDisplay.setAttribute("aria-valuenow", amount);
  experienceDisplay.setAttribute("aria-valuetext", `Nível ${player.level}: ${Math.floor(amount)} de ${experiencePerLevel} XP`);
  experienceFill.style.transform = `scaleX(${amount / experiencePerLevel})`;
}

function updateCamera() {
  camera.left = Math.max(0, Math.min(world.width - view.width, player.x - view.width / 2));
  camera.top = Math.max(0, Math.min(world.height - view.height, player.y - view.height / 2));
}

function drawMinimap() {
  if (!floor || !player || !minimapCtx) return;
  const width = minimapCanvas.width, height = minimapCanvas.height;
  const scaleX = Math.min(width / columns, height / rows), scaleY = scaleX;
  const offsetX = (width - columns * scaleX) / 2, offsetY = (height - rows * scaleY) / 2;
  const stonePalette = ["#66564a", "#715f50", "#7b6653", "#5a4c43", "#876d57", "#6c594b"];
  function textureHash(col, row, salt = 0) {
    let value = (Math.imul(col + 1, 374761393) ^ Math.imul(row + 1, 668265263) ^
      Math.imul(depth, 362437) ^ (runSeed >>> 0) ^ salt) >>> 0;
    value = Math.imul(value ^ (value >>> 13), 1274126177) >>> 0;
    return (value ^ (value >>> 16)) >>> 0;
  }
  minimapCtx.setTransform(1, 0, 0, 1, 0, 0);
  minimapCtx.imageSmoothingEnabled = false;
  minimapCtx.clearRect(0, 0, width, height);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const id = row * columns + col;
      if (!floor.tiles[id]) continue;
      const x = Math.floor(offsetX + col * scaleX), y = Math.floor(offsetY + row * scaleY);
      const nextX = Math.ceil(offsetX + (col + 1) * scaleX), nextY = Math.ceil(offsetY + (row + 1) * scaleY);
      const noise = textureHash(col, row);
      minimapCtx.fillStyle = stonePalette[noise % stonePalette.length];
      minimapCtx.fillRect(x, y, nextX - x, nextY - y);
      // Small, irregular marks break the checkerboard without drawing a grid.
      if (noise % 4 === 0) {
        minimapCtx.strokeStyle = "#aa897055";
        minimapCtx.lineWidth = .7;
        minimapCtx.beginPath();
        minimapCtx.moveTo(x + 1, y + 1 + noise % 2);
        minimapCtx.lineTo(x + Math.max(2, nextX - x - 1), y + Math.max(1, nextY - y - 2));
        minimapCtx.stroke();
      }
      if (noise % 7 === 0 && col + 1 < columns && row + 1 < rows &&
          floor.tiles[id + 1] && floor.tiles[id + columns] && floor.tiles[id + columns + 1]) {
        minimapCtx.fillStyle = "#332a2570";
        minimapCtx.beginPath();
        minimapCtx.moveTo(x + 1, y + 1);
        minimapCtx.lineTo(nextX + scaleX - 1, y + 1);
        minimapCtx.lineTo(nextX + scaleX - 1, nextY + scaleY - 1);
        minimapCtx.lineTo(x + 1, nextY + scaleY - 1);
        minimapCtx.closePath();
        minimapCtx.fill();
      }
      // Only the exposed edge receives a soft shadow; there is no outer map frame.
      minimapCtx.fillStyle = "#30262199";
      if (!floor.tiles[id - columns]) minimapCtx.fillRect(x, y, nextX - x, 1);
      if (!floor.tiles[id - 1]) minimapCtx.fillRect(x, y, 1, nextY - y);
      if (!floor.tiles[id + 1]) minimapCtx.fillRect(nextX - 1, y, 1, nextY - y);
      if (!floor.tiles[id + columns]) minimapCtx.fillRect(x, nextY - 1, nextX - x, 1);
    }
  }
  const stairs = floor.stairs;
  const holeX = offsetX + (stairs.left + stairs.right) / 2 / tileSize * scaleX;
  const holeY = offsetY + (stairs.top + stairs.bottom) / 2 / tileSize * scaleY;
  const holeRadius = Math.max(2.6, Math.min(scaleX, scaleY) * 1.05);
  minimapCtx.fillStyle = "#100c0cff";
  minimapCtx.strokeStyle = "#b68a55";
  minimapCtx.lineWidth = 1.1;
  minimapCtx.beginPath();
  for (let index = 0; index < 10; index++) {
    const angle = index / 10 * Math.PI * 2;
    const jitter = 1 + ((textureHash(index, depth, 17) % 19) - 9) / 100;
    const x = holeX + Math.cos(angle) * holeRadius * jitter;
    const y = holeY + Math.sin(angle) * holeRadius * jitter;
    if (!index) minimapCtx.moveTo(x, y); else minimapCtx.lineTo(x, y);
  }
  minimapCtx.closePath();
  minimapCtx.fill();
  minimapCtx.stroke();
  minimapCtx.fillStyle = "#fff5d4";
  minimapCtx.strokeStyle = "#3a2b21";
  minimapCtx.lineWidth = 1.5;
  minimapCtx.beginPath();
  minimapCtx.arc(offsetX + player.x / tileSize * scaleX, offsetY + player.y / tileSize * scaleY,
    Math.max(3, scaleX * .8), 0, Math.PI * 2);
  minimapCtx.fill();
  minimapCtx.stroke();
}

function showCharacterSheet() {
  for (const field of inventory.querySelectorAll("[data-stat]")) {
    const value = resistanceKeys.includes(field.dataset.stat) ? effectiveResistance(player, field.dataset.stat) : player[field.dataset.stat];
    field.textContent = field.dataset.stat === "energy" ? formatResource(player.maxEnergy)
      : field.dataset.stat === "xp" ? `${formatResource(player.xp)}/${experiencePerLevel}`
      : typeof value === "number" ? formatResource(value) : value;
  }
  showInventorySpells();
  drawInventoryFigure();
}

function showInventorySpells() {
  const spells = document.getElementById("inventory-spells");
  spells.hidden = player.spells.length === 0;
  spells.replaceChildren(...player.spells.map(name => {
    const skill = abilityCatalog.find(skill => skill.name === name);
    const entry = document.createElement("li");
    const icon = document.createElement("img");
    entry.title = inventoryText.skill(skill);
    entry.setAttribute("aria-label", entry.title);
    icon.className = "inventory-spell-icon";
    icon.src = `assets/abilities/${skill.id}.webp`;
    icon.alt = "";
    icon.setAttribute("aria-hidden", "true");
    icon.setAttribute("width", "20");icon.setAttribute("height", "20");
    entry.append(icon);
    return entry;
  }));
  document.getElementById("no-spells").hidden = player.spells.length > 0;
}

gameLanguage.subscribe(() => {
  if (game.hidden || !player) return;
  specializationHud.update(player, gameTime);
  inventoryFigure.setAttribute("aria-label", creationText.text("appearance", {
    race: creationText.origin("race", player.race, raceDefinitions[player.race]).name,
    class: creationText.origin("class", player.characterClass, classDefinitions[player.characterClass]).name
  }));
  if (inventory.open) showInventorySpells();
});

function snapshotRankingRun(result) {
  const title=activeTitle(player.titleId);
  const fields=Object.keys(rankingStatLabels);
  const stats=Object.fromEntries(fields.map(key=>[key,Math.floor(resistanceKeys.includes(key)?effectiveResistance(player,key):player[key]||0)]));
  const equipment=Object.keys(rankingSlotLabels).flatMap(slot=>{
    const item=inventoryView.getEquipped(slot);if(!item)return [];
    const rules=itemDropRulesByCategory[item.category],details=[];
    const rangeText=range=>`${Math.floor(range.min)}–${Math.floor(range.max)}`;
    if(item.damage)details.push(`Dano ${rangeText(item.damage)}`);
    for(const extra of [...(item.baseStat?[item.baseStat]:[]),...(item.extras||[])]){
      const definition=rules?.extraStats.find(stat=>stat.stat===extra.stat)||(rules?.baseStat?.stat===extra.stat?rules.baseStat:null);
      const label=definition?.label||rankingStatLabels[extra.stat]||extra.stat;
      details.push(extra.damage?`${label} ${rangeText(extra.damage)}`:`${label} ${extra.value>=0?"+":""}${Math.floor(extra.value)}`);
    }
    const granted=abilityCatalog.find(skill=>skill.id===item.grantedAbility);
    if(granted)details.push(`Habilidade: ${granted.name}`);
    return [{slot,name:item.name,level:item.level??1,rarity:itemRarityRules.find(r=>r.id===(item.rarity||"normal"))?.name||"Normal",details}];
  });
  const equipped=abilities.inspect();
  return {id:runStats.rankingId,endedAt:new Date().toISOString(),race:{id:player.race,name:raceDefinitions[player.race].name},
    characterClass:{id:player.characterClass,name:classDefinitions[player.characterClass].name},
    title:title?{id:title.id,name:title.name}:null,level:player.level,seed:runSeed,rules:"score-100-10-1/balance-20261215",mastery:hasMastery(player),
    testMode:player.skillTestMode===true,score:result,stats,equipment,
    skills:equipped.slots.map(id=>{const skill=abilityCatalog.find(skill=>skill.id===id);return skill?{id:skill.id,name:skill.name,fixed:equipped.fixedSlots.includes(id)}:null;})};
}

function finishRun() {
  specializationHud.hide();
  characterLoading.stop();
  const result = runStats.result ??= Object.freeze(calculateRunScore());
  runStats.rankingResult ??= personalRanking.record(snapshotRankingRun(result));
  rankingView.showResult(runStats.rankingResult,runStats.rankingId);
  runStats.titleReward ??= titleProgress.completeRun(result);
  titleView.showReward(runStats.titleReward);
  player.finished = true;
  simulationDebtMs = 0;
  scheduleBackgroundTick();
  levelUpPending = 0;
  resetLevelUpChoice();
  if (levelUpDialog.open) levelUpDialog.close();
  clearPlayerOrder();
  clearSwings();
  inventoryButton.disabled = true;
  abilities.clearFloor();
  abilities.cancel();
  if (inventory.open) inventory.close();
  end.hidden = false;
  endScreen.show(result, player);
  reset.focus();
}

inventory.addEventListener("close", () => {
  inventoryButton.setAttribute("aria-expanded", "false");
  if (!inventory.open && !game.hidden && !player.finished) canvas.focus();
});

function toggleInventory() {
  specializationHud.hide();
  if (game.hidden || player.finished || !gameHasFocus() || levelUpDialog.open) return;
  // Inventory captures new input while the existing world action keeps running.
  abilities.cancel();
  if (inventory.open) inventory.close();
  else {
    showCharacterSheet();
    inventory.show();
    inventoryButton.setAttribute("aria-expanded", "true");
  }
}
inventoryButton.addEventListener("click", toggleInventory);

document.addEventListener("pointerdown", event => {
  ignoreWorldClick = false;
  if (inventory.open && event.isPrimary && event.button === 0 && !inventory.contains(event.target) &&
      !inventoryView.containsOverlayTarget(event.target) &&
      !inventoryButton.contains(event.target)) {
    ignoreWorldClick = event.target === canvas;
    inventory.close();
  }
});

const sellDropzone = document.getElementById("sell-dropzone");
sellDropzone.addEventListener("dragover", event => event.preventDefault());
sellDropzone.addEventListener("drop", event => event.preventDefault());

window.addEventListener("keydown", event => {
  if (!gameHasFocus() || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  if (!characterCreate.hidden && event.code === "Escape") {
    event.preventDefault();
    showMenu();
    return;
  }
  if (game.hidden || player.finished) return;
  if (event.code === "KeyI") {
    event.preventDefault();
    if (!event.repeat) toggleInventory();
    return;
  }
  const skillKey = /^(?:Digit|Numpad)([1-6])$/.exec(event.code);
  if (skillKey) {
    if (inventory.open || (skillKey[1] === "6" && player.characterClass !== "scholar")) return;
    event.preventDefault(); if (!event.repeat) abilities.activate(Number(skillKey[1]) - 1);
    return;
  }
  if (event.code === "Escape" && (abilities.isAiming() || abilities.isPicking())) {
    event.preventDefault(); abilities.cancel(); return;
  }
  if (event.code === "Escape" && inventory.open) {
    event.preventDefault();
    inventory.close();
    return;
  }
  if (event.code === "Escape") {
    event.preventDefault();
    clearPlayerOrder();
    clearSwings();
    return;
  }
});
window.addEventListener("blur", () => {
  gameWindowFocused = false;
  scheduleBackgroundTick();
});
window.addEventListener("focus", () => {
  gameWindowFocused = true;advanceGameClock(performance.now());
  scheduleBackgroundTick();scheduleRenderFrame();
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) gameWindowFocused = document.hasFocus?.() ?? gameWindowFocused;
  advanceGameClock(performance.now());
  scheduleBackgroundTick();scheduleRenderFrame();
});
function enterFloor(number) {
  abilities.clearFloor(); mousePoint = null; doubleUntil = 0;
  damageNumbers.length = 0;
  damageNumberSerial = 0;
  depth = number;
  runStats.maxDepth = Math.max(runStats.maxDepth, depth);
  floor = generateFloor(runSeed, number);
  Object.assign(player, floor.spawn);
  player.flashUntil = 0;
  document.getElementById("floor-number").textContent = String(depth).padStart(2, "0");
  facing = 1;
  lastDirection = 0;
  idleStarted = null;
  clearPlayerOrder();
  clearSwings();
  stride = 0;
  updateCamera();
  drawMinimap();
}

const loadingScreen=document.getElementById("character-loading");
const loadingActions=document.getElementById("character-loading-actions");
const loadingError=document.getElementById("character-loading-error");
let loadingRequest=0, loadingPending=false, loadingFlameTimer;
let startRunPending=Promise.resolve();
function startRun(){
  if(loadingPending)return startRunPending;
  settleCharacterRolls();
  loadingPending=true;
  const request=++loadingRequest;
  stopGameClock();characterLoading.stop();
  const selection=characterSelection();
  const appearance=characterAppearance(selection.race.value,selection.characterClass.value);
  const id=`${appearance.race}-${appearance.characterClass}`;
  characterCreate.hidden=true;menu.hidden=true;game.hidden=true;
  loadingScreen.hidden=false;loadingActions.hidden=true;loadingError.hidden=true;
  document.getElementById("loading-flame").hidden=true;
  document.getElementById("character-loading-title").focus();
  loadingFlameTimer=setTimeout(()=>{document.getElementById("loading-flame").hidden=false;},5000);
  startRunPending=Promise.all([personalRanking.ready,characterLoading.prepare(id),gameplayArt.prepareScene()]).then(()=>{
    if(request!==loadingRequest)return;
    clearTimeout(loadingFlameTimer);loadingScreen.hidden=true;loadingPending=false;
    beginPreparedRun();characterLoading.start();
  }).catch(()=>{
    if(request!==loadingRequest)return;
    clearTimeout(loadingFlameTimer);loadingPending=false;characterLoading.stop();
    loadingError.hidden=false;loadingActions.hidden=false;
    document.getElementById("character-loading-retry").focus();
  });
  return startRunPending;
}
document.getElementById("character-loading-retry").addEventListener("click",startRun);
document.getElementById("character-loading-back").addEventListener("click",()=>{
  loadingRequest++;loadingPending=false;clearTimeout(loadingFlameTimer);characterLoading.stop();
  loadingScreen.hidden=true;characterCreate.hidden=false;
});
function beginPreparedRun() {
  stopGameClock();
  titleView.hideTooltip();
  levelUpPending = 0;
  runStats.maxDepth = 1;
  runStats.defeated = 0;
  runStats.enemyPoints = 0;
  runStats.result = null;
  runStats.titleReward = null;
  runStats.rankingResult = null;
  runStats.rankingId = newRankingRunId();
  resetLevelUpChoice();
  if (levelUpDialog.open) levelUpDialog.close();
  abilities.reset();
  characterCreate.hidden = true;
  game.hidden = false;
  runSeed = crypto.getRandomValues(new Uint32Array(1))[0];
  experienceRandomState = (runSeed ^ 0x58502031) >>> 0;
  const { race, characterClass } = characterSelection();
  const titleId = titleProgress.getProfile().selectedTitle;
  player = {
    race: race.value, characterClass: characterClass.value,
    titleId,
    ...initialCharacterStats(race.value, characterClass.value, titleId),
    equipmentBonuses: emptyEquipmentBonuses(), resourceDebt: [], overlife: 0, snowReadyAt: 3000, overload: 0,
    skillTestMode: !!document.getElementById("skill-test-mode").checked,
    finished: false, combatUntil: 0, level: 1, xp: 0, manaPearls: 0,
    spells: initialFixedAbilities(race.value, characterClass.value)
      .map(id => abilityCatalog.find(skill => skill.id === id).name)
  };
  inventoryView.setExtraAccessory(player.race === "goblin");
  inventoryView.reset();
  gameTime = 0;
  basicAttackReadyAt = 0;
  regenerationElapsedMs = 0;
  abilities.reset();
  clearPlayerOrder();
  inventoryButton.disabled = false;
  inventoryButton.setAttribute("aria-expanded", "false");
  gameFeedback.hidden = true;
  ignoreWorldClick = false;
  enterFloor(1);
  showHealth();
  end.hidden = true;
  canvas.focus();
  scheduleRenderFrame();scheduleBackgroundTick();
}

function showMenu() {
  specializationHud.hide();
  end.hidden = true;
  finishDraw(false);
  loadingRequest++;loadingPending=false;clearTimeout(loadingFlameTimer);
  loadingScreen.hidden=true;characterLoading.stop();
  stopGameClock();
  titleView.hideTooltip();
  abilities.cancel();
  levelUpPending = 0;
  resetLevelUpChoice();
  if (levelUpDialog.open) levelUpDialog.close();
  clearPlayerOrder();
  clearSwings();
  if (inventory.open) inventory.close();
  game.hidden = true;
  characterCreate.hidden = true;
  menu.hidden = false;
  play.focus();
}

play.addEventListener("click", () => {
  document.getElementById("skill-test-mode").checked=false;
  drawHero(false);
  menu.hidden = true;
  characterCreate.hidden = false;
});
heroDie.addEventListener("click", () => drawHero(true));
characterCreate.addEventListener("change", updateCharacter);
for (const type of ["race", "class"]) {
  document.getElementById(`${type}-previous`).addEventListener("click", () => changeCharacterOption(type, -1));
  document.getElementById(`${type}-next`).addEventListener("click", () => changeCharacterOption(type, 1));
  document.getElementById(`${type}-random`).addEventListener("click", () => rollCharacter(type));
  for (const [suffix] of selectorPositions) {
    const button = document.getElementById(`${type}-${suffix}`);
    button.addEventListener("click", () => {
      setCharacterOption(type, Number(button.dataset.optionIndex));
      updateCharacter();
    });
  }
}
document.getElementById("back-character").addEventListener("click", showMenu);
document.getElementById("start").addEventListener("click", startRun);
reset.addEventListener("click", startRun);
document.getElementById("back-menu").addEventListener("click", showMenu);
document.getElementById("help").addEventListener("click", () => instructionsView.open());
