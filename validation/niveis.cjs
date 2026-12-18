const assert = require("node:assert/strict");
const { setup } = require("./catalogo-idiomas.cjs");

async function main() {
  const { run, inventory, elements, stats, bag, equipment, drag } = await setup();
  const xpField = stats.find(field => field.dataset.stat === "xp");
  const xpBar = elements.get("experience"),xpFill = elements.get("experience-fill");
  function expectBar(amount) {
    assert.equal(xpBar.getAttribute("aria-valuemax"),"1000");
    assert.equal(xpBar.getAttribute("aria-valuenow"),String(amount));
    assert.equal(xpFill.style.transform,`scaleX(${amount/1000})`);
    assert(xpBar.getAttribute("aria-valuetext").includes(`${Math.floor(amount)} de 1000 XP`));
  }
  inventory.close();
  run("Math.random=()=>0.99;nextExperienceRoll=()=>.5"); // Stable 100-XP fixture; real randomness is covered in xp-relativo.cjs.

  async function fresh() {
    if (elements.get("reset").disabled) {
      elements.get("reset").dispatch("click");
      await run("startRunPending");
    } else await run("startRun()");
    inventory.close();
    run("floor.drops=[];gameTime=0;previous=null;levelUpPending=0;resetLevelUpChoice();if(levelUpDialog.open)levelUpDialog.close();");
  }

  function defeat(count = 1) {
    for (let index = 0; index < count; index++) {
      run("dropEnemyItem({health:0,x:160,y:160,level:player.level,dropRolled:false},gameTime)");
    }
  }

  await fresh();
  const initialStrength = run("player.strength");
  const initialIntellect = run("player.power");
  assert.equal(run("player.level"), 1);
  assert.equal(run("player.xp"), 0);
  expectBar(0);
  run("showCharacterSheet()");
  assert.equal(xpField.textContent, "0/1000");
  defeat(9);
  assert.equal(run("player.level"), 1);
  assert.equal(run("player.xp"), 900);
  expectBar(900);
  defeat();
  assert.equal(run("player.level"), 2);
  assert.equal(run("player.xp"), 0);
  expectBar(0);
  assert(run("levelUpDialog.open"));
  assert.equal(run("player.strength"), initialStrength);
  elements.get("level-up-strength").dispatch("click");
  assert.equal(run("player.strength"), initialStrength + 1);
  assert.equal(run("levelUpPending"), 1);
  assert.equal(elements.get("level-up-points").textContent, "1");
  assert.equal(elements.get("level-up-strength-value").textContent, String(initialStrength + 1));
  elements.get("level-up-power").dispatch("click");
  assert.equal(run("player.level"), 2);
  assert.equal(run("player.strength"), initialStrength + 1);
  assert.equal(run("player.power"), initialIntellect + 1);
  assert.equal(run("levelUpDialog.open"), false);
  assert.equal(elements.get("level-up-strength").disabled, true);

  await fresh();const repeatedStrength=run("player.strength");defeat(10);
  elements.get("level-up-strength").dispatch("click");
  elements.get("level-up-strength").dispatch("click");
  assert.equal(run("player.strength"),repeatedStrength+2);
  assert.equal(run("levelUpDialog.open"),false);
  elements.get("level-up-strength").dispatch("click");
  assert.equal(run("player.strength"),repeatedStrength+2,"A late click cannot overspend");

  for(const [stat,resource,maximum]of [["stamina","health","maxHealth"],["willpower","energy","maxEnergy"]]) {
    await fresh();const before=run(`({stat:player.${stat},current:player.${resource},maximum:player.${maximum}})`);defeat(10);
    elements.get("level-up-"+stat).dispatch("click");elements.get("level-up-"+stat).dispatch("click");
    assert.equal(run(`player.${stat}`),before.stat+2);
    assert.equal(run(`player.${resource}`),before.current+10);
    assert.equal(run(`player.${maximum}`),before.maximum+10);
  }

  await fresh();
  const initialStamina = run("player.stamina");
  const initialWillpower = run("player.willpower");
  const initialHealth = run("player.health");
  const initialMaxHealth = run("player.maxHealth");
  const initialEnergy = run("player.energy");
  const initialMaxEnergy = run("player.maxEnergy");
  run("player.xp=950;showCharacterSheet()");
  defeat();
  assert.equal(run("player.level"), 2);
  assert.equal(run("player.xp"), 50);
  assert.equal(xpField.textContent, "50/1000");
  expectBar(50);
  elements.get("level-up-stamina").dispatch("click");
  elements.get("level-up-willpower").dispatch("click");
  assert.equal(run("player.stamina"), initialStamina + 1);
  assert.equal(run("player.willpower"), initialWillpower + 1);
  assert.equal(run("player.health"), initialHealth + 5);
  assert.equal(run("player.maxHealth"), initialMaxHealth + 5);
  assert.equal(run("player.energy"), initialEnergy + 5);
  assert.equal(run("player.maxEnergy"), initialMaxEnergy + 5);

  await fresh();
  const multipleInitialStrength = run("player.strength");
  const multipleInitialIntellect = run("player.power");
  run("player.xp=950");
  defeat(21);
  assert.equal(run("player.level"), 4);
  assert.equal(run("player.xp"), 50);
  assert.equal(run("levelUpPending"), 6);
  assert.equal(elements.get("level-up-points").textContent, "6");
  for (let level = 0; level < 3; level++) {
    elements.get("level-up-strength").dispatch("click");
    elements.get("level-up-power").dispatch("click");
  }
  assert.equal(run("levelUpDialog.open"), false);
  assert.equal(run("levelUpPending"), 0);
  assert.equal(run("player.strength"), multipleInitialStrength + 3);
  assert.equal(run("player.power"), multipleInitialIntellect + 3);

  await fresh();const pooledIntellect=run("player.power");defeat(30);
  assert.equal(run("levelUpPending"),6);
  for(let point=0;point<6;point++)elements.get("level-up-power").dispatch("click");
  assert.equal(run("player.power"),pooledIntellect+6);
  assert.equal(run("levelUpDialog.open"),false);

  // Apply the bonuses while injured and below full energy, without a frame tick.
  await fresh();
  run(`Object.assign(player, {
    health:61.25, maxHealth:100, energy:47.75, maxEnergy:100,
    stamina:10, willpower:10
  });showHealth();showCharacterSheet();`);
  defeat(10);
  elements.get("level-up-stamina").dispatch("click");
  elements.get("level-up-willpower").dispatch("click");
  assert.equal(run("player.stamina"), 11);
  assert.equal(run("player.willpower"), 11);
  assert.equal(run("player.health"), 66.25);
  assert.equal(run("player.energy"), 52.75);
  assert.equal(run("player.maxHealth"), 105);
  assert.equal(run("player.maxEnergy"), 105);
  assert.equal(elements.get("inventory-health").textContent, "105");
  assert.equal(stats.find(field => field.dataset.stat === "energy").textContent, "105");
  assert.equal(elements.get("health").getAttribute("aria-valuemax"), "105");
  assert.equal(elements.get("energy").getAttribute("aria-valuemax"), "105");
  assert.equal(elements.get("health-fill").style.transform, "scaleX(" + 66.25 / 105 + ")");
  assert.equal(elements.get("energy-fill").style.transform, "scaleX(" + 52.75 / 105 + ")");
  run("regenerateResources(500)");
  assert(Math.abs(run("player.health") - (66.25+105*.03*.11**.2*.5)) < 1e-8);
  assert(Math.abs(run("player.energy") - (52.75+105*.05*.11**.2*.5)) < 1e-8);
  defeat(10);
  elements.get("level-up-stamina").dispatch("click");
  elements.get("level-up-willpower").dispatch("click");
  assert.equal(run("player.stamina"), 12);
  assert.equal(run("player.willpower"), 12);
  assert.equal(run("player.maxHealth"), 110);
  assert.equal(run("player.maxEnergy"), 110);
  assert(Math.abs(run("player.health") - (71.25+105*.03*.11**.2*.5)) < 1e-8);
  assert(Math.abs(run("player.energy") - (57.75+105*.05*.11**.2*.5)) < 1e-8);
  elements.get("reset").dispatch("click");
  await run("startRunPending");
  assert.equal(run("player.stamina"), run("initialCharacterStats(player.race,player.characterClass).stamina"));
  assert.equal(run("player.willpower"), run("initialCharacterStats(player.race,player.characterClass).willpower"));
  assert.equal(run("player.maxHealth"), run("initialCharacterStats(player.race,player.characterClass).maxHealth"));
  assert.equal(run("player.maxEnergy"), run("initialCharacterStats(player.race,player.characterClass).maxEnergy"));

  await fresh();
  run("globalThis.levelTestTarget={health:1,x:160,y:160,dropRolled:false}");
  run("dropEnemyItem(levelTestTarget,gameTime)");
  assert.equal(run("player.xp"), 0);
  run("levelTestTarget.health=0;dropEnemyItem(levelTestTarget,gameTime);dropEnemyItem(levelTestTarget,gameTime)");
  assert.equal(run("player.xp"), 100);
  expectBar(100);
  elements.get("reset").dispatch("click");
  await run("startRunPending");
  assert.equal(run("player.level"), 1);
  assert.equal(run("player.xp"), 0);
  expectBar(0);

  // The HUD updates without opening the inventory or waiting for an animation
  // frame, keeps integer XP progress, and carries it across a floor change.
  await fresh();run("gainExperience(325.5)");expectBar(325);
  assert(!inventory.open);assert.equal(run("player.xp"),325);
  run("enterFloor(depth+1)");expectBar(325);
  run("gainExperience(800)");expectBar(125);
  assert.equal(run("player.level"),2);assert.equal(run("player.xp"),125);
  elements.get("reset").dispatch("click");
  await run("startRunPending");
  expectBar(0);

  // Level allocation keeps a stable intrinsic reference while actual gear
  // and the inventory sheet continue using their full effective attributes.
  run("showMenu();titleProgress.completeRun(Object.freeze({total:0}));titleProgress.completeRun(Object.freeze({total:0}));selectHeroTitle('tenaz')");
  await fresh();assert.equal(run("player.titleId"),"tenaz");
  const own=run("Object.fromEntries(levelUpStats.map(stat=>[stat,player[stat]]))");
  assert.equal(own.stamina,run("initialCharacterStats(player.race,player.characterClass).stamina+1"),"The title stays in intrinsic attributes");
  const slot=category=>equipment.find(button=>button.dataset.equipment===category);
  function equipFixture(category,baseStat,extras=[]){
    inventory.show();const index=bag.findIndex(button=>!button.children.length);assert(index>=0);
    assert(run(`inventoryView.addItem({...itemCatalog.find(item=>item.category===${JSON.stringify(category)}),baseStat:${JSON.stringify(baseStat)},extras:${JSON.stringify(extras)}})`));
    drag(bag[index],slot(category));inventory.close();
  }
  function expectOwnValues(){
    for(const [stat,value]of Object.entries(own))assert.equal(elements.get(`level-up-${stat}-value`).textContent,String(value),stat+" excludes items");
  }
  equipFixture("ring",{stat:"strength",value:2},[
    {stat:"strength",value:3},{stat:"stamina",value:2},{stat:"willpower",value:3},{stat:"power",value:4}
  ]);
  equipFixture("necklace",{stat:"strength",value:1},[
    {stat:"stamina",value:1},{stat:"willpower",value:1},{stat:"power",value:1}
  ]);
  const gear={strength:6,stamina:3,willpower:4,power:5};
  run("gainExperience(experiencePerLevel*2)");expectOwnValues();
  for(const [stat,bonus]of Object.entries(gear)){
    assert.equal(run(`player.${stat}`),own[stat]+bonus,"Full player attributes retain the equipped bonus");
    assert.equal(stats.find(field=>field.dataset.stat===stat).textContent,String(own[stat]+bonus),"Inventory keeps effective totals");
  }
  for(const stat of Object.keys(own)){
    elements.get(`level-up-${stat}`).dispatch("click");own[stat]++;expectOwnValues();
    assert.equal(run(`player.${stat}`),own[stat]+gear[stat]);
  }
  assert(!elements.get("level-up").open);
  equipFixture("ring",{stat:"strength",value:1});
  inventory.show();drag(slot("necklace"),elements.get("sell-dropzone"));inventory.close();
  assert.equal(run("player.strength"),own.strength+1,"The weaker item really reduces the effective total");
  run("gainExperience(experiencePerLevel)");expectOwnValues();
  for(let point=0;point<2;point++){elements.get("level-up-strength").dispatch("click");own.strength++;expectOwnValues();}
  inventory.show();drag(slot("ring"),bag.find(button=>!button.children.length));inventory.close();
  run("gainExperience(experiencePerLevel)");expectOwnValues();
  for(const [stat,value]of Object.entries(own))assert.equal(run(`player.${stat}`),value,"Removing items keeps the intrinsic allocation");
  elements.get("level-up-power").dispatch("click");elements.get("level-up-power").dispatch("click");

  run("stopGameClock();characterLoading.stop()");
  console.log(JSON.stringify({
    result: "passed",
    xpPerEnemyFixture: 100,
    xpPerLevel: 1000,
    cases: "Enemy death XP, no duplicate reward, overflow, pooled points, repeated allocation, immediate +1 attribute, Vigor and Will resource gains, no overspend, deficits, sheet/bars, regeneration, restart, intrinsic level display with repeated/multiple item bonuses, title preserved, weaker replacement/sale/removal and subsequent allocation",
    limitation: "Local DOM/event and Canvas validation"
  }, null, 2));
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
