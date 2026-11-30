"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {setup}=require("./harness.cjs");
async function main(){
  const {run,window,document,elements,inventory,equipAbility,clickWorld}=await setup();
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawHudPortrait=()=>{};drawInventoryFigure=()=>{};abilities.draw=()=>{};abilities.drawGround=()=>{}");
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
  const pulse=100*.05*.1**.2*.5;
  function fresh(){
    document.hidden=false;window.dispatch("focus");inventory.close();elements.get("level-up").close();
    run(`abilities.reset();clearPlayerOrder();clearSwings();floor.tiles.fill(1);floor.enemies=[];floor.drops=[];
      floor.stairs={left:800,right:832,top:800,bottom:832};
      Object.assign(player,{x:160,y:160,health:20,maxHealth:100,energy:100,maxEnergy:100,stamina:10,willpower:10,finished:false});
      game.hidden=false;gameTime=0;previous=null;regenerationElapsedMs=0;levelUpPending=0;updateCamera();`);
  }
  const state=()=>run("JSON.stringify({time:gameTime,remainder:regenerationElapsedMs,player,enemies:floor.enemies,effects:abilities.inspect().effects,missiles:abilities.inspect().missiles,scheduled:abilities.inspect().scheduled,cooldowns:[...abilities.inspect().cooldowns],orbs:abilities.inspect().orbs})");
  fresh();equipAbility("poison");inventory.close();
  run(`floor.enemies=[{...enemySpawn,type:'skeleton',x:220,y:160,health:100,maxHealth:100,stamina:4,willpower:2,energy:10,maxEnergy:20}];
    abilities.assign(0,'poison');abilities.activate(0);abilities.confirm({x:220,y:160});frame(0);frame(350);frame(850)`);
  assert(run("abilities.inspect().effects.some(effect=>effect.kind==='poison')"));
  window.dispatch("blur");const frozen=state(),clock=run("gameTime");
  run("frame(851);frame(90000);frame(180000);regenerateResources(60000);abilities.tick(.05)");
  assert.equal(state(),frozen,"Queued/background frames and direct timer callbacks cannot advance the paused world");
  window.dispatch("keydown",{code:"KeyI"});window.dispatch("keydown",{code:"Digit1"});clickWorld(250,160);
  assert(!inventory.open);assert(!run("abilities.isAiming()"));assert.equal(run("playerOrder"),null);assert.equal(state(),frozen);
  window.dispatch("focus");run("frame(180050)");assert.equal(state(),frozen,"The first returning frame only establishes its timestamp");
  run("frame(180100)");assert.equal(run("gameTime"),clock+50);assert.notEqual(state(),frozen);

  fresh();run("frame(0);frame(300)");const beforeHide=state();document.hidden=true;document.dispatch("visibilitychange");
  window.dispatch("focus");run("frame(301);frame(90000)");assert.equal(state(),beforeHide,"Focus cannot resume a still-hidden page");
  document.hidden=false;document.dispatch("visibilitychange");run("frame(90001)");assert.equal(state(),beforeHide);
  run("frame(90201)");assert.equal(run("gameTime"),500);near(run("player.health"),20+pulse);

  fresh();run("frame(0);frame(300);gainExperience(experiencePerLevel)");elements.get("level-up-strength").dispatch("click");
  window.dispatch("blur");run("frame(90000)");window.dispatch("focus");run("frame(180000)");
  assert.equal(run("gameTime"),300);assert(elements.get("level-up").open,"Returning focus cannot dismiss a remaining level point");
  elements.get("level-up-strength").dispatch("click");run("frame(180050);frame(180100)");assert.equal(run("gameTime"),350);

  fresh();inventory.show();run("frame(0);frame(500)");near(run("player.health"),20+pulse);
  window.dispatch("blur");const inventoryState=state();run("frame(90000);frame(120000)");assert.equal(state(),inventoryState);assert(inventory.open);
  window.dispatch("focus");run("frame(120001);frame(120501)");assert.equal(run("gameTime"),1000);near(run("player.health"),20+2*pulse);

  inventory.close();run("player.energy=0");window.dispatch("keydown",{code:"KeyR"});assert.equal(run("player.energy"),0);
  assert.equal(run("typeof abilities.testingRefill"),"undefined");
  for(const id of ["open-item-catalog","clear-test-bag","catalog-groups","item-catalog","ability-feedback"])assert(!elements.has(id),"Removed control remains: "+id);
  equipAbility("fire");inventory.close();run("abilities.assign(0,'fire');abilities.activate(0)");
  assert.equal(elements.get("game-feedback").textContent,"Energia insuficiente.");assert(!elements.get("game-feedback").hidden);
  run("gameTime=feedbackUntil+1;previous=null;frame(130000)");assert(elements.get("game-feedback").hidden,"Useful notices expire inside the game instead of occupying a footer");
  const root=path.resolve(__dirname,".."),html=fs.readFileSync(path.join(root,"index.html"),"utf8");assert(!html.includes("<footer>")&&!html.includes("Energia de teste"));
  assert(html.includes('id="open-game-catalog"')&&html.includes('id="ability-slots"')&&html.includes('id="open-inventory"'));
  console.log(JSON.stringify({result:"passed",cases:"Blur with queued frame, repeated long gaps, visibility-only suspension, focus while hidden, input guards, real poison/AI/resource/cooldown freeze, first-frame baseline, partial PC, combined level pause, focused live inventory, removed cheats/footer and transient notices",limitation:"Real simulation/DOM events in memory; native browser timing and layout unavailable"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
