"use strict";

function freezeTitleData(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.values(value).forEach(freezeTitleData);
    Object.freeze(value);
  }
  return value;
}

const titleScoreBands = freezeTitleData([
  { id: "initial", minScore: 0, maxScore: 500 },
  { id: "initial-family", minScore: 501, maxScore: 1000 },
  { id: "intermediate", minScore: 1001, maxScore: 3000 },
  { id: "advanced", minScore: 3001, maxScore: null }
]);

// Description contains effects only. Score requirements stay in unlock metadata,
// separate from the title selection interface.
const titleCatalog = freezeTitleData([
  { id: "quebra-ossos", name: "Quebra-ossos", group: "initial-family", description: "+30% de dano contra a família Esqueleto.", effects: { familyDamage: { skeleton: .3 } } },
  { id: "caca-ratos", name: "Caça-ratos", group: "initial-family", description: "+30% de dano contra a família Rato.", effects: { familyDamage: { rat: .3 } } },
  { id: "racha-cascos", name: "Racha-cascos", group: "initial-family", description: "+30% de dano contra a família Carapaça.", effects: { familyDamage: { beetle: .3 } } },
  { id: "dissolve-gosmas", name: "Dissolve-gosmas", group: "initial-family", description: "+30% de dano contra a família Gosma.", effects: { familyDamage: { slime: .3 } } },
  { id: "exorcista", name: "Exorcista", group: "initial-family", description: "+30% de dano contra a família Armadura Assombrada.", effects: { familyDamage: { armor: .3 } } },
  { id: "braco-forte", name: "Braço forte", group: "initial", description: "+1 Força.", effects: { stats: { strength: 1 } } },
  { id: "tenaz", name: "Tenaz", group: "initial", description: "+1 Vigor.", effects: { stats: { stamina: 1 } } },
  { id: "resoluto", name: "Resoluto", group: "initial", description: "+1 Vontade.", effects: { stats: { willpower: 1 } } },
  { id: "erudito", name: "Erudito", group: "initial", description: "+1 Poder.", effects: { stats: { power: 1 } } },
  { id: "reforcado", name: "Reforçado", group: "initial", description: "+2 Armadura.", effects: { stats: { armor: 2 } } },

  { id: "piromante", name: "Piromante", group: "intermediate", description: "+20% de dano de fogo.", effects: { elementDamage: { fire: .2 } } },
  { id: "glacial", name: "Glacial", group: "intermediate", description: "+20% de dano de gelo.", effects: { elementDamage: { ice: .2 } } },
  { id: "toxicologista", name: "Toxicologista", group: "intermediate", description: "+20% de dano de veneno.", effects: { elementDamage: { poison: .2 } } },
  { id: "condutor", name: "Condutor", group: "intermediate", description: "+20% de dano elétrico.", effects: { elementDamage: { lightning: .2 } } },
  { id: "resistente", name: "Resistente", group: "intermediate", description: "+20 Vida máxima.", effects: { stats: { maxHealth: 20 } } },
  { id: "canalizador", name: "Canalizador", group: "intermediate", description: "+20 Energia máxima.", effects: { stats: { maxEnergy: 20 } } },
  { id: "guarda-brasas", name: "Guarda-brasas", group: "intermediate", description: "+15 de resistência a fogo.", effects: { stats: { fireResistance: 15 } } },
  { id: "sangue-frio", name: "Sangue-frio", group: "intermediate", description: "+15 de resistência a gelo.", effects: { stats: { iceResistance: 15 } } },
  { id: "antidoto", name: "Antídoto", group: "intermediate", description: "+15 de resistência a veneno.", effects: { stats: { poisonResistance: 15 } } },
  { id: "isolante", name: "Isolante", group: "intermediate", description: "+15 de resistência elétrica.", effects: { stats: { lightningResistance: 15 } } },

  { id: "berserker", name: "Berserker", group: "advanced", description: "+3 Força e −2 Armadura.", effects: { stats: { strength: 3, armor: -2 } } },
  { id: "arquimago", name: "Arquimago", group: "advanced", description: "+3 Poder e −2 Força.", effects: { stats: { power: 3, strength: -2 } } },
  { id: "colosso", name: "Colosso", group: "advanced", description: "+3 Vigor e −2 Vontade.", effects: { stats: { stamina: 3, willpower: -2 } } },
  { id: "oraculo", name: "Oráculo", group: "advanced", description: "+3 Vontade e −2 Vigor.", effects: { stats: { willpower: 3, stamina: -2 } } },
  { id: "bastiao", name: "Bastião", group: "advanced", description: "+5 Armadura e −2 Força.", effects: { stats: { armor: 5, strength: -2 } } },
  { id: "elemental", name: "Elemental", group: "advanced", description: "+10 nas resistências a fogo, gelo, veneno e elétrica.", effects: { stats: { fireResistance: 10, iceResistance: 10, poisonResistance: 10, lightningResistance: 10 } } },
  { id: "duelista", name: "Duelista", group: "advanced", description: "+15% de dano físico.", effects: { physicalDamage: .15 } },
  { id: "devastador", name: "Devastador", group: "advanced", description: "+10% em todo dano causado.", effects: { allDamage: .1 } },
  { id: "sobrevivente", name: "Sobrevivente", group: "advanced", description: "+2 Vigor e +2 Vontade; −2 Força e −2 Poder.", effects: { stats: { stamina: 2, willpower: 2, strength: -2, power: -2 } } },
  { id: "equilibrado", name: "Equilibrado", group: "advanced", description: "+1 Força, Vigor, Vontade e Poder.", effects: { stats: { strength: 1, stamina: 1, willpower: 1, power: 1 } } }
].map(title => ({ available: true, ...title,
  unlock: title.unlock ?? { kind: "score", ...titleScoreBands.find(band => band.id === title.group) } })));

const titleById = new Map(titleCatalog.map(title => [title.id, title]));
const getTitleDefinition = id => titleById.get(id) ?? null;
const activeTitle = id => {
  const title = getTitleDefinition(id);
  return title?.available ? title : null;
};

function titleBandForScore(score) {
  if (!Number.isSafeInteger(score) || score < 0) return null;
  return titleScoreBands.find(band => score >= band.minScore && (band.maxScore === null || score <= band.maxScore)) ?? null;
}

// Pure calculation: preview and a newly created hero can share this without
// mutating race/class definitions or reapplying bonuses during equipment swaps.
function statsWithTitle(stats, titleId) {
  const result = { ...stats }, modifiers = activeTitle(titleId)?.effects.stats ?? {};
  for (const [key, value] of Object.entries(modifiers)) {
    if (key !== "maxHealth" && key !== "maxEnergy") result[key] += value;
  }
  const healthChange = (modifiers.maxHealth ?? 0) +
    heroHealthFromStamina(result.stamina) - heroHealthFromStamina(stats.stamina);
  const energyChange = (modifiers.maxEnergy ?? 0) +
    heroEnergyFromWillpower(result.willpower) - heroEnergyFromWillpower(stats.willpower);
  result.maxHealth += healthChange; result.health += healthChange;
  result.maxEnergy += energyChange; result.energy += energyChange;
  return result;
}

// Bonuses multiply the damage remaining after Armor/resistance, once per
// component. A blocked hit stays blocked, and fractional damage is retained.
function titleDamage(hero, target, damage, { kind = "magic", element = null } = {}) {
  const effects = activeTitle(hero?.titleId)?.effects;
  if (!effects || damage <= 0) return damage;
  const bonus = (effects.allDamage ?? 0) + (effects.familyDamage?.[target?.family] ?? effects.familyDamage?.[target?.type] ?? 0) +
    (kind === "physical" ? effects.physicalDamage ?? 0 : 0) + (effects.elementDamage?.[element] ?? 0);
  return damage * (1 + bonus);
}

const titleProfileKey = "chaos-crawl.profile";
const titleProfileVersion = 1;

function defaultTitleStorage() {
  try { return globalThis.localStorage ?? null; } catch { return null; }
}

function titleUnlockRandom() {
  const value = new Uint32Array(1);
  globalThis.crypto.getRandomValues(value);
  return value[0] / 4294967296;
}

function createTitleProgress({ storage = defaultTitleStorage(), random = titleUnlockRandom } = {}) {
  const empty = () => ({ version: titleProfileVersion, unlockedTitles: [], selectedTitle: null,
    unlockedRaces: [], unlockedClasses: [] });
  const ids = value => Array.isArray(value) ? [...new Set(value.filter(id =>
    typeof id === "string" && /^[a-z0-9][a-z0-9-]{0,79}$/.test(id)))] : [];
  function clean(value) {
    const profile = empty();
    profile.unlockedTitles = ids(value.unlockedTitles).filter(id => activeTitle(id));
    profile.selectedTitle = profile.unlockedTitles.includes(value.selectedTitle) ? value.selectedTitle : null;
    // Reserved for later race/class unlock rules; current origins are unchanged.
    profile.unlockedRaces = ids(value.unlockedRaces);
    profile.unlockedClasses = ids(value.unlockedClasses);
    return profile;
  }
  let profile = empty(), storageStatus = storage ? "ready" : "unavailable", readOnly = false;
  try {
    const raw = storage?.getItem(titleProfileKey);
    if (raw) {
      const data = JSON.parse(raw);
      if (data && typeof data === "object" && data.version === titleProfileVersion) profile = clean(data);
      else { readOnly = true; storageStatus = "unsupported-version"; }
    }
  } catch { storageStatus = "read-failed"; readOnly = true; }
  const completed = new WeakMap();
  function getProfile() {
    return freezeTitleData({ ...profile, unlockedTitles: [...profile.unlockedTitles],
      unlockedRaces: [...profile.unlockedRaces], unlockedClasses: [...profile.unlockedClasses] });
  }
  function selectTitle(id) {
    if (id !== null && !profile.unlockedTitles.includes(id)) return false;
    profile.selectedTitle = id;
    // Selection is saved only together with a completed run, never mid-run.
    return true;
  }
  function eligibleTitles(score) {
    const band = titleBandForScore(score);
    return band ? titleCatalog.filter(title => title.available && title.group === band.id &&
      !profile.unlockedTitles.includes(title.id)) : [];
  }
  function saveCompletedProfile() {
    if (!storage || readOnly) return false;
    try { storage.setItem(titleProfileKey, JSON.stringify(profile)); storageStatus = "saved"; return true; }
    catch { storageStatus = "write-failed"; return false; }
  }
  function completeRun(result) {
    if (!result || typeof result !== "object" || !titleBandForScore(result.total)) {
      return freezeTitleData({ status: "invalid-score", titleId: null, saved: false });
    }
    if (completed.has(result)) return completed.get(result);
    const band = titleBandForScore(result.total), eligible = eligibleTitles(result.total);
    let titleId = null;
    if (eligible.length) {
      const roll = random();
      if (!Number.isFinite(roll) || roll < 0 || roll >= 1) throw new RangeError("Invalid title draw");
      titleId = eligible[Math.floor(roll * eligible.length)].id;
      profile.unlockedTitles.push(titleId);
    }
    const receipt = freezeTitleData({ status: titleId ? "unlocked" : "exhausted", band: band.id,
      titleId, saved: saveCompletedProfile() });
    completed.set(result, receipt);
    return receipt;
  }
  return Object.freeze({ getProfile, selectTitle, eligibleTitles, completeRun,
    storageStatus: () => storageStatus,
    listTitles: () => titleCatalog.map(title => ({ ...title,
      unlocked: profile.unlockedTitles.includes(title.id), selected: profile.selectedTitle === title.id })) });
}
