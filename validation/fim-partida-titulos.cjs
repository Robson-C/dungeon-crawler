const assert = require("node:assert/strict");
const cp = require("node:child_process"), path = require("node:path");
const { setup, itemName } = require("./harness.cjs");

async function main() {
  const {run,elements,profileStorage,inventory,bag,drag,races,classes}=await setup();
  const titleButton=id=>elements.get("title-slots").children.find(button=>button.dataset.titleId===id);
  let writes=0;
  const save=profileStorage.setItem;
  profileStorage.setItem=(...args)=>{writes++;save(...args);};
  run("globalThis.draws=0;globalThis.oldRandom=crypto.getRandomValues;crypto.getRandomValues=values=>{draws++;return oldRandom(values)}");
  function kill() {
    run(`floor.tiles.fill(1);Object.assign(player,{x:160,y:160});
      floor.enemies=[{...enemySpawn,type:'skeleton',x:178,y:160,health:1,armor:0}];
      swing={direction:0,started:gameTime,checked:0,hit:false,x:160,y:160};
      checkSwordHit(gameTime+150);checkSwordHit(gameTime+200);`);
  }
  function sell(rarity) {
    inventory.show();assert(run(`inventoryView.addItem({...gameItems.curvedSabre,rarity:'${rarity}'})`));
    const source=bag.find(slot=>itemName(slot)!=="vazio");
    drag(source,elements.get("sell-dropzone"));assert.equal(itemName(source),"vazio");inventory.close();
  }
  function descend(number) { run(`enterFloor(${number})`); }
  function die() {
    run(`floor.tiles.fill(1);Object.assign(player,{x:160,y:160,health:1,armor:0});
      floor.enemies=[{...enemySpawn,type:'skeleton',x:176,y:160,health:100,strength:18,
        state:'windup',direction:Math.PI,remaining:0}];
      updateEnemy(floor.enemies[0],gameTime,.01);`);
    assert(run("player.finished"));assert(!elements.get("end").hidden);
  }
  function creation() {
    elements.get("back-menu").dispatch("click");assert(!elements.get("menu").hidden);
    elements.get("play").dispatch("click");run("settleCharacterRolls()");assert(!elements.get("character-create").hidden);
    races.forEach(option=>option.checked=option.value==="human");
    classes.forEach(option=>option.checked=option.value==="adventurer");run("updateCharacter()");
  }
  function checkFresh() {
    assert.equal(run("depth"),1);assert.equal(run("player.level"),1);assert.equal(run("player.xp"),0);
    assert.equal(run("player.manaPearls"),0);assert.equal(run("calculateRunScore().total"),0);
    assert.equal(run("runStats.defeated"),0);assert.equal(run("runStats.result"),null);assert.equal(run("runStats.titleReward"),null);
    assert.equal(run("levelUpPending"),0);assert(!run("player.finished"));assert(elements.get("end").hidden);
    assert.equal(run("player.health"),run("player.maxHealth"));assert.equal(run("player.energy"),run("player.maxEnergy"));
    assert(bag.every(slot=>itemName(slot)==="vazio"));assert(!inventory.open);
  }
  const scenarios=[
    {total:0,band:"initial",play(){}},
    {total:500,band:"initial",play(){descend(6);}},
    {total:501,band:"initial-family",play(){descend(6);sell("normal");}},
    {total:1000,band:"initial-family",play(){descend(11);}},
    {total:1001,band:"intermediate",play(){descend(11);sell("normal");}},
    {total:3000,band:"intermediate",play(){descend(31);}},
    {total:3001,band:"advanced",play(){descend(31);sell("normal");}},
    {total:282,band:"initial",play(){kill();descend(2);kill();kill();sell("rare");descend(3);kill();}}
  ];
  let previousReward=null;
  const awards=[];
  for(const [index,scenario]of scenarios.entries()) {
    if(index){
      creation();const button=titleButton(previousReward);
      assert.equal(button.disabled,false);assert.equal(button.textContent,run(`getTitleDefinition('${previousReward}').name`));
      button.dispatch("pointerenter");assert.equal(elements.get("title-tooltip").textContent,run(`getTitleDefinition('${previousReward}').description`));
      button.dispatch("click");assert.equal(run("titleProgress.getProfile().selectedTitle"),previousReward);
      const before=writes;elements.get("start").dispatch("click");await run("startRunPending");assert.equal(writes,before,"Starting/choosing cannot save an unfinished attempt");
      assert.equal(run("player.titleId"),previousReward);checkFresh();
    }
    const before=run("titleProgress.getProfile().unlockedTitles.length");
    scenario.play();assert.equal(run("calculateRunScore().total"),scenario.total);
    const draws=run("draws");die();
    assert.equal(run("draws"),draws+1);assert.equal(writes,index+1);
    const result=run("runStats.result"),receipt=run("runStats.titleReward");
    assert(Object.isFrozen(result));assert.equal(result.total,scenario.total);assert.equal(receipt.band,scenario.band);assert.equal(receipt.status,"unlocked");
    assert(receipt.saved);assert.equal(run("titleProgress.getProfile().unlockedTitles.length"),before+1);
    assert(!awards.includes(receipt.titleId));awards.push(receipt.titleId);
    assert.equal(elements.get("end-score").textContent,scenario.total.toLocaleString("pt-BR"));
    assert.equal(elements.get("end-title-name").textContent,run(`getTitleDefinition('${receipt.titleId}').name`));
    assert(!elements.get("end-title-reward").hidden);assert(elements.get("end-title-save").hidden);
    assert.equal(run("titleProgress.getProfile().selectedTitle"),previousReward,"Unlocking never changes the previous selection");
    const persisted=profileStorage.getItem("chaos-crawl.profile");
    assert(JSON.parse(persisted).unlockedTitles.includes(receipt.titleId));
    run("finishRun()");assert.equal(writes,index+1);assert.equal(run("draws"),draws+1);
    assert.equal(run("runStats.titleReward"),receipt);assert.equal(run("runStats.result"),result);assert.equal(profileStorage.getItem("chaos-crawl.profile"),persisted);
    previousReward=receipt.titleId;
  }
  const completedProfile=profileStorage.getItem("chaos-crawl.profile"),selected=run("titleProgress.getProfile().selectedTitle");
  elements.get("reset").dispatch("click");await run("startRunPending");checkFresh();
  assert.equal(run("player.titleId"),selected);assert.equal(writes,scenarios.length);
  assert.equal(profileStorage.getItem("chaos-crawl.profile"),completedProfile,"Direct restart keeps the completed permanent profile");
  creation();titleButton(previousReward).dispatch("click");elements.get("start").dispatch("click");await run("startRunPending");checkFresh();
  assert.equal(run("player.titleId"),previousReward);assert.equal(profileStorage.getItem("chaos-crawl.profile"),completedProfile);
  sell("epic");kill();descend(2);assert(run("calculateRunScore().total")>0);
  // Simulate discarding an unfinished session; there is no in-game exit menu.
  run("showMenu()");assert.equal(writes,scenarios.length,"Abandoning the next attempt awards/saves nothing");

  // A fresh process loads the saved profile through the actual creation/game scripts.
  const reload=cp.spawnSync(process.execPath,["-e",`
    const assert=require('node:assert/strict');
    const {setup}=require('./validation/harness.cjs');
    (async()=>{const profile=JSON.parse(process.argv[1]);const {run,elements,profileStorage}=await setup({profile});
      assert.equal(run('player.titleId'),profile.selectedTitle);
      assert.equal(run('calculateRunScore().total'),0);assert.equal(run('player.xp'),0);assert.equal(run('depth'),1);
      for(const id of profile.unlockedTitles){const b=elements.get('title-slots').children.find(b=>b.dataset.titleId===id);
        assert(!b.disabled);assert.equal(b.textContent,run('getTitleDefinition('+JSON.stringify(id)+').name'));}
      assert.equal(run('player.strength'),run('initialCharacterStats("human","adventurer",'+JSON.stringify(profile.selectedTitle)+').strength'));
      assert.equal(profileStorage.getItem('chaos-crawl.profile'),JSON.stringify(profile));
      console.log('Fresh profile and hero: passed');
    })().catch(e=>{console.error(e);process.exitCode=1;});`,completedProfile],{cwd:path.resolve(__dirname,".."),encoding:"utf8"});
  assert.equal(reload.status,0,reload.stderr||reload.stdout);
  console.log(JSON.stringify({result:"passed",completedScores:scenarios.map(s=>s.total),awards:awards.length,
    cases:"Actual enemy deaths, live weapon kills/sales/advancement, exact score tiers, one draw/save per result, revealed reward, next creation/selection/hero, direct restart, fresh run reset, abandoned run and fresh-process profile reload",
    limitation:"Real game code with local DOM/events/Canvas and simulated storage; native browser storage remains unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
