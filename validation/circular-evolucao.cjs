"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),crypto=require("node:crypto");
const {setup}=require("./harness.cjs");

async function main(){
  const h=await setup(),{run,inventory,equipAbility,elements,races,classes,equipment,bag,drag,raster}=h;
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  const root=path.resolve(__dirname,".."),out=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/circular-evolucao-20261203"],{cwd:root,encoding:"utf8"}).trim();
  const near=(a,b)=>assert(Math.abs(a-b)<1e-7,`${a} != ${b}`);
  function targets(list=[{x:178,y:160}]){
    run(`floor.enemies=${JSON.stringify(list)}.map(t=>({...enemySpawn,type:'skeleton',family:'undead',
      radius:5,x:178,y:160,health:10000,maxHealth:10000,armor:0,state:'recovery',remaining:1000,...t}))`);
  }
  function fresh(power=50,race="human",job="adventurer"){
    inventory.close();races.forEach(r=>r.checked=r.value===race);classes.forEach(c=>c.checked=c.value===job);
    run("updateCharacter();startRun();floor.tiles.fill(1);floor.chests=[];floor.drops=[];floor.stairs={left:800,right:832,top:800,bottom:832}");
    equipAbility("circle");inventory.close();
    run(`Object.assign(player,{x:160,y:160,power:${power},strength:999,health:${race==="ghost"?0:1000},
      maxHealth:${race==="ghost"?0:1000},energy:100,maxEnergy:100,stamina:0,willpower:0});
      gameTime=0;abilities.assign(4,'circle');clearSwings();clearPlayerOrder();updateCamera()`);
    targets();
  }
  const cast=()=>run("abilities.activate(4)");
  const damage=(i=0)=>10000-run(`floor.enemies[${i}].health`);
  let boundaries=0;
  for(const [power,factor,radius]of [[0,1.5,30],[49,1.5,30],[49.999,1.5,30],[50,1.8,45],[50.001,1.8,45],[100,1.8,45]]){
    fresh(power);cast();near(damage(),Math.max(1,power*factor));
    near(run("player.energy"),82);assert.equal(run("abilities.inspect().cooldowns.get('circle')"),4000);
    assert(!run("abilities.isAiming()"));assert.equal(run("abilities.inspect().effects.filter(e=>e.kind==='circular').length"),1);
    assert.equal(run("abilities.inspect().effects.find(e=>e.kind==='circular').radius"),radius);
    assert.equal(run("abilities.inspect().effects.find(e=>e.kind==='circular').end"),350);boundaries++;
  }
  // Body-radius inclusion, opposite directions and the exact edge, without a cone restriction.
  fresh(50);targets([{x:195,y:160},{x:210,y:160},{x:210.001,y:160},{x:110,y:160},{x:160,y:210}]);cast();
  for(const i of [0,1,3,4])near(damage(i),90);near(damage(2),0);
  fresh(49);targets([{x:195,y:160},{x:195.001,y:160},{x:125,y:160},{x:160,y:195}]);cast();
  near(damage(0),73.5);near(damage(1),0);near(damage(2),73.5);near(damage(3),73.5);
  // Even inside the enlarged radius, a solid tile blocks damage.
  fresh(50);targets([{x:205,y:160},{x:160,y:200},{x:140,y:160,health:0}]);
  run("floor.tiles[10*columns+12]=0");cast();near(damage(0),0);near(damage(1),90);assert.equal(run("floor.enemies[2].health"),0);
  // Enemy count has no damage multiplier in this approved evolution-only scope.
  fresh(50);targets(Array.from({length:6},(_,i)=>({x:160+20*Math.cos(i*Math.PI/3),y:160+20*Math.sin(i*Math.PI/3)})));cast();
  for(let i=0;i<6;i++)near(damage(i),90);
  fresh(50);targets([{health:80},{x:145,y:160}]);cast();near(run("floor.enemies[0].health"),0);near(damage(1),90);assert.equal(run("runStats.defeated"),1);
  // Physical damage, with existing potency, Fury, title and per-enemy Armor.
  fresh(50,"human","berserker");targets([{armor:30,fireResistance:75}]);
  run("player.health=500;player.titleId='duelista'");cast();near(damage(),90*1.5*.5*1.15);
  fresh(50,"goblin","accumulator");
  for(const category of ["head","necklace"]){
    inventory.show();const i=bag.findIndex(b=>!b.children.length);
    run(`inventoryView.addItem({...itemCatalog.find(i=>i.category==='${category}'),baseStat:null,extras:[],grantedAbility:'circle'})`);
    drag(bag[i],equipment.find(b=>b.dataset.equipment===category));
  }
  inventory.close();cast();near(damage(),90*1.4);
  // Willpower does not unlock this evolution; high Power does not cost extra Energy.
  fresh(49);run("player.willpower=100");cast();near(damage(),49*1.5);
  fresh(50,"ghost","monk");run("player.energy=19");cast();near(run("player.energy"),19);
  near(run("committedResource(player,'energy')"),18);near(run("freeResource(player,'energy')"),1);near(damage(),90);
  fresh(50,"ghost","monk");run("player.energy=18");cast();near(damage(),0);assert.equal(run("abilities.inspect().effects.length"),0);
  fresh(50);run("player.energy=17");cast();near(damage(),0);assert.equal(run("abilities.inspect().cooldowns.size"),0);
  // Other slots and repeated keys/clicks cannot buy a second hit during cooldown.
  fresh(50);cast();run("abilities.assign(0,'circle');abilities.activate(0);abilities.activate(4)");near(damage(),90);near(run("player.energy"),82);
  assert.equal(run("abilities.inspect().effects.filter(e=>e.kind==='circular').length"),1);
  // Equipment can cross the threshold; the existing effect keeps its cast radius.
  fresh(49);const slot=elements.get("ability-slots").children[4],evolution=elements.get("ability-tooltip-evolution");
  slot.dispatch("pointerenter");assert(evolution.hidden);assert.equal(elements.get("ability-tooltip-power").textContent,"73");
  inventory.show();run("inventoryView.addItem({...itemCatalog.find(i=>i.category==='boots'),baseStat:null,extras:[{stat:'power',value:1}]})");
  const boots=equipment.find(b=>b.dataset.equipment==="boots");drag(bag[0],boots);inventory.close();slot.dispatch("pointerenter");
  near(run("player.power"),50);assert(!evolution.hidden);assert.equal(evolution.textContent,"Corte ampliado e mais poderoso.");
  assert.equal(elements.get("ability-tooltip-name").textContent,"Ataque Circular");
  assert.equal(elements.get("ability-tooltip-icon").src,"assets/abilities/circle.webp");
  assert.equal(elements.get("ability-tooltip-description").textContent,"Golpeia todos os inimigos ao redor.");
  assert.equal(elements.get("ability-tooltip-power").textContent,"90");
  const caption=evolution.textContent;cast();inventory.show();drag(boots,bag[0]);inventory.close();slot.dispatch("pointerenter");
  assert(evolution.hidden);run("gameTime=100");near(run("abilities.circularPose().scale"),1.5);
  run("gameTime=351;abilities.tick(0)");assert.equal(run("abilities.circularPose()"),null);
  fresh(49);cast();run("player.power=100;gameTime=100;abilities.refresh()");near(run("abilities.circularPose().scale"),1);
  slot.dispatch("pointerenter");assert(!evolution.hidden);
  equipAbility("double");run("abilities.assign(4,'double')");slot.dispatch("pointerenter");assert.equal(evolution.textContent,"Um golpe adicional.");
  equipAbility("heal");run("abilities.assign(4,'heal')");slot.dispatch("pointerenter");assert(evolution.hidden);
  // Normal visual is pixel-for-pixel identical to pre-change snapshots.
  const room=elements.get("room"),ctx=room.getContext('2d');
  function paint(time){
    run(`gameTime=${time};ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(5,0,0,5,-650,-650);
      abilities.drawCircular(ctx,'back');drawPlayerPose(${time},abilities.circularPose());abilities.drawCircular(ctx,'front')`);
  }
  const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,"fixtures/circular-normal-render.json"),"utf8")).hashes;fresh(20);targets([]);cast();
  for(const [time,hash]of Object.entries(baseline)){
    paint(time);assert.equal(crypto.createHash('sha256').update(ctx.getImageData(0,0,400,400).data).digest('hex'),hash,'Normal renderer preserved at '+time);
  }
  // Save a real Canvas comparison at the threshold, with normal and evolved radii.
  const sheet=raster.createCanvas(840,390),ink=sheet.getContext("2d");ink.fillStyle='#102026';ink.fillRect(0,0,840,390);
  for(const [i,power]of [49,50].entries()){
    fresh(power);targets([]);cast();paint(110);ink.drawImage(room.surface,0,0,360,290,35+i*410,15,360,290);
    ink.fillStyle='#ead5ad';ink.font='20px Georgia';ink.fillText(`${power} Poder · raio ${i?45:30}`,90+i*410,315);
  }
  ink.fillStyle='#f3a34d';ink.font='18px Georgia';ink.fillText(caption,435,345);
  fs.writeFileSync(path.join(out,'circular-normal-e-evoluido.png'),sheet.toBuffer('image/png'));
  fresh(50);cast();run("enterFloor(depth+1)");assert.equal(run("abilities.circularPose()"),null);
  const result={result:'passed',boundaries,radii:[30,45],factors:[1.5,1.8],energy:18,baseCooldown:4,normalRenderSnapshots:Object.keys(baseline).length,
    flows:'Walls/exact body-radius edge; all directions; no enemy-count multiplier; Fury/title/Armor/Accumulator; Ghost/Monk; gear/tooltip/shared cooldown and effect radius lock',
    limitation:'Real Canvas and simulated DOM/events, no native browser playback'};
  fs.writeFileSync(path.join(out,'specific-result.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
