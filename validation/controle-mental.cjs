"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");
async function main(){
  const {run,inventory,elements,races,classes,window,clickWorld,raster,backgroundClock}=await setup();
  const out=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/cinco-habilidades-implementacao-20261204"],{encoding:"utf8"}).trim();fs.mkdirSync(out,{recursive:true});
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  const near=(a,b,msg="")=>assert(Math.abs(a-b)<1e-6,`${msg}: ${a} != ${b}`);
  const state=()=>run("abilities.inspect()");let stamp=0,cases=0;
  function fresh(power=50,race="human",job="adventurer"){
    window.dispatch("focus");backgroundClock.set(0);inventory.close();races.forEach(r=>r.checked=r.value===race);classes.forEach(c=>c.checked=c.value===job);
    elements.get("skill-test-mode").checked=true;
    run(`updateCharacter();startRun();floor.tiles.fill(1);floor.chests=[];floor.drops=[];floor.stairs={left:800,right:832,top:800,bottom:832};
      Object.assign(player,{x:160,y:160,power:${power},strength:100,stamina:0,willpower:0,health:${race==="ghost"?0:1000},maxHealth:${race==="ghost"?0:1000},
      energy:1000,maxEnergy:1000,titleId:null,level:1000,xp:0});gameTime=0;previous=null;regenerationElapsedMs=0;clearSwings();clearPlayerOrder();updateCamera();damageNumbers.length=0;`);
    enemies();stamp=0;
  }
  function enemies(list=[{x:208,y:160}]){run(`floor.enemies=${JSON.stringify(list)}.map(e=>({...enemySpawn,type:'skeleton',family:'undead',radius:5,health:10000,maxHealth:10000,
    x:208,y:160,armor:0,strength:40,poisonResistance:0,iceResistance:0,fireResistance:0,lightningResistance:0,state:'idle',remaining:0,...e}))`);}
  const cast=(id="mind",point={x:208,y:150})=>run(`abilities.assign(4,'${id}');abilities.activate(4);abilities.isAiming()?abilities.confirm(${JSON.stringify(point)}):false`);
  function at(time){run(`gameTime=${time};abilities.tick(${Math.max(0,time-stamp)/1000})`);stamp=time;}
  const hp=(i=0)=>run(`floor.enemies[${i}].health`),allied=(i=0)=>run(`isControlledAlly(floor.enemies[${i}],gameTime)`);
  for(const power of [0,49,49.999,50,100]){
    fresh(power);assert(cast());assert(allied());near(run("player.energy"),970);assert.equal(state().cooldowns.get("mind"),16000);
    const duration=power>=50?6000:4000;assert.equal(state().mind.end,duration);
    near(hp(),10000);near(run("floor.enemies[0].strength"),40);near(run("runStats.defeated"),0);
    at(duration-1);assert(allied());at(duration);assert(!allied());assert.equal(state().mind,null);near(hp(),10000);cases++;
  }
  fresh();enemies([{x:208,y:160,isBoss:true}]);assert(!cast());near(run("player.energy"),1000);assert.equal(state().cooldowns.size,0);assert(!allied());
  fresh();enemies([{x:268,y:160}]);assert(!cast());near(run("player.energy"),1000);
  fresh();run("player.energy=29");assert(!cast());assert(!run("abilities.isAiming()"));assert.equal(state().cooldowns.size,0);
  // An ally cannot be hovered/selected as a hostile; normal click emits the ground order.
  fresh();assert(cast());assert.equal(run("enemyAt({x:208,y:150})"),undefined);assert.equal(run("abilities.targetAt({x:208,y:150})"),null);
  clickWorld(208,150);assert(run("!playerOrder||playerOrder.type!=='attack'"));
  // A prepared attack order is dropped at the transition, and only a different hostile can be controlled next.
  fresh();run("playerOrder={type:'attack',target:floor.enemies[0]}");assert(cast());assert.equal(run("playerOrder"),null);
  run("abilities.inspect().cooldowns.clear()");assert(!cast());near(run("player.energy"),970);assert.equal(state().mind.end,6000);
  run("floor.enemies.push({...enemySpawn,type:'rat',x:230,y:160,health:10000,maxHealth:10000,armor:0,state:'idle',remaining:0})");
  assert(cast("mind",{x:230,y:150}));assert(!allied());assert(allied(1));assert.equal(state().mind.targetIndex,1);near(run("player.energy"),940);
  // Every target ability rejects the ally with no cost, cooldown or side effect.
  for(const id of ["ice","chain","weakness","mind"]){
    fresh();assert(cast());run("abilities.inspect().cooldowns.clear()");assert(!cast(id));near(hp(),10000);near(run("player.energy"),970);assert.equal(state().cooldowns.size,0);cases++;
  }
  // All offensive area/direction paths ignore an ally, including scheduled Double/Triple cuts.
  for(const id of ["double","circle","fire","poison","snowball","hook","aura"]){
    fresh();assert(cast());cast(id,{x:208,y:id==="poison"?160:150});at(4000);near(hp(),10000,id+" friendly-fire guard");assert(allied());cases++;
  }
  // Projectiles pass through the ally and hit the next hostile; they are not consumed by a friendly body.
  for(const id of ["snowball","hook"]){
    fresh();enemies([{x:208,y:160},{x:255,y:160}]);assert(cast());assert(cast(id,{x:280,y:150}));at(1500);near(hp(),10000);assert(hp(1)<10000);cases++;
  }
  // Racial elemental components and Alchemist passives do not activate on a friendly basic target.
  for(const race of races){
    fresh(50,race.value,"alchemist");assert(cast());run(`player.overload=2;player.equipmentBonuses.elementalSources=['fire','ice','poison','lightning'].map(type=>({type,min:10,max:10}));
      swing={direction:0,started:0,checked:0,hit:false,x:160,y:160};checkSwordHit(150)`);
    near(hp(),10000);assert.equal(run("rollBasicAttackHits(floor.enemies[0]).length"),0);assert(!run("floor.enemies[0].alchemistPoison"));near(run("player.overload"),2);
    near(run("applyEnemyDamage(floor.enemies[0],100,gameTime,player)"),0);cases++;
  }
  // Old venom clocks advance while friendly; they never bank deferred friendly damage for the release.
  fresh(49,"human","alchemist");run("applyAlchemistPoison(floor.enemies[0],0)");assert(cast());
  run("gameTime=2000;tickAlchemistPoison(2000)");near(hp(),10000);assert.equal(run("floor.enemies[0].alchemistPoison"),null);
  fresh(50);assert(cast("poison",{x:208,y:160}));at(350);run("player.power=49");assert(cast());assert.equal(state().mind.end,4350);
  at(4000);near(hp(),10000);at(6350);near(hp(),10000-49*.3*5,"Only pulses at/after release can hurt");
  // Domination clears existing hook/ice controls without shattering the prison or dealing extra damage.
  fresh();enemies([{x:240,y:160}]);assert(cast("hook",{x:260,y:150}));at(350);assert.equal(state().pulls.length,1);
  run("floor.enemies[0].prison={start:350,until:3350,power:999,evolved:true}");const before=hp(),point=run("({x:floor.enemies[0].x,y:floor.enemies[0].y-10})");
  assert(cast("mind",point));assert.equal(state().pulls.length,0);assert.equal(state().stuns.length,0);assert.equal(run("floor.enemies[0].prison"),null);near(hp(),before);
  assert.equal(run("abilities.breakIce(floor.enemies[0])"),false);
  fresh();run("floor.enemies[0].weakness={reduction:.4,end:10000}");assert(cast());near(run("outgoingDamageMultiplier(floor.enemies[0],0)"),1);
  at(6000);near(run("outgoingDamageMultiplier(floor.enemies[0],6000)"),.6,"Weakness timer survives, but is suppressed while allied");
  // Visible opponents fight each other with their own stats; neither can deal friendly damage to the hero.
  fresh();enemies([{x:208,y:160,strength:40},{x:225,y:160,strength:20}]);assert(cast());
  for(let t=50;t<=3000;t+=50)run(`gameTime=${t};abilities.tick(.05);for(const enemy of floor.enemies)updateEnemy(enemy,gameTime,.05)`);
  assert(hp()<10000&&hp(1)<10000);near(run("player.health"),1000);near(run("floor.enemies[0].strength"),40);cases++;
  fresh();assert(cast());run("player.x=100");const originalX=run("floor.enemies[0].x");
  for(let t=50;t<=1000;t+=50)run(`gameTime=${t};abilities.tick(.05);updateEnemy(floor.enemies[0],gameTime,.05)`);
  assert(run("floor.enemies[0].x")<originalX);assert(run("Math.hypot(floor.enemies[0].x-player.x,floor.enemies[0].y-player.y)>=10"));near(run("player.health"),1000);
  fresh();enemies([{x:208,y:160},{x:240,y:160}]);run("floor.tiles[tileAt(224,160)]=0");assert(cast());assert.equal(run("enemyVictim(floor.enemies[0],0)"),null,"Only visible hostiles are selected");
  // Both victim directions credit a normal death once, with no reward merely for controlling.
  for(const killAlly of [false,true]){
    fresh();enemies([{x:208,y:160},{x:225,y:160}]);assert(cast());const index=killAlly?0:1,source=killAlly?1:0;
    run(`applyEnemyDamage(floor.enemies[${index}],100000,0,floor.enemies[${source}])`);
    assert.equal(run("runStats.defeated"),1);assert(run("player.xp>0"));const saved=run("JSON.stringify({xp:player.xp,drops:floor.drops,score:runStats})");
    run(`applyEnemyDamage(floor.enemies[${index}],100000,0,floor.enemies[${source}]);dropEnemyItem(floor.enemies[${index}],0)`);
    assert.equal(run("JSON.stringify({xp:player.xp,drops:floor.drops,score:runStats})"),saved);cases++;
  }
  // Expiration and all cleanup paths release the living actor without restoring HP or duplicating loot.
  for(const operation of ["abilities.clearFloor()","enterFloor(depth+1)","abilities.reset()","finishRun()"]){
    fresh();assert(cast());run("globalThis.releasedActor=floor.enemies[0];releasedActor.health=123");run(operation);
    assert.equal(state().mind,null);assert(!run("isControlledAlly(releasedActor,gameTime)"));near(run("releasedActor.health"),123);
  }
  fresh();assert(cast());run("gainExperience(experiencePerLevel);frame(0);frame(10000)");near(run("gameTime"),0);assert(allied());
  for(let i=0;i<2;i++)elements.get("level-up-strength").dispatch("click");
  fresh();assert(cast());run("floor.enemies[0].x=500;floor.enemies[0].y=500");inventory.show();window.dispatch("blur");
  for(let i=0;i<65;i++)backgroundClock.advance(backgroundClock.now()+100);
  assert.equal(state().mind,null);assert(!allied());window.dispatch("focus");inventory.close();
  // Capture actual new effects at distinct stages; no raster asset was generated or edited for them.
  const room=elements.get("room"),sheet=raster.createCanvas(1400,900),ink=sheet.getContext("2d");ink.fillStyle="#182b2c";ink.fillRect(0,0,1400,900);
  for(const [index,id]of ["snowball","aura","weakness","rage","mind"].entries()){
    fresh();enemies([{x:230,y:160},{x:247,y:174}]);cast(id,{x:230,y:id==="snowball"?150:160});at(id==="snowball"?500:700);
    run("ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(3,0,0,3,-330,-300);abilities.drawGround(ctx);drawPlayer(gameTime);for(const e of floor.enemies)drawTarget(e,gameTime);abilities.draw(ctx,{x:230,y:150})");
    const x=(index%3)*460,y=Math.floor(index/3)*430;ink.drawImage(room.surface,0,0,450,400,x,y+25,450,400);ink.fillStyle="#ead5ad";ink.font="18px Georgia";ink.fillText(id,x+10,y+20);
  }
  fs.writeFileSync(path.join(out,"novos-efeitos.png"),sheet.toBuffer("image/png"));
  const result={result:"passed",cases,skills:15,flows:"ally target/click/area/projectile/basic/passive/old-poison protection, controls/weakness, actual allied AI and death rewards, boss/costs/expiry/pause/background, effect Canvas",limitation:"Simulated DOM and real Canvas; no native browser playback or full-run balance proof"};
  fs.writeFileSync(path.join(out,"controle-mental-result.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
