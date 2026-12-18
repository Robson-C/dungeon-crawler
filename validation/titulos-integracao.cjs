const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, inventory, elements, profileStorage, races, classes, equipAbility, drag, bag, equipment } = await setup();
  const approx=(actual,expected)=>assert(Math.abs(actual-expected)<1e-8,`${actual} != ${expected}`);
  let writes=0;const originalSave=profileStorage.setItem;
  profileStorage.setItem=(...args)=>{writes++;originalSave(...args);};
  inventory.close();assert.equal(profileStorage.getItem("chaos-crawl.profile"),null);
  run("enterFloor(2);showMenu()");assert.equal(writes,0,"Leaving an unfinished attempt cannot save/unlock anything");
  run("startRun();finishRun()");
  assert.equal(writes,1);assert.equal(run("runStats.titleReward.status"),"unlocked");
  const first=run("runStats.titleReward.titleId"),receipt=run("runStats.titleReward");
  assert.equal(JSON.parse(profileStorage.getItem("chaos-crawl.profile")).unlockedTitles[0],first);
  run("finishRun()");assert.equal(writes,1);assert.equal(run("runStats.titleReward"),receipt);
  assert.equal(run("player.titleId"),null,"Reward cannot change the dead hero or select itself");
  assert(run(`selectHeroTitle('${first}')`));assert.equal(writes,1);
  run("startRun()");assert.equal(run("player.titleId"),first);assert.equal(writes,1);
  assert.equal(run("runStats.titleReward"),null);assert(!run("selectHeroTitle(null)"),"Selection cannot modify a live hero");
  run("showMenu()");assert.equal(writes,1);
  assert.equal(run("createTitleProgress().getProfile().selectedTitle"),null,"Selection from an abandoned run was not persisted");
  // Fixture: complete sufficient rounds in each score band to cover every effect.
  run("for(const [total,limit]of [[0,5],[501,5],[1001,10],[3001,10]])for(let count=0;count<limit;count++)titleProgress.completeRun(Object.freeze({total}))");
  assert.equal(run("titleProgress.getProfile().unlockedTitles.length"),30);
  assert(!run("selectHeroTitle('missao-01')"));assert(!run("selectHeroTitle('not-a-title')"));

  const statKeys=["health","energy","maxHealth","maxEnergy","armor","strength","stamina","willpower","power","fireResistance","iceResistance","poisonResistance","lightningResistance"];
  const titles=run("titleCatalog.filter(title=>title.available).map(title=>title.id)");
  let originChecks=0;
  for(const race of races.map(option=>option.value))for(const job of classes.map(option=>option.value))for(const title of titles) {
    const modifiers=run(`getTitleDefinition('${title}').effects.stats??{}`);
    const expected=run(`initialCharacterStats('${race}','${job}')`);
    for(const [stat,value]of Object.entries(modifiers))if(stat!=="maxHealth"&&stat!=="maxEnergy")expected[stat]+=value;
    const hp=v=>v<=10?10*v:100+(v-10)*5;
    const health=(modifiers.maxHealth??0)+hp(expected.stamina)-hp(expected.stamina-(modifiers.stamina??0));
    const energy=(modifiers.maxEnergy??0)+hp(expected.willpower)-hp(expected.willpower-(modifiers.willpower??0));
    if(race==='ghost'){expected.energy+=energy+health;expected.maxEnergy+=energy+health;}
    else {expected.health+=health;expected.maxHealth+=health;expected.energy+=energy;expected.maxEnergy+=energy;}
    const actual=run(`initialCharacterStats('${race}','${job}','${title}')`);
    for(const key of statKeys)approx(actual[key],expected[key]);
    originChecks++;
  }
  function fresh(title=null) {
    inventory.close();elements.get("level-up").close();run("showMenu()");
    races.forEach(option=>option.checked=option.value==="human");classes.forEach(option=>option.checked=option.value==="adventurer");
    assert(run(`selectHeroTitle(${JSON.stringify(title)})`));run(`startRun();floor.tiles.fill(1);floor.drops=[];floor.enemies=[];
      Object.assign(player,{x:160,y:160});gameTime=0;previous=null;Math.random=()=>0;`);
  }
  for(const title of titles) {
    fresh(title);const expected=run(`initialCharacterStats('human','adventurer','${title}')`);
    for(const key of statKeys)assert.equal(run(`player.${key}`),expected[key]);
    run("showCharacterSheet();showHealth();refreshEquipmentBonuses();refreshEquipmentBonuses()");
    for(const key of statKeys)assert.equal(run(`player.${key}`),expected[key],"Equipment refresh cannot apply/remove the title twice");
  }
  fresh("tenaz");const titleLife=run("player.maxHealth"),titleVigor=run("player.stamina");
  inventory.show();run("inventoryView.addItem({...itemCatalog.find(item=>item.category==='ring'),baseStat:{stat:'stamina',label:'Vigor',value:1},extras:[{stat:'maxHealth',label:'Vida máxima',value:5}]})");
  const ring=equipment.find(button=>button.dataset.equipment==="ring");drag(bag.find(button=>button.children.length),ring);
  assert.equal(run("player.stamina"),titleVigor+1);assert.equal(run("player.maxHealth"),titleLife+15);
  drag(ring,elements.get("sell-dropzone"));inventory.close();assert.equal(run("player.stamina"),titleVigor);assert.equal(run("player.maxHealth"),titleLife);
  run("gainExperience(experiencePerLevel)");elements.get("level-up-stamina").dispatch("click");elements.get("level-up-stamina").dispatch("click");
  assert.equal(run("player.maxHealth"),titleLife+20);assert.equal(run("player.stamina"),titleVigor+2);
  const maximum=run("player.maxHealth"),vigor=run("player.stamina");
  run("player.health=10;regenerationElapsedMs=0;regenerateResources(10000)");approx(run("player.health"),10+maximum*.05*(vigor/100)**.2*10);
  run("enterFloor(2)");assert.equal(run("player.titleId"),"tenaz");assert.equal(run("player.maxHealth"),maximum);

  function damageFixture(title,type="skeleton",x=180) {
    fresh(title);run(`Object.assign(player,{strength:20,power:10,energy:500,maxEnergy:500});
      floor.enemies=[{...enemySpawn,type:'${type}',x:${x},y:160,health:1000,maxHealth:1000,armor:3}];`);
  }
  function skillDamage(title,id,type="skeleton") {
    damageFixture(title,type,id==="aura"?179:id==="double"||id==="circle"?180:200);
    equipAbility(id);inventory.close();
    run(`abilities.assign(0,'${id}');abilities.activate(0);if(abilities.isAiming())abilities.confirm({x:200,y:150})`);
    if(id==="double")run("gameTime=170;abilities.tick(.05)");
    if(id==="hook")for(let time=50;time<=600;time+=50)run(`gameTime=${time};abilities.tick(.05)`);
    if(id==="poison")run("gameTime=350;abilities.tick(.05);gameTime=1350;abilities.tick(.05)");
    if(id==="ice")run("abilities.breakIce(floor.enemies[0])");
    if(id==="aura")run("gameTime=500;abilities.tick(0)");
    if(id==="snowball")run("gameTime=1000;abilities.tick(1)");
    const damage=1000-run("floor.enemies[0].health");assert(damage>0,`${id} must cause real damage`);return damage;
  }
  let skillChecks=0;
  for(const id of ["double","circle","hook","fire","poison","ice","chain","aura","snowball","weakness"]) {
    const base=skillDamage(null,id);
    approx(skillDamage("quebra-ossos",id),base*1.3);approx(skillDamage("devastador",id),base*1.1);
    approx(skillDamage("duelista",id),base*(["double","circle","hook"].includes(id)?1.15:1));
    const otherFamily=skillDamage(null,id,"rat");approx(skillDamage("quebra-ossos",id,"rat"),otherFamily);
    skillChecks+=5;
  }
  for(const [title,id]of [["piromante","fire"],["glacial","ice"],["toxicologista","poison"],["condutor","chain"]]) {
    approx(skillDamage(title,id),skillDamage(null,id)*1.2);skillChecks++;
  }
  function swordDamage(title,armor=5) {
    damageFixture(title,"skeleton",178);run(`floor.enemies[0].armor=${armor};
      floor.enemies[0].fireResistance=50;player.equipmentBonuses.elementalDamage.fire={min:4,max:4};player.equipmentBonuses.elementalSources=[{type:"fire",min:4,max:4}];
      swing={direction:0,started:0,checked:0,hit:false,x:160,y:160};checkSwordHit(150)`);
    return 1000-run("floor.enemies[0].health");
  }
  approx(swordDamage(null),20);approx(swordDamage("quebra-ossos"),26);
  approx(swordDamage("devastador"),22);approx(swordDamage("duelista"),22.7);approx(swordDamage("piromante"),20.4);
  approx(swordDamage("duelista",100),21*.25*1.15+2,"Armor mitigates the physical component before its title bonus");
  approx(swordDamage("duelista",1000),21*.25*1.15+2,"Minimum physical damage and fire remain separate before title bonuses");
  damageFixture("quebra-ossos","skeleton",176);run(`Object.assign(player,{health:100,maxHealth:100,armor:10});
    Object.assign(floor.enemies[0],{state:'windup',remaining:0,direction:Math.PI,strength:18});updateEnemy(floor.enemies[0],0,.01)`);
  assert.equal(run("player.health"),86.5,"Outgoing title damage cannot multiply incoming attacks");
  run("finishRun()");assert(run("selectHeroTitle('reforcado')"));run("startRun()");assert.equal(run("player.titleId"),"reforcado");
  assert.equal(run("player.armor"),13,"A new title replaces the prior choice instead of stacking");
  run("finishRun()");assert.equal(run("createTitleProgress().getProfile().selectedTitle"),"reforcado");
  console.log(JSON.stringify({result:"passed",originChecks,actualHeroTitles:30,skillChecks,
    cases:"Completed-only profile writes, one reward per actual death, locked/live selection guards, all origins × 30 titles, hero snapshots, equipment/levels/regeneration/floors, every damaging skill and weapon component, incoming damage preserved, title replacement and reload",
    limitation:"Backend simulation; the title grid and tooltip are covered separately by titulos-visuais.cjs"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
