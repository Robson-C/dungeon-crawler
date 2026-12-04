"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),crypto=require("node:crypto");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,inventory,equipAbility,elements,races,classes,equipment,bag,drag,raster}=await setup();
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  const root=path.resolve(__dirname,".."),out=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/prisao-gelo-evolucao-20261204"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(out,{recursive:true});
  const near=(a,b,label="")=>assert(Math.abs(a-b)<1e-7,`${label}: ${a} != ${b}`);
  function targets(list=[{x:178,y:160}]){
    run(`floor.enemies=${JSON.stringify(list)}.map(t=>({...enemySpawn,type:'skeleton',family:'undead',radius:5,
      x:178,y:160,health:10000,maxHealth:10000,armor:0,iceResistance:0,fireResistance:0,poisonResistance:0,state:'recovery',remaining:1000,...t}))`);
  }
  function fresh(power=50,race="human",job="adventurer"){
    inventory.close();races.forEach(r=>r.checked=r.value===race);classes.forEach(c=>c.checked=c.value===job);
    run("updateCharacter();startRun();floor.tiles.fill(1);floor.chests=[];floor.drops=[];floor.stairs={left:800,right:832,top:800,bottom:832}");
    equipAbility("ice");inventory.close();
    run(`Object.assign(player,{x:160,y:160,power:${power},strength:1,health:${race==="ghost"?0:1000},
      maxHealth:${race==="ghost"?0:1000},energy:1000,maxEnergy:1000,stamina:0,willpower:0});
      gameTime=0;damageNumbers.length=0;abilities.assign(4,'ice');clearSwings();clearPlayerOrder();updateCamera()`);
    targets();
  }
  const cast=(x=178,y=160)=>run(`abilities.activate(4);abilities.confirm({x:${x},y:${y}})`);
  const at=time=>run(`gameTime=${time};abilities.tick(0)`);
  const prison=()=>run("floor.enemies[0].prison");
  const damage=(i=0)=>10000-run(`floor.enemies[${i}].health`);
  const hit=()=>run("abilities.breakIce(floor.enemies[0])");
  const grant=(id,power=50)=>{equipAbility(id,"head");inventory.close();run(`player.power=${power};abilities.assign(3,'${id}')`);};
  const use=(x=178,y=150)=>run(`abilities.activate(3);abilities.isAiming()?abilities.confirm({x:${x},y:${y}}):true`);
  let boundaries=0;
  for(const power of [0,49,49.999,50,50.001,100]){
    fresh(power);assert(cast());near(damage(),0);near(run("player.energy"),980);assert.equal(run("abilities.inspect().cooldowns.get('ice')"),7000);
    assert.equal(prison().evolved,power>=50);assert.equal(prison().until,3000);assert(run("abilities.frozen(floor.enemies[0])"));
    if(power>=50){assert.equal(hit(),false);assert.equal(prison().until,2000);near(damage(),0);assert.equal(hit(),false);assert.equal(prison().until,1000);}
    assert.equal(hit(),true);near(damage(),Math.max(1,power));assert.equal(prison(),null);assert.equal(hit(),false);near(damage(),Math.max(1,power));boundaries++;
    fresh(power);assert(cast());at(2999);near(damage(),0);at(3000);near(damage(),Math.max(1,power));at(6000);near(damage(),Math.max(1,power));
  }
  // Elapsed time also counts: the second hit at 1200 finishes 3s minus 2s of impacts.
  fresh();assert(cast());run("gameTime=500");hit();assert.equal(prison().until,2000);run("gameTime=1200");hit();assert.equal(prison(),null);near(damage(),50);
  // A basic's five components count as one impact. Ice damage does not recursively hit the prison.
  fresh();assert(cast());run(`inventoryView.getEquipped('weapon').damage={min:0,max:0};Math.random=()=>0;
    player.equipmentBonuses.elementalSources=['fire','ice','poison','lightning'].map(type=>({type,min:1,max:1}));`);
  for(const [i,time]of [100,200,300].entries()){
    run(`gameTime=${time};swing={direction:0,started:${time}-150,checked:0,hit:false,x:160,y:160};checkSwordHit(${time})`);
    if(i<2){assert.equal(prison().until,2000-i*1000);near(damage(),(i+1)*5);}
  }
  assert.equal(prison(),null);near(damage(),65);assert.equal(run("damageNumbers.length"),16);
  // Each separate cut is one impact, not the entire multi-cut cast.
  fresh();grant("double");assert(cast());assert(use());assert.equal(prison().until,2000);near(damage(),50);
  at(170);assert.equal(prison().until,1000);near(damage(),100);at(340);assert.equal(prison(),null);near(damage(),200);
  // Full and residual Frasco pulses interact once, retaining their own pulse cadence.
  fresh();grant("poison");assert(cast());assert(use(178,160));at(350);at(850);assert.equal(prison().until,2000);near(damage(),15);
  run("floor.enemies[0].x=300");at(900);at(1350);assert.equal(prison(),null);near(damage(),72.5);
  // Alchemist pulses now follow the same Ice rule, including their three-level application.
  fresh(50,"human","alchemist");assert(cast());run("Math.random=()=>.5;applyAlchemistPoison(floor.enemies[0],0);applyAlchemistPoison(floor.enemies[0],100);applyAlchemistPoison(floor.enemies[0],200);gameTime=500;tickAlchemistPoison(500)");
  assert.equal(prison().until,2000);near(damage(),7.5);run("gameTime=1000;tickAlchemistPoison(1000)");assert.equal(prison(),null);near(damage(),65);
  fresh(49,"human","alchemist");assert(cast());run("Math.random=()=>.5;applyAlchemistPoison(floor.enemies[0],0);gameTime=500;tickAlchemistPoison(500)");assert.equal(prison(),null);near(damage(),49+2.45);
  // Zero incoming damage does not count as an impact; the stored shatter still works on expiry.
  fresh(50,"human","alchemist");assert(cast());run("player.power=0;Math.random=()=>.5;applyAlchemistPoison(floor.enemies[0],0);gameTime=500;tickAlchemistPoison(500)");assert.equal(prison().until,3000);near(damage(),0);at(3000);near(damage(),50);
  // Reapply shatters the old prison with its old stored Power, then installs the new version.
  fresh(49);assert(cast());run("gameTime=200;player.power=50;abilities.inspect().cooldowns.clear()");assert(cast());near(damage(),49);
  assert.equal(prison().evolved,true);assert.equal(prison().until,3200);assert.equal(prison().power,50);near(run("player.energy"),960);at(3200);near(damage(),99);
  fresh();targets([{health:40}]);assert(cast());run("gameTime=200;abilities.inspect().cooldowns.clear()");assert(cast());assert.equal(run("floor.enemies[0].health"),0);assert.equal(prison(),null);assert.equal(run("runStats.defeated"),1);
  fresh(49);assert(cast());run("gameTime=3000;abilities.inspect().cooldowns.clear()");assert(cast());near(damage(),49);assert.equal(prison().until,6000);
  // Version and base shatter Power/potency stay captured; Fury/resistance/title use the hit-time state.
  fresh(49);assert(cast());run("player.power=100");assert(hit());near(damage(),49);
  fresh();assert(cast());run("player.power=0");assert(!hit());assert(!hit());assert(hit());near(damage(),50);
  for(const resistance of [-30,0,50,75,100]){
    fresh();targets([{armor:9999,iceResistance:resistance}]);assert(cast());at(3000);near(damage(),50*(1-Math.min(75,resistance)/100));
  }
  fresh(50,"human","berserker");assert(cast());run("player.health=500;player.titleId='glacial'");at(3000);near(damage(),50*1.5*1.2);
  fresh(50,"goblin","accumulator");
  for(const category of ["head","necklace"]){
    inventory.show();const i=bag.findIndex(b=>!b.children.length);
    run(`inventoryView.addItem({...itemCatalog.find(i=>i.category==='${category}'),baseStat:null,extras:[],grantedAbility:'ice'})`);
    drag(bag[i],equipment.find(b=>b.dataset.equipment===category));
  }
  inventory.close();assert(cast());near(prison().power,70);at(3000);near(damage(),70);
  // The killing shatter is a single reward, with no subsequent zero-damage labels or new prison.
  fresh(49);targets([{health:40}]);grant("fire",49);assert(cast());assert(use(200));assert.equal(run("floor.enemies[0].health"),0);
  assert.equal(run("runStats.defeated"),1);assert.equal(run("damageNumbers.length"),1);const xp=run("player.xp");hit();at(10000);assert.equal(run("runStats.defeated"),1);near(run("player.xp"),xp);
  fresh(49);targets([{health:40}]);assert(cast());run("gameTime=100;swing={direction:0,started:-50,checked:0,hit:false,x:160,y:160};checkSwordHit(100)");
  assert.equal(run("runStats.defeated"),1);assert.equal(run("damageNumbers.length"),1);assert.equal(prison(),null);
  fresh(49,"human","alchemist");targets([{health:40}]);assert(cast());run("Math.random=()=>.5;applyAlchemistPoison(floor.enemies[0],0);gameTime=500;tickAlchemistPoison(500)");
  assert.equal(run("runStats.defeated"),1);assert.equal(run("damageNumbers.length"),1);assert.equal(prison(),null);
  // Every natural expiry is resolved once, stopping between targets for level allocation.
  fresh();targets([{health:1},{x:220,y:160}]);run("player.xp=experiencePerLevel-1;floor.enemies.forEach(e=>e.prison={start:0,until:3000,power:50,evolved:true})");
  at(3000);assert(run("levelUpDialog.open"));near(damage(1),0);at(3000);near(damage(1),0);
  for(let i=0;i<2;i++)elements.get("level-up-strength").dispatch("click");assert(!run("levelUpDialog.open"));at(3000);near(damage(1),50);at(3000);near(damage(1),50);
  // Resource guards and target geometry are unchanged.
  fresh(50,"ghost","monk");run("player.energy=21");assert(cast());near(run("committedResource(player,'energy')"),20);near(run("freeResource(player,'energy')"),1);
  fresh(50,"ghost","monk");run("player.energy=20;abilities.activate(4)");assert(!run("abilities.isAiming()"));
  fresh();run("player.energy=19;abilities.activate(4)");assert(!run("abilities.isAiming()"));
  fresh();run("abilities.activate(4);player.energy=19");assert(!run("abilities.confirm({x:178,y:160})"));assert(!prison());
  fresh();assert(cast());run("abilities.assign(0,'ice');abilities.activate(0);abilities.activate(4)");assert(!run("abilities.confirm({x:178,y:160})"));near(run("player.energy"),980);
  fresh();targets([{x:260,y:160}]);assert(cast(260));fresh();targets([{x:260.001,y:160}]);assert(!cast(260.001));
  fresh();targets([{x:210,y:160}]);run("floor.tiles[10*columns+12]=0");assert(!cast(210));fresh();targets([]);assert(!cast());
  fresh(49);run("player.willpower=1000");assert(cast());assert.equal(prison().evolved,false);
  // Equipment and tooltip use current Power; an existing prison keeps its selected version.
  fresh(49);const slot=elements.get("ability-slots").children[4],evolution=elements.get("ability-tooltip-evolution");
  slot.dispatch("pointerenter");assert(evolution.hidden);assert(cast());
  inventory.show();run("inventoryView.addItem({...itemCatalog.find(i=>i.category==='boots'),baseStat:null,extras:[{stat:'power',value:1}]})");
  const boots=equipment.find(b=>b.dataset.equipment==="boots");drag(bag[0],boots);inventory.close();slot.dispatch("pointerenter");
  near(run("player.power"),50);assert(!evolution.hidden);assert.equal(evolution.textContent,"Gelo denso: golpes reduzem sua duração.");
  assert.equal(prison().evolved,false);assert.equal(elements.get("ability-tooltip-name").textContent,"Prisão de Gelo");
  assert.equal(elements.get("ability-tooltip-icon").src,"assets/abilities/ice.webp");assert.equal(elements.get("ability-tooltip-power").textContent,"50");
  assert(!elements.get("ability-tooltip-description").textContent.includes("próximo golpe"));
  const caption=evolution.textContent;inventory.show();drag(boots,bag[0]);inventory.close();slot.dispatch("pointerenter");assert(evolution.hidden);
  fresh(49);run("abilities.activate(4);player.power=50");assert(run("abilities.confirm({x:178,y:160})"));assert.equal(prison().evolved,true);
  // Existing crystals/animation remain pixel-identical before expiry; no replacement sprite.
  const room=elements.get("room"),ctx=room.getContext("2d");
  function paint(time){run(`gameTime=${time};ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(5,0,0,5,-650,-580);drawPlayerPose(${time});abilities.draw(ctx,{x:210,y:160})`);}
  const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,"fixtures/gelo-normal-render.json"),"utf8")).hashes;
  fresh(20);targets([{x:210,y:160}]);assert(cast(210));for(const [time,expected]of Object.entries(baseline)){
    paint(Number(time));assert.equal(crypto.createHash("sha256").update(ctx.getImageData(0,0,600,400).data).digest("hex"),expected,"Ice renderer at "+time);
  }
  const sheet=raster.createCanvas(1220,460),ink=sheet.getContext("2d");ink.fillStyle="#102026";ink.fillRect(0,0,1220,460);
  for(const [i,power]of [49,50].entries()){
    fresh(power);targets([{x:210,y:160}]);assert(cast(210));run("gameTime=500");hit();paint(600);
    ink.drawImage(room.surface,0,0,600,360,10+i*610,50,600,360);ink.fillStyle="#ead5ad";ink.font="19px Georgia";
    ink.fillText(`${power} Poder / ${i?'permanece presa / 1 s removido':'primeiro impacto estilhaça'}`,30+i*610,30);
  }
  ink.fillStyle="#f3a34d";ink.font="17px Georgia";ink.fillText(caption,640,435);
  fs.writeFileSync(path.join(out,"gelo-normal-e-evoluido.png"),sheet.toBuffer("image/png"));
  fresh();assert(cast());run("player.finished=true");at(3000);near(damage(),0);
  fresh();assert(cast());run("enterFloor(depth+1)");at(3000);assert(run("floor.enemies.every(e=>!e.prison)"));
  const result={result:"passed",boundaries,duration:3,evolutionThreshold:50,hitReductionSeconds:1,shatterFactor:1,energy:20,baseCooldown:7,normalRenderSnapshots:Object.keys(baseline).length,
    flows:"Basic components once, separate cuts/full-residual-passive poison pulses; natural expiry/reapply/kill once; captured version and base Power, live Fury/title/resistance; resource/gear/target/tooltip/level-pause/cleanup",
    limitation:"Real Canvas and simulated DOM/events; no native browser playback or full-run balance proof"};
  fs.writeFileSync(path.join(out,"specific-result.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
