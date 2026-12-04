const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), cp = require("node:child_process");
const { setup } = require("./harness.cjs");
const near = (actual, expected, context = "") => assert(Math.abs(actual - expected) < 1e-8, `${context}: ${actual} != ${expected}`);

async function main() {
  const h = await setup();
  const { run, races, classes, elements, inventory, equipAbility, bag, equipment, drag } = h;
  const evidence = cp.execFileSync("git", ["rev-parse", "--git-path", "codex-evidence/berserker-sete-racas-20261130"], { encoding:"utf8" }).trim();
  fs.mkdirSync(evidence, { recursive:true });
  races.forEach(option => option.checked = option.value === "human");
  classes.forEach(option => option.checked = option.value === "berserker");
  run("updateCharacter();startRun()");
  let scalarCases = 0, combatCases = 0;
  for (const race of races) for (const max of [1, 90, 100, 347.5, 1000]) for (const fraction of [1, .9, .75, .5, .1, .01, 0, -1, 2]) {
    const health = max * fraction;
    near(run(`outgoingDamageMultiplier({race:${JSON.stringify(race.value)},characterClass:'berserker',health:${health},maxHealth:${max},energy:${health},maxEnergy:${max}})`),
      1 + Math.max(0, Math.min(.5, 1 - fraction)), `${race.value}/${fraction}`);
    scalarCases++;
  }
  for (const characterClass of classes.filter(option => option.value !== "berserker")) {
    near(run(`outgoingDamageMultiplier({characterClass:'${characterClass.value}',health:1,maxHealth:100})`), 1);
  }
  for (const value of ["null", "{}", "{characterClass:'berserker'}", "{characterClass:'berserker',health:1,maxHealth:0}",
    "{characterClass:'berserker',health:NaN,maxHealth:100}", "{characterClass:'berserker',health:1,maxHealth:Infinity}"]) {
    near(run(`outgoingDamageMultiplier(${value})`), 1);
  }
  const fresh = (health = 50) => {
    inventory.close();
    run(`abilities.reset();floor.tiles.fill(1);floor.enemies=[];floor.drops=[];clearSwings();clearPlayerOrder();
      gameTime=0;previous=null;regenerationElapsedMs=0;doubleUntil=0;player.titleId=null;
      Object.assign(player,{race:'human',characterClass:'berserker',x:160,y:160,health:${health},maxHealth:100,
        energy:1000,maxEnergy:1000,strength:20,power:20,stamina:0,willpower:0,armor:10,finished:false});
      player.equipmentBonuses.elementalDamage={};Math.random=()=>0;updateCamera();`);
  };
  const enemy = (extra = {}) => run(`floor.enemies=[{...enemySpawn,x:178,y:160,health:1000,maxHealth:1000,
    armor:30,fireResistance:50,iceResistance:50,poisonResistance:25,lightningResistance:25,state:'recovery',remaining:1000,...${JSON.stringify(extra)}}]`);
  const hp = () => run("floor.enemies[0].health");
  const cast = (id, point = {x:178,y:160}) => {
    equipAbility(id);
    // Equipment refreshes attributes; set the controlled combat fixture after it.
    run(`Object.assign(player,{strength:20,power:${['double','hook','circle','iron'].includes(id)?20:10}});abilities.assign(0,'${id}');abilities.activate(0)`);
    if (run("abilities.inspect().aiming")) assert(run(`abilities.confirm(${JSON.stringify(point)})`));
  };
  const hit = () => run("swing={direction:0,started:gameTime,checked:0,hit:false,x:160,y:160};checkSwordHit(gameTime+150)");

  // Real basic hit with the equipped sword, before Armor; titles multiply once afterwards.
  for (const health of [100, 75, 50, 10, .5]) {
    fresh(health);enemy();
    const weapon = run("inventoryView.getEquipped('weapon').damage.min");
    const strength = run("player.strength");
    hit();near(1000-hp(), (strength+weapon)*(1+Math.min(.5,1-health/100))*.5, "Basic attack");combatCases++;
    near(run("calculateDamage(20,{damage:{min:2,max:2}},30)"), 11, "Enemy/default attack unchanged");
  }
  fresh();enemy();
  const title = run("titleCatalog.find(t=>t.effects.allDamage>0).id");
  run(`player.titleId=${JSON.stringify(title)}`);
  const expected = run("titleDamage(player,floor.enemies[0],(player.strength+inventoryView.getEquipped('weapon').damage.min)*1.5*.5,{kind:'physical'})");
  hit();near(1000-hp(),expected,"Title stacks once");combatCases++;

  // Both Double hits read current Life. No class-fixed Double, energy and recast guards retained.
  fresh();enemy();cast("double");near(1000-hp(),15);near(run("player.energy"),988);
  run("player.health=100;gameTime=170;abilities.tick(.05)");near(1000-hp(),25);
  run("abilities.tick(.05);abilities.activate(0)");near(1000-hp(),25);near(run("player.energy"),988);combatCases++;
  fresh();enemy();cast("circle");near(1000-hp(),22.5);combatCases++;
  fresh();enemy({x:190});cast("hook",{x:230,y:160});run("gameTime=150;abilities.tick(.15)");near(1000-hp(),15);combatCases++;

  // Magic still bypasses Armor; resistance is applied after the class factor.
  fresh();enemy({armor:999999});cast("fire",{x:210,y:160});near(1000-hp(),11.25);combatCases++;
  fresh();enemy();cast("chain");near(1000-hp(),22.5);combatCases++;
  fresh();enemy({x:179});cast("aura");run("gameTime=500;abilities.tick(0)");near(1000-hp(),1.5);combatCases++;
  fresh(100);enemy();cast("ice");run("player.health=50;abilities.breakIce(floor.enemies[0])");near(1000-hp(),7.5);
  run("abilities.breakIce(floor.enemies[0])");near(1000-hp(),7.5);combatCases++;
  fresh();enemy({x:200});cast("poison",{x:200,y:160});
  run("gameTime=850;abilities.tick(.05)");near(1000-hp(),3.375);
  run("player.health=100;gameTime=1350;abilities.tick(.05)");near(1000-hp(),5.625);combatCases++;

  // The post-mitigation minimum must not receive a second multiplier.
  fresh(1);enemy({fireResistance:100});cast("fire",{x:210,y:160});near(1000-hp(),5.625);combatCases++;
  fresh(1);enemy({armor:999999});cast("double");near(1000-hp(),7.5);combatCases++;
  fresh(50);cast("iron");near(run("player.armor"),10,"Protection is separate from Armor");near(run("abilities.inspect().iron.reduction"),5,"Fury does not amplify protection");combatCases++;

  // Equip actual item instances to verify elemental components and changing maximum Life.
  fresh();
  inventory.show();
  const equip = (category, extras) => {
    const index = bag.findIndex(button => !button.children.length);assert(index>=0);
    assert(run(`inventoryView.addItem({...itemCatalog.find(item=>item.category==='${category}'),extras:${JSON.stringify(extras)}})`));
    drag(bag[index],equipment.find(button=>button.dataset.equipment===category));
  };
  equip("necklace",[{stat:"fireDamage",damage:{min:10,max:10}},{stat:"iceDamage",damage:{min:8,max:8}},
    {stat:"poisonDamage",damage:{min:6,max:6}},{stat:"lightningDamage",damage:{min:4,max:4}}]);
  run("player.health=player.maxHealth*.5");enemy();
  const components=JSON.parse(JSON.stringify(run("rollEquipmentElementalHits(floor.enemies[0])")));
  for(const [i,value] of [7.5,6,6.75,4.5].entries())near(components[i].damage,value,"Elemental component");combatCases+=4;
  const before=run("player.health"),oldMax=run("player.maxHealth");
  equip("armor",[{stat:"maxHealth",value:100}]);near(run("player.health"),before,"Equipping does not heal");
  assert.equal(run("player.maxHealth"),oldMax+100);
  near(run("outgoingDamageMultiplier(player)"),1+Math.min(.5,1-before/(oldMax+100)));combatCases++;
  const armorSlot=equipment.find(button=>button.dataset.equipment==="armor");
  drag(armorSlot,bag.find(button=>!button.children.length));near(run("player.maxHealth"),oldMax);
  near(run("outgoingDamageMultiplier(player)"),1+Math.min(.5,1-before/oldMax));inventory.close();combatCases++;

  // Hovered power updates as Life changes, keeps fractions internal and floors visible values.
  fresh(50);equipAbility("double");run("Object.assign(player,{health:50,maxHealth:100,strength:11.9,power:11.9});abilities.assign(0,'double')");
  const slot=elements.get("ability-slots").children[0];slot.dispatch("pointerenter");
  assert.equal(elements.get("ability-tooltip-power").textContent,"17 × 2");
  run("player.health=100;abilities.refresh()");assert.equal(elements.get("ability-tooltip-power").textContent,"11 × 2");
  run("player.health=25;abilities.refresh()");assert.equal(elements.get("ability-tooltip-power").textContent,"17 × 2");
  near(run("player.strength"),11.9);slot.dispatch("pointerleave");combatCases++;
  const result={result:"passed",scalarCases,combatCases,cases:"Live missing-Life ratio, seven races, base/elemental/physical/magic/ongoing/delayed hits before defenses, floors and fractions, titles, healing/max-Life equipment, unchanged support/cost/cooldown/default damage, reactive tooltips"};
  fs.writeFileSync(path.join(evidence,"passive-results.json"),JSON.stringify(result,null,2)+"\n");
  console.log(JSON.stringify(result,null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
