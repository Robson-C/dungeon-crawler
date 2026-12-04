"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");

async function main(){
  const h=await setup(),{run,elements,inventory,equipAbility,clickWorld,races,classes,bag,equipment,drag,raster,loaded}=h;
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  const near=(a,b)=>assert(Math.abs(a-b)<1e-7,`${a} != ${b}`);
  function fresh(power=50,race="human",job="adventurer"){
    inventory.close();races.forEach(r=>r.checked=r.value===race);classes.forEach(c=>c.checked=c.value===job);
    run(`updateCharacter();startRun();Object.assign(player,{x:160,y:160,power:${power},strength:0,
      health:${race==="ghost"?0:1000},maxHealth:${race==="ghost"?0:1000},energy:100,maxEnergy:100,
      stamina:0,willpower:0});floor.tiles.fill(1);floor.chests=[];floor.drops=[];
      floor.stairs={left:800,right:832,top:800,bottom:832};
      floor.enemies=[{...enemySpawn,type:'skeleton',x:178,y:160,health:10000,maxHealth:10000,
        armor:0,state:'recovery',remaining:1000}];updateCamera();`);
    equipAbility("double");inventory.close();
    run("abilities.assign(abilities.inspect().slots.length-1,'double')");
  }
  function cast(){
    run("abilities.activate(abilities.inspect().slots.length-1)");
    assert(run("abilities.isAiming()"));clickWorld(178,150);
    assert(!run("abilities.isAiming()"));
  }
  const at=time=>run(`gameTime=${time};updateSimulation(gameTime,0)`);
  const health=()=>run("floor.enemies[0].health");
  let boundaries=0;
  for(const [power,cuts]of [[0,2],[49,2],[49.999,2],[50,3],[50.001,3],[100,3]]){
    fresh(power);cast();const one=Math.max(1,power);
    near(health(),10000-one);assert.equal(run("abilities.inspect().scheduled.length"),cuts-1);
    at(169);near(health(),10000-one);at(170);near(health(),10000-2*one);
    at(339);near(health(),10000-2*one);at(340);near(health(),10000-cuts*one);
    at(1200);near(health(),10000-cuts*one);near(run("player.energy"),88);
    assert.equal(run("abilities.inspect().cooldowns.get('double')"),3000);
    near(run("doubleAnimationUntil"),470*cuts/2);boundaries++;
  }
  // Exact sequence timing and the same three whole-body weapon strokes.
  fresh();cast();at(0);assert.equal(run("swing.started"),0);
  at(170);assert.equal(run("swing.started"),170);
  at(340);assert.equal(run("swing.started"),340);
  near(run("swing.duration"),365);at(704);assert(run("!!swing"));at(705);assert.equal(run("swing"),null);
  fresh(49);cast();run("player.power=100");at(1000);near(health(),10000-49-100);
  fresh(50);cast();run("player.power=10");at(1000);near(health(),10000-50-10-10);
  // Repeated confirmation and other slots share one cost/cooldown; movement is allowed.
  fresh();cast();run("abilities.assign(0,'double')");
  for(const time of [0,60,180,340,500,704]){
    at(time);clickWorld(178,150,0,2);assert.equal(run("playerOrder"),null);
    run("abilities.activate(0)");assert(!run("abilities.isAiming()"));
  }
  near(health(),9850);near(run("player.energy"),88);at(705);
  clickWorld(178,150);assert.equal(run("playerOrder.type"),"attack");
  fresh();cast();clickWorld(220,190);assert.equal(run("playerOrder.type"),"move");
  run("updateSimulation(100,.1)");assert(run("player.x>160"));
  // Preserve damage order: Fury/titles at impact, Armor on each cut, no weapon damage.
  fresh(50,"human","berserker");run("player.titleId='duelista';player.health=500;floor.enemies[0].armor=30");cast();
  const first=50*1.5*.5*1.15;near(health(),10000-first);
  run("player.health=1000");at(340);near(health(),10000-first-2*50*.5*1.15);
  // Three equipped copies: +40% potency, still only three cuts.
  fresh(50,"goblin","accumulator");
  for(const category of ["head","necklace"]){
    inventory.show();const i=bag.findIndex(b=>!b.children.length);
    run(`inventoryView.addItem({...itemCatalog.find(i=>i.category==='${category}'),baseStat:null,extras:[],grantedAbility:'double'})`);
    drag(bag[i],equipment.find(b=>b.dataset.equipment===category));
  }
  inventory.close();cast();at(340);near(health(),10000-3*70);
  // Ghost pays once and reserves one free Energy. Monk commits that cost once.
  fresh(50,"ghost","monk");run("player.energy=13");cast();near(run("player.energy"),13);
  near(run("committedResource(player,'energy')"),12);near(run("freeResource(player,'energy')"),1);
  fresh(50,"ghost","monk");run("player.energy=12;abilities.activate(4)");assert(!run("abilities.isAiming()"));
  assert.equal(run("abilities.inspect().scheduled.length"),0);
  // Gear moves across the threshold and refreshes the same open tooltip.
  fresh(49);const slot=elements.get("ability-slots").children[4],evolution=elements.get("ability-tooltip-evolution");
  slot.dispatch("pointerenter");assert(evolution.hidden);assert.equal(elements.get("ability-tooltip-power").textContent,"49 × 2");
  inventory.show();run("inventoryView.addItem({...itemCatalog.find(i=>i.category==='boots'),baseStat:null,extras:[{stat:'power',value:1}]})");
  const boots=equipment.find(b=>b.dataset.equipment==="boots");drag(bag[0],boots);inventory.close();slot.dispatch("pointerenter");
  near(run("player.power"),50);assert(!evolution.hidden);assert.equal(evolution.textContent,"Um golpe adicional.");
  assert.equal(elements.get("ability-tooltip-name").textContent,"Golpe Duplo");
  assert.equal(elements.get("ability-tooltip-icon").src,"assets/abilities/double.webp");
  assert.equal(elements.get("ability-tooltip-description").textContent,"Desfere dois cortes rápidos à frente.");
  assert.equal(elements.get("ability-tooltip-power").textContent,"50 × 3");
  const card={description:elements.get("ability-tooltip-description").textContent,evolution:evolution.textContent};
  cast();inventory.show();drag(boots,bag[0]);inventory.close();slot.dispatch("pointerenter");assert(evolution.hidden);
  at(340);near(health(),10000-50-49-49);assert.equal(run("abilities.inspect().scheduled.length"),0);
  // An ability without evolution still hides the shared row.
  equipAbility("heal");run("abilities.assign(4,'heal');player.power=100;abilities.refresh()");slot.dispatch("pointerenter");
  assert(evolution.hidden);assert.equal(evolution.textContent,"");
  fresh();cast();run("enterFloor(depth+1)");assert.equal(run("abilities.inspect().scheduled.length"),0);assert.equal(run("swing"),null);
  fresh();cast();run("player.finished=true;gameTime=1000;abilities.tick(0)");near(health(),9950);
  // DOM order and shipped CSS verify this small, known tooltip addition.
  const root=path.resolve(__dirname,".."),html=fs.readFileSync(path.join(root,"index.html"),"utf8"),css=fs.readFileSync(path.join(root,"abilities.css"),"utf8");
  assert(html.indexOf('id="ability-tooltip-description"')<html.indexOf('id="ability-tooltip-evolution"'));
  assert(html.indexOf('id="ability-tooltip-evolution"')<html.indexOf('class="ability-tooltip-resources"'));
  assert.match(css,/#ability-tooltip-evolution\s*\{[^}]*color:\s*#f3a34d/);
  // Contact sheet of the real actor pose at each stroke, plus the short orange caption.
  fresh();cast();const sheet=raster.createCanvas(960,290),ink=sheet.getContext("2d"),room=elements.get("room");
  ink.fillStyle="#102026";ink.fillRect(0,0,960,290);
  for(const [i,time]of [80,250,430].entries()){
    at(time);run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(5,0,0,5,-650,-570);drawPlayerPose(${time})`);
    ink.drawImage(room.surface,0,0,300,255,i*320,0,300,255);ink.fillStyle="#efd6a0";ink.font="18px Georgia";ink.fillText(`Golpe ${i+1}`,i*320+110,245);
  }
  ink.fillStyle="#f3a34d";ink.font="20px Georgia";ink.fillText(card.evolution,370,278);
  const output=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/golpe-duplo-evolucao-20261203"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(output,{recursive:true});fs.writeFileSync(path.join(output,"tres-golpes.png"),sheet.toBuffer("image/png"));
  console.log(JSON.stringify({result:"passed",boundaries,normalMs:470,evolvedMs:705,cuts:[0,170,340],cost:12,baseCooldown:3,
    flows:"Gear threshold and in-flight version, repeated clicks/shared cooldown, movement, Fury/title/Armor, Goblin/Accumulator, Ghost/Monk, tooltip cleanup and floor/death",
    limitation:"Real Canvas and simulated DOM/events; no native browser playback"}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
