const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const {run,inventory,elements,clickWorld,window,equipAbility} = await setup();
  // Combat uses the real loop; artwork is irrelevant to order selection and timing.
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{}");
  function fresh() {
    inventory.close();elements.get("level-up").close();
    run(`game.hidden=false;end.hidden=true;inventoryView.reset();abilities.reset();
      clearPlayerOrder();clearSwings();gameTime=0;previous=null;basicAttackReadyAt=0;
      doubleUntil=0;doubleAnimationUntil=0;playerMoved=false;stride=0;regenerationElapsedMs=0;
      levelUpPending=0;resetLevelUpChoice();floor.tiles.fill(1);floor.drops=[];
      floor.stairs={left:800,right:832,top:400,bottom:432};
      Object.assign(player,{x:160,y:160,health:100,maxHealth:100,energy:100,maxEnergy:100,
        armor:10,strength:10,stamina:0,willpower:0,level:1,xp:0,finished:false});
      floor.enemies=[{...enemySpawn,type:'skeleton',x:176,y:160,health:100,maxHealth:100,
        strength:18,armor:0,state:'recovery',remaining:1000,direction:Math.PI}];
      Math.random=()=>0;updateCamera();`);
  }
  function hit(index=0) {
    run(`floor.enemies[${index}].state='windup';floor.enemies[${index}].remaining=0;
      updateEnemy(floor.enemies[${index}],gameTime,0)`);
  }
  const reaction = () => run("playerOrder?.type==='attack' && playerOrder.target===floor.enemies[0]");

  fresh();hit();assert.equal(run("player.health"),86.5);assert(reaction());
  assert.equal(run("swing"),null,"An impact selects the aggressor without bypassing the normal attack loop");
  run("floor.enemies[0].remaining=1000");
  const starts=[];let last=-1;
  for(let time=0;time<=1500;time+=50) {
    run(`frame(${time})`);
    const start=run("swing?.started");
    if(start!==undefined&&start!==last){starts.push(start);last=start;}
  }
  assert.deepEqual(starts,[0,700,1400],"Retaliation uses the regular 700ms attack interval");
  assert(run("floor.enemies[0].health<100"),"Automatic selection produces real basic-attack damage");
  assert.equal(run("player.energy"),100,"Retaliation does not cast abilities");

  // A hit cannot reset a cooldown that was already running.
  fresh();run("basicAttackReadyAt=900");hit();run("floor.enemies[0].remaining=1000;frame(0);frame(899)");
  assert.equal(run("swing"),null);run("frame(900)");assert.equal(run("swing.started"),900);

  // Walking, a blocked movement order, collection and an existing attack keep their identity.
  const preserved=[];
  for(const kind of ["move","blocked-move","pickup","attack"]) {
    fresh();
    if(kind==="move"||kind==="blocked-move") {
      clickWorld(240,160);
      if(kind==="blocked-move")run("for(let row=0;row<rows;row++)floor.tiles[row*columns+13]=0");
    } else if(kind==="pickup") {
      run(`floor.drops=[{item:gameItems.curvedSabre,x:220,y:160,originX:220,originY:160,startedAt:-1000}];`);
      clickWorld(220,158);
    } else {
      run("floor.enemies.push({...floor.enemies[0],x:160,y:176})");clickWorld(160,166);
      assert(run("playerOrder.target===floor.enemies[1]"));
    }
    const order=run("playerOrder");assert(order);
    hit();assert.equal(run("player.health"),86.5);assert.equal(run("playerOrder"),order);
    run("clearPlayerOrder();floor.enemies.forEach(enemy=>enemy.remaining=1000);frame(0);frame(50)");
    assert.equal(run("playerOrder"),null,"Ending the existing order cannot release a deferred reaction");
    preserved.push(kind);
  }

  // Damage while aiming neither interrupts the aim nor leaves a delayed retaliation.
  fresh();equipAbility("fire");run("abilities.assign(0,'fire')");window.dispatch("keydown",{code:"Digit1"});
  assert(run("abilities.isAiming()"));hit();assert.equal(run("player.health"),86.5);
  assert(run("abilities.isAiming()"));assert.equal(run("playerOrder"),null);
  window.dispatch("keydown",{code:"Escape"});run("floor.enemies[0].remaining=1000;frame(0);frame(50)");
  assert(!run("abilities.isAiming()"));assert.equal(run("playerOrder"),null);assert.equal(run("swing"),null);
  hit();assert(reaction(),"A fresh hit after aim closes can trigger a new reaction");

  fresh();elements.get("open-inventory").dispatch("click");hit();
  assert(inventory.open);assert(reaction(),"Inventory leaves idle-hit retaliation active");
  run("floor.enemies[0].remaining=1000;frame(0);frame(200)");
  assert(run("floor.enemies[0].health<100"),"Retaliation deals real damage with inventory open");

  let suppressed=0;
  for(const state of ["level-up","picker","moved","hidden"]) {
    fresh();
    if(state==="level-up")elements.get("level-up").showModal();
    if(state==="picker"){
      equipAbility("fire");elements.get("ability-slots").children[0].dispatch("click");
    }
    if(state==="moved")run("playerMoved=true");
    if(state==="hidden")run("game.hidden=true");
    if(state==="picker")assert(run("abilities.isPicking()"));
    hit();assert.equal(run("playerOrder"),null,state+" prevents automatic selection");
    suppressed++;
  }

  fresh();hit();clickWorld(240,160);assert.equal(run("playerOrder.type"),"move","A user click overrides retaliation");
  fresh();hit();window.dispatch("keydown",{code:"Escape"});assert.equal(run("playerOrder"),null);
  fresh();hit();run("floor.enemies.push({...floor.enemies[0],x:144,direction:0})");
  const firstOrder=run("playerOrder");hit(1);assert.equal(run("playerOrder"),firstOrder,"Another aggressor cannot steal the active target");

  fresh();run("player.armor=1000000;floor.enemies[0].strength=0");hit();assert.equal(run("player.health"),99);
  assert(reaction(),"A connected minimum-damage blow still triggers a reaction");
  fresh();run("floor.enemies[0].direction=0");hit();
  assert.equal(run("player.health"),100);assert.equal(run("playerOrder"),null,"A missed blow cannot select a target");
  fresh();run("player.health=1");hit();assert(run("player.finished"));assert.equal(run("playerOrder"),null);

  fresh();hit();run("floor.enemies[0].health=1;floor.enemies[0].remaining=1000;frame(0);frame(200);frame(250)");
  assert.equal(run("floor.enemies[0].health"),0);assert.equal(run("playerOrder"),null,"A dead aggressor ends retaliation");
  console.log(JSON.stringify({result:"passed",attackStarts:starts,preservedOrders:preserved,suppressedStates:suppressed,
    cases:"Idle hit, actual attacks, cooldown, movement/collection/target preserved, aim without deferred reaction, UI, overrides, simultaneous aggressors, armor, miss, death and target death",
    limitation:"Local DOM/events and actual combat loop; native browser interaction unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
