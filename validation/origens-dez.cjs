"use strict";
const assert = require("node:assert/strict");
const rulesOnly = process.argv.includes("--rules");
const {setup} = rulesOnly ? require("./catalogo-idiomas.cjs") : require("./harness.cjs");
const near = (actual,expected) => assert(Math.abs(actual-expected)<1e-7,`${actual} != ${expected}`);
async function main() {
  const h=await setup(), {run,races,classes,inventory,elements,drag,bag,equipment,equipAbility}=h;
  run("drawRoom=()=>{};globalThis.originalOriginRandom=Math.random");
  const expectedRaces={human:[10,10,10,10,10],draconic:[11,14,8,8,7],skeleton:[10,9,9,13,8],
    vampire:[10,10,10,9,5],goblin:[10,9,9,10,7],ghost:[9,9,10,10,6],demon:[10,10,9,9,7],
    robot:[11,8,10,8,11],anomaly:[10,10,10,10,8],snowman:[8,10,11,9,8]};
  const expectedClasses={adventurer:[11,11,11,11,11],guardian:[9,9,13,7,16],berserker:[12,12,8,8,7],
    healer:[9,11,10,11,6],blacksmith:[10,10,9,10,8],scholar:[9,10,9,12,7],monk:[9,9,12,8,6],
    accumulator:[8,11,9,10,7],elementalist:[9,11,10,10,5],alchemist:[6,12,10,10,8]};
  async function start(race,job) {
    inventory.close(); races.forEach(r=>r.checked=r.value===race);classes.forEach(c=>c.checked=c.value===job);
    await run("updateCharacter();startRun()");
    run("characterLoading.stop();stopGameClock();floor.enemies=[];floor.drops=[];floor.tiles.fill(1);player.x=160;player.y=160;updateCamera()");
  }
  assert.equal(races.length,10);assert.equal(classes.length,10);
  let combinations=0,poses=0;
  for (const [race,rs] of Object.entries(expectedRaces)) for (const [job,cs] of Object.entries(expectedClasses)) {
    await start(race,job);const p=run("({...player})");
    for(const [i,key] of ["strength","power","stamina","willpower","armor"].entries()) near(p[key],rs[i]+cs[i]-10);
    const life=p.stamina<=10?p.stamina*10:100+(p.stamina-10)*5;
    near(p.maxHealth,race==="ghost"?0:life);
    near(p.maxEnergy,(p.willpower<=10?p.willpower*10:100+(p.willpower-10)*5)+(race==="ghost"?life:0));
    assert(run("actorAlive(player)"));assert.equal(run("abilities.inspect().slots.length"),job==="scholar"?6:5);
    assert.equal(equipment.find(b=>b.dataset.equipment==="accessory").hidden,race!=="goblin");
    assert.equal(run("inventoryView.getEquippedItems().length"),1);
    if (rulesOnly) { combinations++; continue; }
    for(let dir=0;dir<8;dir++)for(const moving of [false,true]) {
      assert(run(`gameplayArt.character(ctx,80,80,'${race}','${job}',${dir}*Math.PI/4,${moving},12,false,null,inventoryView.getEquipped('weapon'))`));poses++;
    }
    for(let dir=0;dir<8;dir++)for(const phase of [.1,.5,.8]) {
      assert(run(`gameplayArt.character(ctx,80,80,'${race}','${job}',${dir}*Math.PI/4,false,0,false,{phase:${phase},sweep:${phase}},inventoryView.getEquipped('weapon'))`));poses++;
    }
    combinations++;
  }
  // Monk total = free + committed; overflow consumes existing committed Life.
  await start("human","monk");run("Object.assign(player,{health:300,maxHealth:300});receiveCharacterDamage(player,400,0)");
  near(run("player.health"),200);near(run("freeResource(player)"),0);near(run("committedResource(player)"),200);
  near(run("receiveAbilityHealing(player,100)"),100);near(run("player.health"),200);near(run("freeResource(player)"),100);
  run("tickCharacterPassives(player,2000)");near(run("player.health"),150);near(run("committedResource(player)"),50);
  run("tickCharacterPassives(player,4000)");near(run("player.health"),100);
  run("receiveCharacterDamage(player,5000,4000)");assert(!run("actorAlive(player)"));
  // Each debt keeps its own deadline; regeneration cancels pending damage first.
  await start("human","monk");run("Object.assign(player,{health:300,maxHealth:300});receiveCharacterDamage(player,100,0);tickCharacterPassives(player,2000);receiveCharacterDamage(player,100,2000);tickCharacterPassives(player,4000)");
  near(run("player.health"),150);near(run("committedResource(player)"),50);
  run("recoverResource(player,'health',100)");near(run("player.health"),200);near(run("committedResource(player)"),0);
  // Ghost: no Life, enemy damage and skills use Energy, with one free point reserved.
  await start("ghost","monk");run("Object.assign(player,{energy:100,maxEnergy:200});spendEnergy(player,20,0)");
  near(run("freeResource(player,'energy')"),80);near(run("committedResource(player,'energy')"),20);
  assert(!run("canSpendEnergy(player,80)"));assert(run("canSpendEnergy(player,79)"));
  run("recoverResource(player,'energy',10)");near(run("freeResource(player,'energy')"),90);
  near(run("receiveAbilityHealing(player,100)"),0);near(run("player.energy"),100);
  run("tickCharacterPassives(player,4000)");near(run("player.energy"),90);
  await start("ghost","healer");inventory.close();run("abilities.activate(0)");
  near(run("player.energy"),185);near(run("player.health"),0);assert(run("abilities.inspect().effects.some(e=>e.kind==='heal')"));
  // Both aim and confirmation enforce the Ghost's free-Energy check.
  await start("ghost","adventurer");equipAbility("fire");inventory.close();run("player.energy=18;abilities.activate(0)");assert(!run("abilities.isAiming()"));
  run("player.energy=19;abilities.activate(0)");assert(run("abilities.isAiming()"));run("player.energy=18");
  assert(!run("abilities.confirm({x:200,y:150})"));near(run("player.energy"),18);
  // Snow layer is separate, immediate and only refills after 3 seconds undamaged/full.
  await start("snowman","monk");run("tickCharacterPassives(player,2999)");near(run("player.overlife"),0);
  run("tickCharacterPassives(player,3000)");const cap=run("player.maxHealth*.1");near(run("player.overlife"),cap);
  run("receiveCharacterDamage(player,5,3100)");near(run("committedResource(player)"),0);near(run("player.overlife"),cap-5);
  run("tickCharacterPassives(player,6099)");near(run("player.overlife"),cap-5);run("tickCharacterPassives(player,6100)");near(run("player.overlife"),cap);
  run("receiveCharacterDamage(player,100,6200);tickCharacterPassives(player,7000)");assert(run("committedResource(player)")>0);
  run("receiveAbilityHealing(player,1000);tickCharacterPassives(player,9999)");near(run("player.overlife"),0);
  run("tickCharacterPassives(player,10000)");near(run("player.overlife"),cap);
  // Racial basic events, before any target mitigation.
  await start("demon","adventurer");run("Math.random=()=>.5");
  const demon=run("rollBasicAttackHits({armor:0,fireResistance:0},0)");
  near(demon.find(h=>h.type==="fire").damage,run("(player.strength+player.power)*.2"));
  await start("robot","adventurer");run("Math.random=()=>0");
  run("rollBasicAttackHits({armor:0},0);rollBasicAttackHits({armor:0},500)");near(run("player.overload"),2);
  run("tickCharacterPassives(player,1500)");near(run("player.overload"),1);
  assert(!run("rollBasicAttackHits({armor:0},1600).some(h=>h.type==='lightning')"));
  const robot=run("rollBasicAttackHits({armor:0},1700)");near(robot.find(h=>h.type==="lightning").damage,robot[0].damage*.45);
  near(run("player.overload"),0);
  await start("anomaly","adventurer");run("player.equipmentBonuses.elementalSources=[{type:'fire',min:3,max:5},{type:'fire',min:1,max:1},{type:'ice',min:2,max:2}];Math.random=()=>0");
  const raw=run("player.strength+inventoryView.getEquipped('weapon').damage.min+3+1+2");
  for(const [i,type] of ["physical","fire","ice","poison","lightning"].entries()) {
    run(`globalThis.randomIndex=0;Math.random=()=>++randomIndex===5?${(i+.1)/5}:0`);
    const hits=run("rollBasicAttackHits({armor:30,fireResistance:50,iceResistance:50,poisonResistance:50,lightningResistance:50},0)");
    assert.equal(hits.length,1);assert.equal(hits[0].type,type);near(hits[0].damage,raw*.5);
  }
  // Alchemist keeps four ticks per application; hits refresh duration without postponing the tick.
  await start("human","alchemist");run("Math.random=()=>.5;floor.enemies=[{...enemySpawn,x:180,y:160,health:100,maxHealth:100,poisonResistance:0}];applyAlchemistPoison(floor.enemies[0],0);applyAlchemistPoison(floor.enemies[0],100);applyAlchemistPoison(floor.enemies[0],200);applyAlchemistPoison(floor.enemies[0],300)");
  near(run("floor.enemies[0].alchemistPoison.levels"),3);near(run("floor.enemies[0].alchemistPoison.tick"),500);
  run("tickAlchemistPoison(500)");near(run("floor.enemies[0].health"),98.2);
  run("tickAlchemistPoison(2300)");near(run("floor.enemies[0].health"),92.8);assert.equal(run("floor.enemies[0].alchemistPoison"),null);
  // Extra accessory accepts both categories with ordinary swap restrictions and stats.
  await start("goblin","accumulator");inventory.show();const accessory=equipment.find(b=>b.dataset.equipment==="accessory");
  run("inventoryView.addItem({...itemCatalog.find(i=>i.category==='necklace'),baseStat:{stat:'power',value:4},extras:[],grantedAbility:'heal'})");
  const beforePower=run("player.power");drag(bag[0],accessory);near(run("player.power"),beforePower+4);
  assert.equal(run("inventoryView.getEquipped('accessory').category"),"necklace");
  run("inventoryView.addItem({...itemCatalog.find(i=>i.category==='boots')})");drag(bag[0],accessory);assert.equal(run("inventoryView.getEquipped('accessory').category"),"necklace");
  drag(accessory,bag[1]);near(run("player.power"),beforePower);
  // Gear duplicate Cure boosts Potency, never its cooldown; utility copies reduce cooldown.
  near(run("abilityPotency(player,{id:'heal'},[{grantedAbility:'heal'},{grantedAbility:'heal'},{grantedAbility:'heal'}])"),1.4);
  near(run("abilityCooldown({...player,willpower:10},{id:'heal',cooldown:10},[{grantedAbility:'heal'},{grantedAbility:'heal'}])"),10);
  near(run("abilityCooldown({...player,willpower:10},{id:'iron',cooldown:10},Array.from({length:6},()=>({grantedAbility:'iron'})))"),.5);
  near(run("abilityCooldown({race:'skeleton',willpower:110},{id:'heal',cooldown:10})"),5);
  // No Vigor armor, unified Ghost maximum and no free refills on swap.
  await start("ghost","adventurer");run("player.energy=50;inventoryView.addItem({...itemCatalog.find(i=>i.category==='boots'),baseStat:{stat:'stamina',value:5},extras:[]})");
  const armor=run("player.armor"), energyMax=run("player.maxEnergy");inventory.show();drag(bag[0],equipment.find(b=>b.dataset.equipment==="boots"));
  near(run("player.armor"),armor);near(run("player.maxEnergy"),energyMax+25);near(run("player.energy"),50);near(run("player.health"),0);
  drag(equipment.find(b=>b.dataset.equipment==="boots"),bag[0]);near(run("player.armor"),armor);near(run("player.maxEnergy"),energyMax);
  // Elementalist neutralizes race first and then clamps final debuffs, armor is not doubled.
  await start("demon","elementalist");near(run("player.iceResistance"),0);
  run("inventoryView.addItem({...itemCatalog.find(i=>i.category==='boots'),baseStat:{stat:'iceResistance',value:10},extras:[]})");
  inventory.show();drag(bag[0],equipment.find(b=>b.dataset.equipment==="boots"));near(run("player.iceResistance"),20);
  run("player.iceResistance-=10");near(run("effectiveResistance(player,'iceResistance')"),10);
  run("player.iceResistance-=500");near(run("effectiveResistance(player,'iceResistance')"),0);
  near(run("physicalDamageAfterArmor(100,900)"),25);near(run("elementalDamageAfterResistance(100,900)"),25);
  near(run("outgoingDamageMultiplier({race:'ghost',characterClass:'berserker',energy:1,maxEnergy:200})"),1.5);
  // Tied attributes: Vampire multiplies the 3% health curve. Energy keeps 5%.
  await start("vampire","adventurer");run("Object.assign(player,{health:1,maxHealth:1000,energy:1,maxEnergy:1000,stamina:200,willpower:200});regenerateActorResources(player,.05)");
  near(run("player.health"),23.5);near(run("player.energy"),26);
  // Scholar's sixth key is a real slot; another copy shares its cooldown.
  await start("human","scholar");
  for(const [index,category]of ["head","weapon","armor","necklace","boots","ring"].entries()) {
    inventory.show();const bagIndex=bag.findIndex(b=>!b.children.length);run(`inventoryView.addItem({...itemCatalog.find(i=>i.category==='${category}'),baseStat:null,extras:[],grantedAbility:abilityCatalog[${index}].id})`);
    drag(bag[bagIndex],equipment.find(b=>b.dataset.equipment===category));
  }
  inventory.close();run("abilities.assign(5,'fire');Object.assign(player,{energy:1000,maxEnergy:1000});abilities.assign(0,'fire')");
  h.window.dispatch("keydown",{code:"Digit6"});assert(run("abilities.isAiming()"));
  assert(run("abilities.confirm({x:210,y:150})"));near(run("player.energy"),982);
  run("abilities.activate(0)");near(run("player.energy"),982);assert(!run("abilities.isAiming()"));
  // Six equipped Cure sources give +100% potency; changing to utility reaches the floor.
  await start("human","accumulator");
  for(const category of ["head","weapon","armor","necklace","boots","ring"]) {
    inventory.show();const index=bag.findIndex(b=>!b.children.length);
    run(`inventoryView.addItem({...itemCatalog.find(i=>i.category==='${category}'),baseStat:null,extras:[],grantedAbility:'heal'})`);
    drag(bag[index],equipment.find(b=>b.dataset.equipment===category));
  }
  inventory.close();run("player.health=10;abilities.assign(0,'heal');abilities.activate(0)");near(run("player.health"),10+12*2);
  run("for(const item of inventoryView.getEquippedItems())item.grantedAbility='iron';abilities.syncEquipment();abilities.assign(0,'iron');abilities.activate(0)");
  near(run("abilities.inspect().cooldowns.get('iron')"),500);
  // Actual Ghost Monk casting commits the cost and cannot heal that debt.
  await start("ghost","monk");equipAbility("heal");inventory.close();run("player.energy=100;abilities.assign(0,'heal');abilities.activate(0)");
  near(run("player.energy"),100);near(run("freeResource(player,'energy')"),80);near(run("committedResource(player,'energy')"),20);near(run("player.health"),0);
  run("showHealth()");assert.equal(elements.get("health").dataset.ghost,"true");assert.equal(elements.get("energy-debt").style.width,`${20/run("player.maxEnergy")*100}%`);
  // A connected enemy basic goes through the same resource path, not the HP death check.
  await start("ghost","monk");run("Object.assign(player,{energy:100,maxEnergy:100,armor:0,stamina:0,willpower:0});floor.enemies=[{...enemySpawn,x:176,y:160,health:100,maxHealth:100,strength:40,state:'windup',remaining:0,direction:Math.PI}];updateSimulation(50,.05)");
  assert(!run("player.finished"));near(run("player.energy"),100);near(run("freeResource(player,'energy')"),60);
  // Death from committed damage has priority over a poison kill/level-up on the same step.
  await start("ghost","monk");run("Object.assign(player,{energy:40,maxEnergy:100,stamina:0,willpower:0});receiveCharacterDamage(player,40,0);player.xp=experiencePerLevel-1;floor.enemies=[{...enemySpawn,x:180,y:160,health:1,maxHealth:1,alchemistPoison:{levels:1,power:100,tick:4000,until:4500}}];updateSimulation(4000,.05)");
  assert(run("player.finished"));assert(!run("levelUpDialog.open"));near(run("floor.enemies[0].health"),1);
  run("Math.random=originalOriginRandom");
  console.log(JSON.stringify({result:"passed",combinations,poses,flows:"Monge/Fantasma/sobrevida, Robô/Anomalia/veneno, slots/troca/duplicatas, Cura Potência, defesas e regeneração"}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
