const assert = require("node:assert/strict");
const { setup, itemName } = require("./harness.cjs");

async function main() {
  const { run, inventory, clickWorld, bag, equipAbility } = await setup();
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawHudPortrait=()=>{};drawInventoryFigure=()=>{}");
  let elapsed=0;
  function fresh(opened=false) {
    run(`startRun();floor.tiles.fill(1);floor.enemies=[];floor.drops=[];
      floor.chests=[{x:280,y:168,opened:${opened},openedAt:${opened?0:null},lootReleased:${opened}}];
      floor.stairs={left:800,right:832,top:800,bottom:832};
      Object.assign(player,{x:232,y:168,health:100,maxHealth:100,energy:100,maxEnergy:100,
        stamina:0,willpower:0,finished:false});
      gameTime=0;previous=null;Math.random=()=>.5;updateCamera();frame(0);`);
    inventory.close();elapsed=0;
  }
  function step(){elapsed+=25;run(`frame(${elapsed})`);}
  let connectedFloors=0;
  for(const seed of [1,42,191,19061,90001])for(const level of [1,15,30]) {
    run(`{const sample=generateFloor(${seed},${level});const walkable=sample.tiles.slice();
      for(const chest of sample.chests)walkable[tileAt(chest.x,chest.y)]=0;
      const reachable=distancesFrom(walkable,tileAt(sample.spawn.x,sample.spawn.y));
      globalThis.collisionConnected=walkable.every((tile,id)=>!tile||reachable[id]>=0);
      globalThis.collisionStairsReachable=reachable[tileAt((sample.stairs.left+sample.stairs.right)/2,(sample.stairs.top+sample.stairs.bottom)/2)]>=0;}`);
    assert(run("collisionConnected&&collisionStairsReachable"),"Solid chest cells cannot isolate rooms or stairs");connectedFloors++;
  }
  let heroSteps=0,enemySteps=0;
  for(const opened of [false,true]) {
    fresh(opened);
    assert(run("clearFloor(280,168,0)"),"The terrain remains floor, with a separate physical obstacle");
    for(const [x,y]of [[272,160],[280,160],[287.99,160],[272,168],[280,168],[287.99,175.99]]) {
      assert(run(`chestBlocksPoint(${x},${y},0)`));assert(!run(`canStand(${x},${y})`));
    }
    for(const [x,y]of [[264,168],[296,168],[280,152],[280,184]]) assert(run(`canStand(${x},${y})`));
    for(const [a,b]of [
      [{x:248,y:168},{x:312,y:168}],[{x:280,y:136},{x:280,y:200}],
      [{x:256,y:144},{x:304,y:192}],[{x:256,y:192},{x:304,y:144}],
      [{x:264,y:152},{x:296,y:184}]
    ]) {
      assert(!run(`playerPathClear(${JSON.stringify(a)},${JSON.stringify(b)})`));
      assert(!run(`clearPatrolPath(${JSON.stringify(a)},${JSON.stringify(b)},5)`));
      assert(!run(`decoyPathClear(${JSON.stringify(a)},${JSON.stringify(b)})`));
    }
    // Exact sweep catches a small corner clip even though both endpoints are clear.
    assert(!run("chestBlocksPoint(266.9,155.5,5)"));
    assert(!run("chestBlocksPoint(267.5,154.9,5)"));
    assert(run("chestBlocksPath({x:266.9,y:155.5},{x:267.5,y:154.9},5)"));

    for(const [start,goal]of [
      [{x:232,y:168},{x:312,y:168}], [{x:280,y:136},{x:280,y:200}],
      [{x:248,y:136},{x:312,y:200}], [{x:248,y:200},{x:312,y:136}]
    ]) {
      run(`clearPlayerOrder();Object.assign(player,${JSON.stringify(start)});updateCamera()`);
      clickWorld(goal.x,goal.y);assert.equal(run("playerOrder.type"),"move");
      for(let i=0;i<300&&run("playerOrder");i++) {
        const before=run("({x:player.x,y:player.y})");step();
        const after=run("({x:player.x,y:player.y})");
        assert(!run("chestBlocksPoint(player.x,player.y,radius)"));
        assert(!run(`chestBlocksPath(${JSON.stringify(before)},${JSON.stringify(after)},radius)`));heroSteps++;
      }
      assert.equal(run("playerOrder"),null);
      assert(Math.hypot(run("player.x")-goal.x,run("player.y")-goal.y)<=.35);
    }
    // Direct movement also cannot push into any of the four faces.
    for(const [start,dx,dy]of [
      [{x:264,y:168},1,0],[{x:296,y:168},-1,0],
      [{x:280,y:152},0,1],[{x:280,y:184},0,-1]
    ]) {
      run(`Object.assign(player,${JSON.stringify(start)})`);
      for(let i=0;i<20;i++) {
        run(`move(player,${dx},${dy},.05)`);
        assert(!run("chestBlocksPoint(player.x,player.y,radius)"));
      }
    }

    // Pursuit uses the same obstacle, not just the final movement check.
    run(`Object.assign(player,{x:312,y:168});floor.enemies=[{...enemySpawn,type:'skeleton',
      x:248,y:168,health:1000,maxHealth:1000,strength:0,state:'chase',stride:0}];`);
    let deviation=0;
    for(let i=0;i<240&&run("Math.hypot(player.x-floor.enemies[0].x,player.y-floor.enemies[0].y)>18");i++) {
      run(`gameTime+=25;updateEnemy(floor.enemies[0],gameTime,.025)`);
      assert(!run("chestBlocksPoint(floor.enemies[0].x,floor.enemies[0].y,floor.enemies[0].radius)"));
      deviation=Math.max(deviation,Math.abs(run("floor.enemies[0].y")-168));enemySteps++;
    }
    assert(deviation>13,"Enemy pursuit must detour");
    assert(run("Math.hypot(player.x-floor.enemies[0].x,player.y-floor.enemies[0].y)<=18"));
  }

  // Clicking an opened chest cell resolves to nearby reachable ground, not its interior.
  fresh(true);clickWorld(280,168);
  assert(run("playerOrder?.type==='move'"));assert(!run("chestBlocksPoint(playerOrder.target.x,playerOrder.target.y,radius)"));

  // The illusion cannot spawn/move inside the physical object, and routes around it.
  fresh();equipAbility("decoy");run("abilities.assign(0,'decoy');abilities.activate(0)");
  assert(!run("abilities.confirm({x:280,y:168})"));assert.equal(run("abilities.getDecoy()"),null);
  run("abilities.activate(0)");assert(run("abilities.confirm({x:248,y:168})"));
  assert(!run("commandDecoy(abilities.getDecoy(),{x:280,y:168})"));
  assert(run("commandDecoy(abilities.getDecoy(),{x:312,y:168})"));
  for(let i=0;i<150&&run("abilities.getDecoy().order");i++) {
    run("updateDecoy(abilities.getDecoy(),.025)");
    assert(!run("chestBlocksPoint(abilities.getDecoy().x,abilities.getDecoy().y,radius)"));
  }
  assert.equal(run("abilities.getDecoy().order"),null);

  // A physical hook cannot pull an enemy through the occupied cell.
  fresh();run(`Object.assign(player,{x:248,y:168});floor.enemies=[{...enemySpawn,
    x:312,y:168,health:1000,maxHealth:1000,state:'recovery',remaining:1000}];`);
  equipAbility("hook");run("abilities.assign(0,'hook');abilities.activate(0)");
  assert(run("abilities.confirm({x:312,y:158})"));
  for(let i=0;i<25;i++)run("gameTime+=25;abilities.tick(.025)");
  assert.equal(run("floor.enemies[0].x"),312);assert.equal(run("floor.enemies[0].health"),1000);

  // Open normally from each side/diagonal, then collect both items without entering the chest.
  for(const [dx,dy]of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]]) {
    fresh();run(`Object.assign(player,{x:280+${dx}*32,y:168+${dy}*32});updateCamera()`);
    clickWorld(280,158);assert.equal(run("playerOrder.type"),"chest");
    for(let i=0;i<120&&!run("floor.chests[0].opened");i++){
      step();assert(!run("chestBlocksPoint(player.x,player.y,radius)"));
    }
    assert(run("floor.chests[0].opened"));
    for(let i=0;i<12;i++)step();assert.equal(run("floor.drops.length"),2);
    assert(run("floor.drops.every(drop=>tileAt(drop.x,drop.y)!==tileAt(280,168)&&clearMovementFloor(drop.x,drop.y,radius))"));
    for(let item=0;item<2&&run("floor.drops.length");item++) {
      run("globalThis.collectGoal=tileCenter(tileAt(floor.drops[0].x,floor.drops[0].y));playerOrder={type:'move',target:collectGoal}");
      // Drive until this exact ground object is collected, retaining the collision checks.
      run("globalThis.collisionCollectDrop=floor.drops[0]");
      for(let i=0;i<200&&run("floor.drops.includes(collisionCollectDrop)");i++){
        step();assert(!run("chestBlocksPoint(player.x,player.y,radius)"));
      }
      assert(!run("floor.drops.includes(collisionCollectDrop)"));
    }
    assert.equal(bag.filter(slot=>itemName(slot)!=="vazio").length,2);
  }

  // Even an artificially sealed chest retains both rolled instances until a safe landing exists.
  fresh();run(`Object.assign(player,{x:264,y:168});openChest(floor.chests[0],0);
    floor.tiles.fill(0);floor.tiles[tileAt(280,168)]=1;
    globalThis.sealedRolls=0;Math.random=()=>{sealedRolls++;return 0};updateChests(240);
    globalThis.savedPending=floor.chests[0].pendingItems.slice();globalThis.firstSealedRolls=sealedRolls;`);
  assert.equal(run("floor.drops.length"),0);assert(!run("floor.chests[0].lootReleased"));
  assert.equal(run("savedPending.length"),2);
  run("updateChests(1000);updateChests(2000)");assert.equal(run("sealedRolls"),run("firstSealedRolls"));
  run("floor.tiles.fill(1);updateChests(2100)");assert.equal(run("floor.drops.length"),2);
  assert(run("floor.drops.every((drop,index)=>drop.item===savedPending[index])"));
  assert(run("floor.chests[0].lootReleased"));

  console.log(JSON.stringify({result:"passed",connectedFloors,heroSteps,enemySteps,
    cases:"Full-cell collision closed/open, exact corner sweep, hero paths/pushing, enemy pursuit/patrol paths, illusion, physical hook, eight opening directions, accessible loot, retained rewards when artificially sealed",
    limitation:"Local Node/Canvas and simulated events; no change to art or browser layout"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
