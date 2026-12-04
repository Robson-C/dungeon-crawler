"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),crypto=require("node:crypto");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,inventory,equipAbility,elements,races,classes,equipment,bag,drag,raster}=await setup();
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  const root=path.resolve(__dirname,".."),out=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/corrente-eletrica-evolucao-20261203"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(out,{recursive:true});
  const near=(a,b)=>assert(Math.abs(a-b)<1e-7,`${a} != ${b}`);
  function targets(list=[180,220,260,300,340].map(x=>({x,y:160}))){
    run(`floor.enemies=${JSON.stringify(list)}.map(t=>({...enemySpawn,type:'skeleton',family:'undead',radius:5,
      x:180,y:160,health:10000,maxHealth:10000,armor:0,lightningResistance:0,experienceReward:0,state:'recovery',remaining:1000,...t}))`);
  }
  function fresh(power=50,race="human",job="adventurer"){
    inventory.close();races.forEach(r=>r.checked=r.value===race);classes.forEach(c=>c.checked=c.value===job);
    run("updateCharacter();startRun();floor.tiles.fill(1);floor.chests=[];floor.drops=[];floor.stairs={left:800,right:832,top:800,bottom:832}");
    equipAbility("chain");inventory.close();
    run(`Object.assign(player,{x:160,y:160,power:${power},strength:999,health:${race==="ghost"?0:1000},
      maxHealth:${race==="ghost"?0:1000},energy:100,maxEnergy:100,stamina:0,willpower:0});
      gameTime=0;abilities.assign(4,'chain');clearSwings();clearPlayerOrder();updateCamera()`);
    targets();
  }
  const cast=(x=180,y=160)=>run(`abilities.activate(4);abilities.confirm({x:${x},y:${y}})`);
  const damage=(i=0)=>10000-run(`floor.enemies[${i}].health`);
  const bolts=()=>run("abilities.inspect().effects.filter(e=>e.kind==='bolt')");
  let boundaries=0;
  for(const power of [0,49,49.999,50,50.001,100]){
    fresh(power);assert(cast());const factors=power>=50?[2.5,2,1.5,1]:[2,1.5,1,.5];
    for(let i=0;i<4;i++)near(damage(i),Math.max(1,power*factors[i]));near(damage(4),0);
    near(run("player.energy"),80);assert.equal(run("abilities.inspect().cooldowns.get('chain')"),5000);
    assert(!run("abilities.isAiming()"));assert.equal(bolts().length,4);assert(bolts().every(e=>e.end===400));boundaries++;
  }
  // Begin at the clicked enemy, then nearest eligible survivor, never revisiting an earlier one.
  fresh();assert(cast(220));near(damage(1),125);near(damage(0),100);near(damage(2),0);assert.equal(bolts().length,2);
  fresh();targets([{x:180,y:160},{x:200,y:160}]);assert(cast());near(damage(),125);near(damage(1),100);assert.equal(bolts().length,2);
  // First target range is 110 center units; later jumps use 50 and may reach beyond the initial range.
  fresh();targets([{x:270,y:160}]);assert(cast(270));near(damage(),125);
  fresh();targets([{x:270.001,y:160}]);assert(!cast(270.001));near(damage(),0);near(run("player.energy"),100);
  fresh();targets([{x:180,y:160},{x:230,y:160},{x:280,y:160},{x:330,y:160}]);assert(cast());
  for(const [i,value]of [125,100,75,50].entries())near(damage(i),value);
  fresh();targets([{x:180,y:160},{x:230.001,y:160}]);assert(cast());near(damage(1),0);
  // Solid tiles block initial targeting and jumps; invalid/dead targets do not spend Energy.
  fresh();targets([{x:220,y:160}]);run("floor.tiles[10*columns+12]=0");assert(!cast(220));near(run("player.energy"),100);
  fresh();targets([{x:180,y:160},{x:220,y:160}]);run("floor.tiles[10*columns+12]=0");assert(cast());near(damage(),125);near(damage(1),0);
  fresh();targets([{x:180,y:160,health:0}]);assert(!cast());near(run("player.energy"),100);assert.equal(bolts().length,0);
  fresh();targets([]);assert(!cast());near(run("player.energy"),100);
  fresh();targets([180,220,260,300].map(x=>({x,y:160,health:1})));assert(cast());
  assert.equal(run("floor.enemies.filter(e=>e.health>0).length"),0);assert.equal(run("runStats.defeated"),4);assert.equal(bolts().length,4);
  // Every hit uses its own resistance, not the previous target's mitigation; Armor is irrelevant.
  fresh();targets([180,220,260,300].map((x,i)=>({x,y:160,armor:9999,lightningResistance:[50,-30,100,0][i]})));assert(cast());
  for(const [i,value]of [62.5,130,18.75,50].entries())near(damage(i),value);
  fresh(0);targets([180,220,260,300].map(x=>({x,y:160,lightningResistance:75})));assert(cast());for(let i=0;i<4;i++)near(damage(i),1);
  fresh(50,"human","berserker");run("player.health=500;player.titleId='condutor'");assert(cast());
  for(const [i,value]of [125,100,75,50].entries())near(damage(i),value*1.5*1.2);
  fresh(50,"goblin","accumulator");
  for(const category of ["head","necklace"]){
    inventory.show();const i=bag.findIndex(b=>!b.children.length);
    run(`inventoryView.addItem({...itemCatalog.find(i=>i.category==='${category}'),baseStat:null,extras:[],grantedAbility:'chain'})`);
    drag(bag[i],equipment.find(b=>b.dataset.equipment===category));
  }
  inventory.close();assert(cast());for(const [i,value]of [125,100,75,50].entries())near(damage(i),value*1.4);
  fresh(49);run("player.willpower=100");assert(cast());near(damage(),98);
  fresh(50,"ghost","monk");run("player.energy=21");assert(cast());near(run("player.energy"),21);
  near(run("committedResource(player,'energy')"),20);near(run("freeResource(player,'energy')"),1);
  fresh(50,"ghost","monk");run("player.energy=20;abilities.activate(4)");assert(!run("abilities.isAiming()"));assert.equal(bolts().length,0);
  fresh();run("player.energy=19;abilities.activate(4)");assert(!run("abilities.isAiming()"));assert.equal(bolts().length,0);
  fresh();run("abilities.activate(4);player.energy=19");assert(!run("abilities.confirm({x:180,y:160})"));near(damage(),0);assert.equal(bolts().length,0);
  fresh();assert(cast());run("abilities.assign(0,'chain');abilities.activate(0);abilities.activate(4)");assert(!run("abilities.confirm({x:180,y:160})"));near(damage(),125);near(run("player.energy"),80);
  assert.equal(bolts().length,4);
  // Crossing 50 between aiming and confirmation selects the version at launch.
  fresh(49);run("abilities.activate(4);player.power=50");assert(run("abilities.confirm({x:180,y:160})"));near(damage(),125);
  fresh(50);run("abilities.activate(4);player.power=49");assert(run("abilities.confirm({x:180,y:160})"));near(damage(),98);
  run("player.power=100;gameTime=200;abilities.tick(0)");near(damage(),98);assert.equal(bolts().length,4);
  // Actual equipment and a live tooltip; values are floored separately, with a short orange evolution line.
  fresh(49);const slot=elements.get("ability-slots").children[4],evolution=elements.get("ability-tooltip-evolution");
  slot.dispatch("pointerenter");assert(evolution.hidden);assert.equal(elements.get("ability-tooltip-power").textContent,"98 → 73 → 49 → 24");
  inventory.show();run("inventoryView.addItem({...itemCatalog.find(i=>i.category==='boots'),baseStat:null,extras:[{stat:'power',value:1}]})");
  const boots=equipment.find(b=>b.dataset.equipment==="boots");drag(bag[0],boots);inventory.close();slot.dispatch("pointerenter");
  near(run("player.power"),50);assert(!evolution.hidden);assert.equal(evolution.textContent,"Descargas mais poderosas.");
  assert.equal(elements.get("ability-tooltip-power").textContent,"125 → 100 → 75 → 50");
  assert.equal(elements.get("ability-tooltip-power-label").textContent,"Dano por salto");assert.equal(elements.get("ability-tooltip-type").textContent,"Elétrico");
  assert.equal(elements.get("ability-tooltip-name").textContent,"Corrente Elétrica");assert.equal(elements.get("ability-tooltip-icon").src,"assets/abilities/chain.webp");
  assert.equal(elements.get("ability-tooltip-description").textContent,"Descarga que salta entre até 4 inimigos.");assert.equal(elements.get("ability-tooltip").dataset.ability,"chain");
  const caption=evolution.textContent;inventory.show();drag(boots,bag[0]);inventory.close();slot.dispatch("pointerenter");assert(evolution.hidden);
  for(const [power,text]of [[17.8,"35 → 26 → 17 → 8"],[50.001,"125 → 100 → 75 → 50"],[0,"1 → 1 → 1 → 1"]]){
    run(`player.power=${power};abilities.refresh()`);assert.equal(elements.get("ability-tooltip-power").textContent,text);
  }
  for(const [id,text]of [["double","Um golpe adicional."],["circle","Corte ampliado e mais poderoso."],["fire","Chamas mais longas e poderosas."],["heal",""]]){
    equipAbility(id);run(`player.power=50;abilities.assign(4,'${id}')`);slot.dispatch("pointerenter");assert.equal(evolution.textContent,text);assert.equal(evolution.hidden,!text);
  }
  const css=fs.readFileSync(path.join(root,"abilities.css"),"utf8");
  assert.match(css,/#ability-tooltip\[data-ability="chain"\] \.ability-tooltip-power\s*\{[^}]*flex-direction:\s*column/);
  assert.match(css,/#ability-tooltip\[data-ability="chain"\] #ability-tooltip-power\s*\{[^}]*white-space:\s*normal;[^}]*overflow-wrap:\s*anywhere/);
  // No animation change: compare five real Canvas phases against pre-change snapshots.
  const room=elements.get("room"),ctx=room.getContext("2d");
  function paint(time){run(`gameTime=${time};ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(4,0,0,4,-500,-470);drawPlayerPose(${time});abilities.draw(ctx,{x:180,y:160})`);}
  const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,"fixtures/corrente-normal-render.json"),"utf8")).hashes;
  fresh(20);targets([180,220,260,300].map(x=>({x,y:160})));assert(cast());
  for(const [time,expected]of Object.entries(baseline)){
    paint(Number(time));assert.equal(crypto.createHash("sha256").update(ctx.getImageData(0,0,800,400).data).digest("hex"),expected,"Bolts preserved at "+time);
  }
  const sheet=raster.createCanvas(820,650),ink=sheet.getContext("2d");ink.fillStyle="#102026";ink.fillRect(0,0,820,650);
  for(const [i,power]of [49,50].entries()){
    fresh(power);targets([180,220,260,300].map(x=>({x,y:160})));assert(cast());paint(100);ink.drawImage(room.surface,0,60,800,240,10,55+i*300,800,240);
    ink.fillStyle="#ead5ad";ink.font="19px Georgia";ink.fillText(`${power} Poder · ${power===49?'98 / 73 / 49 / 24':'125 / 100 / 75 / 50'} de dano`,45,30+i*300);
  }
  ink.fillStyle="#f3a34d";ink.font="20px Georgia";ink.fillText(caption,500,630);
  fs.writeFileSync(path.join(out,"corrente-normal-e-evoluida.png"),sheet.toBuffer("image/png"));
  fresh();assert(cast());run("gameTime=401;abilities.tick(0)");assert.equal(bolts().length,0);
  fresh();assert(cast());run("enterFloor(depth+1)");assert.equal(bolts().length,0);assert(!run("abilities.isAiming()"));
  const result={result:"passed",boundaries,normal:[2,1.5,1,.5],evolved:[2.5,2,1.5,1],energy:20,baseCooldown:5,normalRenderSnapshots:Object.keys(baseline).length,
    flows:"Clicked/nearest/live/unrepeated targets, four-hit limit, 110 initial and 50 jump limits, walls/deaths, per-hit resistance and minimum, Armor ignored, Fury/title/Accumulator, Ghost/Monk, Energy recheck/shared cooldown, gear/tooltip/launch version",
    limitation:"Real Canvas and simulated DOM/events; small tooltip CSS reviewed, no native browser playback"};
  fs.writeFileSync(path.join(out,"specific-result.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
