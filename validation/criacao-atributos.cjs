const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {setup} = require("./harness.cjs");

async function main() {
  const {run,elements,races,classes,stats,inventory} = await setup();
  const base = {health:100,energy:100,armor:10,strength:10,stamina:10,willpower:10,intellect:10,
    fireResistance:0,iceResistance:0,poisonResistance:0,lightningResistance:0};
  const racial = {
    human: {strength:1,intellect:1,stamina:-1},
    goblin: {stamina:2,armor:-1},
    skeleton: {willpower:2,stamina:-1},
    draconic: {strength:2,fireResistance:10,willpower:-2},
    demon: {},
    vampire: {},
    ghost: {}
  };
  const professional = {
    adventurer:{strength:1,stamina:1,willpower:-1},
    guardian:{armor:2,stamina:1,intellect:-2},
    elementalist:{willpower:1,strength:-2,fireResistance:10,iceResistance:10,lightningResistance:10},
    alchemist:{intellect:1,willpower:1,poisonResistance:30,armor:-2},
    berserker:{},
    healer:{},
    blacksmith:{}
  };
  const names = {human:"Humano",goblin:"Goblin",skeleton:"Esqueleto",draconic:"Dracônico",demon:"Demônio",vampire:"Vampiro",ghost:"Fantasma",
    adventurer:"Aventureiro",guardian:"Guardião",elementalist:"Elementalista",alchemist:"Alquimista",berserker:"Berserker",healer:"Curandeiro",blacksmith:"Ferreiro"};
  const selected = list => list.find(option=>option.checked).value;
  const choose = (list,value) => list.forEach(option=>option.checked=option.value===value);
  let combinations = 0;
  for (const race of Object.keys(racial)) for (const characterClass of Object.keys(professional)) {
    choose(races,race);choose(classes,characterClass);
    run("updateCharacter()");
    const expected = {...base};
    for (const changes of [racial[race],professional[characterClass]]) {
      for (const [key,amount] of Object.entries(changes)) expected[key]+=amount;
    }
    expected.health=expected.stamina*10;expected.energy=expected.willpower*10;
    for (const [key,value] of Object.entries(expected)) {
      assert.equal(String(elements.get("creation-"+key).textContent),String(value),`${race}/${characterClass} ${key}`);
    }
    assert.equal(elements.get("preview").dataset.appearance,`${race}-${characterClass}`);
    assert.equal(elements.get("inventory-portrait").dataset.appearance,`${race}-${characterClass}`);
    assert.equal(elements.get("race-current").textContent,names[race]);
    assert.equal(elements.get("class-current").textContent,names[characterClass]);
    assert.equal(elements.get("race-trait-name").textContent,names[race]);
    assert.equal(elements.get("class-trait-name").textContent,names[characterClass]);
    assert(elements.get("race-trait-description").textContent.length>10);
    assert(elements.get("class-trait-description").textContent.length>10);
    elements.get("start").dispatch("click");
    const player = run("player");
    for (const [key,value] of Object.entries(expected)) assert.equal(player[key],value,`Run ${race}/${characterClass} ${key}`);
    assert.equal(player.maxHealth,expected.health);
    assert.equal(player.maxEnergy,expected.energy);
    assert.equal(elements.get("health").getAttribute("aria-valuenow"),String(expected.health));
    assert.equal(elements.get("health").textContent,"");
    assert.equal(elements.get("health-fill").style.transform,"scaleX(1)");
    assert.equal(elements.get("energy-fill").style.transform,"scaleX(1)");
    assert.equal(elements.get("inventory-health").textContent,String(expected.health));
    run("showCharacterSheet()");
    for (const field of stats) {
      if (Object.hasOwn(expected,field.dataset.stat)) assert.equal(String(field.textContent),
        String(expected[field.dataset.stat]));
    }
    assert(!Object.hasOwn(player,"magic"),"Energy is the actual player resource");
    const fixedSpellNames = [];
    if (race === "draconic") fixedSpellNames.push("Sopro de Fogo");
    if (race === "demon") fixedSpellNames.push("Pele de Ferro");
    if (race === "ghost") fixedSpellNames.push("Isca Ilusória");
    if (characterClass === "alchemist") fixedSpellNames.push("Frasco Venenoso");
    if (characterClass === "healer") fixedSpellNames.push("Cura");
    assert.equal(JSON.stringify(player.spells),JSON.stringify(fixedSpellNames));
    assert.equal(elements.get("no-spells").hidden,fixedSpellNames.length>0);
    assert.equal(elements.get("race-trait-description").textContent.includes("Sopro de Fogo"),race==="draconic");
    assert.equal(elements.get("class-trait-description").textContent.includes("Frasco Venenoso"),characterClass==="alchemist");
    assert.equal(player.level,1);
    assert.equal(player.xp,0);
    assert.equal(run("calculateDamage(player.strength,{damage:{min:1,max:1}},0)"),expected.strength+1);
    run("player.health=20;player.energy=20;regenerationElapsedMs=0;regenerateResources(10000)");
    assert(Math.abs(run("player.health")-(20+expected.health*.05*(expected.stamina/100)**.2*10*(race==="vampire"?1.5:1)))<1e-8,
      "Starting Vigor determines regeneration for "+race+"/"+characterClass);
    assert(Math.abs(run("player.energy")-(20+expected.energy*expected.willpower*.02))<1e-8,
      "Starting Vontade determines regeneration for "+race+"/"+characterClass);
    combinations++;
  }

  run("const savedCreationRandom = Math.random;");
  for (const [type,list,other] of [["race",races,classes],["class",classes,races]]) {
    const otherBefore=selected(other);
    choose(list,list[0].value);run("updateCharacter()");
    elements.get(type+"-previous").dispatch("click");
    assert.equal(selected(list),list.at(-1).value,"Previous wraps to last");
    elements.get(type+"-next").dispatch("click");
    assert.equal(selected(list),list[0].value,"Next wraps to first");
    for (let i=0;i<list.length*2;i++) {
      elements.get(type+"-next").dispatch("click");
      const index=(i+1)%list.length;
      assert.equal(selected(list),list[index].value);
      assert.equal(elements.get(type+"-neighbor-previous").textContent,names[list[(index+list.length-1)%list.length].value]);
      assert.equal(elements.get(type+"-neighbor-next").textContent,names[list[(index+1)%list.length].value]);
      assert.equal(list.filter(option=>option.checked).length,1);
    }
    for (const roll of Array.from({length:list.length},(_,index)=>[index/list.length,(index+1)/list.length-.000001]).flat()) {
      run(`Math.random=()=>${roll}`);
      elements.get(type+"-random").dispatch("click");
      assert.equal(selected(list),list[Math.floor(roll*list.length)].value,"Dice uses every equal interval");
      assert.equal(selected(other),otherBefore,"Dice changes only its own row");
      assert.equal(elements.get(type+"-current").textContent,names[selected(list)]);
    }
    run("Math.random=savedCreationRandom");
  }

  // Entry rolls exactly once for each selector, even after returning from a run.
  for (const [a,b] of [[0,.999999],[.5,.25],[.75,0]]) {
    inventory.close();
    run(`showMenu();globalThis.entryRolls=[${a},${b}];globalThis.entryRollCount=0;
      Math.random=()=>{entryRollCount++;return entryRolls.shift();};`);
    elements.get("play").dispatch("click");
    assert.equal(selected(races),races[Math.floor(a*races.length)].value);
    assert.equal(selected(classes),classes[Math.floor(b*classes.length)].value);
    assert.equal(run("entryRollCount"),2);
    assert.equal(elements.get("menu").hidden,true);
    assert.equal(elements.get("character-create").hidden,false);
    assert.equal(elements.get("game").hidden,true);
  }
  run("Math.random=savedCreationRandom");
  choose(races,"goblin");choose(classes,"guardian");run("updateCharacter()");
  elements.get("start").dispatch("click");
  run("player.health=1;player.energy=2;player.finished=true;showHealth()");
  assert.equal(elements.get("health-fill").style.transform,`scaleX(${1/130})`);
  assert.equal(elements.get("energy-fill").style.transform,"scaleX(0.02)");
  elements.get("reset").dispatch("click");
  assert.equal(run("player.health"),130);
  assert.equal(run("player.energy"),100);
  assert.equal(run("player.race"),"goblin");
  assert.equal(run("player.characterClass"),"guardian");
  assert.equal(run("player.finished"),false);
  assert.equal(run("calculateDamage(10,{damage:{min:1,max:1}},5)"),66/7);
  assert.equal(run("calculateDamage(enemySpawn.strength,null,player.armor)"),1,
    "A connected hit retains the minimum of one after armor");

  const root=path.resolve(__dirname,"..");
  const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
  const css=fs.readFileSync(path.join(root,"style.css"),"utf8");
  assert(!html.includes("data-stat=\"magic\""));
  assert(!html.includes("<dt>Magia</dt>"));
  assert.equal([...html.matchAll(/class="selector-dice"/g)].length,2);
  assert.equal([...html.matchAll(/class="selector-arrow"/g)].length,4);
  assert(css.includes(".creation-stat-panel"));
  assert(css.includes(".creation-traits"));
  console.log(JSON.stringify({result:"passed",combinations,
    cases:"All 49 approved race/class combinations, preview and sheet/run consistency, actual damage and regeneration, selectors, restart and combat regression",
    limitation:"No browser layout or pointer hit-area verification"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
