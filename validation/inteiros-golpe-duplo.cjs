const assert=require("node:assert/strict");
const {setup}=require("./catalogo-idiomas.cjs");

async function main(){
  const {run,elements,stats,inventory,window,clickWorld,races,classes,equipAbility}=await setup();
  inventory.close();
  // This suite checks input/state/numbers, not scenery. Keep actors and effects real.
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  run("globalThis.savedIntegerRandom=Math.random;Math.random=()=>0");
  function fresh(){
    inventory.close();
    run(`abilities.reset();inventoryView.reset();clearPlayerOrder();clearSwings();
      regenerationElapsedMs=0;gameTime=0;basicAttackReadyAt=0;previous=null;doubleUntil=0;stride=0;
      Object.assign(player,{x:160,y:160,health:100,maxHealth:100,energy:100,maxEnergy:100,
        strength:20,power:15,specialization:null,stamina:0,willpower:0,armor:10,finished:false});
      floor.tiles.fill(1);floor.drops=[];
      floor.enemies=[{...enemySpawn,x:178,y:160,health:100,state:'recovery',remaining:1000}];
      floor.stairs={left:800,right:832,top:400,bottom:432};updateCamera();`);
  }
  function confirmDouble(slot=0,detail=1){
    equipAbility("double");
    run(`abilities.assign(${slot},'double')`);
    window.dispatch("keydown",{code:"Digit"+(slot+1)});
    assert(run("abilities.isAiming()"));clickWorld(178,150,0,detail);
    assert.equal(run("abilities.isAiming()"),false);
    assert.equal(run("floor.enemies[0].health"),80);
    assert.equal(run("player.energy"),88);
    assert.equal(run("abilities.inspect().scheduled.length"),1);
  }
  function finish(from=0,to=900){for(let time=from;time<=to;time+=20)run(`frame(${time})`);}

  // The attack sequence is protected by game state for every click count.
  let doubleClickCases=0;
  for(const delay of [0,60,180,320,400]){
    fresh();confirmDouble();run("frame(0)");
    if(delay)run(`frame(${delay})`);
    clickWorld(178,150,0,2);clickWorld(178,150,0,3);
    assert.equal(run("playerOrder"),null,"Repeated confirmation cannot queue an auto-attack");
    finish(delay+20);
    assert.equal(run("floor.enemies[0].health"),60,"Only the two intended 20-damage cuts occur");
    assert.equal(run("player.energy"),88,"One energy cost");
    assert.equal(run("abilities.inspect().cooldowns.get('double')"),3000,"One cooldown");
    assert.equal(run("abilities.inspect().scheduled.length"),0);
    doubleClickCases++;
  }
  for(let slot=0;slot<5;slot++){
    fresh();confirmDouble(slot,2);clickWorld(178,150,0,3);finish();
    assert.equal(run("floor.enemies[0].health"),60,"All five slots protect their confirmation gesture");
    doubleClickCases++;
  }
  for(const delay of [0,180,400])for(const click of [
    {detail:0,x:178},{detail:1,x:178},{detail:1,x:183},{detail:2,x:183}
  ]){
    fresh();confirmDouble();run("frame(0)");
    if(delay)run(`frame(${delay})`);
    clickWorld(click.x,150,0,click.detail);
    assert.equal(run("playerOrder"),null,"Repeated attack input cannot queue an extra cut during execution");
    run("gameTime=900;abilities.tick(0)");
    assert.equal(run("floor.enemies[0].health"),60);
    assert.equal(run("player.energy"),88);
    assert.equal(run("abilities.inspect().cooldowns.get('double')"),3000);
    doubleClickCases++;
  }
  // Normal attack input is available again after the double-cut sequence.
  fresh();confirmDouble();clickWorld(178,150,0,2);finish();
  clickWorld(178,150,0,1);assert.equal(run("playerOrder.type"),"attack");
  finish(920,1160);assert.equal(run("floor.enemies[0].health"),39,"A fresh deliberate click attacks normally");
  fresh();confirmDouble();clickWorld(220,190,0,2);
  assert.equal(run("playerOrder.type"),"move","A new destination is accepted during the animation");
  assert(Math.abs(run("playerOrder.target.x")-220)<1e-9);
  fresh();confirmDouble();window.dispatch("keydown",{code:"Escape"});
  assert.equal(run("doubleAnimationUntil"),0);
  clickWorld(178,150,0,2);assert.equal(run("playerOrder.type"),"attack");
  fresh();confirmDouble();const animationEnd=run("doubleAnimationUntil");
  (window.dispatch("blur"),window.dispatch("focus"));assert.equal(run("doubleAnimationUntil"),animationEnd,"Focus changes preserve a confirmed attack");
  fresh();confirmDouble();run("enterFloor(depth+1)");assert.equal(run("doubleAnimationUntil"),0);
  fresh();confirmDouble();elements.get("reset").dispatch("click");await run("startRunPending");assert.equal(run("doubleAnimationUntil"),0);

  for(const [value,expected]of [[7.75,"7"],[.9999,"0"],[100.9999,"100"],[-1.2,"-2"],[120,"120"]]){
    assert.equal(run(`formatResource(${value})`),expected);
  }
  fresh();
  run(`Object.assign(player,{health:73.75,maxHealth:120.9,energy:7.75,maxEnergy:100.9,
    level:1.9,xp:3.99,manaPearls:8.7,armor:16.125,strength:10.75,stamina:15.5,willpower:5.5,
    power:10.25,fireResistance:10.9,iceResistance:20.75,poisonResistance:30.1,lightningResistance:40.5});
    showHealth();showCharacterSheet();`);
  assert.equal(elements.get("inventory-health").textContent,"120");
  assert.equal(stats.find(field=>field.dataset.stat==="energy").textContent,"100");
  for(const field of stats){
    if(field.dataset.stat==="energy")continue;
    const actual=run(`player[${JSON.stringify(field.dataset.stat)}]`);
    if(field.dataset.stat==="xp")assert.equal(field.textContent,"3/1000");
    else if(typeof actual==="number")assert.equal(String(field.textContent),String(Math.floor(actual)));
  }
  assert.equal(run("player.energy"),7.75);assert.equal(run("player.health"),73.75);
  assert.equal(elements.get("energy-fill").style.transform,`scaleX(${7.75/100.9})`);
  assert.equal(run("calculateDamage(player.strength,{damage:{min:1,max:1}},0)"),11.75,
    "The display formatter does not floor combat calculations");
  run("regenerateResources(500)");
  assert(Math.abs(run("player.health") - (73.75+120.9*.03*.155**.2*.5)) < 1e-9);
  assert(Math.abs(run("player.energy") - (7.75+100.9*.05*(5.5/100)**.2*.5)) < 1e-9);
  run("showCharacterSheet()");assert.equal(elements.get("inventory-health").textContent,"120");
  assert.equal(stats.find(field=>field.dataset.stat==="energy").textContent,"100");

  // Creation applies the same display rule, preserving fractional definitions internally.
  races.forEach(option=>option.checked=option.value==="human");
  classes.forEach(option=>option.checked=option.value==="adventurer");
  run(`globalThis.savedHumanValues={...raceDefinitions.human.values};
    for(const key of originStats)raceDefinitions.human.values[key]+=.75;
    updateCharacter();`);
  for(const stat of run("Object.keys(baseCharacterStats)")){
    const value=run(`initialCharacterStats('human','adventurer')[${JSON.stringify(stat)}]`);
    assert.equal(String(elements.get("creation-"+stat).textContent),String(Math.floor(value)));
  }
  assert.equal(run("initialCharacterStats('human','adventurer').power%1"),.75);
  run("raceDefinitions.human.values=savedHumanValues;updateCharacter();Math.random=savedIntegerRandom");
  run("characterLoading.stop();stopGameClock()");
  console.log(JSON.stringify({result:"passed",doubleClickCases,
    cases:"Repeated confirmation independent of click count or pointer jitter, delayed clicks, all slots, one cost/cooldown and two cuts, normal attack/move accepted, cleanup, floored sheet/creation, precise regeneration and combat retained",
    limitation:"Local DOM/event and Canvas with image loading skipped. No real browser interaction"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
