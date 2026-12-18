"use strict";

// Gameplay identity is independent of the available artwork.
const originStats = ["strength", "power", "stamina", "willpower", "armor"];
function originDefinition(name, values, description, extra = {}) {
  return { name, values: Object.fromEntries(originStats.map((key, i) => [key, values[i]])),
    description, ...extra };
}
const raceDefinitions = {
  human: originDefinition("Humano", [10,10,10,10,10], "Sem bônus ou penalidades raciais."),
  draconic: originDefinition("Dragão", [11,14,8,8,7], "Destrutivo, porém um pouco frágil. Começa com Sopro de Fogo.", {fixedAbility:"fire"}),
  skeleton: originDefinition("Esqueleto", [10,9,9,13,8], "Cada 1% de Vida perdida reduz o custo das habilidades em 1%, até 99%. Mínimo de 1 Energia.", {resists:[-15,0,20,0]}),
  vampire: originDefinition("Vampiro", [10,10,10,9,5], "Regenera Vida 50% mais rápido, podendo ultrapassar o limite de regeneração.", {healthRegenerationMultiplier:1.5}),
  goblin: originDefinition("Goblin", [10,9,9,10,7], "Ganancioso e frágil. Pode equipar um anel ou colar adicional."),
  ghost: originDefinition("Fantasma", [9,9,10,10,6], "Vida vira Energia. Dano e habilidades a consomem. Morre ao zerá-la. −20 em todas as resistências.", {resists:[-20,-20,-20,-20]}),
  demon: originDefinition("Demônio", [10,10,9,9,7], "Seus ataques básicos causam dano de fogo adicional baseado na soma de Força e Poder.", {resists:[30,-25,0,0]}),
  robot: originDefinition("Robô", [11,8,10,8,11], "Acumula sobrecarga ao atacar. A cada terceiro acerto básico, descarrega essa energia no inimigo como dano elétrico adicional.", {resists:[-20,0,0,25]}),
  anomaly: originDefinition("Anomalia", [10,10,10,10,8], "Um ser caótico cujos ataques básicos convertem todo o dano em físico ou qualquer elemento, aleatoriamente."),
  snowman: originDefinition("Boneco de Neve", [8,10,11,9,8], "Possui uma camada de gelo igual a 10% da Vida máxima, recomposta após 3s com Vida cheia. Começa com Prisão de Gelo.", {fixedAbility:"ice",resists:[-30,30,0,0]})
};
const classDefinitions = {
  adventurer: originDefinition("Aventureiro", [11,11,11,11,11], "Versátil, começa preparado para qualquer estilo de combate."),
  guardian: originDefinition("Guardião", [9,9,13,7,16], "Uma muralha preparada para suportar combates prolongados."),
  berserker: originDefinition("Berserker", [12,12,8,8,7], "Quanto mais perto da morte, mais dano causa, até 50% adicional."),
  healer: originDefinition("Curandeiro", [9,11,10,11,6], "Recebe o dobro da cura de habilidades. Começa com Cura.", {fixedAbility:"heal"}),
  blacksmith: originDefinition("Ferreiro", [10,10,9,10,8], "Sacrifica equipamentos para ressortear um atributo extra de outro item."),
  scholar: originDefinition("Estudioso", [9,10,9,12,7], "Pode equipar uma sexta habilidade."),
  monk: originDefinition("Monge", [9,9,12,8,6], "Adia dano por até 4s. Recuperação elimina primeiro o dano pendente."),
  accumulator: originDefinition("Acumulador", [8,11,9,10,7], "Cada repetição nos equipamentos concede +20% de potência ou −20% de recarga à habilidade, conforme a categoria."),
  elementalist: originDefinition("Elementalista", [9,11,10,10,5], "Dobra as resistências elementais dos equipamentos. Suas resistências elementais nunca ficam negativas."),
  alchemist: originDefinition("Alquimista", [6,12,10,10,8], "Ataques básicos aplicam veneno acumulável em até 3 níveis. Começa com Frasco Venenoso.", {fixedAbility:"poison",resists:[0,0,30,0]})
};
const resistanceKeys = ["fireResistance","iceResistance","poisonResistance","lightningResistance"];
const utilityAbilities = new Set(["hook","iron","decoy","weakness","mind"]);

// The Robot's overload counter is a separate racial passive.
const specializationByAttribute = Object.freeze({
  strength: "momentum",
  stamina: "vitality",
  willpower: "overcharge",
  power: "mastery"
});
const specializationAttributes = Object.freeze(Object.keys(specializationByAttribute));

function specializationFor(attributes) {
  const highest = Math.max(...specializationAttributes.map(key => attributes[key]));
  const leaders = specializationAttributes.filter(key => attributes[key] === highest);
  return leaders.length === 1 ? specializationByAttribute[leaders[0]] : null;
}

// Take the initial values after the title, before any gear or temporary effects.
// Replace the snapshot on each point so a copied hero cannot mutate its source.
function setIntrinsicAttributes(hero, attributes = hero) {
  hero.intrinsicAttributes = Object.freeze(Object.fromEntries(
    specializationAttributes.map(key => [key, attributes[key]])
  ));
  const next = specializationFor(hero.intrinsicAttributes);
  if (hero.specialization !== next) hero.momentum = null;
  hero.specialization = next;
}

const momentumRules = Object.freeze({ maxLevel: 3, bonusPerLevel: .1, durationMs: 5000 });

function momentumLevel(hero, now) {
  return hero.specialization === specializationByAttribute.strength && hero.momentum?.until > now
    ? hero.momentum.level : 0;
}

function registerMomentumHit(hero, now) {
  if (hero.specialization !== specializationByAttribute.strength) return;
  hero.momentum = {
    level: Math.min(momentumRules.maxLevel, momentumLevel(hero, now) + 1),
    until: now + momentumRules.durationMs
  };
}

// Apply once to total Vigor or Will, including titles and gear. Flat bonuses are separate.
function heroResourceCapacity(attribute = 0) {
  const points = Math.max(0, attribute);
  return 10 * Math.min(points, 10) + 5 * Math.max(0, points - 10);
}
const heroHealthFromStamina = heroResourceCapacity;
const heroEnergyFromWillpower = heroResourceCapacity;

function livingResource(actor) { return actor?.race === "ghost" ? "energy" : "health"; }
function actorAlive(actor) { return !!actor && !actor.finished && actor[livingResource(actor)] > 0; }
function committedResource(actor, resource = livingResource(actor)) {
  return (actor?.resourceDebt || []).filter(part => part.resource === resource).reduce((sum, part) => sum + part.amount, 0);
}
function freeResource(actor, resource = livingResource(actor)) {
  return Math.max(0, (actor?.[resource] || 0) - committedResource(actor, resource));
}
// Current total includes the green portion. Healing first cancels the oldest
// debt, turning it back into free resource, without increasing that total.
function removeResourceDebt(actor, resource, amount) {
  if (!actor.resourceDebt) return 0;
  let removed = 0;
  for (const part of actor.resourceDebt || []) {
    if (part.resource !== resource) continue;
    const take = Math.min(part.amount, amount - removed);
    part.amount -= take; removed += take;
    if (removed >= amount) break;
  }
  actor.resourceDebt = (actor.resourceDebt || []).filter(part => part.amount > 1e-9);
  return removed;
}
function recoverResource(actor, resource, amount) {
  if (!actorAlive(actor) || amount <= 0 || (resource === "health" && actor.race === "ghost")) return 0;
  const maximum = resource === "health" ? actor.maxHealth : actor.maxEnergy;
  if (!Number.isFinite(maximum) || maximum <= 0) return 0;
  const wasFull = freeResource(actor,resource) >= maximum;
  const canceled = removeResourceDebt(actor, resource, amount);
  const restored = Math.min(Math.max(0, maximum - actor[resource]), amount - canceled);
  actor[resource] += restored;
  if (actor.race === "snowman" && resource === "health" && !wasFull && freeResource(actor,resource) >= maximum) actor.snowReadyAt = (actor.passiveTime || 0) + 3000;
  return canceled + restored;
}
function commitResource(actor, resource, amount, time) {
  const available = freeResource(actor, resource);
  const delayed = Math.min(amount, available), immediate = amount - delayed;
  actor.resourceDebt ||= [];
  if (delayed > 0) actor.resourceDebt.push({resource, amount:delayed, until:time + 4000, last:time});
  if (immediate > 0) {
    const consumed = Math.min(actor[resource], immediate);
    removeResourceDebt(actor, resource, consumed);
    actor[resource] = Math.max(0, actor[resource] - consumed);
  }
}
function receiveCharacterDamage(actor, damage, time) {
  if (!actorAlive(actor) || !Number.isFinite(damage) || damage <= 0) return 0;
  actor.passiveTime = time;
  actor.snowReadyAt = time + 3000;
  const blocked = Math.min(actor.overlife || 0, damage);
  actor.overlife = Math.max(0, (actor.overlife || 0) - blocked);
  const remaining = damage - blocked, resource = livingResource(actor);
  if (actor.characterClass === "monk") commitResource(actor, resource, remaining, time);
  else actor[resource] = Math.max(0, actor[resource] - remaining);
  return damage;
}
function canSpendEnergy(actor, cost) {
  return actorAlive(actor) && freeResource(actor, "energy") - cost >= (actor.race === "ghost" ? 1 : 0);
}
function spendEnergy(actor, cost, time) {
  if (!canSpendEnergy(actor, cost)) return false;
  if (actor.race === "ghost" && actor.characterClass === "monk") commitResource(actor, "energy", cost, time);
  else actor.energy -= cost;
  return true;
}
function clampCharacterResources(actor) {
  for (const resource of ["health","energy"]) {
    const max = actor[resource === "health" ? "maxHealth" : "maxEnergy"];
    actor[resource] = Math.max(0, Math.min(actor[resource], max));
    removeResourceDebt(actor, resource, Math.max(0, committedResource(actor, resource) - actor[resource]));
  }
  actor.overlife = Math.min(actor.overlife || 0, actor.race === "snowman" ? actor.maxHealth * .1 : 0);
}
function tickCharacterPassives(actor, time) {
  if (actor.momentum && time >= actor.momentum.until) actor.momentum = null;
  if (!actorAlive(actor)) return;
  actor.passiveTime = time;
  for (const part of actor.resourceDebt || []) {
    const at = Math.min(time, part.until);
    if (at <= part.last) continue;
    const loss = part.amount * (at - part.last) / (part.until - part.last);
    actor[part.resource] = Math.max(0, actor[part.resource] - loss);
    part.amount -= loss; part.last = at;
    if (actor[part.resource] < 1e-9) actor[part.resource] = 0;
  }
  actor.resourceDebt = (actor.resourceDebt || []).filter(part => part.amount > 1e-9);
  if (actor.race === "robot" && actor.overloadNextDecay != null) {
    while (actor.overload > 0 && time >= actor.overloadNextDecay) { actor.overload--; actor.overloadNextDecay += 1000; }
  }
  if (actor.race === "snowman") {
    const full = actor.health >= actor.maxHealth && committedResource(actor, "health") < 1e-9;
    if (!full) actor.snowReadyAt = time + 3000;
    else if (time >= (actor.snowReadyAt ?? 3000)) actor.overlife = actor.maxHealth * .1;
  }
}
function abilityDuplicates(actor, skill, items) {
  if (actor?.characterClass !== "accumulator") return 0;
  return Math.max(0, items.filter(item => item.grantedAbility === skill.id).length - 1);
}
function abilityPotency(actor, skill, items = []) {
  return utilityAbilities.has(skill.id) ? 1 : 1 + .2 * abilityDuplicates(actor, skill, items);
}
// Apply once after Overcharge. Only actual Life lost counts, never pending Monk damage.
function abilityEnergyCost(actor, cost) {
  if (actor?.race !== "skeleton" || !(actor.maxHealth > 0) || !Number.isFinite(actor.health)) return cost;
  const fraction = Math.max(.01, Math.min(1, actor.health / actor.maxHealth));
  return Math.max(1, cost * fraction);
}
function abilityCooldown(actor, skill, items = []) {
  const duplicates = utilityAbilities.has(skill.id) ? abilityDuplicates(actor, skill, items) : 0;
  return Math.max(.5, skill.cooldown * 100 / (100 + Math.max(0, (actor.willpower || 0) - 10)) *
    Math.max(0, 1 - .2 * duplicates));
}
function effectiveResistance(actor, key, characterClass = actor?.characterClass) {
  return Math.max(characterClass === "elementalist" ? 0 : -Infinity, Math.min(75, actor[key] || 0));
}
