const assert = require("node:assert/strict");
const { setup, itemName } = require("./harness.cjs");

async function main() {
  const { run, inventory, bag, equipment, elements, drag, window, clickWorld, races, classes } = await setup();
  const bar = elements.get("ability-slots"), picker = elements.get("ability-picker");
  const choices = elements.get("ability-choices").children;
  const sell = elements.get("sell-dropzone");
  const skillIds = Array.from(run("abilityCatalog.map(skill=>skill.id)"));
  const slots = () => Array.from(run("abilities.inspect().slots"));
  const available = () => Array.from(run("abilities.inspect().equipmentSkills"));
  const target = category => equipment.find(button => button.dataset.equipment === category);
  function fresh() {
    inventory.close();
    run(`startRun();floor.tiles.fill(1);floor.enemies=[];floor.drops=[];
      Object.assign(player,{x:160,y:160,health:100,maxHealth:100,energy:100,maxEnergy:100,
        strength:20,power:20,stamina:0,willpower:0,finished:false});
      floor.stairs={left:800,right:832,top:400,bottom:432};updateCamera();`);
  }
  function add(id, category = "ring") {
    const index = bag.findIndex(button => !button.children.length);
    assert(index >= 0);
    run(`globalThis.generatedFixture=createItemInstance(itemCatalog.find(item=>item.category===${JSON.stringify(category)}),
      (()=>{const rolls=[${id ? "0," + ((skillIds.indexOf(id) + .5) / skillIds.length) : ".99"}];return ()=>rolls.shift();})());`);
    assert(run("inventoryView.addItem(generatedFixture)"));
    return bag[index];
  }
  function equip(id, category = "ring") {
    inventory.show();const source = add(id, category);drag(source, target(category));return source;
  }

  // Deterministic threshold and index coverage, without claiming a random sample is exactly 20%.
  const rolls = run(`(()=>{
    const before=JSON.stringify(itemCatalog),counts={};let combinations=0,enchanted=0;
    for(const template of itemCatalog)for(let index=0;index<abilityCatalog.length;index++){
      const sequence=[.199999999,(index+.5)/abilityCatalog.length];
      const item=createItemInstance(template,()=>sequence.shift());
      if(item.grantedAbility!==abilityCatalog[index].id)throw Error('Restricted item/skill pairing');
      if(item===template||item.damage&&item.damage===template.damage)throw Error('Shared item instance');
      combinations++;
    }
    for(let index=0;index<abilityCatalog.length*100;index++){
      const sequence=[(index+.5)/(abilityCatalog.length*100),((index%abilityCatalog.length)+.5)/abilityCatalog.length];
      const item=createItemInstance(itemCatalog[0],()=>sequence.shift());
      if(item.grantedAbility){enchanted++;counts[item.grantedAbility]=(counts[item.grantedAbility]||0)+1;}
    }
    for(const chance of [0,.199999999,.2,.999999999]){
      const sequence=[chance,0],item=createItemInstance(itemCatalog[0],()=>sequence.shift());
      if(Boolean(item.grantedAbility)!==(chance<.2))throw Error('Wrong 20% boundary');
    }
    if(JSON.stringify(itemCatalog)!==before)throw Error('Mutated catalog');
    return {combinations,enchanted,counts};
  })()`);
  assert.equal(rolls.combinations, run("itemCatalog.length*abilityCatalog.length"));assert.equal(rolls.enchanted, run("abilityCatalog.length*20"));
  assert.deepEqual(Object.values(rolls.counts), Array(run("abilityCatalog.length")).fill(20));

  // The full loot pipeline keeps the ability independent of category, rarity and stats.
  const independentRolls = run(`(()=>{
    let cases=0;
    for(let categoryIndex=0;categoryIndex<itemDropCategories.length;categoryIndex++)for(const epic of [false,true]){
      const category=itemDropCategories[categoryIndex],categoryRoll=(categoryIndex+.5)/itemDropCategories.length;
      let expectedStats=null,enchanted=0;const skills=new Set();
      for(let index=0;index<100;index++){
        const statsRolls=category==='weapon'
          ? [categoryRoll,.4,epic?.95:0,epic?.9:0,...(epic?[0,.5,.99]:[]),.5]
          : ['necklace','ring'].includes(category)
            ? [categoryRoll,.4,epic?.95:0,epic?.9:0,epic?.1:.9,...(epic?[.85,0,.5,.99]:[]),.5]
            : [categoryRoll,.4,epic?.95:0,epic?.9:0,...(epic?[0,.5,.99]:[]),.5];
        const chance=(index+.5)/100,queue=[...statsRolls,chance,...(chance<.2?[(index%abilityCatalog.length+.5)/abilityCatalog.length]:[])];
        const random=()=>{if(!queue.length)throw Error('Unexpected loot reroll');return queue.shift();};
        const item=createItemInstance(createDroppedItem(4,random),random);
        if(queue.length)throw Error('Skipped loot roll');
        if(item.grantedAbility){enchanted++;skills.add(item.grantedAbility);}
        const stats={...item};delete stats.grantedAbility;
        const serialized=JSON.stringify(stats);
        if(expectedStats===null)expectedStats=serialized;
        else if(serialized!==expectedStats)throw Error('Ability roll changed item stats');
        cases++;
      }
      if(enchanted!==20||skills.size!==abilityCatalog.length)throw Error('Ability chance depends on item stats');
    }
    return cases;
  })()`);
  assert.equal(independentRolls, 1200);

  fresh();assert.deepEqual(slots(), Array(5).fill(null));
  assert(choices.every(button => button.hidden && button.disabled));
  bar.children[0].dispatch("click");assert(picker.hidden);
  run("abilities.assign(0,'chain');abilities.activate(0)");
  assert.deepEqual(slots(), Array(5).fill(null));assert(!run("abilities.isAiming()"));
  inventory.show();const source = add("chain");
  assert.deepEqual(available(), [], "Backpack items cannot grant abilities");
  source.dispatch("pointerenter");
  assert.equal(elements.get("item-tooltip-ability-name").textContent, "Corrente Elétrica");
  assert.equal(elements.get("item-tooltip-ability-icon").src, "assets/abilities/chain.webp");
  assert(!elements.get("item-tooltip-ability").hidden);
  assert(elements.get("item-tooltip-stats").hidden, "An ability does not add fake item attributes");
  run("globalThis.enchantmentRandom=Math.random;Math.random=()=>{throw Error('Unexpected reroll')}");
  drag(source, target("ring"));assert.equal(slots()[0], "chain");
  assert.equal(run("inventoryView.getEquipped('ring')===generatedFixture"), true);
  drag(target("ring"), source);assert.deepEqual(available(), []);
  drag(source, bag[8]);drag(bag[8], target("ring"));
  assert.equal(slots()[0], "chain");
  run("Math.random=enchantmentRandom");
  assert.equal(choices.filter(button => !button.hidden).length, 1);
  run("abilities.assign(0,'fire')");assert.equal(slots()[0], "chain");

  // Six real equipment slots, five active slots, with an overflow skill available in the picker.
  fresh();
  for (let index = 0; index < equipment.filter(b=>b.dataset.equipment!=="accessory").length; index++) equip(skillIds[index], equipment[index].dataset.equipment);
  assert.equal(available().length, 6);assert.equal(slots().length, 5);
  assert.deepEqual(slots(), skillIds.slice(0, 5));
  inventory.close();bar.children[4].dispatch("click");assert(!picker.hidden);
  assert.deepEqual(choices.filter(button => !button.hidden).map(button => button.dataset.ability).sort(), skillIds.slice(0, 6).sort());
  choices.find(button => button.dataset.ability === "poison").dispatch("click");
  assert.equal(slots()[4], "poison");assert(picker.hidden);
  inventory.show();drag(target("head"), bag[2]);
  assert.equal(slots()[4], "poison", "Valid chosen slots retain their positions");
  assert(!slots().includes("double"));assert(slots().includes("fire"), "An overflow skill fills the freed slot");
  const weapon = target("weapon");weapon.dispatch("pointerenter");
  assert(elements.get("item-tooltip-stats").textContent.includes("Dano "));
  assert.equal(elements.get("item-tooltip-ability-name").textContent, "Gancho de Guerra");

  // All ten abilities remain legal in all six categories on an actual character.
  let equipmentPairings = 0;
  for (const category of equipment.filter(b=>b.dataset.equipment!=="accessory").map(button => button.dataset.equipment)) for (const id of skillIds) {
    fresh();equip(id, category);
    assert.deepEqual(available(), [id]);assert.equal(slots()[0], id);equipmentPairings++;
  }

  // Removing one of several sources retains the skill; removing the last clears it.
  fresh();equip("circle");inventory.close();window.dispatch("keydown", {code:"Digit1"});
  assert.equal(run("player.energy"), 82);assert.equal(run("abilities.inspect().cooldowns.get('circle')"), 4000);
  equip("circle", "necklace");assert.deepEqual(available(), ["circle"]);
  drag(target("ring"), sell);assert.equal(slots()[0], "circle");
  drag(target("necklace"), sell);assert.deepEqual(available(), []);assert.deepEqual(slots(), Array(5).fill(null));
  assert.equal(run("abilities.inspect().cooldowns.get('circle')"), 4000);
  equip("circle", "head");inventory.close();run("gameTime=3999.999;abilities.activate(0)");
  assert.equal(run("player.energy"), 82);assert.equal(elements.get("game-feedback").textContent, "Habilidade em recarga.");
  run("gameTime=4000;abilities.activate(0)");assert.equal(run("player.energy"), 64);
  assert.equal(run("abilities.inspect().cooldowns.get('circle')"), 8000);

  fresh();equip("fire", "boots");inventory.close();run("abilities.activate(0)");assert(run("abilities.isAiming()"));
  inventory.show();drag(target("boots"), sell);
  assert(!run("abilities.isAiming()"));assert.equal(run("abilities.confirm({x:210,y:150})"), false);
  assert.equal(run("player.energy"), 100);assert.equal(run("abilities.inspect().cooldowns.size"), 0);
  assert(bar.children.every(button => button.dataset.aiming === "false"));

  // Failed credit restores the equipment and its ability without disrupting the cooldown.
  fresh();equip("iron");inventory.close();run("abilities.activate(0)");
  inventory.show();run("player.manaPearls=Number.MAX_SAFE_INTEGER");drag(target("ring"), sell);
  assert.equal(run("inventoryView.getEquipped('ring').grantedAbility"), "iron");
  assert.equal(slots()[0], "iron");assert.equal(run("abilities.inspect().cooldowns.get('iron')"), 8000);
  run("player.manaPearls=0");drag(target("ring"), sell);
  assert.equal(itemName(target("ring")), "vazio");assert.deepEqual(available(), []);
  assert(run("abilities.inspect().iron"), "An already-cast effect lasts until its own expiry");
  run("gameTime=4000;abilities.tick(0)");assert.equal(run("abilities.inspect().iron"), null);

  // Fixed origins are independent sources, including when equipment duplicates them.
  races.forEach(option => option.checked = option.value === "draconic");
  classes.forEach(option => option.checked = option.value === "alchemist");
  fresh();assert.deepEqual(slots(), ["fire", "poison", null, null, null]);
  equip("fire");assert.equal(slots().filter(id => id === "fire").length, 1);
  run("abilities.assign(4,'fire')");assert.equal(slots()[4], "fire");
  drag(target("ring"), sell);assert.equal(slots()[0], "fire");assert.equal(slots()[1], "poison");
  assert.equal(slots()[4], null);assert.deepEqual(Array.from(run("player.spells")), ["Sopro de Fogo", "Frasco Venenoso"]);
  equip("decoy");inventory.close();run("abilities.activate(2);abilities.confirm({x:208,y:160})");
  const beforeFloor = JSON.stringify(slots());run("enterFloor(depth+1)");
  assert.equal(JSON.stringify(slots()), beforeFloor);assert.equal(run("abilities.inspect().cooldowns.get('decoy')"), 7000);
  run("finishRun()");elements.get("reset").dispatch("click");
  assert.deepEqual(slots(), ["fire", "poison", null, null, null]);assert.deepEqual(available(), []);
  assert.equal(run("abilities.inspect().cooldowns.size"), 0);
  assert.equal(run("inventoryView.getEquipped('weapon').grantedAbility"), undefined);
  assert(bag.every(button => itemName(button) === "vazio"));

  // The sheet lists every source, including abilities beyond the five active slots.
  fresh();
  const extraSkills = ["double", "hook", "circle", "iron", "chain", "aura"];
  equipment.filter(b=>b.dataset.equipment!=="accessory").forEach((button, index) => equip(extraSkills[index], button.dataset.equipment));
  const sheetSpells = elements.get("inventory-spells");
  const sheetNames = Array.from(run("player.spells"));
  assert.equal(sheetNames.length, 8);assert.equal(sheetSpells.children.length, 8);
  assert.equal(slots().length, 5);
  for (const [index, entry] of sheetSpells.children.entries()) {
    assert.equal(entry.textContent, "", "Names do not occupy the spell row");
    assert.equal(entry.title, sheetNames[index]);
    assert.equal(entry.getAttribute("aria-label"), sheetNames[index]);
    assert.equal(entry.children.length, 1);assert.equal(entry.children[0].tagName, "img");
    const id = run(`abilityCatalog.find(skill=>skill.name===${JSON.stringify(sheetNames[index])}).id`);
    assert.equal(entry.children[0].src, `assets/abilities/${id}.webp`);
  }
  assert.equal(elements.get("no-spells").hidden, true);
  drag(target("ring"), sell);
  assert.equal(sheetSpells.children.length, 7, "Selling a source refreshes the icons immediately");

  // A generated drop is rolled once; its exact instance survives pickup, movement and equipment.
  races.forEach(option => option.checked = option.value === "human");
  classes.forEach(option => option.checked = option.value === "adventurer");
  fresh();run(`globalThis.dropAbilityRandom=Math.random;globalThis.abilityRolls=[0,0,0,0,0,0,0,(abilityCatalog.findIndex(skill=>skill.id==='decoy')+.5)/abilityCatalog.length];globalThis.abilityRollCount=0;
    Math.random=()=>{abilityRollCount++;if(!abilityRolls.length)throw Error('Drop rerolled');return abilityRolls.shift();};
    floor.enemies=[{...enemySpawn,x:178,y:160,health:0}];dropEnemyItem(floor.enemies[0]);
    globalThis.rolledLoot=floor.drops[0].item;dropEnemyItem(floor.enemies[0]);gameTime=800;`);
  assert.equal(run("abilityRollCount"), 8);assert.equal(run("rolledLoot.grantedAbility"), "decoy");
  const drop = run("floor.drops[0]");clickWorld(drop.x, drop.y);
  for (let step = 0; step < 100 && run("floor.drops.length"); step++) run("updatePlayerOrder(gameTime,.025)");
  assert.equal(run("floor.drops.length"), 0);assert.deepEqual(available(), []);
  inventory.show();drag(bag[0], target("weapon"));
  assert.equal(run("inventoryView.getEquipped('weapon')===rolledLoot"), true);
  assert.equal(slots()[0], "decoy");assert.equal(run("abilityRollCount"), 8);
  run("Math.random=dropAbilityRandom");

  // Test-only fixtures create stable independent instances without shipping grant controls.
  fresh();run("globalThis.catalogAbilityRandom=Math.random;globalThis.catalogAbilityCalls=0;Math.random=()=>{catalogAbilityCalls++;return 0}");
  assert(run("inventoryView.addItem(createItemInstance(itemCatalog[0]))"));
  assert(run("inventoryView.addItem(createItemInstance(itemCatalog[0]))"));
  assert.equal(run("catalogAbilityCalls"), 4);assert.equal(available().length, 0);
  inventory.show();drag(bag[0], target("weapon"));
  assert.equal(run("inventoryView.getEquipped('weapon').grantedAbility"), "double");
  assert.equal(run("itemCatalog.every(item=>!item.grantedAbility)"), true);
  drag(target("weapon"), bag[3]);drag(bag[1], target("weapon"));
  assert.equal(run("catalogAbilityCalls"), 4);assert.equal(slots()[0], "double");
  run("Math.random=catalogAbilityRandom");

  console.log(JSON.stringify({result:"passed",generationPairings:rolls.combinations,equipmentPairings,independentRolls,
    threshold:"20% inclusive below .20; equal ability weights",cases:"Stable instances, tooltip, backpack/equipment distinction, overflow picker, fixed origins, shared cooldown, swap/sale/rollback, canceled aim, drop/pickup/catalog, floor and new run",
    limitation:"Local DOM/events and Canvas validation"}, null, 2));
}
main().catch(error => { console.error(error);process.exitCode = 1; });
