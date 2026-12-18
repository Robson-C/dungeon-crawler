const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup,itemName}=require("./harness.cjs");

async function main(){
  const {run,inventory,elements,clickWorld,bag,calls,raster,equipAbility}=await setup();
  const source=fs.readFileSync(path.join(__dirname,"..","game.js"),"utf8");
  const before=source.slice(source.indexOf("function generateFloor("),source.indexOf("function populateFloor("))
    .replace("if (!addFloorBoss(layout, seed, number)) layout = null;","");
  run(`globalThis.beforeBossFloor=(${before});globalThis.originalBossRandom=Math.random;`);
  assert.equal(run("dominantEnemyFamily([{type:'rat'},{type:'rat'},{type:'skeleton'}],()=>0)"),"rat");
  assert.equal(run("dominantEnemyFamily([{type:'rat'},{type:'skeleton'},{type:'rat',isBoss:true}],()=>0)"),"rat");
  assert.equal(run("dominantEnemyFamily([{type:'rat'},{type:'skeleton'}],()=>.999)"),"skeleton");
  for(const [roll,count]of [[0,1],[1/3-1e-8,1],[1/3,2],[2/3-1e-8,2],[2/3,3],[.99999,3]])
    assert.equal(run(`bossItemCount(()=>${roll})`),count);
  let maps=0;const families=new Set();
  for(let seed=0;seed<120;seed++)for(const level of [1,2,5,15,30,50,100]){
    run(`globalThis.bossFloor=generateFloor(${seed},${level});globalThis.referenceBossFloor=beforeBossFloor(${seed},${level});
      globalThis.generatedBoss=bossFloor.enemies.find(enemy=>enemy.isBoss);`);
    const map=run("bossFloor"),boss=run("generatedBoss"),common=map.enemies.filter(enemy=>!enemy.isBoss);
    assert.equal(map.enemies.filter(enemy=>enemy.isBoss).length,1);assert(common.length>=8&&common.length<=15);
    assert.equal(run("JSON.stringify({...bossFloor,enemies:bossFloor.enemies.filter(enemy=>!enemy.isBoss)})"),run("JSON.stringify(referenceBossFloor)"),"Boss does not replace/re-roll common enemies, map or chests");
    const counts=new Map();for(const enemy of common)counts.set(enemy.type,(counts.get(enemy.type)||0)+1);
    assert.equal(counts.get(boss.type),Math.max(...counts.values()));families.add(boss.type);
    const expected=run(`enemyStatsAtLevel('${boss.type}',${level})`);
    assert.equal(boss.level,level);assert.equal(boss.maxHealth,expected.maxHealth*2);assert.equal(boss.health,boss.maxHealth);
    assert.equal(boss.visualScale,1.5);assert.equal(boss.radius,9);
    for(const stat of ["strength","armor","stamina","power","willpower","energy","maxEnergy","fireResistance","iceResistance","poisonResistance","lightningResistance"])
      assert.equal(boss[stat],expected[stat],"Normal family stat: "+stat);
    const stair={x:(map.stairs.left+map.stairs.right)/2,y:(map.stairs.top+map.stairs.bottom)/2};
    const distance=Math.hypot(boss.x-stair.x,boss.y-stair.y)/16;
    assert(distance>=2-1e-9&&distance<=6+1e-9);
    assert(common.every(enemy=>Math.hypot(enemy.x-boss.x,enemy.y-boss.y)>=enemy.radius+boss.radius+3));
    assert(run("bossFloor.chests.every(chest=>Math.hypot(chest.x-generatedBoss.x,chest.y-generatedBoss.y)>=32)"));
    assert(run("{const saved=floor;floor=bossFloor;const ok=clearMovementFloor(generatedBoss.x,generatedBoss.y,generatedBoss.radius);floor=saved;ok}"));
    assert(run(`(()=>{const savedFloor=floor,savedX=player.x,savedY=player.y;
      floor={...bossFloor,enemies:[generatedBoss]};Object.assign(player,bossFloor.spawn);
      const route=findPlayerPath({x:(floor.stairs.left+floor.stairs.right)/2,y:(floor.stairs.top+floor.stairs.bottom)/2},0);
      floor=savedFloor;player.x=savedX;player.y=savedY;return route&&route.length>0;})()`),
      "Actual navigation reaches stairs with the boss alive");
    assert.equal(run(`JSON.stringify(generateFloor(${seed},${level}))`),run("JSON.stringify(bossFloor)"));maps++;
  }

  run("globalThis.bossDrawRoom=drawRoom;globalThis.bossDrawPlayer=drawPlayer;globalThis.bossDrawTarget=drawTarget;drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawHudPortrait=()=>{};drawInventoryFigure=()=>{}");
  async function fresh(level=1){
    await run("startRun()");
    run(`floor.tiles.fill(1);floor.chests=[];floor.drops=[];
      floor.stairs={left:800,right:832,top:800,bottom:832};depth=${level};
      Object.assign(player,{x:160,y:160,health:10000,maxHealth:10000,energy:100,maxEnergy:100,
        stamina:0,willpower:0,level:${level},xp:0,strength:1000,finished:false});
      floor.enemies=[{...enemySpawn,...enemyStatsAtLevel('skeleton',${level}),type:'skeleton',isBoss:true,
        visualScale:1.5,radius:9,x:178,y:160,health:1,maxHealth:80,state:'recovery',remaining:1000}];
      clearPlayerOrder();clearSwings();gameTime=0;previous=null;updateCamera();`);
    inventory.close();
  }
  for(const [roll,expected]of [[0,1],[.5,2],[.999,3]]){
    await fresh(15);run(`globalThis.bossRollCalls=0;Math.random=()=>{bossRollCalls++;return ${roll}};
      swing={direction:0,started:0,checked:0,hit:false,x:160,y:160};checkSwordHit(150);`);
    assert.equal(run("floor.enemies[0].health"),0);assert.equal(run("floor.drops.length"),expected);
    assert.equal(run("runStats.defeated"),1);assert.equal(run("runStats.enemyPoints"),150);
    assert(run("floor.enemies[0].experienceReward>=70&&floor.enemies[0].experienceReward<=130"));
    assert.equal(run("new Set(floor.drops.map(drop=>drop.item)).size"),expected);
    assert(run("floor.drops.every(drop=>drop.item.level>=itemLevelRange(depth).min&&drop.item.level<=itemLevelRange(depth).max&&clearMovementFloor(drop.x,drop.y,3))"));
    const snapshot=run("JSON.stringify({xp:player.xp,score:runStats,drops:floor.drops,rolls:bossRollCalls})");
    run("checkSwordHit(180);dropEnemyItem(floor.enemies[0]);updateEnemy(floor.enemies[0],500,.05)");
    assert.equal(run("JSON.stringify({xp:player.xp,score:runStats,drops:floor.drops,rolls:bossRollCalls})"),snapshot);
    run("inventoryView.clearBag();for(let n=0;n<30;n++)inventoryView.addItem(gameItems.shortSword);Object.assign(player,{x:floor.drops[0].x,y:floor.drops[0].y});frame(0);frame(1000)");
    assert.equal(run("floor.drops.length"),expected);assert.equal(bag.filter(slot=>itemName(slot)!=="vazio").length,30);
    run("inventoryView.clearBag()");
    let time=1050;
    while(run("floor.drops.length")&&time<2000){run(`Object.assign(player,{x:floor.drops[0].x,y:floor.drops[0].y});frame(${time})`);time+=50;}
    assert.equal(run("floor.drops.length"),0);assert.equal(bag.filter(slot=>itemName(slot)!=="vazio").length,expected);
  }
  await fresh();run("Math.random=()=>.99;floor.enemies[0].isBoss=false;floor.enemies[0].health=0;dropEnemyItem(floor.enemies[0])");
  assert.equal(run("floor.drops.length"),0,"Common monsters retain the 50% drop roll");
  await fresh();run("Math.random=()=>0;player.finished=true;floor.enemies[0].health=0;dropEnemyItem(floor.enemies[0])");
  assert.equal(run("floor.drops.length"),0);

  for (const skill of ['fire','poison']) {
    await fresh(15);equipAbility(skill);
    run(`Math.random=()=>.5;player.power=100;abilities.assign(0,'${skill}');abilities.activate(0);
      abilities.confirm({x:178,y:${skill==='poison'?160:150}});`);
    for (let time=0;time<=1500;time+=50) run(`frame(${time})`);
    assert.equal(run("floor.enemies[0].health"),0);
    assert.equal(run("floor.drops.length"),2);
    assert.equal(run("runStats.defeated"),1);
    const reward=run("floor.enemies[0].experienceReward");
    run("dropEnemyItem(floor.enemies[0])");
    assert.equal(run("player.xp"),reward);
    assert.equal(run("floor.drops.length"),2);
  }
  await fresh();
  assert(run(`(()=>{const normal={...enemyStatsAtLevel('skeleton',15)},boss={...normal};
    boss.maxHealth*=2;normal.health=normal.maxHealth/2;boss.health=boss.maxHealth/2;
    normal.energy=boss.energy=0;const normalBefore=normal.health,bossBefore=boss.health;
    regenerateActorResources(normal,.05);regenerateActorResources(boss,.05);
    return Math.abs((boss.health-bossBefore)-2*(normal.health-normalBefore))<1e-9&&boss.energy===normal.energy;})()`));

  // Optional means no kill gate and an actual route to descent with this boss alive.
  let optionalRoutes=0;
  for(const seed of [1,42,191,19061,90001]){
    await run("startRun()");
    run(`floor=generateFloor(${seed},15);depth=15;floor.enemies=floor.enemies.filter(enemy=>enemy.isBoss);
      Object.assign(player,floor.spawn,{health:100000,maxHealth:100000,stamina:0,willpower:0});
      globalThis.aliveStairBoss=floor.enemies[0];globalThis.stairGoal={x:(floor.stairs.left+floor.stairs.right)/2,y:(floor.stairs.top+floor.stairs.bottom)/2};
      globalThis.optionalRoute=findPlayerPath(stairGoal,0);`);
    assert(run("optionalRoute&&optionalRoute.length>0"));
    // Follow real movement/order checks; keep boss alive and stationary for route proof.
    run("playerOrder={type:'move',target:stairGoal};gameTime=0");
    for(let step=0;step<2000&&run("playerOrder");step++)run("gameTime+=50;updatePlayerOrder(gameTime,.05)");
    assert.equal(run("playerOrder"),null);assert(run("Math.hypot(player.x-stairGoal.x,player.y-stairGoal.y)<.35"));
    const depth=run("depth");run("updateSimulation(gameTime,0)");assert.equal(run("depth"),depth+1);
    assert(run("aliveStairBoss.health>0"));optionalRoutes++;
  }
  // Live collision, selection beyond normal height and equal incoming damage.
  await fresh();run("floor.enemies[0].health=80;player.strength=10;floor.enemies[0].x=184;updateCamera()");
  assert(!run("canStand(172,160)"));assert(run("canStand(169,160)"));
  // A radius-9 body spans three cells: a central wall cannot hide between its corners.
  run("globalThis.wallCell=tileAt(168,168);floor.tiles[wallCell]=0");
  assert(!run("clearFloor(168,168,9)"));
  assert(!run("floorFootprintFits(floor.tiles,168,168,9)"));
  run("floor.tiles[wallCell]=1");
  const height=run("enemyArtData.skeleton.height");
  assert(run(`enemyAt({x:184,y:160-${height}*1.4})===floor.enemies[0]`));
  clickWorld(184,160-height*1.4);assert.equal(run("playerOrder.type"),"attack");
  run("clearPlayerOrder();floor.enemies[0].x=176;floor.enemies[0].strength=27;floor.enemies[0].state='windup';floor.enemies[0].direction=Math.PI;floor.enemies[0].remaining=0;player.health=100;player.armor=10;updateEnemy(floor.enemies[0],0,0)");
  assert.equal(run("player.health"),79.75,"Boss does not gain an unapproved damage multiplier");

  // Every sprite/animation is scaled around its feet, with the same atlas frames.
  const context=elements.get("room").getContext("2d");let scaleCases=0;
  for(const type of run("Object.keys(enemyArtData)"))for(const direction of [0,Math.PI/4,Math.PI/2,Math.PI,Math.PI*1.5]){
    const captures=[];
    for(const scale of [1,1.5]){
      calls.length=0;run(`ctx.resetTransform();globalThis.paintBoss={...enemySpawn,...enemyStatsAtLevel('${type}',1),
        type:'${type}',x:100,y:100,visualScale:${scale},direction:${direction},lookDirection:${direction},moving:true,stride:7};bossDrawTarget(paintBoss,100)`);
      const call=calls.find(call=>call.src===run(`enemyArtData['${type}'].image`));assert(call);captures.push(call);
      assert.equal(context.getTransform().a,1);assert.equal(context.getTransform().d,1);
    }
    const normal=captures[0],boss=captures[1];
    assert.deepEqual(boss.args,normal.args,"Only presentation scale changes, not atlas cropping");
    assert(Math.abs(Math.hypot(boss.matrix[0],boss.matrix[1])/Math.hypot(normal.matrix[0],normal.matrix[1])-1.5)<1e-9);scaleCases++;
  }
  await fresh();run("floor.enemies[0].health=80;damageNumbers.length=0;addDamageNumber(floor.enemies[0],5)");
  assert(run("damageNumbers[0].y<floor.enemies[0].y-enemyArtData.skeleton.height*1.5"));

  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/chefe-andar-20261130"],{encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  const board=raster.createCanvas(1000,260),ink=board.getContext("2d");
  run("Math.random=originalBossRandom;floor.chests=[];floor.enemies=[];floor.appearance={theme:0,seed:19061,regions:[]}");
  for(const [index,type]of Array.from(run("Object.keys(enemyArtData)")).entries()){
    run(`ctx.setTransform(3,0,0,3,-200*3,-180*3);bossDrawRoom(0,200,180);
      bossDrawTarget({...enemySpawn,...enemyStatsAtLevel('${type}',15),type:'${type}',x:222,y:230},100);
      bossDrawTarget({...enemySpawn,...enemyStatsAtLevel('${type}',15),type:'${type}',x:253,y:230,visualScale:1.5,isBoss:true},100);`);
    ink.drawImage(elements.get("room").surface,0,0,210,240,index*200,0,200,229);
  }
  const preview=path.resolve(evidence,"familias-normal-chefe.png");fs.writeFileSync(preview,board.toBuffer("image/png"));
  fs.writeFileSync(path.join(evidence,"resultado.json"),JSON.stringify({maps,families:[...families],optionalRoutes,scaleCases},null,2));
  console.log(JSON.stringify({result:"passed",maps,dominantFamilies:[...families],optionalRoutes,scaleCases,preview,
    cases:"Extra dominant family, seeded ties, 2–6 tiles, collision/HP, normal stats, stair route alive, selection and feet scale, 1–3 independent guaranteed items, unique XP/score/drop, full bag and collection, common drops preserved",
    limitation:"Local generator, actual movement/rendering/events with simulated DOM; native browser pending"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
