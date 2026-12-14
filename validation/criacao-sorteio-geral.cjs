"use strict";
// Real click handlers with a deterministic clock and a disposable profile.
const assert = require("node:assert/strict");
const { setup } = require("./catalogo-idiomas.cjs");

async function main() {
  const {run,elements,inventory,profileStorage,window,races,classes,backgroundClock:clock}=await setup();
  const el=id=>elements.get(id), click=id=>el(id).dispatch("click");
  const advance=ms=>{clock.set(clock.now()+ms);clock.flushFrame(clock.now());};
  const waiting=()=>el("character-create").classList.contains("drawing-hero");
  const selected=()=>run("titleProgress.getProfile().selectedTitle");
  const unlocked=()=>Array.from(run("titleProgress.listTitles().filter(t=>t.unlocked).map(t=>t.id)"));
  const saved=()=>profileStorage.getItem("chaos-crawl.profile");
  const slots=Array.from(el("title-slots").children);
  const marked=()=>slots.filter(s=>s.classList.contains("rolling-title")).map(s=>s.dataset.titleId);
  const snapshot=()=>[el("creation-health").textContent,el("race-trait-name").textContent,
    el("class-trait-name").textContent,el("title-trait-description").textContent];
  inventory.close();
  run("stopGameClock();characterLoading.stop();showMenu();const realRandom=Math.random");
  function draw(id,...sequence) {
    run(`globalThis.sample=${JSON.stringify(sequence)};Math.random=()=>{
      if(!sample.length)throw Error("Unexpected extra draw");return sample.shift();
    }`);
    click(id);
    run("Math.random=realRandom");
    assert.equal(run("sample.length"),0);
  }
  // Entering before either row settles must use the drawn pair.
  draw("play",.12,.25,.4,.8);
  advance(80);click("start");await run("startRunPending");
  assert.equal(run("player.race"),races[1].value);
  assert.equal(run("player.characterClass"),classes[2].value);
  run("stopGameClock();characterLoading.stop();showMenu()");
  const sheets=[];
  let current=el("preview").style.backgroundImage;
  Object.defineProperty(el("preview").style,"backgroundImage",{
    get:()=>current,set:value=>{sheets.push(value);current=value;}
  });
  function result(r,c) {
    assert.equal(waiting(),false);
    assert.equal(run("characterRolls.size"),0);
    assert.equal(el("preview").dataset.appearance,races[r].value+"-"+classes[c].value);
    assert.equal(+el("race-current").dataset.optionIndex,r);
    assert.equal(+el("class-current").dataset.optionIndex,c);
    assert.deepEqual(marked(),[]);
  }
  assert.equal(unlocked().length,0);
  draw("play",.31,.51,0,.95);
  assert(waiting());assert.equal(run("characterRolls.size"),2);
  const before=snapshot();
  advance(420);
  for(const id of ["class-random","race-random"])assert(el(id).style["--die-motion"]);
  advance(420);
  assert.equal(+el("race-current").dataset.optionIndex,3);
  assert(waiting());assert.deepEqual(snapshot(),before);assert.equal(sheets.length,0);
  advance(600);result(3,5);assert.equal(sheets.length,1);
  draw("hero-random",.21,.61,.4,.2);advance(450);
  assert(el("hero-random").style["--die-motion"]);assert.deepEqual(marked(),[]);
  advance(1000);result(2,6);assert.equal(selected(),null);

  run("titleProgress.completeRun({total:0})");
  const first=unlocked()[0];assert(first);
  draw("hero-random",.11,.41,.5,.9);advance(550);
  assert.deepEqual(marked(),[first]);assert.equal(selected(),null);
  advance(900);result(1,4);assert.equal(selected(),first);
  run("for(const total of [0,501,1001,3001])titleProgress.completeRun({total})");
  const ids=unlocked(),profile=saved();
  assert.equal(ids.length,5);
  click("back-character");
  draw("play",.01,.01,.1,.2);advance(500);
  assert.deepEqual(marked(),[]);advance(920);result(0,0);assert.equal(selected(),first);
  const stable=snapshot(),count=sheets.length;
  draw("hero-random",.31,.71,.99,.1,.96);
  const seen=new Set();
  for(let i=0;i<33;i++){
    advance(40);
    assert(waiting());assert.equal(sheets.length,count);
    assert.deepEqual(snapshot(),stable);
    const marks=marked();assert.equal(marks.length,1);assert(ids.includes(marks[0]));
    seen.add(marks[0]);assert.equal(selected(),first);assert.equal(saved(),profile);
  }
  assert.equal(seen.size,ids.length);
  advance(120);result(3,7);assert.equal(sheets.length,count+1);
  assert.equal(selected(),ids.at(-1));
  assert.equal(el("title-trait-name").textContent,slots.find(b=>b.dataset.titleId===selected()).textContent);

  // Overwrite a pending group, change language and manually override one title and race.
  draw("hero-random",.23,.65,.01,.6,.7);advance(250);
  draw("hero-random",.09,.81,.85,.02,.97);advance(400);
  run('gameLanguage.set("zh-CN")');
  assert.equal(el("hero-random").getAttribute("aria-label"),run("creationText.text('heroRandom')"));
  assert(waiting());assert.equal(marked().length,1);
  const override=+el("race-neighbor-next").dataset.optionIndex;
  click("race-neighbor-next");
  slots.find(s=>s.dataset.titleId===ids[1]).dispatch("click");
  assert.deepEqual(marked(),[]);assert(waiting());
  advance(1100);result(override,8);assert.equal(selected(),ids[1]);

  draw("hero-random",.5,.6,.7,.8,.9);advance(200);
  window.dispatch("keydown",{code:"Escape"});advance(1500);
  assert(!waiting());assert.equal(run("characterRolls.size"),0);
  assert.deepEqual(marked(),[]);assert.equal(selected(),ids[1]);
  window.matchMedia=()=>({matches:true});
  draw("play",.81,.91);result(8,9);assert.equal(selected(),ids[1]);
  for(const [i,id] of ids.entries()){
    draw("hero-random",.12,.21,(i+.5)/ids.length);result(1,2);assert.equal(selected(),id);
  }
  delete window.matchMedia;
  draw("hero-random",.81,.41,.11,.2,.8);advance(80);
  click("start");await run("startRunPending");
  result(8,4);
  assert.equal(run("player.race"),races[8].value);
  assert.equal(run("player.characterClass"),classes[4].value);
  assert.equal(run("player.titleId"),ids[0]);
  assert.equal(saved(),profile);assert.deepEqual(unlocked(),ids);
  run("stopGameClock();characterLoading.stop()");
  run("showMenu();for(const total of [0,501,1001,3001])for(let i=0;i<10;i++)titleProgress.completeRun({total})");
  const all=unlocked();assert.equal(all.length,30);
  draw("play",.08,.87,.8,.9);
  draw("hero-random",.45,.15,.9999,.21,.97);
  advance(1100);assert(waiting());advance(310);
  result(4,1);assert.equal(selected(),all.at(-1));
  assert.equal(el("hero-random").style["--die-motion"],"");
  console.log(JSON.stringify({passed:true,profiles:[0,1,ids.length,all.length],noIntermediateSprites:true,
    manualOverride:true,earlyEntry:true,persistenceUnchanged:true,nativeBrowser:false}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
