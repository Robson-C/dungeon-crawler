"use strict";
const assert = require("node:assert/strict");
const {setup} = require("./catalogo-idiomas.cjs");

async function main() {
  const {run, inventory, elements} = await setup();
  inventory.close();
  run("stopGameClock(); characterLoading.stop()");
  const check = (expression, value) => assert.equal(run(expression), value, expression);
  const hp = n => n <= 10 ? n * 10 : 100 + 5 * (n - 10);
  for (const n of [0, 5, 9, 10, 11, 20, 40, 60, 80, 100, 150]) {
    check(`heroHealthFromStamina(${n})`, hp(n));
  }
  // Positive and negative title modifiers can cross the threshold in both directions.
  for (const [race, job, title] of [
    ["human","blacksmith","colosso"], ["human","adventurer","oraculo"],
    ["ghost","guardian","tenaz"], ["human","guardian","bastiao"],
    ["human","healer","tenaz"]
  ]) {
    const base = run(`initialCharacterStats("${race}","${job}")`);
    const mod = run(`activeTitle("${title}").effects.stats`);
    const p = run(`initialCharacterStats("${race}","${job}","${title}")`);
    const life = hp(base.stamina + (mod.stamina || 0)) + (mod.maxHealth || 0);
    assert.equal(p.armor, base.armor + (mod.armor || 0));
    assert.equal(p.maxHealth, race === "ghost" ? 0 : life);
    assert.equal(p.health, p.maxHealth);
    assert.equal(p.energy, hp(p.willpower) + (race === "ghost" ? life : 0));
  }
  // Level selection uses total Vigor. The first point reaches 10 and the next reaches 11.
  run('Object.assign(player,initialCharacterStats("human","blacksmith"),{race:"human",characterClass:"blacksmith",health:30});gainExperience(experiencePerLevel)');
  const armor = run("player.armor");
  for (const [max, current] of [[100,40],[105,45]]) {
    elements.get("level-up-stamina").dispatch("click");
    check("player.maxHealth", max); check("player.health", current); check("player.armor", armor);
  }
  run(`globalThis.worn = [];
    inventoryView.getEquippedItems=()=>worn;
    globalThis.testBoots={baseStat:{stat:"stamina",value:4},
      extras:[{stat:"maxHealth",value:17},{stat:"armor",value:3}]};`);
  for (const race of ["human","ghost"]) {
    run(`Object.assign(player,initialCharacterStats("${race}","berserker"),
      {race:"${race}",characterClass:"berserker",equipmentBonuses:emptyEquipmentBonuses()});
      player[livingResource(player)]=30;`);
    const baseArmor = run("player.armor");
    const cap = race === "ghost" ? "player.maxEnergy" : "player.maxHealth";
    const resource = "player[livingResource(player)]";
    const mana = race === "ghost" ? 80 : 0;
    check(cap, mana + 80);
    run("worn=[testBoots];refreshEquipmentBonuses();refreshEquipmentBonuses()");
    check(cap, mana + 127); check("player.armor", baseArmor + 3); check(resource, 30);
    run('grantHeroAttribute(player,"stamina");refreshEquipmentBonuses()');
    check(cap, mana + 132); check(resource, 35);
    run("worn=[];refreshEquipmentBonuses()");
    check(cap, mana + 90); check(resource, 35); check("player.armor", baseArmor);
    if (race === "ghost") {
      check("player.theoreticalMaxHealth", 90); check("player.maxHealth", 0); check("player.health", 0);
    }
  }
  run(`Object.assign(player,initialCharacterStats("ghost","monk"),{race:"ghost",characterClass:"monk",resourceDebt:[]});
    worn=[testBoots];refreshEquipmentBonuses();player.energy=player.maxEnergy;
    commitResource(player,"energy",player.energy-1,0);worn=[];refreshEquipmentBonuses()`);
  check("player.maxEnergy", 190); check("player.energy", 190);
  check("committedResource(player)", 190);
  run(`Object.assign(player,initialCharacterStats("snowman","healer"),{race:"snowman",characterClass:"healer",
    resourceDebt:[],overlife:0,snowReadyAt:3000});tickCharacterPassives(player,3000)`);
  check("player.overlife", 10.5);
  run("worn=[testBoots];refreshEquipmentBonuses();player.overlife=player.maxHealth*.1;worn=[];refreshEquipmentBonuses()");
  check("player.overlife", 10.5);
  check("Object.keys(enemyBaseAttributes).every(type=>[1,15,30,50].every(d=>{const e=enemyStatsAtLevel(type,d);return e.maxHealth===10*e.stamina && e.maxEnergy===10*e.willpower}))",true);
  console.log("PASS Vigor: thresholds, titles, gear, levels, Ghost, Monk, ice layer and enemy scaling");
}
main().catch(error=>{console.error(error);process.exitCode=1;});
