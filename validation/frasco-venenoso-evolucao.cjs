"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),crypto=require("node:crypto");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,inventory,equipAbility,elements,races,classes,equipment,bag,drag,raster}=await setup();
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  const root=path.resolve(__dirname,".."),out=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/frasco-venenoso-evolucao-20261203"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(out,{recursive:true});
  const near=(a,b,label="")=>assert(Math.abs(a-b)<1e-7,`${label}: ${a} != ${b}`);
  function targets(list=[{x:210,y:160}]){
    run(`floor.enemies=${JSON.stringify(list)}.map(t=>({...enemySpawn,type:'skeleton',family:'undead',radius:5,
      x:210,y:160,health:10000,maxHealth:10000,armor:0,poisonResistance:0,experienceReward:0,state:'recovery',remaining:1000,...t}))`);
  }
  function fresh(power=50,race="human",job="adventurer"){
    inventory.close();races.forEach(r=>r.checked=r.value===race);classes.forEach(c=>c.checked=c.value===job);
    run("updateCharacter();startRun();floor.tiles.fill(1);floor.chests=[];floor.drops=[];floor.stairs={left:800,right:832,top:800,bottom:832}");
    equipAbility("poison");inventory.close();
    run(`Object.assign(player,{x:160,y:160,power:${power},strength:999,health:${race==="ghost"?0:1000},
      maxHealth:${race==="ghost"?0:1000},energy:1000,maxEnergy:1000,stamina:0,willpower:0});
      gameTime=0;damageNumbers.length=0;abilities.assign(4,'poison');clearSwings();clearPlayerOrder();updateCamera()`);
    targets();
  }
  const at=time=>run(`gameTime=${time};abilities.tick(0)`);
  const cast=(x=210,y=160)=>run(`abilities.activate(4);abilities.confirm({x:${x},y:${y}})`);
  const damage=(i=0)=>10000-run(`floor.enemies[${i}].health`);
  const pools=()=>run("abilities.inspect().effects.filter(e=>e.kind==='poison')");
  const extraCast=(time,x=210,power)=>{
    at(time);run(`abilities.inspect().cooldowns.clear();${power===undefined?'':`player.power=${power};`}`);
    assert(cast(x));at(time+350);
  };
  let boundaries=0;
  for(const power of [0,49,49.999,50,50.001,100]){
    fresh(power);assert(cast());near(run("player.energy"),978);assert.equal(run("abilities.inspect().cooldowns.get('poison')"),6000);
    assert(!run("abilities.isAiming()"));at(349);near(damage(),0);at(350);near(damage(),0);
    const ticks=power>=50?12:8;assert.equal(pools()[0].end,350+ticks*500);assert.equal(pools()[0].r,28);
    at(849);near(damage(),0);at(850);near(damage(),Math.max(1,power*.3));at(850);near(damage(),Math.max(1,power*.3));
    at(350+ticks*500);near(damage(),ticks*Math.max(1,power*.3));assert.equal(pools().length,0);at(10000);near(damage(),ticks*Math.max(1,power*.3));boundaries++;
  }
  // Exact geometry, occlusion and normal exit behavior remain unchanged.
  fresh(49);targets([{x:238,y:160},{x:238.001,y:160}]);assert(cast());at(850);near(damage(),14.7);near(damage(1),0);
  fresh();targets([{x:230,y:160}]);assert(cast());run("floor.tiles[10*columns+13]=0");at(850);near(damage(),0);
  fresh(49);assert(cast());at(850);run("floor.enemies[0].x=300");at(900);at(2850);near(damage(),14.7);
  // Exit at 900: four half-power pulses, never an immediate pulse on leaving.
  fresh();assert(cast());at(850);run("floor.enemies[0].x=300");at(900);near(damage(),15);
  for(const time of [1350,1850,2350,2850])at(time);near(damage(),45);at(3350);near(damage(),45);
  // Re-entry restores full damage on the same clock. Brief exits do not add pulses.
  fresh();assert(cast());at(850);run("floor.enemies[0].x=300");at(900);at(1350);near(damage(),22.5);
  run("floor.enemies[0].x=210");at(1400);near(damage(),22.5);at(1850);near(damage(),37.5);
  run("floor.enemies[0].x=300");at(1900);run("floor.enemies[0].x=210");at(1950);at(2350);near(damage(),52.5);
  // First entering an existing puddle waits for its upcoming pulse, never catches up old exposure.
  fresh();targets([{x:300,y:160}]);assert(cast());at(850);run("floor.enemies[0].x=210");at(1000);at(1349);near(damage(),0);at(1350);near(damage(),15);
  // Staggered overlapping casts must not stack or accelerate: 850/1350/1850, not 1250/1750.
  for(const power of [49,50]){
    fresh(power);assert(cast());at(350);extraCast(400);assert.equal(pools().length,2);
    at(850);near(damage(),power*.3);at(1250);near(damage(),power*.3);at(1350);near(damage(),power*.6);
    at(1750);near(damage(),power*.6);at(1850);near(damage(),power*.9);
  }
  // Normal and evolved puddles share full damage; only actual evolved exposure supplies residual.
  fresh();assert(cast());at(350);extraCast(400,250,49);at(850);near(damage(),14.7);
  run("floor.enemies[0].x=250");at(900);at(1350);near(damage(),29.4);
  run("floor.enemies[0].x=300");at(1400);at(1850);near(damage(),36.75);at(2850);near(damage(),51.45);
  at(3350);near(damage(),51.45,"Normal exposure must not extend the evolved residual");
  // A distant fresh pool cannot prolong a target's residual past its own affected pool's end.
  fresh();assert(cast());at(350);extraCast(3000,400);at(5850);near(damage(),165);
  run("floor.enemies[0].x=300");at(5900);at(6350);near(damage(),172.5);at(8350);near(damage(),172.5);
  // Each enemy has its own valid source deadline, not a global expiration across the room.
  fresh();targets([{x:210,y:160},{x:400,y:160}]);assert(cast());at(350);extraCast(1000,400);at(5850);
  const before=[damage(),damage(1)];run("floor.enemies.forEach(e=>e.x=300)");at(5900);at(6350);at(6850);at(7350);
  near(damage()-before[0],7.5);near(damage(1)-before[1],22.5);
  // An enemy that visits both evolved pools can use the later, actually contacted expiration.
  fresh();assert(cast());at(350);extraCast(1000,250);at(1850);run("floor.enemies[0].x=250");at(1900);at(5850);
  const prior=damage();run("floor.enemies[0].x=300");at(5900);at(7350);near(damage()-prior,22.5);
  // Dynamic Power/Fury/potency/title are applied per pulse, including residual, before resistance.
  for(const resistance of [-30,0,50,75,100]){
    fresh();targets([{armor:9999,poisonResistance:resistance}]);assert(cast());at(850);near(damage(),15*(1-Math.min(75,resistance)/100));
    run("floor.enemies[0].x=300");at(900);at(1350);near(damage(),22.5*(1-Math.min(75,resistance)/100));
  }
  fresh(0);assert(cast());at(850);near(damage(),1);
  fresh(50,"human","berserker");run("player.health=500;player.titleId='toxicologista'");assert(cast());at(850);near(damage(),27);
  run("player.health=1000;player.power=100");at(1350);near(damage(),63);
  run("floor.enemies[0].x=300");at(1400);at(1850);near(damage(),81);
  fresh(50,"goblin","accumulator");
  for(const category of ["head","necklace"]){
    inventory.show();const i=bag.findIndex(b=>!b.children.length);
    run(`inventoryView.addItem({...itemCatalog.find(i=>i.category==='${category}'),baseStat:null,extras:[],grantedAbility:'poison'})`);
    drag(bag[i],equipment.find(b=>b.dataset.equipment===category));
  }
  inventory.close();assert(cast());at(850);near(damage(),21);run("floor.enemies[0].x=300");at(900);at(1350);near(damage(),31.5);
  // Duration/evolution are selected at cast, including equipment changes during flight.
  fresh(49);run("abilities.activate(4);player.power=50");assert(run("abilities.confirm({x:210,y:160})"));run("player.power=49");at(350);assert.equal(pools()[0].end,6350);at(6350);near(damage(),12*14.7);
  fresh(49);assert(cast());run("player.power=100");at(350);assert.equal(pools()[0].end,4350);at(850);run("floor.enemies[0].x=300");at(900);at(1350);near(damage(),30);
  fresh(49);run("player.willpower=1000");assert(cast());at(350);assert.equal(pools()[0].end,4350,"Willpower cannot unlock evolution");
  // Catch-up sizes do not change the number of full pulses on a stationary target.
  for(const power of [49,50])for(const step of [16,50,125,1000]){
    fresh(power);assert(cast());for(let time=step;time<10000;time+=step)at(time);at(10000);
    near(damage(),(power>=50?12:8)*power*.3,`Power ${power}, step ${step}`);
  }
  // Alchemist's three-level basic poison remains an independent source and timer.
  fresh(50,"human","alchemist");assert(cast());at(350);run("Math.random=()=>.5;applyAlchemistPoison(floor.enemies[0],350);applyAlchemistPoison(floor.enemies[0],400);applyAlchemistPoison(floor.enemies[0],450)");
  at(850);run("tickAlchemistPoison(850)");near(damage(),22.5);assert.equal(run("floor.enemies[0].alchemistPoison.levels"),3);
  run("floor.enemies[0].x=300");at(900);at(1350);run("tickAlchemistPoison(1350)");near(damage(),37.5);
  // Frasco and the basic Alchemist poison both interact with Ice, each pulse once.
  fresh();targets([{x:210,y:160,iceResistance:0}]);assert(cast());at(850);run("floor.enemies[0].x=300;floor.enemies[0].prison={until:4000,power:10}");at(900);at(1350);
  near(damage(),32.5);assert.equal(run("floor.enemies[0].prison"),null);
  fresh(50,"human","alchemist");run("Math.random=()=>.5;floor.enemies[0].prison={until:4000,power:10};applyAlchemistPoison(floor.enemies[0],0);tickAlchemistPoison(500)");
  near(damage(),12.5);assert.equal(run("floor.enemies[0].prison"),null);
  // A level-up freezes later pulses, but completes this pulse once for every exposed enemy.
  fresh();targets([{x:210,y:160,health:1,experienceReward:1},{x:215,y:160}]);run("player.xp=experiencePerLevel-1");assert(cast());at(350);at(1350);
  assert(run("levelUpDialog.open"));near(damage(1),15);at(1350);near(damage(1),15);
  for(let i=0;i<2;i++)elements.get("level-up-strength").dispatch("click");assert(!run("levelUpDialog.open"));at(1350);near(damage(1),30);
  // Resource and shared cooldown guards still apply before aiming and again on confirmation.
  fresh(50,"ghost","monk");run("player.energy=23");assert(cast());near(run("committedResource(player,'energy')"),22);near(run("freeResource(player,'energy')"),1);at(850);near(damage(),15);
  fresh(50,"ghost","monk");run("player.energy=22;abilities.activate(4)");assert(!run("abilities.isAiming()"));
  fresh();run("player.energy=21;abilities.activate(4)");assert(!run("abilities.isAiming()"));
  fresh();run("abilities.activate(4);player.energy=21");assert(!run("abilities.confirm({x:210,y:160})"));assert.equal(run("abilities.inspect().effects.length"),0);
  fresh();assert(cast());run("abilities.assign(0,'poison');abilities.activate(0);abilities.activate(4)");assert(!run("abilities.confirm({x:210,y:160})"));near(run("player.energy"),978);
  fresh();run("floor.tiles[10*columns+12]=0");assert(!cast());near(run("player.energy"),1000);
  fresh();assert(cast(600));at(350);assert.equal(pools()[0].x,600,"No distance cap on valid ground targeting");
  // A real +1 Power item updates the same tooltip; short orange text and accurate pulse count.
  fresh(49);const slot=elements.get("ability-slots").children[4],evolution=elements.get("ability-tooltip-evolution");
  slot.dispatch("pointerenter");assert(evolution.hidden);assert.match(elements.get("ability-tooltip-description").textContent,/8 pulsos \(4 s\)/);
  assert.equal(elements.get("ability-tooltip-power-label").textContent,"Dano por pulso");
  assert.match(elements.get("ability-tooltip-note").textContent,/1 pulso = 0,5 s/);
  inventory.show();run("inventoryView.addItem({...itemCatalog.find(i=>i.category==='boots'),baseStat:null,extras:[{stat:'power',value:1}]})");
  const boots=equipment.find(b=>b.dataset.equipment==="boots");drag(bag[0],boots);inventory.close();slot.dispatch("pointerenter");
  near(run("player.power"),50);assert(!evolution.hidden);assert.equal(evolution.textContent,"Poça duradoura e veneno persistente.");
  assert.equal(elements.get("ability-tooltip-power").textContent,"15");assert.match(elements.get("ability-tooltip-description").textContent,/12 pulsos \(6 s\)/);
  assert.match(elements.get("ability-tooltip-note").textContent,/12 pulsos/);assert.equal(elements.get("ability-tooltip-name").textContent,"Frasco Venenoso");
  assert.equal(elements.get("ability-tooltip-icon").src,"assets/abilities/poison.webp");
  const caption=evolution.textContent;inventory.show();drag(boots,bag[0]);inventory.close();slot.dispatch("pointerenter");assert(evolution.hidden);assert.match(elements.get("ability-tooltip-note").textContent,/8 pulsos/);
  // Six pre-change renderer snapshots: unchanged flask flight, puddle geometry/art and fade.
  const room=elements.get("room"),ctx=room.getContext("2d");
  function paint(time){at(time);run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(5,0,0,5,-650,-580);abilities.drawGround(ctx);drawPlayerPose(${time});abilities.draw(ctx,{x:210,y:160})`);}
  const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,"fixtures/frasco-normal-render.json"),"utf8")).hashes;
  fresh(20);targets([]);assert(cast());for(const [time,expected]of Object.entries(baseline)){
    paint(Number(time));assert.equal(crypto.createHash("sha256").update(ctx.getImageData(0,0,600,400).data).digest("hex"),expected,"Normal renderer at "+time);
  }
  const sheet=raster.createCanvas(1220,480),ink=sheet.getContext("2d");ink.fillStyle="#102026";ink.fillRect(0,0,1220,480);
  for(const [i,power]of [49,50].entries()){
    fresh(power);targets([]);assert(cast());paint(4850);ink.drawImage(room.surface,0,0,600,360,10+i*610,50,600,360);
    ink.fillStyle="#ead5ad";ink.font="19px Georgia";ink.fillText(`${power} Poder / ${i?'6 s / ainda ativa':'4 s / encerrada'}`,35+i*610,30);
  }
  ink.fillStyle="#f3a34d";ink.font="18px Georgia";ink.fillText(caption,640,445);
  fs.writeFileSync(path.join(out,"frasco-normal-e-evoluido.png"),sheet.toBuffer("image/png"));
  // Death is credited once; floor/new-run cleanup drops all residual cadence and exposure state.
  fresh();targets([{x:210,y:160,health:1}]);assert(cast());at(850);assert.equal(run("runStats.defeated"),1);at(10000);assert.equal(run("runStats.defeated"),1);
  fresh();assert(cast());at(850);run("floor.enemies[0].x=300");at(900);run("abilities.clearFloor()");at(1350);near(damage(),15);
  fresh();assert(cast());at(850);run("player.finished=true");at(2000);near(damage(),15);
  const result={result:"passed",boundaries,durationPC:[8,12],durationSeconds:[4,6],factor:.3,residualFactor:.15,residualSeconds:2,energy:22,baseCooldown:6,
    normalRenderSnapshots:Object.keys(baseline).length,flows:"Overlap/re-entry never stacks or speeds pulses; residual deadline per exposed enemy/pool; mixed versions; dynamic Power/modifiers; Alchemist independent; resource/gear/tooltip/cleanup",limitation:"Real Canvas and simulated DOM/events, no native browser playback or full-run balance proof"};
  fs.writeFileSync(path.join(out,"specific-result.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
