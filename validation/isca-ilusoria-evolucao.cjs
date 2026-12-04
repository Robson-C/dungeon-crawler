"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),crypto=require("node:crypto");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,inventory,equipAbility,elements,races,classes,window,bag,equipment,drag,raster,backgroundClock}=await setup();
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  const out=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/isca-ilusoria-evolucao-20261204"],{encoding:"utf8"}).trim();
  fs.mkdirSync(out,{recursive:true});
  const near=(a,b,label="")=>assert(Math.abs(a-b)<1e-7,`${label}: ${a} != ${b}`);
  const state=()=>run("abilities.getDecoy()");
  function fresh(power=50,race="human",job="adventurer"){
    window.dispatch("focus");backgroundClock.set(0);inventory.close();
    races.forEach(r=>r.checked=r.value===race);classes.forEach(c=>c.checked=c.value===job);
    run("updateCharacter();startRun();floor.tiles.fill(1);floor.enemies=[];floor.chests=[];floor.drops=[];floor.stairs={left:800,right:832,top:800,bottom:832}");
    equipAbility("decoy");inventory.close();
    run(`gameTime=0;previous=null;Object.assign(player,{x:160,y:160,power:${power},health:${race==="ghost"?0:1000},
      maxHealth:${race==="ghost"?0:1000},energy:1000,maxEnergy:1000,stamina:0,willpower:0,finished:false,resourceDebt:[]});
      clearSwings();clearPlayerOrder();playerMoved=false;stride=0;lastDirection=0;regenerationElapsedMs=0;
      abilities.assign(4,'decoy');updateCamera()`);
  }
  const cast=(x=208,y=160)=>run(`abilities.activate(4);abilities.confirm({x:${x},y:${y}})`);
  const at=t=>run(`gameTime=${t};abilities.tick(0)`);
  const hit=(type="skeleton",direction=0)=>run(`floor.enemies=[{...enemySpawn,type:'${type}',x:200,y:160,
    health:10000,maxHealth:10000,strength:99999,direction:${direction},state:'windup',remaining:0}];updateEnemy(floor.enemies[0],gameTime,0)`);
  let boundaries=0,enemyCases=0;
  for(const power of [0,49,49.999,50,50.001,100]){
    fresh(power);assert(cast());const hits=power>=50?4:2;
    assert.equal(state().health,hits);assert.equal(state().end,6000);near(run("player.energy"),984);
    assert.equal(run("abilities.inspect().cooldowns.get('decoy')"),7000);
    for(let i=1;i<=hits;i++){
      hit();assert.equal(state()?.health??0,hits-i);near(run("player.health"),1000);near(run("floor.enemies[0].health"),10000);
    }
    assert.equal(run("abilities.inspect().decoy"),null);boundaries++;
  }
  // The evolved clone counts connected impacts from all 24 types, independent of their damage.
  for(const type of run("Object.keys(enemyArtData)")){
    fresh();assert(cast());hit(type,Math.PI);assert.equal(state().health,4,"A missed strike does not count");
    for(let i=0;i<4;i++){hit(type);assert.equal(state()?.health??0,3-i);}
    near(run("player.health"),1000);enemyCases++;
  }
  fresh();assert(cast());
  run("floor.enemies=Array.from({length:5},()=>({...enemySpawn,type:'skeleton',x:200,y:160,health:10000,maxHealth:10000,strength:1,direction:0,state:'windup',remaining:0}));floor.enemies.forEach(e=>updateEnemy(e,0,0))");
  assert.equal(state(),null);near(run("player.health"),1000,"The fifth distant attack cannot hit the hero after the clone disappears");
  // Both versions keep the same deadline. Power changes after creation cannot change the remaining impacts.
  for(const power of [49,50]){
    fresh(power);assert(cast());run(`player.power=${power===49?100:1}`);hit();assert.equal(state().health,power===49?1:3);
    at(5999);assert(state());at(6000);assert.equal(state(),null);run("abilities.hitDecoy()");assert.equal(state(),null);
  }
  fresh(49);run("abilities.activate(4);player.power=50");assert(run("abilities.confirm({x:208,y:160})"));assert.equal(state().health,4,"Version uses confirmation-time Power");
  fresh(50);run("abilities.activate(4);player.power=49");assert(run("abilities.confirm({x:208,y:160})"));assert.equal(state().health,2);
  // Cooldown is shared, with one cost. Recasting replaces the old clone instead of creating another.
  fresh();assert(cast());hit();assert(!cast());near(run("player.energy"),984);assert.equal(state().health,3);
  at(1000);run("abilities.inspect().cooldowns.clear();player.power=49");assert(cast(220,180));
  assert.equal(state().health,2);assert.equal(state().end,7000);assert.equal(state().x,220);near(run("player.energy"),968);
  // Existing attraction, route handling and live commands are independent of the impact count.
  fresh();assert(cast());run("floor.enemies=[{...enemySpawn,x:298,y:160,health:100}]");assert(run("!!abilities.lure(floor.enemies[0])"));
  run("floor.enemies[0].x=298.01");assert.equal(run("abilities.lure(floor.enemies[0])"),null);
  run("floor.enemies[0].x=280;floor.tiles[tileAt(256,160)]=0");assert.equal(run("abilities.lure(floor.enemies[0])"),null);
  run("floor.enemies=[];floor.tiles.fill(1);playerOrder={type:'move',target:{x:170,y:200},route:[]}");
  assert(run("abilities.commandDecoy({x:260,y:160})"));const order=run("JSON.stringify(playerOrder)");
  for(let i=1;i<=50;i++)run(`gameTime=${i*25};abilities.tick(.025)`);
  near(state().x,260);assert.equal(state().health,4);assert.equal(state().order,null);assert.equal(run("JSON.stringify(playerOrder)"),order);
  // Utility duplicates shorten only cooldown, never increase impacts or lifetime.
  fresh(50,"goblin","accumulator");
  for(const category of ["head","necklace","boots"]){
    inventory.show();const i=bag.findIndex(b=>!b.children.length);
    run(`inventoryView.addItem({...itemCatalog.find(i=>i.category==='${category}'),baseStat:null,extras:[],grantedAbility:'decoy'})`);
    drag(bag[i],equipment.find(b=>b.dataset.equipment===category));
  }
  inventory.close();run("player.power=50;player.energy=1000;abilities.assign(4,'decoy')");assert(cast());
  near(run("abilities.inspect().cooldowns.get('decoy')"),2800);assert.equal(state().health,4);assert.equal(state().end,6000);
  fresh(49);run("player.willpower=1000");assert(cast());assert.equal(state().health,2);
  for(const job of ["adventurer","monk"]){
    fresh(50,"ghost",job);run("player.energy=16");assert(!cast());assert(!run("abilities.isAiming()"));assert.equal(state(),null);
    run("player.energy=17");assert(cast());assert.equal(state().health,4);near(run("freeResource(player,'energy')"),1);
    near(run("committedResource(player,'energy')"),job==="monk"?16:0);
  }
  fresh();run("player.energy=15.9");assert(!cast());assert.equal(run("abilities.inspect().cooldowns.size"),0);
  fresh();run("abilities.activate(4);player.energy=15");assert(!run("abilities.confirm({x:208,y:160})"));assert.equal(state(),null);
  fresh();run("floor.tiles[tileAt(208,160)]=0");assert(!cast());near(run("player.energy"),1000);assert.equal(state(),null);
  // Actual +1 Power gear crosses the boundary; taking it off does not demote the active clone.
  fresh(49);const slot=elements.get("ability-slots").children[4],evolution=elements.get("ability-tooltip-evolution"),tip=n=>elements.get("ability-tooltip-"+n).textContent;
  slot.dispatch("pointerenter");assert(evolution.hidden);assert.equal(tip("power"),"2 golpes");
  inventory.show();run("inventoryView.addItem({...itemCatalog.find(i=>i.category==='boots'),baseStat:null,extras:[{stat:'power',value:1}]})");
  const boots=equipment.find(b=>b.dataset.equipment==="boots");drag(bag[0],boots);inventory.close();slot.dispatch("pointerenter");
  near(run("player.power"),50);assert.equal(tip("power"),"4 golpes");assert.equal(evolution.textContent,"Resiste a 4 golpes.");assert(!evolution.hidden);
  assert.equal(tip("description"),"Distrai inimigos por até 6 s e resiste a 4 golpes.");assert.equal(tip("name"),"Isca Ilusória");
  assert.equal(elements.get("ability-tooltip-icon").src,"assets/abilities/decoy.webp");assert(cast());
  inventory.show();drag(boots,bag[0]);inventory.close();slot.dispatch("pointerenter");assert(evolution.hidden);assert.equal(tip("power"),"2 golpes");
  assert.equal(state().health,4);hit();assert.equal(state().health,3);
  inventory.show();drag(equipment.find(b=>b.dataset.equipment==="ring"),bag.find(b=>!b.children.length));inventory.close();assert(state());assert(!run("abilities.inspect().slots.includes('decoy')"));
  assert.match(fs.readFileSync(path.join(__dirname,"../abilities.css"),"utf8"),/#ability-tooltip-evolution[\s\S]*?#f3a34d/);
  // Only the level choice pauses time. Inventory/blur keep the clone lifetime running.
  fresh();assert(cast());run("gainExperience(experiencePerLevel);frame(0);frame(10000)");near(run("gameTime"),0);assert.equal(state().health,4);
  for(let i=0;i<2;i++)elements.get("level-up-strength").dispatch("click");
  fresh();assert(cast());inventory.show();window.dispatch("blur");for(let i=0;i<70;i++)backgroundClock.advance(backgroundClock.now()+100);
  assert.equal(state(),null);assert(run("gameTime>=6000"));window.dispatch("focus");inventory.close();
  for(const operation of ["abilities.clearFloor()","enterFloor(depth+1)","abilities.reset()","startRun()","finishRun()"]){fresh();assert(cast());run(operation);assert.equal(state(),null);}
  // Evolving changes no sprite, opacity or animation: same real renderer, four representative poses.
  const room=elements.get("room"),ctx=room.getContext("2d"),sheet=raster.createCanvas(1280,640),ink=sheet.getContext("2d");
  ink.fillStyle="#162a2d";ink.fillRect(0,0,1280,640);const normal=[];let samples=0;
  for(const [row,power]of [49,50].entries())for(const [col,[moving,direction]]of [[false,0],[true,Math.PI/4],[true,Math.PI],[true,-Math.PI/2]].entries()){
    fresh(power);assert(cast());run(`Object.assign(abilities.getDecoy(),{moving:${moving},direction:${direction},stride:18});
      ctx.resetTransform();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.filter='none';ctx.globalAlpha=1;
      ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(6,0,0,6,-1100,-700);drawDecoy(ctx,abilities.getDecoy())`);
    const pixels=ctx.getImageData(0,0,320,280).data,hash=crypto.createHash("sha256").update(pixels).digest("hex");
    if(row===0)normal.push(hash);else assert.equal(hash,normal[col],"The evolved clone keeps the same drawing");
    assert(pixels.some((v,i)=>i%4===3&&v>0));assert.equal(ctx.globalAlpha,1);
    ink.drawImage(room.surface,0,0,320,280,col*320,row*320+30,320,280);ink.fillStyle="#ead5ad";ink.font="18px Georgia";
    ink.fillText(`${power<50?"Normal · 2":"Evoluída · 4"} golpes`,col*320+12,row*320+24);samples++;
  }
  fs.writeFileSync(path.join(out,"isca-normal-e-evoluida.png"),sheet.toBuffer("image/png"));
  const result={result:"passed",boundaries,enemyCases,visualSamples:samples,
    flows:"Connected/missed/simultaneous enemy hits, cast-time gear/Power, no damage, cooldown/recast/lifetime, movement/attraction, Utility/resources/Ghost-Monk, cleanup/pause/background, orange tooltip",
    limitation:"Real Canvas and simulated DOM/events; no native browser playback or full-run balance proof"};
  fs.writeFileSync(path.join(out,"specific-result.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
