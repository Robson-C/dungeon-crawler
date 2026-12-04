const assert = require("node:assert/strict");
const {setup, itemName} = require("./harness.cjs");

async function main() {
  const {run, races, classes, inventory, window, document, clickWorld, bag} = await setup();
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawHudPortrait=()=>{};drawInventoryFigure=()=>{}");
  let elapsed = 0;
  function fresh(race, characterClass) {
    races.forEach(option => option.checked = option.value === race);
    classes.forEach(option => option.checked = option.value === characterClass);
    document.hidden = false; window.dispatch("focus");
    run(`updateCharacter();startRun();floor.tiles.fill(1);floor.enemies=[];floor.drops=[];
      floor.chests=[{x:280,y:168,opened:false,openedAt:null,lootReleased:false}];
      floor.stairs={left:800,right:832,top:800,bottom:832};
      Object.assign(player,{x:168,y:168});gameTime=0;previous=null;updateCamera();frame(0)`);
    inventory.close(); elapsed = 0;
  }
  function step(count = 1) {
    for (let i = 0; i < count; i++) { elapsed += 50; run(`frame(${elapsed})`); }
  }
  const occupied = () => bag.filter(slot => itemName(slot) !== "vazio").length;
  let combinations = 0, blockedCases = 0;
  for (const characterClass of run("Object.keys(classDefinitions)")) {
    fresh("ghost", characterClass);
    assert.equal(run("player.health"), 0);
    assert(run("actorAlive(player)"));
    clickWorld(280,158);
    assert.equal(run("playerOrder.type"), "chest");
    for (let i = 0; i < 150 && !run("floor.chests[0].opened"); i++) step();
    assert(run("floor.chests[0].opened"), `Ghost/${characterClass} must open by click`);
    assert.equal(run("floor.drops.length"), 0);
    run("updateChests(floor.chests[0].openedAt+239)");
    assert.equal(run("floor.drops.length"), 0);
    step(5);
    assert(run("floor.chests[0].lootReleased"));
    assert.equal(run("floor.drops.length"), 2);
    assert.equal(run("floor.drops[0].item===floor.drops[1].item"), false);
    const snapshot = run("JSON.stringify(floor.drops)");
    assert.equal(run("openChest(floor.chests[0],gameTime)"), false);
    run("updateChests(gameTime+10000);updateChests(gameTime+10000)");
    assert.equal(run("JSON.stringify(floor.drops)"), snapshot);
    step(20);
    for (let i = 0; i < 2; i++) {
      run("Object.assign(player,{x:floor.drops[0].x,y:floor.drops[0].y})"); step();
    }
    assert.equal(occupied(), 2); assert.equal(run("floor.drops.length"), 0);
    step(10); assert.equal(occupied(), 2);
    assert.equal(run("player.health"), 0);
    combinations++;
  }
  for (const race of ["human", "ghost"]) {
    for (const condition of [race === "ghost" ? "player.energy=0" : "player.health=0", "player.finished=true"]) {
      fresh(race,"adventurer");run(`Object.assign(player,{x:260,y:168});${condition}`);
      assert.equal(run("openChest(floor.chests[0],0)"), false);
      run("floor.chests[0].opened=true;floor.chests[0].openedAt=0;updateChests(240)");
      assert.equal(run("floor.drops.length"), 0);
      assert.equal(run("floor.chests[0].lootReleased"), false);
      blockedCases++;
    }
  }
  fresh("human","adventurer");run("player.energy=0;Object.assign(player,{x:260,y:168})");
  assert(run("openChest(floor.chests[0],0)"));run("updateChests(240)");
  assert.equal(run("floor.drops.length"), 2);
  console.log(JSON.stringify({result:"passed",combinations,blockedCases,
    cases:"Ghost click opening, release timing, two unique rewards, no duplicate release, landing and collection; dead/finished blocked; Human with zero Energy",
    limitation:"Local DOM/Canvas; no native browser"},null,2));
}
main().catch(error => {console.error(error);process.exitCode=1;});
