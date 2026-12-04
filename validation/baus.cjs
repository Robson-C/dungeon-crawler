const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), cp = require("node:child_process");
const { setup, itemName } = require("./harness.cjs");

async function main() {
  const {run,inventory,bag,elements,clickWorld,window,document,calls,loaded,raster} = await setup();
  run("globalThis.chestOriginalRandom=Math.random;globalThis.realDrawRoom=drawRoom;globalThis.realDrawPlayer=drawPlayer;globalThis.realDrawTarget=drawTarget;drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawHudPortrait=()=>{};drawInventoryFigure=()=>{}");
  for (const [roll,count] of [[0,0],[.499999,0],[.5,1],[.899999,1],[.9,2],[.999999,2]])
    assert.equal(run(`chestCount(()=>${roll})`),count);

  // Same seed: identical chest placement, with unchanged existing maps/enemies.
  const source=fs.readFileSync(path.join(__dirname,"..","game.js"),"utf8");
  const generator=source.slice(source.indexOf("function generateFloor("),source.indexOf("function populateFloor("))
    .replace("layout.chests = createFloorChests(layout, seed, number);","")
    .replace("if (!addFloorBoss(layout, seed, number)) layout = null;","");
  run(`globalThis.beforeChestsGenerator=(${generator})`);
  let floorCases=0,totalChests=0;
  const counts=[0,0,0];
  for (const seed of [1,7,42,191,800,19061,47219,90001,123456,0x7fffffff]) for (const depth of [1,2,3,15,30,100]) {
    run(`globalThis.chestFloor=generateFloor(${seed},${depth});globalThis.oldFloor=beforeChestsGenerator(${seed},${depth})`);
    assert(run("JSON.stringify({...chestFloor,enemies:chestFloor.enemies.filter(enemy=>!enemy.isBoss),chests:undefined})===JSON.stringify(oldFloor)"),"Existing common generation must remain unchanged");
    assert(run(`JSON.stringify(chestFloor.chests)===JSON.stringify(createFloorChests(chestFloor,${seed},${depth}))`));
    const chests=run("chestFloor.chests");assert(chests.length<=2);counts[chests.length]++;
    for (let index=0;index<chests.length;index++) {
      run(`globalThis.testChest=chestFloor.chests[${index}]`);
      assert(run("distancesFrom(chestFloor.tiles,tileAt(chestFloor.spawn.x,chestFloor.spawn.y))[tileAt(testChest.x,testChest.y)]>=chestRules.spawnTiles"));
      assert(run("Math.hypot(testChest.x-chestFloor.spawn.x,testChest.y-chestFloor.spawn.y)>=chestRules.spawnTiles*tileSize"));
      assert(run("Math.hypot(testChest.x-(chestFloor.stairs.left+chestFloor.stairs.right)/2,testChest.y-(chestFloor.stairs.top+chestFloor.stairs.bottom)/2)>=chestRules.stairsTiles*tileSize"));
      assert(run("chestFloor.enemies.every(enemy=>Math.hypot(enemy.x-testChest.x,enemy.y-testChest.y)>=tileSize*2)"));
      assert.equal(chests[index].opened,false);assert.equal(chests[index].lootReleased,false);
      for (let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)
        assert(run(`chestFloor.tiles[tileAt(testChest.x,testChest.y)+${dy}*columns+${dx}]===1`));
      if(index)assert(Math.hypot(chests[0].x-chests[index].x,chests[0].y-chests[index].y)>=80);
      totalChests++;
    }
    floorCases++;
  }
  assert(counts.every(count=>count>0),"The deterministic sample must exercise zero, one and two chests");

  let elapsed=0;
  function fresh(x=168,y=168) {
    document.hidden=false;window.dispatch("focus");
    run(`startRun();floor.tiles.fill(1);floor.enemies=[];floor.drops=[];
      floor.chests=[{x:280,y:168,opened:false,openedAt:null,lootReleased:false}];
      floor.stairs={left:800,right:832,top:800,bottom:832};
      Object.assign(player,{x:${x},y:${y},health:100,maxHealth:100,energy:100,maxEnergy:100,
        stamina:0,willpower:0,finished:false});
      gameTime=0;previous=null;Math.random=()=>0;updateCamera();frame(0);`);
    inventory.close();elapsed=0;
  }
  function step(n=1){for(let i=0;i<n;i++){elapsed+=50;run(`frame(${elapsed})`);}}
  function approach(){clickWorld(280,158);assert.equal(run("playerOrder.type"),"chest");
    let maxY=run("player.y");
    for(let i=0;i<150&&run("!floor.chests[0].opened");i++){step();maxY=Math.max(maxY,run("player.y"));}
    assert(run("floor.chests[0].opened"));return maxY;}
  const occupied=()=>bag.filter(slot=>itemName(slot)!=="vazio").length;

  // World click follows a route, opens at the side, then emits exactly two drops.
  fresh();run("globalThis.openingSnapshot=JSON.stringify({xp:player.xp,score:runStats,energy:player.energy,equipment:inventoryView.getEquippedItems()})");
  run("globalThis.chestRolls=0;Math.random=()=>{chestRolls++;return 0}");
  clickWorld(280,158);assert.equal(run("player.x"),168);step();
  assert(!run("floor.chests[0].opened"));assert.equal(run("chestRolls"),0);
  for(let i=0;i<150&&run("!floor.chests[0].opened");i++)step();
  assert(run("floor.chests[0].opened"));assert.equal(run("playerOrder"),null);
  assert(run("Math.hypot(player.x-280,player.y-168)<=chestRules.reach"));
  assert(run("Math.hypot(player.x-280,player.y-168)>16"));
  assert.equal(run("chestRolls"),0);assert.equal(run("floor.drops.length"),0);
  run("updateChests(floor.chests[0].openedAt+239)");assert.equal(run("floor.drops.length"),0);
  run("gameTime=floor.chests[0].openedAt+240;updateChests(gameTime)");
  assert.equal(run("floor.drops.length"),2);assert(run("floor.chests[0].lootReleased"));
  assert(run("floor.drops[0].item!==floor.drops[1].item"));
  assert(run("floor.drops.every(drop=>drop.originX===280&&drop.originY===168&&clearFloor(drop.x,drop.y,3)&&clearPath({x:280,y:168},drop,3))"));
  assert.equal(run("JSON.stringify({xp:player.xp,score:runStats,energy:player.energy,equipment:inventoryView.getEquippedItems()})"),run("openingSnapshot"));
  const randomAfter=run("chestRolls"),dropSnapshot=run("JSON.stringify(floor.drops)");
  run("updateChests(gameTime+10000);updateChests(gameTime+10000)");
  assert.equal(run("chestRolls"),randomAfter);assert.equal(run("JSON.stringify(floor.drops)"),dropSnapshot);
  assert(!run("openChest(floor.chests[0],gameTime)"));

  // Loot uses the existing floor-level rules across all item categories.
  for(const depth of [1,15,30])for(let category=0;category<6;category++) {
    fresh(264,168);run(`depth=${depth};globalThis.savedChestGenerator=createDroppedItem;
      globalThis.requestedChestLevels=[];
      createDroppedItem=(number)=>{requestedChestLevels.push(number);let first=true;
        return savedChestGenerator(number,()=>{if(first){first=false;return ${(category+.5)/6}}return .5})};
      openChest(floor.chests[0],0);updateChests(240);createDroppedItem=savedChestGenerator;`);
    assert.deepEqual(Array.from(run("requestedChestLevels")),[depth,depth]);
    assert.equal(run("floor.drops.length"),2);
    assert(run(`floor.drops.every(drop=>drop.item.category===itemDropCategories[${category}])`));
    assert(run(`floor.drops.every(drop=>drop.item.level>=itemLevelRange(${depth}).min&&drop.item.level<=itemLevelRange(${depth}).max)`));
  }

  // Full bag still opens and retains both exact rewards, including after landing.
  fresh(264,168);run("for(let i=0;i<30;i++)inventoryView.addItem(gameItems.shortSword)");
  approach();step(5);assert.equal(run("floor.drops.length"),2);
  run("globalThis.fullChestItems=floor.drops.map(drop=>drop.item)");
  run("Object.assign(player,{x:floor.drops[0].x,y:floor.drops[0].y})");step(20);
  assert.equal(occupied(),30);assert.equal(run("floor.drops.length"),2);
  assert(run("floor.drops.every((drop,index)=>drop.item===fullChestItems[index])"));
  run("inventoryView.clearBag()");step();assert(occupied()>=1);
  if(run("floor.drops.length")){run("Object.assign(player,{x:floor.drops[0].x,y:floor.drops[0].y})");step();}
  assert.equal(occupied(),2);assert.equal(run("floor.drops.length"),0);step(10);assert.equal(occupied(),2);
  assert(run("floor.chests[0].opened&&floor.chests[0].lootReleased"));

  // Wall route goes around; a sealed destination is refused without opening.
  fresh();run("for(let row=0;row<=13;row++)floor.tiles[row*columns+13]=0");
  assert(approach()>220,"The approach must go around the bottom of the wall");
  fresh();run("for(let row=0;row<rows;row++)floor.tiles[row*columns+13]=0");
  clickWorld(280,158);step(5);assert.equal(run("playerOrder"),null);assert(!run("floor.chests[0].opened"));
  assert.equal(run("floor.drops.length"),0);
  // Walking beyond a closed chest must detour around its solid cell without opening it.
  fresh();clickWorld(304,168);
  let detour=0;
  for(let i=0;i<100&&run("playerOrder");i++){
    step();detour=Math.max(detour,Math.abs(run("player.y")-168));
    assert(!run("chestBlocksPoint(player.x,player.y,radius)"));
  }
  assert(detour>13,"The hero must go around the entire cell and body clearance");
  assert(Math.abs(run("player.x")-304)<=.35);assert(!run("floor.chests[0].opened"));

  // Enemy/drop/ability priorities and cancel keep the established controls.
  fresh();run("floor.enemies=[{...enemySpawn,x:280,y:168,health:100}]");
  clickWorld(280,158);assert.equal(run("playerOrder.type"),"attack");
  fresh();run("floor.drops=[{item:gameItems.curvedSabre,x:280,y:156,originX:280,originY:156,startedAt:-1000}]");
  clickWorld(280,154);assert.equal(run("playerOrder.type"),"pickup");
  fresh();clickWorld(280,158);window.dispatch("keydown",{code:"Escape"});step(40);
  assert(!run("floor.chests[0].opened"));
  fresh();clickWorld(280,158);window.dispatch("keydown",{code:"KeyI"});
  for(let i=0;i<100&&!run("floor.chests[0].opened");i++)step();
  assert(run("floor.chests[0].opened"));assert(inventory.open);

  // Pausing keeps the release pending; resuming emits it once. End/death cannot open.
  for(const pause of ["level","hidden"]) {
    fresh(264,168);approach();
    if(pause==="level")run("gainExperience(experiencePerLevel)");
    if(pause==="hidden")run("game.hidden=true");
    step(20);assert.equal(run("floor.drops.length"),0);
    if(pause==="level")for(let i=0;i<2;i++)elements.get("level-up-strength").dispatch("click");
    if(pause==="hidden")run("game.hidden=false;previous=null");
    step(8);assert.equal(run("floor.drops.length"),2,pause);
  }
  fresh(264,168);approach();window.dispatch("blur");step(20);
  assert.equal(run("floor.drops.length"),2,"Chest opening and release continue without focus");window.dispatch("focus");
  for(const condition of ["player.health=0","player.finished=true"]) {
    fresh(264,168);run(condition);assert(!run("openChest(floor.chests[0],0)"));assert.equal(run("floor.drops.length"),0);
  }
  fresh(264,168);approach();run("globalThis.oldChests=floor.chests;enterFloor(depth+1)");
  assert(run("floor.chests!==oldChests"));assert.equal(run("floor.drops.length"),0);
  assert(!run("openChest(oldChests[0],gameTime)"));
  run("startRun()");assert.equal(occupied(),0);assert(run("floor.chests.every(chest=>!chest.opened)"));

  // Atlas and actual renderer: alpha, four timed crops, shared baseline, no draw mutation/RNG.
  const image=loaded.get("assets/gameplay-chests.png");assert.equal(image.width,2172);assert.equal(image.height,724);
  const surface=raster.createCanvas(image.width,image.height),ink=surface.getContext("2d");ink.drawImage(image,0,0);
  const pixels=ink.getImageData(0,0,image.width,image.height).data;
  let transparent=0,opaque=0;
  for(let i=3;i<pixels.length;i+=4){if(pixels[i]===0)transparent++;if(pixels[i]>=250)opaque++;}
  assert(transparent>image.width*image.height*.35);assert(opaque>image.width*image.height*.2);
  fresh();run("Math.random=()=>{throw Error('Drawing cannot roll rewards')};globalThis.paintChest={x:280,y:168,opened:true,openedAt:0,lootReleased:false}");
  for(const [time,frame]of [[0,0],[119,0],[120,1],[240,2],[360,3],[5000,3]]) {
    calls.length=0;run(`drawChest(ctx,paintChest,${time})`);
    const call=calls.find(call=>call.src==="assets/gameplay-chests.png");assert(call);
    assert.equal(call.args[0],frame*543);assert.equal(call.args[2],543);assert.equal(call.args[3],724);
  }
  assert(!run("paintChest.lootReleased"));
  run("Math.random=chestOriginalRandom");

  // A local game-renderer preview, distinct from a native browser capture.
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/baus-20261130"],{encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  fresh(235,230);run("floor.chests=[{x:280,y:230,opened:false,openedAt:null,lootReleased:false}];updateCamera()");
  const preview=raster.createCanvas(1000,220),previewInk=preview.getContext("2d");
  for(let index=0;index<4;index++) {
    run(`floor.chests[0].opened=${index>0};floor.chests[0].openedAt=0;
      ctx.setTransform(3,0,0,3,-190*3,-172*3);ctx.clearRect(190,172,170,110);
      realDrawRoom(${index*120},190,172);realDrawPlayer(0);drawChest(ctx,floor.chests[0],${index*120});`);
    previewInk.drawImage(elements.get("room").surface,0,0,375,330,index*250,0,250,220);
  }
  const previewPath=path.resolve(evidence,"baus-no-cenario.png");fs.writeFileSync(previewPath,preview.toBuffer("image/png"));
  fs.writeFileSync(path.join(evidence,"results.json"),JSON.stringify({floorCases,totalChests,counts},null,2));
  console.log(JSON.stringify({result:"passed",floorCases,totalChests,counts,preview:previewPath,
    cases:"Probability boundaries, seed/map preservation, reachable placements, exactly two independent rewards at floor level, no XP/score, duplicate clicks, full bag, wall routes, priorities, cancel, live inventory, pause/death/floor/reset, alpha and animation crops",
    limitation:"Local Node/Canvas and simulated events; native browser unavailable"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
