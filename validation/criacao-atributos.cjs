const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {setup} = require("./catalogo-idiomas.cjs");

async function main() {
  const {run,elements,races,classes,stats,inventory,backgroundClock} = await setup();
  const keys=["strength","power","stamina","willpower","armor"];
  const racial={human:[10,10,10,10,10],draconic:[11,14,8,8,7],skeleton:[10,9,9,13,8],vampire:[10,10,10,9,5],
    goblin:[10,9,9,10,7],ghost:[9,9,10,10,6],demon:[10,10,9,9,7],robot:[11,8,10,8,11],anomaly:[10,10,10,10,8],snowman:[8,10,11,9,8]};
  const professional={adventurer:[11,11,11,11,11],guardian:[9,9,13,7,16],berserker:[12,12,8,8,7],healer:[9,11,10,11,6],
    blacksmith:[10,10,9,10,8],scholar:[9,10,9,12,7],monk:[9,9,12,8,6],accumulator:[8,11,9,10,7],elementalist:[9,11,10,10,5],alchemist:[6,12,10,10,8]};
  const names={human:"Humano",draconic:"Dragão",skeleton:"Esqueleto",vampire:"Vampiro",goblin:"Goblin",ghost:"Fantasma",demon:"Demônio",robot:"Robô",anomaly:"Anomalia",snowman:"Boneco de Neve",
    adventurer:"Aventureiro",guardian:"Guardião",berserker:"Berserker",healer:"Curandeiro",blacksmith:"Ferreiro",scholar:"Estudioso",monk:"Monge",accumulator:"Acumulador",elementalist:"Elementalista",alchemist:"Alquimista"};
  const resistKeys=["fireResistance","iceResistance","poisonResistance","lightningResistance"];
  const racialResists={ghost:[-20,-20,-20,-20],skeleton:[-15,0,20,0],demon:[30,-25,0,0],robot:[-20,0,0,25],snowman:[-30,30,0,0]};
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  const selected = list => list.find(option=>option.checked).value;
  const choose = (list,value) => list.forEach(option=>option.checked=option.value===value);
  let combinations = 0;
  for (const race of Object.keys(racial)) for (const characterClass of Object.keys(professional)) {
    choose(races,race);choose(classes,characterClass);
    run("updateCharacter()");
    const expected=Object.fromEntries(keys.map((key,i)=>[key,racial[race][i]+professional[characterClass][i]-10]));
    for(const [i,key]of resistKeys.entries())expected[key]=Math.max(characterClass==="elementalist"?0:-Infinity,(racialResists[race]?.[i]||0)+(characterClass==="alchemist"&&i===2?30:0));
    const life=expected.stamina<=10?expected.stamina*10:100+(expected.stamina-10)*5;
    expected.health=race==="ghost"?0:life;
    expected.energy=(expected.willpower<=10?expected.willpower*10:100+(expected.willpower-10)*5)+(race==="ghost"?life:0);
    for (const [key,value] of Object.entries(expected)) {
      assert.equal(String(elements.get("creation-"+key).textContent),String(Math.floor(value)),`${race}/${characterClass} ${key}`);
    }
    const visual=run(`characterAppearance('${race}','${characterClass}')`);
    assert.equal(elements.get("preview").dataset.appearance,`${visual.race}-${visual.characterClass}`);
    assert.equal(elements.get("inventory-portrait").dataset.appearance,`${visual.race}-${visual.characterClass}`);
    assert.equal(elements.get("race-current").textContent,names[race]);
    assert.equal(elements.get("class-current").textContent,names[characterClass]);
    assert.equal(elements.get("race-trait-name").textContent,names[race]);
    assert.equal(elements.get("class-trait-name").textContent,names[characterClass]);
    assert(elements.get("race-trait-description").textContent.length>10);
    assert(elements.get("class-trait-description").textContent.length>10);
    elements.get("start").dispatch("click");
    await run("startRunPending");
    const player = run("player");
    for (const [key,value] of Object.entries(expected)) near(player[key],value);
    assert.equal(player.maxHealth,expected.health);
    assert.equal(player.maxEnergy,expected.energy);
    assert.equal(elements.get("health").getAttribute("aria-valuenow"),String(expected.health));
    assert.equal(elements.get("health").textContent,"");
    assert.equal(elements.get("health-fill").style.transform,race==="ghost"?"scaleX(0)":"scaleX(1)");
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
    if (race === "snowman") fixedSpellNames.push("Prisão de Gelo");
    if (characterClass === "alchemist") fixedSpellNames.push("Frasco Venenoso");
    if (characterClass === "healer") fixedSpellNames.push("Cura");
    assert.equal(JSON.stringify(player.spells),JSON.stringify(fixedSpellNames));
    assert.equal(elements.get("no-spells").hidden,fixedSpellNames.length>0);
    assert.equal(elements.get("race-trait-description").textContent.includes("Sopro de Fogo"),race==="draconic");
    assert.equal(elements.get("class-trait-description").textContent.includes("Frasco Venenoso"),characterClass==="alchemist");
    assert.equal(player.level,1);
    assert.equal(player.xp,0);
    assert.equal(run("calculateDamage(player.strength,{damage:{min:1,max:1}},0)"),expected.strength+1);
    run(`player.health=${race==="ghost"?0:20};player.energy=20;regenerationElapsedMs=0;regenerateResources(10000)`);
    const vitality=expected.stamina>Math.max(expected.strength,expected.power,expected.willpower);
    const energyStat=race==="ghost" && vitality ? expected.stamina : expected.willpower;
    assert(Math.abs(run("player.health")-(race==="ghost"?0:(20+expected.health*(vitality ? .05 : .03)*(expected.stamina/100)**.2*10*(race==="vampire"?1.5:1))))<1e-8,
      "Starting Vigor determines regeneration for "+race+"/"+characterClass);
    assert(Math.abs(run("player.energy")-(20+expected.energy*(race==="ghost" ? .03 : .05)*(energyStat/100)**.2*10))<1e-8,
      "Starting Energy regeneration for "+race+"/"+characterClass);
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
      backgroundClock.flushFrame(backgroundClock.now()+1400);
      assert.equal(selected(list),list[Math.floor(roll*list.length)].value,"Dice uses every equal interval");
      assert.equal(selected(other),otherBefore,"Dice changes only its own row");
      assert.equal(elements.get(type+"-current").textContent,names[selected(list)]);
    }
    run("Math.random=savedCreationRandom");
  }

  // Entry draws the two options first, then the two durations.
  for (const [a,b] of [[0,.999999],[.5,.25],[.75,0]]) {
    inventory.close();
    run(`showMenu();globalThis.entryRolls=[${a},${b},.1,.9];globalThis.entryRollCount=0;
      Math.random=()=>{entryRollCount++;return entryRolls.shift();};`);
    elements.get("play").dispatch("click");
    backgroundClock.flushFrame(backgroundClock.now()+1400);
    assert.equal(selected(races),races[Math.floor(a*races.length)].value);
    assert.equal(selected(classes),classes[Math.floor(b*classes.length)].value);
    assert.equal(run("entryRollCount"),4);
    assert.equal(elements.get("menu").hidden,true);
    assert.equal(elements.get("character-create").hidden,false);
    assert.equal(elements.get("game").hidden,true);
  }
  run("Math.random=savedCreationRandom");
  choose(races,"goblin");choose(classes,"guardian");run("updateCharacter()");
  elements.get("start").dispatch("click");
  await run("startRunPending");
  run("player.health=1;player.energy=2;player.finished=true;showHealth()");
  assert.equal(elements.get("health-fill").style.transform,`scaleX(${1/110})`);
  assert.equal(elements.get("energy-fill").style.transform,`scaleX(${2/70})`);
  elements.get("reset").dispatch("click");
  await run("startRunPending");
  assert.equal(run("player.health"),110);
  assert.equal(run("player.energy"),70);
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
  run("characterLoading.stop();stopGameClock()");
  console.log(JSON.stringify({result:"passed",combinations,
    cases:"All 100 approved race/class combinations, preview and sheet/run consistency, actual damage and regeneration, selectors, restart and combat regression",
    limitation:"No browser layout or pointer hit-area verification"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
