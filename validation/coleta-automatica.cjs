const assert = require("node:assert/strict");
const { setup } = require("./catalogo-idiomas.cjs");
const { itemName } = require("./harness.cjs");

async function main() {
  const { run, bag, inventory, elements, clickWorld, drag, window, document } = await setup();
  // Use the actual frame/order/inventory paths without repeatedly painting scenery.
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawHudPortrait=()=>{};drawInventoryFigure=()=>{}");
  let elapsed = 0;
  const count = () => bag.filter(slot => itemName(slot) !== "vazio").length;
  async function fresh(x = 168, y = 168) {
    document.hidden = false;window.dispatch("focus");
    await run("startRun()");
    run(`characterLoading.stop();floor.tiles.fill(1);floor.enemies=[];floor.drops=[];
      floor.stairs={left:800,right:832,top:800,bottom:832};
      Object.assign(player,{x:${x},y:${y},health:100,maxHealth:100,energy:100,maxEnergy:100,
        stamina:0,willpower:0,finished:false});
      gameTime=0;previous=null;Math.random=()=>.5;updateCamera();frame(0);`);
    inventory.close();elapsed = 0;
  }
  function drop(x, y, name = "Item de coleta", startedAt = -1000) {
    // A real catalog id would override the fixture label with the translated item name.
    run(`floor.drops.push({item:{...gameItems.curvedSabre,id:"test-pickup",name:${JSON.stringify(name)}},
      x:${x},y:${y},originX:${x},originY:${y},startedAt:${startedAt}})`);
  }
  function step(count = 1) {
    for (let index = 0; index < count; index++) { elapsed += 50;run(`frame(${elapsed})`); }
  }
  function arrive() {
    for (let index = 0; index < 300 && run("playerOrder!==null"); index++) step();
    assert.equal(run("playerOrder"), null, "The click order must complete");
  }

  // Even a tiny gap across an edge prevents collection; every point within the cell qualifies.
  let boundaryCases = 0;
  for (const [x, y] of [[175.999,168],[176,168],[159.999,168],
    [168,176],[168,159.999],[176,176],[159.999,159.999],[160,160]]) {
    await fresh();drop(x,y);step();
    const sameCell = Math.floor(x/16) === 10 && Math.floor(y/16) === 10;
    assert.equal(count(), sameCell ? 1 : 0, `Cell boundary ${x},${y}`);
    assert.equal(run("floor.drops.length"), sameCell ? 0 : 1);boundaryCases++;
  }
  await fresh(161,161);drop(175.5,175.5);step();
  assert.equal(count(),1,"Same-cell collection is not limited by the old radius of ten");

  // An ordinary movement order collects intermediate cells without a new click or a stop.
  await fresh(136,168);drop(168,168,"Primeiro");drop(184,168,"Segundo");drop(200,168,"Terceiro");
  clickWorld(248,168);const route = run("playerOrder");
  while (count() < 3 && elapsed < 3000) {
    step();assert.equal(run("playerOrder"),route,"Automatic pickup preserves the movement order");
  }
  assert.equal(count(),3);assert.equal(run("floor.drops.length"),0);arrive();
  assert(Math.abs(run("player.x")-248)<=.35);step(5);assert.equal(count(),3);

  // Clicking does not collect from the adjacent cell, even at distance two.
  await fresh(159,168);drop(161,168);clickWorld(161,166);
  assert.equal(run("playerOrder.type"),"pickup");
  run("updatePlayerOrder(gameTime,0)");assert.equal(count(),0);
  assert.equal(run("floor.drops.length"),1);step();
  assert.equal(run("tileAt(player.x,player.y)"),run("tileAt(161,168)"));
  assert.equal(count(),1);assert.equal(run("playerOrder"),null);

  // Centering the route makes a wall-adjacent landing reachable without entering the wall.
  await fresh(216,168);run("for(let row=0;row<rows;row++)floor.tiles[row*columns+9]=0");
  drop(161,168);clickWorld(161,166);arrive();assert.equal(count(),1);
  assert(run("canStand(player.x,player.y)"));
  await fresh(136,168);run("for(let row=0;row<rows;row++)floor.tiles[row*columns+9]=0");
  drop(168,168);clickWorld(168,166);step(20);
  assert.equal(count(),0);assert.equal(run("floor.drops.length"),1);
  assert.equal(run("player.x"),136);assert.equal(run("playerOrder"),null);

  // Do not steal a flying item from its future landing cell.
  await fresh();drop(168,168,"Queda",0);step(11);
  assert.equal(count(),0);assert.equal(run("floor.drops.length"),1);
  step();assert.equal(run("gameTime"),600);assert.equal(count(),1);
  step(10);assert.equal(count(),1);

  // Full bags keep exact instances and do not spam warnings or block movement.
  await fresh();drop(168,168,"Restante A");drop(168,168,"Restante B");
  run(`globalThis.keptDrop=floor.drops[0];globalThis.keptItem=keptDrop.item;
    for(let index=0;index<30;index++)inventoryView.addItem(gameItems.shortSword);
    tellPlayer('Aviso anterior');`);
  const fullBag = bag.map(itemName);step(20);
  assert.deepEqual(bag.map(itemName),fullBag);assert.equal(run("floor.drops.length"),2);
  assert(run("floor.drops[0]===keptDrop&&floor.drops[0].item===keptItem"));
  assert.equal(elements.get("game-feedback").textContent,"Aviso anterior");
  // Free a slot through the real sale flow, while still standing on the item.
  inventory.show();drag(bag[0],elements.get("sell-dropzone"));assert.equal(count(),29);
  step();assert.equal(count(),30);assert.equal(itemName(bag[0]),"Restante A");
  assert.equal(run("floor.drops.length"),1);step(10);assert.equal(run("floor.drops.length"),1);
  inventory.close();clickWorld(248,168);arrive();
  assert(Math.abs(run("player.x")-248)<=.35);assert.equal(run("floor.drops.length"),1);

  // Pickup leaves a live attack and an open inventory intact.
  await fresh();inventory.show();drop(168,168);
  run(`floor.enemies=[{...enemySpawn,x:184,y:168,health:1000,maxHealth:1000,
    state:'recovery',remaining:1000}];playerOrder={type:'attack',target:floor.enemies[0]};`);
  const attack = run("playerOrder");step();assert.equal(count(),1);
  assert.equal(run("playerOrder"),attack);assert(inventory.open);assert(run("swing!==null"));

  // Pauses, death and a hidden game cannot collect; resuming can.
  for (const pause of ["level","death","finished","hidden"]) {
    await fresh();drop(168,168);
    if (pause === "level") run("gainExperience(experiencePerLevel)");
    if (pause === "death") run("player.health=0");
    if (pause === "finished") run("player.finished=true");
    if (pause === "hidden") run("game.hidden=true");
    step();assert.equal(count(),0,pause);assert.equal(run("floor.drops.length"),1);
    if (pause === "level") {
      elements.get("level-up-strength").dispatch("click");
      elements.get("level-up-strength").dispatch("click");
    }
    if (pause === "death") run("player.health=100;player.finished=false");
    if (pause === "finished") run("player.finished=false");
    if (pause === "hidden") run("game.hidden=false");
    step();assert.equal(count(),1,"Resume "+pause);
  }
  await fresh();drop(168,168);window.dispatch("blur");step();assert.equal(count(),1,"Collection continues without focus");window.dispatch("focus");

  // Collect in the old floor before stairs transition, once, keeping the bag.
  await fresh();drop(168,168,"Na escada");
  const initialDepth = run("depth");
  run("floor.stairs={left:160,right:175,top:160,bottom:175}");step();
  assert.equal(run("depth"),initialDepth+1);assert.equal(count(),1);
  assert.equal(itemName(bag[0]),"Na escada");assert.equal(run("floor.drops.length"),0);
  step();assert.equal(count(),1);

  console.log(JSON.stringify({result:"passed",boundaryCases,
    cases:"Same-cell rule, walking through loot, click approach, wall-hugging/unreachable drops, landing, full bag, sale/free slot, multiple items, no duplicates, live attack/inventory, pause/death, stairs",
    validation:"Actual frame and pointer/inventory handlers in local Node/Canvas; no layout changes"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
