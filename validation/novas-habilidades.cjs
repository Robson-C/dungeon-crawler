"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),crypto=require("node:crypto");
const {setup}=require("./harness.cjs");
async function main(){
  const h=await setup(),{run,inventory,elements,races,classes,window,bag,equipment,drag,equipAbility,raster,backgroundClock}=h;
  const out=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/cinco-habilidades-implementacao-20261204"],{encoding:"utf8"}).trim();fs.mkdirSync(out,{recursive:true});
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  const near=(a,b,msg="")=>assert(Math.abs(a-b)<1e-6,`${msg}: ${a} != ${b}`);
  const state=()=>run("abilities.inspect()");let stamp=0,cases=0;
  function fresh(power=50,race="human",job="adventurer",test=true){
    window.dispatch("focus");backgroundClock.set(0);inventory.close();races.forEach(r=>r.checked=r.value===race);classes.forEach(c=>c.checked=c.value===job);
    elements.get("skill-test-mode").checked=test;
    run(`updateCharacter();startRun();floor.tiles.fill(1);floor.enemies=[];floor.chests=[];floor.drops=[];floor.stairs={left:800,right:832,top:800,bottom:832};
      Object.assign(player,{x:160,y:160,power:${power},strength:20,armor:0,stamina:0,willpower:0,health:${race==="ghost"?0:1000},maxHealth:${race==="ghost"?0:1000},
      energy:1000,maxEnergy:1000,resourceDebt:[],overlife:0,poisonResistance:0,titleId:null});gameTime=0;previous=null;regenerationElapsedMs=0;
      clearPlayerOrder();clearSwings();updateCamera();damageNumbers.length=0;`);stamp=0;
  }
  const enemies=(list=[{x:200,y:160}])=>run(`floor.enemies=${JSON.stringify(list)}.map(e=>({...enemySpawn,type:'skeleton',radius:5,x:200,y:160,health:10000,maxHealth:10000,armor:0,
    fireResistance:0,iceResistance:0,poisonResistance:0,state:'recovery',remaining:1000,...e}))`);
  const cast=(id,point={x:200,y:150})=>run(`abilities.assign(4,'${id}');abilities.activate(4);abilities.isAiming()?abilities.confirm(${JSON.stringify(point)}):!!abilities.inspect().cooldowns.has('${id}')`);
  function at(time){const dt=Math.max(0,time-stamp)/1000;run(`gameTime=${time};abilities.tick(${dt})`);stamp=time;}
  const damage=(i=0)=>10000-run(`floor.enemies[${i}].health`);
  assert.equal(run("abilityCatalog.length"),15);assert(!run("abilityCatalog.some(s=>s.id==='orbs')"));
  // Normal mode still requires real sources; test mode never fabricates equipment or duplicates.
  fresh(50,"human","adventurer",false);assert.equal(run("player.skillTestMode"),false);run("abilities.assign(4,'aura')");assert.equal(state().slots[4],null);
  elements.get("play").dispatch("click");assert.equal(elements.get("skill-test-mode").checked,false);
  fresh();assert.equal(state().equipmentSkills.length,15);assert.equal(run("inventoryView.getEquippedItems().filter(i=>i.grantedAbility).length"),0);
  for(const skill of run("abilityCatalog")){elements.get("ability-slots").children[4].dispatch("pointerdown",{button:2});const choice=elements.get("ability-choices").children.find(b=>b.dataset.ability===skill.id);assert(!choice.hidden);choice.dispatch("click");assert.equal(state().slots[4],skill.id);}
  // Snowball speed, growth, collision and captured potency; targets intercept its actual swept body.
  for(const power of [0,49,49.999,50,100]){
    fresh(power);enemies([{x:400,y:160}]);assert(cast("snowball"));near(run("player.energy"),980);near(state().cooldowns.get("snowball"),6000);
    assert.equal(state().missiles[0].evolved,power>=50);at(500);near(state().missiles[0].traveled,40);near(state().missiles[0].x,200);
    run("floor.enemies[0].x=209");at(525);const travel=42,factor=1+((power>=50?4:3)-1)*travel/80;
    near(damage(),Math.max(1,power*factor));assert.equal(state().missiles.length,0);cases++;
  }
  for(let direction=0;direction<8;direction++){
    const angle=direction*Math.PI/4;fresh();enemies([{x:160+95*Math.cos(angle),y:160+95*Math.sin(angle)}]);
    assert(cast("snowball",{x:160+120*Math.cos(angle),y:150+120*Math.sin(angle)}));at(1500);assert(damage()>0);assert.equal(state().missiles.length,0);cases++;
  }
  fresh(49);enemies([{x:260,y:160,iceResistance:50}]);assert(cast("snowball"));run("player.power=1000;player.health=500;player.characterClass='berserker'");at(1500);
  near(damage(),49*3*1.5*.5,"Capture 49P/normal, live Fury and resistance");
  fresh();enemies([{x:230,y:160},{x:260,y:160}]);assert(cast("snowball"));at(1500);assert(damage()>0);near(damage(1),0);
  fresh();enemies([{x:280,y:160}]);run("floor.tiles[tileAt(208,160)]=0");assert(cast("snowball"));at(1500);near(damage(),0);assert.equal(state().missiles.length,0);
  fresh();assert(cast("snowball"));at(1500);assert.equal(state().missiles.length,0,"Stops at 120 units without a target");
  // Aura: eight pulses, inclusive last pulse, one clock through reapplication.
  for(const power of [20,49,50,100]){
    fresh(power);enemies([{x:180,y:160},{x:160,y:180}]);assert(cast("aura"));near(run("player.energy"),975);near(state().cooldowns.get("aura"),12000);
    at(499);near(damage(),0);at(500);near(damage(),Math.max(1,power*(power>=50?.25:.2)));
    at(4000);near(damage(),Math.max(1,power*(power>=50?.25:.2))*8);near(damage(1),damage());assert.equal(state().aura,null);cases++;
  }
  fresh(49);enemies([{x:194,y:160}]);assert(cast("aura"));at(500);near(damage(),0);
  fresh(50);enemies([{x:194,y:160}]);assert(cast("aura"));at(500);near(damage(),12.5);
  fresh();enemies([{x:190,y:160}]);run("floor.tiles[tileAt(176,160)]=0");assert(cast("aura"));at(4000);near(damage(),0,"Walls block aura");
  fresh(49);enemies();assert(cast("aura"));at(400);run("abilities.inspect().cooldowns.clear();player.power=50");assert(cast("aura"));near(state().aura.next,500);assert.equal(state().aura.end,4400);
  run("player.x=190");at(500);near(damage(),12.5);at(4400);near(damage(),100);assert.equal(state().aura,null);
  fresh(50);enemies([{x:180,y:160,fireResistance:50}]);assert(cast("aura"));run("player.power=1000");at(4000);near(damage(),50,"Aura stores its potency");
  // Weakness is a single poison hit, with a separately timed multiplier on enemy damage.
  for(const power of [49,50]){
    fresh(power);enemies([{x:178,y:160,poisonResistance:75,strength:100}]);assert(cast("weakness",{x:178,y:150}));
    near(damage(),power*.25);near(run("floor.enemies[0].weakness.reduction"),power>=50?.4:.25);at(3999);near(damage(),power*.25,"No DoT");
    run("Object.assign(floor.enemies[0],{state:'windup',remaining:0,direction:Math.PI});updateEnemy(floor.enemies[0],gameTime,0)");near(run("player.health"),power>=50?940:925);
    at(4000);run("Object.assign(floor.enemies[0],{state:'windup',remaining:0,direction:Math.PI});updateEnemy(floor.enemies[0],gameTime,0)");near(run("player.health"),power>=50?840:825);cases++;
  }
  fresh();enemies([{x:178,y:160,isBoss:true}]);assert(cast("weakness",{x:178,y:150}));near(run("outgoingDamageMultiplier(floor.enemies[0],0)"),.6);
  // Rage: captured additive Strength, real poison cost, no offensive multiplier/minimum and safe cleanup.
  for(const power of [20,49,50,100]){
    fresh(power);assert(cast("rage"));const bonus=power*(power>=50?.5:.25);near(run("player.strength"),20+bonus);
    near(run("player.energy"),985);near(state().cooldowns.get("rage"),12000);at(499);near(run("player.health"),1000);
    at(500);near(run("player.health"),980);at(4000);near(run("player.health"),840);near(run("player.strength"),20);assert.equal(state().rage,null);cases++;
  }
  fresh();run("player.poisonResistance=75;player.maxHealth=100;player.health=100;player.characterClass='berserker'");assert(cast("rage"));at(4000);near(run("player.health"),96,"Fractional 0.5 per tick, not minimum one");
  fresh();assert(cast("rage"));run("player.maxHealth=5000;player.power=1000");at(500);near(run("player.health"),980);near(run("player.strength"),45);
  at(750);run("abilities.inspect().cooldowns.clear();player.power=20");assert(cast("rage"));near(run("player.strength"),25);near(state().rage.next,1000);
  run("abilities.reset()");near(run("player.strength"),20);
  fresh();assert(cast("rage"));run("enterFloor(depth+1)");assert(state().rage);at(4000);near(run("player.strength"),20);near(run("player.health"),840);
  fresh();run("player.health=5");assert(cast("rage"));at(500);assert(run("player.finished"));near(run("player.strength"),20);assert.equal(state().rage,null);
  fresh(50,"ghost");run("player.energy=35");assert(cast("rage"));at(500);assert(run("player.finished"));near(run("player.health"),0);
  fresh(50,"ghost","monk");assert(cast("rage"));near(run("committedResource(player,'energy')"),15);at(500);near(run("committedResource(player,'energy')"),35);near(run("player.energy"),1000);
  // Real gear can change the underlying Strength during the buff; expiry removes only Rage's delta.
  fresh(50,"human","adventurer",false);equipAbility("rage");inventory.close();run("player.power=50;player.strength=20");assert(cast("rage"));
  inventory.show();const index=bag.findIndex(b=>!b.children.length);run("inventoryView.addItem({...itemCatalog.find(i=>i.category==='boots'),baseStat:null,extras:[{stat:'strength',value:7}]})");
  drag(bag[index],equipment.find(b=>b.dataset.equipment==="boots"));inventory.close();near(run("player.strength"),52);at(4000);near(run("player.strength"),27);
  // Snapshot potency under Accumulator, only cooldown for utility and actual items count in test mode.
  fresh(50,"goblin","accumulator");for(const category of ["ring","necklace"]){equipAbility("aura",category);}inventory.close();run("player.power=50");assert(cast("aura"));near(state().aura.power,60);
  fresh(50,"goblin","accumulator");for(const category of ["ring","necklace"]){equipAbility("weakness",category);}inventory.close();run("player.power=50");enemies();assert(cast("weakness"));near(damage(),50);near(state().cooldowns.get("weakness"),8000);near(run("floor.enemies[0].weakness.reduction"),.4);
  // Costs and per-ID cooldowns remain active in test mode, including all 100 origin combinations.
  let originCasts=0;
  for(const race of races)for(const job of classes){
    fresh(50,race.value,job.value);enemies();const slot=run("abilities.inspect().fixedSlots.length");
    for(const id of ["snowball","aura","weakness","rage","mind"]){
      run("abilities.reset();player.health=player.maxHealth;player.energy=1000;player.resourceDebt=[]");enemies();
      run(`abilities.assign(${slot},'${id}');abilities.activate(${slot})`);if(run("abilities.isAiming()"))assert(run("abilities.confirm({x:200,y:150})"));
      assert(state().cooldowns.has(id));originCasts++;
    }
  }
  // Tooltip keeps the shared orange row, correct values and provisional icons for all new skills.
  let tooltipCases=0;const slot=elements.get("ability-slots").children[4],ev=elements.get("ability-tooltip-evolution"),tip=n=>elements.get("ability-tooltip-"+n).textContent;
  const expected={snowball:"50 → 200",aura:"12",weakness:"50",rage:"+25",mind:"6 s"};
  for(const id of Object.keys(expected)){
    fresh(49);run(`abilities.assign(4,'${id}')`);slot.dispatch("pointerenter");assert(ev.hidden);
    run("player.power=50;abilities.refresh()");assert(!ev.hidden);assert.equal(tip("power"),expected[id]);assert.equal(elements.get("ability-tooltip-icon").src,`assets/abilities/${id}.webp`);
    const image=await raster.loadImage(path.join(__dirname,`../assets/abilities/${id}.webp`));assert.equal(image.width,128);assert.equal(image.height,128);tooltipCases++;
  }
  fresh();assert(cast("rage"));run("gainExperience(experiencePerLevel);frame(0);frame(10000)");near(run("gameTime"),0);near(run("player.health"),1000);
  for(let i=0;i<2;i++)elements.get("level-up-strength").dispatch("click");
  fresh();assert(cast("rage"));inventory.show();window.dispatch("blur");for(let i=0;i<45;i++)backgroundClock.advance(backgroundClock.now()+100);
  assert.equal(state().rage,null);near(run("player.strength"),20);assert(run("player.health<1000"));window.dispatch("focus");inventory.close();
  const result={result:"passed",cases,originCasts,tooltipCases,skills:15,flows:"growth/speed/collision, eight aura ticks and refresh, instantaneous weakness, fractional lethal Rage and cleanup, snapshots/Fury/resistance, classes/items/test-mode/costs/clock",limitation:"Canvas/DOM simulated; no native browser or full-run balance proof"};
  fs.writeFileSync(path.join(out,"novas-habilidades-result.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
