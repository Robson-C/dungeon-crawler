const assert = require("node:assert/strict");
const {setup} = require("./harness.cjs");

async function main() {
  const {run,inventory,elements,window,document,clickWorld,bag,drag,equipAbility} = await setup();
  const button=elements.get("open-inventory"),sellArea=elements.get("sell-dropzone");
  // Model these real DOM parents for the harness's outside-click containment check.
  inventory.append(elements.get("bag-slots"),sellArea);
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawInventoryFigure=()=>{}");
  function fresh() {
    run("startRun()");inventory.close();
    run(`floor.tiles.fill(1);floor.enemies=[];floor.drops=[];
      floor.stairs={left:800,right:832,top:400,bottom:432};
      Object.assign(player,{x:160,y:160,health:100,maxHealth:100,energy:100,maxEnergy:100,
        strength:10,armor:10,stamina:0,willpower:0,level:1,xp:0,finished:false});
      Math.random=()=>0;gameTime=0;previous=null;playerMoved=false;updateCamera();frame(0);`);
  }
  function enemy(health=100) {
    run(`floor.enemies=[{...enemySpawn,type:'skeleton',x:176,y:160,health:${health},maxHealth:${health},
      strength:18,armor:0,state:'recovery',remaining:1000,direction:Math.PI}];`);
  }

  fresh();clickWorld(280,160);run("frame(50)");
  const walking=run("playerOrder"),before=run("player.x");
  assert(walking,"The initial click must create a visible-world movement order");
  button.dispatch("click");assert(inventory.open);assert.equal(run("playerOrder"),walking);
  run("frame(100)");assert(run("player.x")>before,"Walking continues while inventory is open");
  // Click, rearrange and sell within the panel without changing the world order.
  run("inventoryView.addItem(gameItems.curvedSabre)");
  document.dispatch("pointerdown",{target:bag[0],button:0,isPrimary:true});
  bag[0].dispatch("click");assert(inventory.open);assert.equal(run("playerOrder"),walking);
  drag(bag[0],bag[1]);drag(bag[1],sellArea);
  assert.equal(run("player.manaPearls"),1);assert.equal(run("playerOrder"),walking);
  for(let time=150;time<=5000&&run("playerOrder!==null");time+=50)run(`frame(${time})`);
  assert.equal(run("playerOrder"),null);assert(Math.abs(run("player.x")-280)<=.35);
  assert(inventory.open,"Arrival does not close inventory");
  const arrived=run("player.x");run("frame(5050);frame(5100)");assert.equal(run("player.x"),arrived);

  const attackCases=[];
  for(const close of ["I","Escape","outside","button"]) {
    fresh();enemy(33);clickWorld(176,150);run("frame(50)");
    const order=run("playerOrder"),firstSwing=run("swing"),deadline=run("basicAttackReadyAt");
    assert(firstSwing);window.dispatch("keydown",{code:"KeyI"});
    assert(inventory.open);assert.equal(run("playerOrder"),order);assert.equal(run("swing"),firstSwing);
    assert.equal(run("basicAttackReadyAt"),deadline);
    const starts=[firstSwing.started];
    for(let time=100;time<=950;time+=50) {
      run(`frame(${time})`);
      const started=run("swing?.started");
      if(started!==undefined&&!starts.includes(started))starts.push(started);
    }
    assert.deepEqual(starts,[50,750],"Inventory preserves consecutive basic attacks and their cooldown");
    assert.equal(run("floor.enemies[0].health"),11,"Both attacks land while the panel is open");
    const secondSwing=run("swing"),secondDeadline=run("basicAttackReadyAt");assert(secondSwing);
    if(close==="I")window.dispatch("keydown",{code:"KeyI"});
    if(close==="Escape")window.dispatch("keydown",{code:"Escape"});
    if(close==="outside")clickWorld(250,220);
    if(close==="button")button.dispatch("click");
    assert(!inventory.open);assert.equal(run("playerOrder"),order);
    assert.equal(run("swing"),secondSwing);assert.equal(run("basicAttackReadyAt"),secondDeadline);
    for(let time=1000;time<=1800;time+=50)run(`frame(${time})`);
    assert.equal(run("floor.enemies[0].health"),0);assert.equal(run("playerOrder"),null);
    assert.equal(run("player.xp"),run("floor.enemies[0].experienceReward"));assert.equal(run("player.energy"),100);
    attackCases.push({close,starts,defeated:true});
  }

  // The panel also leaves the existing idle-hit reaction active.
  fresh();enemy();button.dispatch("click");
  run("floor.enemies[0].state='windup';floor.enemies[0].remaining=0;updateEnemy(floor.enemies[0],0,0)");
  assert.equal(run("player.health"),86.5);assert(run("playerOrder?.target===floor.enemies[0]"));
  run("floor.enemies[0].remaining=1000;frame(50);frame(200)");
  assert(run("floor.enemies[0].health<100"));assert(inventory.open);

  // An order to collect an already selected drop remains a world action too.
  fresh();run(`floor.drops=[{item:gameItems.curvedSabre,x:210,y:160,originX:210,originY:160,startedAt:-1000}];`);
  clickWorld(210,158);window.dispatch("keydown",{code:"KeyI"});
  assert.equal(run("playerOrder.type"),"pickup");
  for(let time=50;time<=3000&&run("playerOrder!==null");time+=50)run(`frame(${time})`);
  assert.equal(run("floor.drops.length"),0);assert.equal(bag.filter(slot=>slot.children.length).length,1);
  assert(inventory.open);

  // Opening still cancels unconfirmed aiming; committed skill effects continue.
  fresh();equipAbility("double");run("abilities.assign(0,'double')");
  window.dispatch("keydown",{code:"Digit1"});assert(run("abilities.isAiming()"));
  window.dispatch("keydown",{code:"KeyI"});assert(inventory.open);assert(!run("abilities.isAiming()"));
  assert.equal(run("player.energy"),100);
  window.dispatch("keydown",{code:"KeyI"});
  window.dispatch("keydown",{code:"Digit1"});clickWorld(200,150);
  const skillSwing=run("swing"),cooldown=run("abilities.inspect().cooldowns.get('double')");assert(skillSwing);
  button.dispatch("click");assert.equal(run("swing"),skillSwing);
  run("frame(100);frame(200);frame(400)");
  assert.equal(run("abilities.inspect().scheduled.length"),0,"The scheduled second cut completes with inventory open");
  assert.equal(run("abilities.inspect().cooldowns.get('double')"),cooldown);
  assert.equal(run("player.energy"),88);assert(inventory.open);

  // A real level choice remains a full pause even with a live inventory order.
  fresh();clickWorld(280,160);run("frame(50)");button.dispatch("click");
  const pausedOrder=run("playerOrder"),pauseX=run("player.x"),pauseTime=run("gameTime");
  run("gainExperience(experiencePerLevel)");assert(elements.get("level-up").open);assert(inventory.open);
  run("frame(5000)");assert.equal(run("gameTime"),pauseTime);assert.equal(run("player.x"),pauseX);
  elements.get("level-up-strength").dispatch("click");
  run("frame(7000)");assert.equal(run("player.x"),pauseX);assert(elements.get("level-up").open);
  elements.get("level-up-strength").dispatch("click");assert(!elements.get("level-up").open);
  run("frame(10000)");assert.equal(run("player.x"),pauseX,"Resume does not consume paused wall time");
  run("frame(10050)");assert(run("player.x")>pauseX);assert.equal(run("playerOrder"),pausedOrder);
  assert(inventory.open);

  console.log(JSON.stringify({result:"passed",attackCases,
    cases:"Live walking/arrival, panel clicks/rearrangement/sale, ongoing and repeated attacks, I/Esc/outside/button closing, cooldown, target death/XP, idle retaliation, pickup, aim cancellation, committed double cut and full level-choice pause/resume",
    limitation:"Local DOM/events and actual combat loop; native browser interaction unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
