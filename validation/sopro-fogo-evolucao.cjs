"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),crypto=require("node:crypto");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,inventory,equipAbility,elements,races,classes,equipment,bag,drag,raster}=await setup();
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  const root=path.resolve(__dirname,".."),out=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/sopro-fogo-evolucao-20261203"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(out,{recursive:true});
  const near=(a,b)=>assert(Math.abs(a-b)<1e-7,`${a} != ${b}`);
  function targets(list=[{x:180,y:160}]){
    run(`floor.enemies=${JSON.stringify(list)}.map(t=>({...enemySpawn,type:'skeleton',family:'undead',
      radius:5,x:180,y:160,health:10000,maxHealth:10000,armor:0,fireResistance:0,state:'recovery',remaining:1000,...t}))`);
  }
  function fresh(power=50,race="human",job="adventurer"){
    inventory.close();races.forEach(r=>r.checked=r.value===race);classes.forEach(c=>c.checked=c.value===job);
    run("updateCharacter();startRun();floor.tiles.fill(1);floor.chests=[];floor.drops=[];floor.stairs={left:800,right:832,top:800,bottom:832}");
    equipAbility("fire");inventory.close();
    run(`Object.assign(player,{x:160,y:160,power:${power},strength:999,health:${race==="ghost"?0:1000},
      maxHealth:${race==="ghost"?0:1000},energy:100,maxEnergy:100,stamina:0,willpower:0});
      gameTime=0;abilities.assign(4,'fire');clearSwings();clearPlayerOrder();updateCamera()`);
    targets();
  }
  const cast=(angle=0)=>run(`abilities.activate(4);abilities.confirm({x:160+100*Math.cos(${angle}),y:150+100*Math.sin(${angle})})`);
  const damage=(i=0)=>10000-run(`floor.enemies[${i}].health`);
  const effect=()=>run("abilities.inspect().effects.find(e=>e.kind==='fire')");
  let boundaries=0;
  for(const [power,factor,range]of [[0,1.5,65],[49,1.5,65],[49.999,1.5,65],[50,1.8,84.5],[50.001,1.8,84.5],[100,1.8,84.5]]){
    fresh(power);assert(cast());near(damage(),Math.max(1,power*factor));near(run("player.energy"),82);
    near(effect().r,range);near(effect().halfAngle,Math.PI/6);assert.equal(effect().end,350);
    assert.equal(run("abilities.inspect().cooldowns.get('fire')"),4000);assert(!run("abilities.isAiming()"));boundaries++;
  }
  // Exact reach includes enemy body radius; angular width stays 60 degrees.
  for(const [power,range]of [[49,65],[50,84.5]]){
    fresh(power);targets([{x:160+range+5,y:160},{x:160+range+5.001,y:160},
      {x:160+40*Math.cos(Math.PI/6-.001),y:160+40*Math.sin(Math.PI/6-.001)},
      {x:160+40*Math.cos(Math.PI/6+.001),y:160+40*Math.sin(Math.PI/6+.001)},
      {x:120,y:160}]);assert(cast());
    near(damage(0),power*(power>=50?1.8:1.5));near(damage(1),0);assert(damage(2)>0);near(damage(3),0);near(damage(4),0);
  }
  for(let i=0;i<8;i++){
    const angle=i*Math.PI/4;fresh();targets([{x:160+80*Math.cos(angle),y:160+80*Math.sin(angle)},
      {x:160-30*Math.cos(angle),y:160-30*Math.sin(angle)}]);assert(cast(angle));near(damage(),90);near(damage(1),0);
  }
  fresh();targets([{x:240,y:160},{x:185,y:165},{x:180,y:160,health:0}]);run("floor.tiles[10*columns+12]=0");
  assert(cast());near(damage(),0);near(damage(1),90);assert.equal(run("floor.enemies[2].health"),0);
  // Fire ignores Armor, applies each target's resistance once, including weaknesses.
  for(const resistance of [-500,-30,0,50,75,100]){
    fresh();targets([{armor:9999,fireResistance:resistance}]);assert(cast());near(damage(),90*(1-Math.min(75,resistance)/100));
  }
  fresh(50,"human","berserker");targets([{armor:9999,fireResistance:50}]);run("player.health=500;player.titleId='piromante'");
  assert(cast());near(damage(),90*1.5*.5*1.2);
  fresh(50,"goblin","accumulator");
  for(const category of ["head","necklace"]){
    inventory.show();const i=bag.findIndex(b=>!b.children.length);
    run(`inventoryView.addItem({...itemCatalog.find(i=>i.category==='${category}'),baseStat:null,extras:[],grantedAbility:'fire'})`);
    drag(bag[i],equipment.find(b=>b.dataset.equipment===category));
  }
  inventory.close();assert(cast());near(damage(),90*1.4);
  fresh(49);run("player.willpower=100");assert(cast());near(effect().r,65);near(damage(),73.5);
  fresh(50,"ghost","monk");run("player.energy=19");assert(cast());near(run("player.energy"),19);
  near(run("committedResource(player,'energy')"),18);near(run("freeResource(player,'energy')"),1);near(damage(),90);
  fresh(50,"ghost","monk");run("player.energy=18;abilities.activate(4)");assert(!run("abilities.isAiming()"));near(damage(),0);
  fresh();run("player.energy=17;abilities.activate(4)");assert(!run("abilities.isAiming()"));assert.equal(effect(),undefined);
  fresh();run("abilities.activate(4);player.energy=17");assert(!run("abilities.confirm({x:260,y:150})"));near(damage(),0);assert.equal(effect(),undefined);
  fresh();assert(cast());run("abilities.assign(0,'fire');abilities.activate(0);abilities.activate(4)");
  assert(!run("abilities.confirm({x:260,y:150})"));near(damage(),90);near(run("player.energy"),82);
  assert.equal(run("abilities.inspect().effects.filter(e=>e.kind==='fire').length"),1);
  // Inspect the actual renderer's aim arc, with the existing body-origin offset.
  const room=elements.get("room"),ctx=room.getContext("2d");
  function aimRadius(){
    const arcs=[],original=ctx.arc;ctx.arc=function(...args){arcs.push(args);return original.apply(this,args);};
    try{run("abilities.draw(ctx,{x:260,y:150})");}finally{ctx.arc=original;}
    const arc=arcs.find(a=>a[0]===160&&a[1]===150);assert(arc);near(arc[3],-Math.PI/6);near(arc[4],Math.PI/6);return arc[2];
  }
  fresh(49);targets([]);run("abilities.activate(4)");near(aimRadius(),65);
  run("player.power=50");near(aimRadius(),84.5);assert(run("abilities.confirm({x:260,y:150})"));near(effect().r,84.5);
  run("player.power=49;gameTime=100");near(effect().r,84.5);
  fresh(50);targets([]);run("abilities.activate(4);player.power=49");near(aimRadius(),65);
  assert(run("abilities.confirm({x:260,y:150})"));near(effect().r,65);run("player.power=100");near(effect().r,65);
  // Real equipment crosses the threshold; tooltip uses effective Power and shares the orange row.
  fresh(49);const slot=elements.get("ability-slots").children[4],evolution=elements.get("ability-tooltip-evolution");
  slot.dispatch("pointerenter");assert(evolution.hidden);assert.equal(elements.get("ability-tooltip-power").textContent,"73");
  inventory.show();run("inventoryView.addItem({...itemCatalog.find(i=>i.category==='boots'),baseStat:null,extras:[{stat:'power',value:1}]})");
  const boots=equipment.find(b=>b.dataset.equipment==="boots");drag(bag[0],boots);inventory.close();slot.dispatch("pointerenter");
  near(run("player.power"),50);assert(!evolution.hidden);assert.equal(evolution.textContent,"Chamas mais longas e poderosas.");
  assert.equal(elements.get("ability-tooltip-power").textContent,"90");assert.equal(elements.get("ability-tooltip-type").textContent,"Fogo");
  assert.equal(elements.get("ability-tooltip-name").textContent,"Sopro de Fogo");assert.equal(elements.get("ability-tooltip-icon").src,"assets/abilities/fire.webp");
  assert.equal(elements.get("ability-tooltip-description").textContent,"Queima os inimigos em um cone à frente.");
  const caption=evolution.textContent;inventory.show();drag(boots,bag[0]);inventory.close();slot.dispatch("pointerenter");assert(evolution.hidden);
  run("player.power=50;abilities.refresh()");assert(!evolution.hidden);
  for(const [id,text]of [["double","Um golpe adicional."],["circle","Corte ampliado e mais poderoso."],["heal",""]]){
    equipAbility(id);run(`abilities.assign(4,'${id}')`);slot.dispatch("pointerenter");assert.equal(evolution.textContent,text);assert.equal(evolution.hidden,!text);
  }
  function resetPaint(){run("ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(4,0,0,4,-430,-420)");}
  function paint(time){resetPaint();run(`gameTime=${time};drawPlayerPose(${time});abilities.draw(ctx,{x:260,y:150})`);}
  const hash=()=>crypto.createHash("sha256").update(ctx.getImageData(0,0,600,400).data).digest("hex");
  const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,"fixtures/sopro-normal-render.json"),"utf8")).hashes;
  fresh(20);targets([]);run("abilities.activate(4)");resetPaint();run("abilities.draw(ctx,{x:260,y:150})");assert.equal(hash(),baseline.aim,"Normal aim preserved");
  assert(run("abilities.confirm({x:260,y:150})"));for(const [time,expected]of Object.entries(baseline))if(time!=="aim"){
    paint(Number(time));assert.equal(hash(),expected,"Normal fire renderer preserved at "+time);
  }
  const sheet=raster.createCanvas(1220,870),ink=sheet.getContext("2d");ink.fillStyle="#102026";ink.fillRect(0,0,1220,870);
  for(const [i,power]of [49,50].entries()){
    fresh(power);targets([]);run("abilities.activate(4)");resetPaint();run("abilities.draw(ctx,{x:260,y:150})");ink.drawImage(room.surface,0,0,600,360,10+i*610,40,600,360);
    assert(run("abilities.confirm({x:260,y:150})"));paint(110);ink.drawImage(room.surface,0,0,600,380,10+i*610,430,600,380);
    ink.fillStyle="#ead5ad";ink.font="20px Georgia";ink.fillText(`${power} Poder · alcance ${i?'84,5':'65'} · ${i?'180':'150'}%`,75+i*610,30);
  }
  ink.fillStyle="#f3a34d";ink.font="20px Georgia";ink.fillText(caption,690,840);
  fs.writeFileSync(path.join(out,"sopro-normal-e-evoluido.png"),sheet.toBuffer("image/png"));
  fresh();assert(cast());run("gameTime=351;abilities.tick(0)");assert.equal(effect(),undefined);
  fresh();assert(cast());run("enterFloor(depth+1)");assert.equal(effect(),undefined);assert(!run("abilities.isAiming()"));
  const result={result:"passed",boundaries,ranges:[65,84.5],factors:[1.5,1.8],energy:18,baseCooldown:4,normalRenderSnapshots:Object.keys(baseline).length,
    flows:"Eight directions; exact reach/body/cone width/walls; Fire resistance and weaknesses, Armor ignored; Fury/title/Accumulator; Ghost/Monk; rechecked resources; shared cooldown; gear/aim/tooltip/effect range lock",
    limitation:"Real Canvas and simulated DOM/events, no native browser playback"};
  fs.writeFileSync(path.join(out,"specific-result.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
