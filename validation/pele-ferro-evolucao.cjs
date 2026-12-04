"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),crypto=require("node:crypto");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,inventory,equipAbility,elements,races,classes,window,bag,equipment,drag,raster,backgroundClock}=await setup();
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  const out=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/pele-ferro-evolucao-20261204"],{encoding:"utf8"}).trim();
  fs.mkdirSync(out,{recursive:true});
  const near=(a,b,label="")=>assert(Math.abs(a-b)<1e-7,`${label}: ${a} != ${b}`);
  const state=()=>run("abilities.inspect().iron");
  function fresh(power=20,race="human",job="adventurer"){
    window.dispatch("focus");backgroundClock.set(0);inventory.close();races.forEach(r=>r.checked=r.value===race);classes.forEach(c=>c.checked=c.value===job);
    run("updateCharacter();startRun();floor.tiles.fill(1);floor.enemies=[];floor.chests=[];floor.drops=[];floor.stairs={left:800,right:832,top:800,bottom:832}");
    equipAbility("iron");inventory.close();
    run(`gameTime=0;previous=null;Object.assign(player,{x:160,y:160,power:${power},strength:20,
      health:${race==="ghost"?0:1000},maxHealth:${race==="ghost"?0:1000},energy:1000,maxEnergy:1000,
      armor:10,stamina:0,willpower:0,finished:false,flashUntil:0,resourceDebt:[],overlife:0,titleId:null});
      clearSwings();clearPlayerOrder();idleStarted=null;stride=0;playerMoved=false;lastDirection=0;facing=1;
      damageNumbers.length=0;regenerationElapsedMs=0;abilities.assign(4,'iron');updateCamera()`);
  }
  const cast=()=>run("abilities.activate(4)");
  const at=t=>run(`gameTime=${t};abilities.tick(0)`);
  function hit(raw){
    run(`floor.enemies=[{...enemySpawn,type:'skeleton',family:'undead',x:178,y:160,radius:5,health:10000,maxHealth:10000,
      strength:${raw},weapon:null,state:'windup',remaining:0,direction:Math.PI}];updateEnemy(floor.enemies[0],gameTime,0)`);
  }
  let boundaries=0,mitigationCases=0;
  for(const power of [0,20,49,49.999,50,50.001,100]){
    fresh(power);cast();assert(state());assert.equal(state().evolved,power>=50);
    const reduction=power*(power>=50?.4:.25),duration=power>=50?6000:4000;
    near(state().reduction,reduction);assert.equal(state().end,duration);near(run("player.energy"),985);
    near(run("player.armor"),10);assert.equal(run("abilities.inspect().cooldowns.get('iron')"),8000);
    hit(80);near(run("player.health"),1000-Math.max(0,60-reduction),"Armor then fixed protection");
    assert.equal(run("abilities.inspect().effects.length"),0,"No activation ring");
    at(duration-1);assert(state());at(duration);assert.equal(state(),null);near(run("player.armor"),10);boundaries++;
  }
  for(const armor of [0,10,30,90,9999])for(const raw of [0,1,10,80]){
    fresh();run(`player.armor=${armor}`);cast();hit(raw);
    const after=Math.max(1,raw*30/(30+Math.min(90,armor))),damage=Math.max(0,after-5);
    near(run("player.health"),1000-damage);near(run("player.armor"),armor);
    if(damage<1)assert.equal(run("damageNumbers.length"),0,"Do not draw zero or fractional-under-one numbers");
    else assert.equal(run("damageNumbers.at(-1).value"),Math.floor(damage));mitigationCases++;
  }
  // The global damage functions remain usable for enemies/elements: no defensive buff leaks into them.
  fresh(100);cast();near(run("physicalDamageAfterArmor(80,30)"),40);
  for(const key of ["fireResistance","iceResistance","poisonResistance","lightningResistance"]){
    run(`player.health=1000;player.${key}=25;receiveCharacterDamage(player,elementalDamageAfterResistance(40,player.${key}),gameTime)`);
    near(run("player.health"),970,"Elemental receipt bypasses physical protection");
  }
  // Fractions survive internally; only displayed values are floored.
  fresh(49.9);cast();hit(20);near(run("player.health"),997.475);near(state().reduction,12.475);
  // Capture Power/version/duration at cast. Gear changes and Fury do not rescale protection.
  fresh(49);cast();run("player.power=100;player.health=500;player.characterClass='berserker'");
  hit(80);near(run("player.health"),452.25);near(state().reduction,12.25);assert.equal(state().end,4000);
  fresh(50);cast();run("player.power=1");hit(80);near(run("player.health"),960);assert.equal(state().end,6000);
  // Same-ID cooldown prevents duplicate spending. An allowed recast replaces the old value and deadline.
  fresh();cast();cast();near(run("player.energy"),985);at(500);
  run("abilities.inspect().cooldowns.clear();player.power=40");cast();near(state().reduction,10);assert.equal(state().end,4500);
  at(1000);run("abilities.inspect().cooldowns.clear();player.power=100");cast();near(state().reduction,40);assert.equal(state().end,7000);
  at(4500);hit(80);near(run("player.health"),980);at(7000);hit(80);near(run("player.health"),920);
  // Receipt also respects the deadline before the next ability tick runs.
  fresh();cast();run("gameTime=4000");hit(80);near(run("player.health"),940);near(run("abilities.ironTone()"),0);
  // Capa absorbs only the remaining damage; a fully blocked physical blow causes no debt or resource loss.
  fresh(50,"snowman");run("player.overlife=30");cast();hit(80);near(run("player.overlife"),0);near(run("player.health"),990);
  fresh(100,"snowman");run("player.overlife=30");cast();hit(10);near(run("player.overlife"),30);near(run("player.health"),1000);
  for(const race of ["human","ghost"])for(const job of ["adventurer","monk"]){
    fresh(50,race,job);cast();hit(80);const resource=race==="ghost"?"energy":"health",before=race==="ghost"&&job!=="monk"?985:1000;
    near(run(`player.${resource}`),before-(job==="monk"?0:40));near(run("committedResource(player)"),job==="monk"?40+(race==="ghost"?15:0):0);
    if(race==="ghost")near(run("player.health"),0);
  }
  fresh(100,"ghost","monk");cast();hit(10);near(run("committedResource(player)"),15,"Only the skill cost is committed");
  fresh(50,"ghost");run("player.energy=15");cast();assert.equal(state(),null);near(run("player.energy"),15);
  run("player.energy=16");cast();assert(state());near(run("player.energy"),1);
  fresh();run("player.energy=14.9");cast();assert.equal(state(),null);assert.equal(run("abilities.inspect().cooldowns.size"),0);
  // Utility duplicates affect cooldown only. No Fury, title or duplicate potency on the fixed protection.
  fresh(20,"goblin","accumulator");
  for(const category of ["head","necklace","boots"]){
    inventory.show();const i=bag.findIndex(b=>!b.children.length);
    run(`inventoryView.addItem({...itemCatalog.find(i=>i.category==='${category}'),baseStat:null,extras:[],grantedAbility:'iron'})`);
    drag(bag[i],equipment.find(b=>b.dataset.equipment===category));
  }
  inventory.close();run("player.power=20;player.energy=1000;abilities.assign(4,'iron')");cast();near(state().reduction,5);near(state().end,4000);
  near(run("abilities.inspect().cooldowns.get('iron')"),3200);
  fresh(50,"skeleton");cast();near(run("abilities.inspect().cooldowns.get('iron')"),7200);
  // Removing the source and descending preserve the cast, but a new run/reset cannot leave stale armor.
  fresh(49);cast();const old=JSON.stringify(state()),armor=run("player.armor");
  inventory.show();drag(equipment.find(b=>b.dataset.equipment==="ring"),bag[0]);inventory.close();
  assert.equal(JSON.stringify(state()),old);assert(!run("abilities.inspect().slots.includes('iron')"));
  run("enterFloor(depth+1)");assert.equal(JSON.stringify(state()),old);at(4000);assert.equal(state(),null);
  fresh(50);cast();run("player.armor=23;abilities.reset()");near(run("player.armor"),23);assert.equal(state(),null);
  fresh(50);cast();run("startRun()");assert.equal(state(),null);
  // Real level-up pause freezes time; inventory and loss of focus continue to expire the cast.
  fresh();cast();run("gainExperience(experiencePerLevel);frame(0);frame(10000)");near(run("gameTime"),0);assert(state());
  elements.get("level-up-strength").dispatch("click");elements.get("level-up-strength").dispatch("click");
  fresh();cast();inventory.show();window.dispatch("blur");for(let i=0;i<50;i++)backgroundClock.advance(backgroundClock.now()+100);
  assert.equal(state(),null);assert(run("gameTime>=4000"));window.dispatch("focus");inventory.close();
  // Tooltip reacts at the equipment boundary and uses the existing orange row, name and icon.
  fresh(49);const slot=elements.get("ability-slots").children[4],evolution=elements.get("ability-tooltip-evolution");
  const tip=name=>elements.get("ability-tooltip-"+name).textContent;
  slot.dispatch("pointerenter");assert(evolution.hidden);assert.equal(tip("power"),"12");assert.equal(tip("power-label"),"Redução física");
  inventory.show();run("inventoryView.addItem({...itemCatalog.find(i=>i.category==='boots'),baseStat:null,extras:[{stat:'power',value:1}]})");
  const boots=equipment.find(b=>b.dataset.equipment==="boots");drag(bag[0],boots);inventory.close();slot.dispatch("pointerenter");
  near(run("player.power"),50);assert.equal(evolution.textContent,"Proteção mais forte e duradoura.");assert(!evolution.hidden);
  assert.equal(tip("power"),"20");assert.equal(tip("description"),"Reduz o dano físico recebido por 6 s.");
  assert.equal(tip("name"),"Pele de Ferro");assert.equal(elements.get("ability-tooltip-icon").src,"assets/abilities/iron.webp");
  assert.match(fs.readFileSync(path.join(__dirname,"../abilities.css"),"utf8"),/#ability-tooltip-evolution[\s\S]*?#f3a34d/);
  inventory.show();drag(boots,bag[0]);inventory.close();slot.dispatch("pointerenter");assert(evolution.hidden);assert.equal(tip("description"),"Reduz o dano físico recebido por 4 s.");
  // Preserve the shipped grey tint and complete-body renderer in the same six pre-change samples.
  const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,"fixtures/pele-ferro-visual.json"),"utf8")).hashes;
  const room=elements.get("room"),ctx=room.getContext("2d"),sheet=raster.createCanvas(1500,870),ink=sheet.getContext("2d");
  ink.fillStyle="#18282c";ink.fillRect(0,0,1500,870);let cell=0;
  for(const active of [false,true])for(const [pose,dir,moving]of [["lateral",0,false],["costas",-Math.PI/2,false],["corrida",Math.PI,true]]){
    fresh();if(active)cast();
    run(`gameTime=250;playerMoved=${moving};stride=${moving?18:0};lastDirection=${dir};ctx.resetTransform();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.filter="none";ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over";ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(6,0,0,6,-700,-650);drawPlayer(gameTime)`);
    const key=(active?"ferro-":"normal-")+pose;
    assert.equal(crypto.createHash("sha256").update(ctx.getImageData(0,0,500,400).data).digest("hex"),baseline[key],key);
    const x=cell%3*500,y=Math.floor(cell/3)*435;ink.drawImage(room.surface,0,0,500,400,x,y+25,500,400);
    ink.fillStyle="#ead5ad";ink.font="18px Georgia";ink.fillText(key,x+20,y+22);cell++;
  }
  fs.writeFileSync(path.join(out,"pele-ferro-poses.png"),sheet.toBuffer("image/png"));
  const result={result:"passed",boundaries,mitigationCases,visualSamples:cell,
    flows:"Physical after Armor, zero/fractions, elemental isolation, cast snapshot, cooldown/recast/expiry, Snowcap/Ghost/Monk, Utility, gear/floor/reset, pause/background, live tooltip",
    limitation:"Real Canvas and simulated DOM/events; no native browser playback or complete-run balance proof"};
  fs.writeFileSync(path.join(out,"specific-result.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
