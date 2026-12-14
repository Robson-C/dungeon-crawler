"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {setup}=require("./catalogo-idiomas.cjs");
async function main(){
  const {run,window,document,elements,inventory,bag,clickWorld,equipAbility,backgroundClock:clock}=await setup();
  const near=(a,b)=>assert(Math.abs(a-b)<1e-7,`${a} != ${b}`);
  run("drawRoom=()=>{};drawMinimap=()=>{};drawHudPortrait=()=>{};drawInventoryFigure=()=>{}");
  // Finish the initial header paint before counting active game frames.
  clock.flushFrame(0);
  function fresh(){
    document.hidden=false;clock.set(0);
    run(`gameWindowFocused=true;beginPreparedRun();inventory.close();floor.tiles.fill(1);floor.enemies=[];floor.drops=[];floor.chests=[];
      floor.stairs={left:800,right:832,top:800,bottom:832};
      Object.assign(player,{x:160,y:160,health:20,maxHealth:100,energy:10,maxEnergy:100,strength:1,armor:0,stamina:10,willpower:10,finished:false});
      gameTime=0;previous=null;simulationDebtMs=0;regenerationElapsedMs=0;updateCamera();frame(0);`);
  }
  function at(time){clock.set(time);run(`frame(${time})`);}
  function hide(){window.dispatch("blur");document.hidden=true;document.dispatch("visibilitychange");}
  function show(){document.hidden=false;document.dispatch("visibilitychange");window.dispatch("focus");}
  const pulse=run("healthRegenerationPerSecond(10)*100*.5");
  fresh();at(300);window.dispatch("blur");
  assert.equal(clock.pending(),1);clock.advance(1000);
  near(run("gameTime"),1000);near(run("player.health"),20+2*pulse);near(run("player.energy"),10+2*pulse);
  const before=run("JSON.stringify([gameTime,player.health,player.energy,regenerationElapsedMs])");
  at(900);at(1000);assert.equal(run("JSON.stringify([gameTime,player.health,player.energy,regenerationElapsedMs])"),before,"Stale RAF cannot rewind or duplicate a timer interval");
  window.dispatch("focus");at(1000);assert.equal(run("JSON.stringify([gameTime,player.health,player.energy,regenerationElapsedMs])"),before);
  at(1500);near(run("player.health"),20+3*pulse);assert.equal(clock.pending(),0);
  fresh();run("addDamageNumber(player,4)");hide();clock.advance(1000);
  assert.equal(run("damageNumbers.length"),0,"Expired combat labels are reclaimed even without painting the page");

  fresh();clickWorld(300,160);const order=run("playerOrder");hide();clock.advance(1000);
  assert.equal(run("playerOrder"),order);near(run("player.x"),232);assert(run("stride")>0);
  clock.advance(2000);assert.equal(run("playerOrder"),null);assert(Math.abs(run("player.x")-300)<.36);
  // Input guards apply only to new commands, never to the simulation.
  window.dispatch("keydown",{code:"KeyI"});clickWorld(500,160);assert(!inventory.open);assert.equal(run("playerOrder"),null);
  fresh();at(300);run("enterFloor(2);floor.enemies=[];floor.chests=[]");hide();clock.advance(1000);
  near(run("gameTime"),1000);near(run("player.health"),20+2*pulse);
  fresh();run("floor.chests=[{x:220,y:160,opened:false}];playerOrder={type:'chest',target:floor.chests[0]}");hide();clock.advance(2000);
  assert(run("floor.chests[0].opened&&floor.chests[0].lootReleased"));
  assert.equal(run("floor.drops.length")+bag.filter(button=>button.children.length).length,2,"A pre-existing chest order opens and releases its loot while hidden");

  fresh();run(`Object.assign(player,{health:100});floor.enemies=[{...enemySpawn,type:'skeleton',x:178,y:160,health:1000,maxHealth:1000,strength:6,armor:0,
    stamina:0,willpower:0,state:'windup',remaining:.05,direction:Math.PI}];`);
  hide();clock.advance(2000);assert(run("player.health<100"),"Enemies continue attacking in background");assert(run("floor.enemies[0].health<1000"),"Automatic retaliation also continues");
  assert(run("playerOrder?.type==='attack'"));
  fresh();run("player.health=1;floor.enemies=[{...enemySpawn,x:178,y:160,strength:10000,armor:0,state:'windup',remaining:.01,direction:Math.PI}]");
  hide();clock.advance(5000);assert(run("player.finished"));near(run("player.health"),0);assert.equal(clock.pending(),0,"Death ends the run, rather than leaving a paused timer");
  const deathTime=run("gameTime");clock.advance(10000);near(run("gameTime"),deathTime);

  fresh();equipAbility("poison");inventory.close();
  run(`Object.assign(player,{energy:100,power:10});floor.enemies=[{...enemySpawn,type:'skeleton',x:260,y:160,health:1000,maxHealth:1000,strength:0,stamina:0,willpower:0}];
    abilities.assign(0,'poison');abilities.activate(0);abilities.confirm({x:260,y:160});`);
  hide();clock.advance(2000);assert(run("floor.enemies[0].health<1000"));
  clock.advance(7000);near(run("gameTime"),7000);assert(run("abilities.inspect().effects.length===0"));
  assert(run("gameTime>=abilities.inspect().cooldowns.get('poison')"));
  fresh();equipAbility("fire");inventory.close();run("player.energy=100;abilities.assign(0,'fire')");hide();
  window.dispatch("keydown",{code:"Digit1"});assert(!run("abilities.isAiming()"));near(run("player.energy"),100);

  // Both selection and aiming leave existing orders running.
  fresh();equipAbility("fire");inventory.close();clickWorld(300,160);
  elements.get("ability-slots").children[0].dispatch("pointerdown",{button:2});assert(run("abilities.isPicking()"));
  at(500);assert(run("player.x>160"));assert(run("playerOrder"));
  run("abilities.cancel();abilities.assign(0,'fire');player.energy=100;abilities.activate(0)");assert(run("abilities.isAiming()"));
  const aimingOrder=run("playerOrder");hide();clock.advance(1000);assert.equal(run("playerOrder"),aimingOrder);assert(run("abilities.isAiming()"));
  fresh();inventory.show();hide();clock.advance(1000);near(run("player.health"),20+2*pulse);assert(inventory.open);

  // Only allocating level attributes freezes the world, including pending debt.
  fresh();at(300);run("gainExperience(experiencePerLevel)");hide();
  const paused=run("JSON.stringify([gameTime,player.health,player.energy,regenerationElapsedMs])");clock.advance(90000);at(90000);
  run("regenerateResources(5000);abilities.tick(1)");assert.equal(run("JSON.stringify([gameTime,player.health,player.energy,regenerationElapsedMs])"),paused);
  elements.get("level-up-strength").dispatch("click");clock.advance(180000);at(180000);assert.equal(run("JSON.stringify([gameTime,player.health,player.energy,regenerationElapsedMs])"),paused);
  elements.get("level-up-power").dispatch("click");assert(!elements.get("level-up").open);clock.advance(180250);
  near(run("gameTime"),550);near(run("player.health"),20+pulse);assert.equal(run("simulationDebtMs"),0,"Paused wall time is never banked");
  clock.set(180260);elements.get("level-up").dispatch("close");clock.advance(180500);
  near(run("gameTime"),800,"A delayed native close event cannot reset an already resumed clock");
  // A level gained during catch-up discards only the period after that pause.
  fresh();run("globalThis.clockUpdate=updateSimulation;updateSimulation=(now,dt)=>{clockUpdate(now,dt);if(now>=100&&!levelUpDialog.open)gainExperience(experiencePerLevel)}");
  hide();clock.advance(10000);near(run("gameTime"),100);near(run("simulationDebtMs"),0);assert(elements.get("level-up").open);
  run("updateSimulation=clockUpdate");

  // Long browser suspension is drained in finite batches, without losing time.
  fresh();hide();assert(clock.next(180000));near(run("gameTime"),60000);near(run("simulationDebtMs"),120000);
  clock.advance(180000);near(run("gameTime"),180000);near(run("simulationDebtMs"),0);
  show();at(180000);near(run("gameTime"),180000);assert.equal(clock.pending(),0);
  fresh();hide();const stale=clock.callback();await run("startRun()");run("floor.enemies=[]");const restarted=run("gameTime");stale();near(run("gameTime"),restarted);
  assert.equal(clock.pending(),1,"Restart replaces the prior background timer");
  show();assert(clock.frames()<=1,"One RAF chain per active run");run("showMenu()");assert.equal(clock.pending(),0);assert.equal(clock.frames(),0);

  // Retain the earlier UI/cheat-removal checks from foco-jogo.cjs.
  fresh();run("player.energy=0");window.dispatch("keydown",{code:"KeyR"});near(run("player.energy"),0);
  assert.equal(run("typeof abilities.testingRefill"),"undefined");
  for(const id of ["open-item-catalog","clear-test-bag","catalog-groups","item-catalog","ability-feedback"])assert(!elements.has(id));
  const html=fs.readFileSync(path.join(__dirname,"../index.html"),"utf8");assert(!html.includes("<footer>")&&!html.includes("Energia de teste"));
  assert(html.includes('id="open-game-catalog"')&&html.includes('id="ability-slots"')&&html.includes('id="open-inventory"'));
  equipAbility("fire");inventory.close();run("player.energy=0;abilities.assign(0,'fire');abilities.activate(0)");
  assert.equal(elements.get("game-feedback").textContent,"Energia insuficiente.");run("gameTime=feedbackUntil+1;previous=null;frame(200000)");assert(elements.get("game-feedback").hidden);
  console.log(JSON.stringify({result:"passed",maxCatchupSteps:1200,backgroundElapsedMs:180000,cases:"Focus/tab regen, movement, attacks, lethal damage, retaliation, poison/cooldowns, live menus/aiming, only level pause, partial PC, no double clock, stale callbacks, bounded debt, restart/menu lifecycle",limitation:"Controlled clock and DOM/Canvas; browser scheduling is not controlled by the game"}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
