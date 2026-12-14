"use strict";
// Simulated DOM + controlled animation frames. No live profile or sprite decoding.
const assert = require("node:assert/strict");
const {setup} = require("./catalogo-idiomas.cjs");

async function main() {
  const {run,elements,inventory,backgroundClock:clock,races,classes,window} = await setup();
  const el = id => elements.get(id);
  const click = id => el(id).dispatch("click");
  const current = type => Number(el(type+"-current").dataset.optionIndex);
  const chosen = type => (type==="race"?races:classes).findIndex(o=>o.checked);
  const motion = type => el(type+"-random").style["--die-motion"];
  const pending = () => run("characterRolls.size");
  const frame = time => { clock.set(time); clock.flushFrame(time); };
  const advance = dt => frame(clock.now()+dt);
  inventory.close();
  run("stopGameClock();characterLoading.stop();showMenu()");
  click("play");advance(1500);
  run(`setCharacterOption("race",0);setCharacterOption("class",0);updateCharacter();
    const realUpdate=updateCharacter, normalRandom=Math.random;
    globalThis.drawCount=0;
    updateCharacter=()=>{drawCount++;realUpdate()};`);
  function dice(type,pick,speed) {
    run(`globalThis.rollSequence=[${pick},${speed}];Math.random=()=>{
      if(!rollSequence.length) throw Error("Unexpected redraw");
      return rollSequence.shift();
    }`);
    click(type+"-random");
    run("Math.random=normalRandom");
  }
  const snapshot=()=>[el("preview").style.backgroundImage,el("creation-health").textContent,
    el("race-trait-name").textContent,el("class-trait-name").textContent,run("drawCount")];
  function checkSteps(speed) {
    const start=clock.now(),initial=current("race"),before=snapshot(),times=[];
    let prev=initial;
    dice("race",(initial+.25)/races.length,speed);
    const duration=800+600*speed;
    for(let dt=8;dt<duration;dt+=8){
      frame(start+dt);
      assert.equal(chosen("race"),initial);
      assert.deepEqual(snapshot(),before);
      const index=current("race");
      if(index!==prev){
        assert.equal(index,(prev+1)%races.length);
        times.push(dt);
        prev=index;
      }
      assert.match(motion("race"),/rotate\(.*turn\)/);
    }
    frame(start+duration);
    assert.equal(pending(),0);
    assert.equal(motion("race"),"");
    assert.equal(current("race"),initial);
    assert.equal(chosen("race"),initial);
    assert.equal(run("drawCount"),before.at(-1)+1);
    assert.equal(times.length,races.length-1);
    assert(duration-times.at(-1)>times[0]*2);
    return times[0];
  }
  assert(checkSteps(0)<checkSteps(.99));
  let intervals=0;
  for (const [kind,choices,other] of [["race",races,"class"],["class",classes,"race"]]) {
    const stable=chosen(other);
    for (let i=0;i<choices.length;i++){
      for (const value of [i/choices.length,(i+1)/choices.length-.000001]){
        dice(kind,value,.56);
        advance(1460);
        assert.equal(chosen(kind),i);
        assert.equal(current(kind),i);
        assert.equal(chosen(other),stable);
        intervals++;
      }
    }
  }
  // Re-click replaces the old roll, even if its original end time arrives first.
  dice("race",.08,0);advance(430);
  const atClick=current("race");
  dice("race",.38,.9);assert.equal(pending(),1);
  assert.equal(current("race"),atClick);
  advance(400);assert.equal(pending(),1);assert.equal(chosen("race"),9);
  advance(1000);assert.equal(chosen("race"),3);assert.equal(pending(),0);
  dice("race",.81,.9);dice("class",.45,.45);advance(320);
  const visible=current("race");
  run('gameLanguage.set("fr")');
  assert.equal(current("race"),visible);
  assert.equal(el("race-current").textContent,run(`creationText.origin("race","${races[visible].value}",raceDefinitions.${races[visible].value}).name`));
  click("race-next");assert.equal(chosen("race"),(visible+1)%races.length);
  assert.equal(pending(),1);advance(1200);
  assert.equal(chosen("class"),4);assert.equal(pending(),0);
  dice("class",.31,.5);advance(300);
  const pick=Number(el("class-far-previous").dataset.optionIndex);
  click("class-far-previous");advance(1600);
  assert.equal(chosen("class"),pick);assert.equal(pending(),0);
  dice("class",.8,.6);advance(100);
  window.dispatch("keydown",{code:"Escape"});
  assert.equal(pending(),0);assert.equal(el("character-create").hidden,true);
  click("play");advance(1500);const reopened=snapshot();advance(1800);assert.deepEqual(snapshot(),reopened);
  window.matchMedia=()=>({matches:true});
  dice("race",.54,.25);assert.equal(chosen("race"),5);assert.equal(pending(),0);
  delete window.matchMedia;
  dice("race",.15,.5);dice("class",.26,.98);
  advance(200);
  assert.equal(pending(),2);
  click("start");await run("startRunPending");
  assert.equal(pending(),0);
  assert.equal(run("player.race"),races[1].value);
  assert.equal(run("player.characterClass"),classes[2].value);
  assert.equal(current("race"),1);assert.equal(current("class"),2);
  run("stopGameClock();characterLoading.stop()");
  console.log(JSON.stringify({passed:true,intervals,repeat:true,variableSpeed:true,manualOverride:true,
    language:true,escape:true,reducedMotion:true,earlyEntry:true,nativeBrowser:false}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
