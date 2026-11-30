const assert=require("node:assert/strict");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,inventory,elements,bag,equipment,drag,equipAbility}=await setup();
  const near=(actual,expected)=>assert(Math.abs(actual-expected)<1e-8,`${actual} != ${expected}`);
  function fresh(){
    run("startRun()");inventory.close();
    run(`floor.tiles.fill(1);floor.enemies=[];floor.drops=[];
      floor.stairs={left:800,right:832,top:400,bottom:432};
      Object.assign(player,{x:160,y:160,health:100,maxHealth:100,energy:100,maxEnergy:100,
        strength:12,intellect:10,armor:10,stamina:0,willpower:0,finished:false});
      damageNumbers.length=0;damageNumberSerial=0;gameTime=0;previous=null;Math.random=()=>.5;
      drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};updateCamera();`);
  }
  function enemy(extra={}){
    run("floor.enemies=[{...enemySpawn,type:'skeleton',x:178,y:160,health:1000,maxHealth:1000,state:'recovery',remaining:1000,..."+JSON.stringify(extra)+"}]");
  }
  function hit(){run("swing={direction:0,started:gameTime,checked:0,hit:false,x:160,y:160};checkSwordHit(gameTime+150)");}
  function equip(item){
    inventory.show();const index=bag.findIndex(slot=>!slot.children.length);assert(index>=0);
    assert(run("inventoryView.addItem("+JSON.stringify(item)+")"));
    drag(bag[index],equipment.find(slot=>slot.dataset.equipment===item.category));inventory.close();
  }
  function cast(id,point={x:178,y:150}){
    equipAbility(id);run("abilities.assign(0,'"+id+"');abilities.activate(0)");
    if(run("abilities.isAiming()"))assert(run("abilities.confirm("+JSON.stringify(point)+")"));
  }

  assert.equal(run("combatRules.pcMs"),500);assert.equal(run("attributeTiming.tickMs"),500);
  assert.equal(run("attributeTiming.periodMs"),10000);
  for(const [armor,expected]of [[0,20],[5,120/7],[10,15],[20,12],[40,60/7],[1000000,1]])
    near(run(`physicalDamageAfterArmor(20,${armor})`),expected);
  assert.equal(run("physicalDamageAfterArmor(0,100)"),1);
  assert.equal(run("physicalDamageAfterArmor(10,-10)"),10);
  for(const resistance of [-150,-100,-30,-10,0,25,50,75,100,150])
    near(run(`elementalDamageAfterResistance(3,${resistance})`),Math.max(1,3*(1-Math.min(100,resistance)/100)));

  fresh();enemy({armor:1000000});run("player.strength=0");hit();
  assert.equal(run("floor.enemies[0].health"),999);
  assert.equal(run("damageNumbers.length"),1,"Absent elements cannot create minimum-damage components");
  run("player.armor=1000000;floor.enemies[0].strength=0;floor.enemies[0].state='windup';floor.enemies[0].remaining=0;floor.enemies[0].direction=Math.PI;updateEnemy(floor.enemies[0],0,0)");
  assert.equal(run("player.health"),99,"A connected enemy blow also has minimum damage one");

  fresh();
  equip({category:"weapon",name:"Espada com fogo",damage:{min:3,max:3},extras:[{stat:"fireDamage",damage:{min:1,max:1}}]});
  equip({category:"necklace",name:"Colar elemental",extras:[{stat:"fireDamage",damage:{min:2,max:2}},
    {stat:"iceDamage",damage:{min:4,max:4}},{stat:"lightningDamage",damage:{min:6,max:6}}]});
  equip({category:"ring",name:"Anel venenoso",extras:[{stat:"poisonDamage",damage:{min:1,max:1}}]});
  enemy({armor:5,fireResistance:50,iceResistance:25,poisonResistance:75});hit();
  near(run("floor.enemies[0].health"),1000-(90/7+11.5));
  const numbers=run("damageNumbers");
  assert.deepEqual(Array.from(numbers,n=>n.value),[12,1,3,1,6]);
  assert.deepEqual(Array.from(numbers,n=>n.color),["#ffe0a4","#ee5a45","#8cdefb","#96d852","#e8bf42"]);
  assert.equal(new Set(Array.from(numbers,n=>n.y)).size,5,"The five component labels occupy separate rows");
  assert.equal(run("rollEquipmentElementalHits(floor.enemies[0]).length"),4,"Two fire sources combine into one fire component");
  const after=run("floor.enemies[0].health");run("checkSwordHit(250)");near(run("floor.enemies[0].health"),after);
  enemy({health:12,maxHealth:12,armor:5,fireResistance:50,iceResistance:25,poisonResistance:75});
  run("damageNumbers.length=0");hit();
  assert.equal(run("floor.enemies[0].health"),0);assert.equal(run("runStats.defeated"),1);assert.equal(run("player.xp"),run("floor.enemies[0].experienceReward"));
  assert(run("damageNumbers.every(n=>n.value>0)"));

  const spells=[
    ["double",18,"#ffe0a4"],["circle",13.5,"#ffe0a4"],["hook",9,"#ffe0a4"],
    ["fire",7.5,"#ee5a45"],["chain",6,"#e8bf42"],["ice",5,"#8cdefb"]
  ];
  for(const [id,expected,color]of spells){
    fresh();enemy({armor:10,fireResistance:50,lightningResistance:50,iceResistance:50});cast(id);
    if(id==="ice")run("abilities.breakIce(floor.enemies[0])");
    for(let time=50;time<=500;time+=50)run(`gameTime=${time};abilities.tick(.05)`);
    near(run("1000-floor.enemies[0].health"),expected);
    assert(run("damageNumbers.every(n=>n.color==="+JSON.stringify(color)+")"),id+" damage uses its type color");
  }

  const totals={skeleton:12,slime:8,rat:18,beetle:24,armor:24};let pulseCases=0;
  for(const frameMs of [16,50,125])for(const [family,expected]of Object.entries(totals)){
    fresh();enemy(run("enemyBaseStats."+family));
    run("floor.enemies[0].health=1000;floor.enemies[0].maxHealth=1000");
    cast("poison",{x:178,y:160});
    for(let time=frameMs;time<5000;time+=frameMs)run(`gameTime=${time};abilities.tick(${frameMs/1000})`);
    near(run("1000-floor.enemies[0].health"),expected);
    assert.equal(run("damageNumbers.length"),8);assert(run("damageNumbers.every(n=>n.value>=1&&n.color==='#96d852')"));
    assert.equal(run("abilities.inspect().effects.length"),0);pulseCases++;
  }
  fresh();enemy();cast("poison",{x:178,y:160});
  run("gameTime=849;abilities.tick(.05)");assert.equal(run("floor.enemies[0].health"),1000);
  run("gameTime=850;abilities.tick(.05)");assert.equal(run("floor.enemies[0].health"),997);
  run("floor.enemies[0].x=300;gameTime=1350;abilities.tick(.05)");assert.equal(run("floor.enemies[0].health"),997);
  run("floor.enemies[0].x=178;gameTime=6000;abilities.tick(.05)");
  assert.equal(run("floor.enemies[0].health"),979,"Only the seven pulses spent inside deal damage, including delayed processing at expiration");
  run("abilities.tick(.05)");assert.equal(run("floor.enemies[0].health"),979);

  console.log(JSON.stringify({result:"passed",pulseCases,
    cases:"K=30 physical curve for both sides, per-component minimum one, absent elements, weapon/accessory aggregation, five colors and separated labels, overkill/XP once, physical/magical skills, eight PC independent of frame rate, resistance, exit/re-entry and expiration catch-up",
    limitation:"Actual combat and Canvas/DOM harness; native browser placement remains unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
