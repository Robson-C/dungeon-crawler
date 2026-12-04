"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),crypto=require("node:crypto");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,inventory,equipAbility,elements,races,classes,equipment,bag,drag,raster,window}=await setup();
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  const root=path.resolve(__dirname,".."),out=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/gancho-guerra-evolucao-20261204"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(out,{recursive:true});
  const near=(a,b,label="")=>assert(Math.abs(a-b)<1e-6,`${label}: ${a} != ${b}`);
  let stamp=0;
  function targets(list=[{x:240,y:160}]){
    run(`floor.enemies=${JSON.stringify(list)}.map(t=>({...enemySpawn,type:'skeleton',family:'undead',radius:5,
      x:240,y:160,health:10000,maxHealth:10000,armor:0,state:'windup',remaining:.001,...t}))`);
  }
  function fresh(power=50,race="human",job="adventurer"){
    window.dispatch("focus");
    inventory.close();races.forEach(r=>r.checked=r.value===race);classes.forEach(c=>c.checked=c.value===job);
    run("updateCharacter();startRun();floor.tiles.fill(1);floor.chests=[];floor.drops=[];floor.stairs={left:800,right:832,top:800,bottom:832}");
    equipAbility("hook");inventory.close();
    run(`Object.assign(player,{x:160,y:160,power:${power},strength:999,health:${race==="ghost"?0:1000},
      maxHealth:${race==="ghost"?0:1000},energy:1000,maxEnergy:1000,stamina:0,willpower:0});
      gameTime=0;damageNumbers.length=0;abilities.assign(4,'hook');clearSwings();clearPlayerOrder();updateCamera()`);
    targets();stamp=0;
  }
  function at(time){run(`gameTime=${time};abilities.tick(${Math.max(0,time-stamp)/1000})`);stamp=time;}
  const cast=(angle=0)=>run(`abilities.activate(4);abilities.confirm({x:160+100*Math.cos(${angle}),y:150+100*Math.sin(${angle})})`);
  const damage=(i=0)=>10000-run(`floor.enemies[${i}].health`);
  const state=()=>run("abilities.inspect()");
  const controlled=()=>run("abilities.hookControlled(floor.enemies[0])");
  function impact(){for(let i=0;i<30;i++){at(stamp+50);if(!state().missiles.length)return;}throw Error("Hook never resolved");}
  function complete(){const pull=state().pulls[0];if(pull)at(pull.end);}
  let boundaries=0;
  for(const power of [0,49,49.999,50,50.001,100]){
    fresh(power);assert(cast());near(run("player.energy"),985);assert.equal(state().cooldowns.get('hook'),5000);assert.equal(state().missiles[0].evolved,power>=50);
    impact();near(damage(),Math.max(1,power));assert.equal(state().pulls.length,1);near(run("floor.enemies[0].x"),240,"No teleport on impact");
    const pull=state().pulls[0];assert(pull.end>pull.start&&pull.end-pull.start<=1000);assert(controlled());
    at((pull.start+pull.end)/2);near(run("floor.enemies[0].x"),(240+174)/2);assert(controlled());
    run("updateEnemy(floor.enemies[0],gameTime,.5)");near(run("player.health"),1000);assert.equal(run("floor.enemies[0].state"),"idle");
    complete();near(run("floor.enemies[0].x"),174);assert.equal(state().pulls.length,0);assert.equal(controlled(),power>=50);
    if(power>=50){
      const until=state().stuns[0].until;near(until,stamp+1000);at(until-1);run("updateEnemy(floor.enemies[0],gameTime,.5)");near(run("player.health"),1000);assert(controlled());
      at(until);assert(!controlled());run("updateEnemy(floor.enemies[0],gameTime,.05)");assert.equal(run("floor.enemies[0].state"),"windup");
    }else assert.equal(state().stuns.length,0);
    near(damage(),Math.max(1,power));boundaries++;
  }
  // Eight directions use swept body collision and approach the impact-time anchor.
  for(let i=0;i<8;i++){
    const angle=i*Math.PI/4;fresh();targets([{x:160+80*Math.cos(angle),y:160+80*Math.sin(angle)}]);assert(cast(angle));impact();complete();
    near(run("Math.hypot(floor.enemies[0].x-160,floor.enemies[0].y-160)"),14);near(damage(),50);assert(controlled());
  }
  fresh();targets([{x:267,y:160}]);assert(cast());impact();assert.equal(state().pulls[0].end-state().pulls[0].start,1000);complete();near(run("floor.enemies[0].x"),174);
  fresh();targets([{x:267.01,y:160}]);assert(cast());impact();near(damage(),0);assert.equal(state().pulls.length,0);
  fresh();targets([{x:172,y:160}]);assert(cast());impact();near(run("floor.enemies[0].x"),172);assert.equal(state().pulls.length,0);near(state().stuns[0].until,stamp+1000);
  // First live collision wins, regardless of array order; no second damage hit along the chain.
  fresh();targets([{x:240,y:160},{x:200,y:160}]);assert(cast());impact();near(damage(),0);near(damage(1),50);assert.equal(state().pulls[0].targetIndex,1);
  // The hero's anchor is copied at impact, never updated during the return path.
  fresh();assert(cast());at(200);run("player.y=200");impact();const anchored=state().pulls[0];near(anchored.anchor.x,160);near(anchored.anchor.y,200);
  run("Object.assign(player,{x:100,y:200})");complete();near(run("Math.hypot(floor.enemies[0].x-160,floor.enemies[0].y-200)"),14);assert(run("Math.hypot(floor.enemies[0].x-player.x,floor.enemies[0].y-player.y)>50"));
  // Walls, bodies and closed chests can interrupt a pull; stun starts after that interruption.
  for(const blocker of ["wall","enemy","chest","hero"]){
    fresh();assert(cast());impact();const pull=state().pulls[0];
    if(blocker==="wall")run("floor.tiles[10*columns+13]=0");
    if(blocker==="enemy")run("floor.enemies.push({...enemySpawn,x:210,y:160,radius:5,health:10000,maxHealth:10000})");
    if(blocker==="chest")run("floor.chests=[{x:210,y:160,opened:false}]");
    if(blocker==="hero")run("player.x=210");
    at(pull.end);assert.equal(state().pulls.length,0);assert(run("floor.enemies[0].x>174"));
    near(state().stuns[0].until,stamp+1000);assert(run("clearMovementFloor(floor.enemies[0].x,floor.enemies[0].y,floor.enemies[0].radius)"));
    if(blocker==="enemy")assert(run("Math.hypot(floor.enemies[0].x-210,floor.enemies[0].y-160)>=10"));
  }
  fresh();targets([{x:240,y:160,radius:11,isBoss:true}]);assert(cast());impact();complete();assert(run("Math.hypot(floor.enemies[0].x-player.x,floor.enemies[0].y-player.y)>=floor.enemies[0].radius+radius"));
  fresh();run("floor.tiles[10*columns+12]=0");assert(cast());impact();near(damage(),0);assert.equal(state().pulls.length,0);assert.equal(state().stuns.length,0);
  // Damage stays physical and live at impact; evolution is fixed on launch, not at impact.
  fresh(49);assert(cast());run("player.power=100");impact();near(damage(),100);complete();assert(!controlled());
  fresh(50);assert(cast());run("player.power=49");impact();near(damage(),49);complete();assert(controlled());
  fresh(50,"human","berserker");targets([{x:240,y:160,armor:30,lightningResistance:75}]);run("player.health=500;player.titleId='duelista'");assert(cast());impact();near(damage(),50*.5*1.5*1.15);
  fresh(50,"goblin","accumulator");
  for(const category of ["head","necklace"]){
    inventory.show();const i=bag.findIndex(b=>!b.children.length);
    run(`inventoryView.addItem({...itemCatalog.find(i=>i.category==='${category}'),baseStat:null,extras:[],grantedAbility:'hook'})`);
    drag(bag[i],equipment.find(b=>b.dataset.equipment===category));
  }
  inventory.close();assert(cast());near(state().cooldowns.get('hook'),3000);impact();near(damage(),50,"Utility duplicates do not boost damage/stun");complete();near(state().stuns[0].until,stamp+1000);
  fresh(49);run("player.willpower=1000");assert(cast());impact();complete();assert(!controlled());
  // The target remains damageable during the pull and dies without a later stun/reward duplication.
  fresh();assert(cast());impact();at(stamp+100);run("floor.enemies[0].health=0;dropEnemyItem(floor.enemies[0],gameTime)");at(stamp+50);
  assert.equal(state().pulls.length,0);assert.equal(state().stuns.length,0);assert.equal(run("runStats.defeated"),1);at(stamp+2000);assert.equal(run("runStats.defeated"),1);
  fresh();targets([{x:240,y:160,health:40}]);assert(cast());impact();assert.equal(state().pulls.length,0);assert.equal(state().stuns.length,0);assert.equal(run("runStats.defeated"),1);
  fresh();run("floor.enemies[0].prison={start:0,until:3000,power:10,evolved:false}");assert(cast());impact();near(damage(),60);assert.equal(run("floor.enemies[0].prison"),null);complete();assert(controlled());
  // A new hook replaces an in-flight pull on the same enemy rather than applying competing movement.
  fresh();assert(cast());impact();at(stamp+100);run("abilities.inspect().cooldowns.clear();player.power=49");assert(cast());impact();assert.equal(state().pulls.length,1);assert.equal(state().pulls[0].evolved,false);complete();assert(!controlled());near(damage(),99);
  // Inventory/blur do not pause the return; level allocation does pause it and keeps the same deadline.
  fresh();assert(cast());impact();const pausePull=state().pulls[0];at(pausePull.start+100);const before=run("floor.enemies[0].x");
  inventory.show();window.dispatch("blur");at(stamp+100);assert(run("floor.enemies[0].x")<before);inventory.close();
  run("gainExperience(experiencePerLevel)");assert(run("levelUpDialog.open"));const frozen=run("JSON.stringify({x:floor.enemies[0].x,s:abilities.inspect()})");
  run("abilities.tick(10)");assert.equal(run("JSON.stringify({x:floor.enemies[0].x,s:abilities.inspect()})"),frozen);
  for(let i=0;i<2;i++)elements.get("level-up-strength").dispatch("click");assert(!run("levelUpDialog.open"));complete();near(state().stuns[0].until,stamp+1000);
  // Resource/entry guards preserve one shared cost and cooldown per ability ID.
  fresh(50,"ghost","monk");run("player.energy=16");assert(cast());near(run("committedResource(player,'energy')"),15);near(run("freeResource(player,'energy')"),1);
  fresh(50,"ghost","monk");run("player.energy=15;abilities.activate(4)");assert(!run("abilities.isAiming()"));
  fresh();run("player.energy=14;abilities.activate(4)");assert(!run("abilities.isAiming()"));
  fresh();run("abilities.activate(4);player.energy=14");assert(!run("abilities.confirm({x:260,y:150})"));assert.equal(state().missiles.length,0);
  fresh();assert(cast());run("abilities.assign(0,'hook');abilities.activate(0);abilities.activate(4)");assert(!run("abilities.confirm({x:260,y:150})"));assert.equal(state().missiles.length,1);near(run("player.energy"),985);
  // Live tooltip at a real +1 Power boundary, with name/icon/base damage and cost preserved.
  fresh(49);const slot=elements.get("ability-slots").children[4],evolution=elements.get("ability-tooltip-evolution");slot.dispatch("pointerenter");assert(evolution.hidden);
  inventory.show();run("inventoryView.addItem({...itemCatalog.find(i=>i.category==='boots'),baseStat:null,extras:[{stat:'power',value:1}]})");
  const boots=equipment.find(b=>b.dataset.equipment==="boots");drag(bag[0],boots);inventory.close();slot.dispatch("pointerenter");
  near(run("player.power"),50);assert.equal(evolution.textContent,"Atordoa por 1s após puxar.");assert(!evolution.hidden);
  assert.equal(elements.get("ability-tooltip-name").textContent,"Gancho de Guerra");assert.equal(elements.get("ability-tooltip-icon").src,"assets/abilities/hook.webp");
  assert.equal(elements.get("ability-tooltip-power").textContent,"50");const caption=evolution.textContent;
  inventory.show();drag(boots,bag[0]);inventory.close();slot.dispatch("pointerenter");assert(evolution.hidden);
  // The original metal chain and projectile flight remain pixel-identical.
  const room=elements.get("room"),ctx=room.getContext("2d");
  function paint(time){run(`gameTime=${time};ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(5,0,0,5,-650,-580);drawPlayerPose(${time});abilities.draw(ctx,{x:260,y:150})`);}
  const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,"fixtures/gancho-normal-flight.json"),"utf8")).hashes;
  fresh(20);targets([]);assert(cast());for(const [time,expected]of Object.entries(baseline)){
    at(Number(time));paint(Number(time));assert.equal(crypto.createHash("sha256").update(ctx.getImageData(0,0,800,400).data).digest("hex"),expected,"Hook flight at "+time);
  }
  const sheet=raster.createCanvas(1220,680),ink=sheet.getContext("2d");ink.fillStyle="#102026";ink.fillRect(0,0,1220,680);
  fresh();assert(cast());impact();const visual=state().pulls[0];
  for(const [i,fraction]of [0,1/3,2/3,1].entries()){
    at(visual.start+(visual.end-visual.start)*fraction);run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(4,0,0,4,-500,-480);drawPlayerPose(gameTime);drawTargetPose(floor.enemies[0],gameTime,false);abilities.draw(ctx,{x:260,y:150})`);
    const x=10+(i%2)*610,y=45+Math.floor(i/2)*310;ink.drawImage(room.surface,0,0,600,270,x,y,600,270);
    ink.fillStyle="#ead5ad";ink.font="18px Georgia";ink.fillText(["Impacto / ainda na posição original","Durante o arraste","Próximo do destino","Arraste concluído / atordoamento de 1s"][i],x+15,y-15);
  }
  ink.fillStyle="#f3a34d";ink.font="18px Georgia";ink.fillText(caption,740,655);fs.writeFileSync(path.join(out,"gancho-arraste-e-atordoamento.png"),sheet.toBuffer("image/png"));
  fresh();assert(cast());impact();run("abilities.clearFloor()");assert.equal(state().pulls.length,0);assert.equal(state().stuns.length,0);assert(!controlled());
  fresh();assert(cast());impact();complete();run("abilities.reset()");assert.equal(state().stuns.length,0);assert(!controlled());
  fresh();assert(cast());impact();const stopped=run("floor.enemies[0].x");run("player.finished=true");at(stamp+1000);near(run("floor.enemies[0].x"),stopped);
  const result={result:"passed",boundaries,damageFactor:1,energy:15,baseCooldown:5,maxPullSeconds:1,stunSeconds:1,normalFlightSnapshots:Object.keys(baseline).length,
    flows:"Swept eight-direction collisions/walls/bodies/chest/hero/boss; impact anchor; no teleport; launch version/live damage; post-return stun; AI, death/recast/Ice/pause/background; resources/gear/tooltip/cleanup",
    limitation:"Real Canvas and simulated DOM/events; no native browser playback or full-run balance proof"};
  fs.writeFileSync(path.join(out,"specific-result.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
