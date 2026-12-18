"use strict";
// Repeated first-floor benchmark. All overrides live only in the disposable test VM.
const fs=require("node:fs"),path=require("node:path"),Module=require("node:module");
const assert=require("node:assert/strict");
const root=path.resolve(__dirname,"..");
const prior=process.env.CHAOS_BASELINE;
const mode=process.argv[2]||"arena";
const count=Number(process.argv[3]||64);
const races=process.argv.slice(4);
assert(["arena","map","five"].includes(mode)&&Number.isInteger(count)&&count>0);
async function main(){
  const file=path.join(__dirname,"harness.cjs"),m=new Module(file,module);
  m.filename=file;m.paths=Module._nodeModulePaths(__dirname);
  // Same lightweight entry as catalogo-idiomas. Skip drawing and HUD updates.
  const source=fs.readFileSync(file,"utf8")
    .replace('for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {','for (const file of []) {')
    .replace('elements.get("start").dispatch("click");','run("gameplayArt.prepareScene=async()=>{};characterLoading.prepare=async()=>{};drawRoom=()=>{}");elements.get("start").dispatch("click");')
    .replace('const sandbox = vm.createContext({','const sandbox = vm.createContext(vm.constants.DONT_CONTEXTIFY); Object.assign(sandbox,{')
    .replace('const run = code => vm.runInContext(code, sandbox);','const run = code => vm.runInContext(code.includes("function createAbilitySystem(")?code.replace("function render(){","function render(){return;"):code, sandbox);')
    .replace('path.join(root,file === "ranking-store.js"', 'path.join(process.env.CHAOS_BASELINE && ["character-rules.js","abilities.js","creation-locales.js"].includes(file)?process.env.CHAOS_BASELINE:root,file === "ranking-store.js"');
  m._compile(source,file);
  const {inventory,run}=await m.exports.setup();
  inventory.close();run("stopGameClock();characterLoading.stop()");
  const result=run("("+simulate.toString()+")(..."+JSON.stringify([count,mode,races])+")");
  assert.equal(result.rows.length,10*(races.length||10));
  console.log(JSON.stringify({mode,count,prior:!!prior,...result}));
}
function simulate(n,mode,races){
  const priority=["heal","fire","chain","circle","double","ice","snowball","poison","aura","iron"];
  const avg = r => r ? (r.min+r.max)/2 : 0;
  function rng(state) {
    return () => ((state = (Math.imul(state,1664525)+1013904223) >>> 0) / 4294967296);
  }
  // One transparent equipment policy across point allocations, no clairvoyance.
  function score(item) {
    const b = emptyEquipmentBonuses();
    for (const stat of [item.baseStat,...item.extras||[]]) addEquipmentStat(b,stat);
    return avg(item.damage) + b.strength + b.power + b.stamina + b.willpower*.4 +
      b.armor*.6 + b.maxHealth/10 + b.maxEnergy/25 +
      Object.values(b.elementalDamage).reduce((sum,r) => sum+avg(r),0) +
      (priority.includes(item.grantedAbility) ? 5 : 0);
  }
  function consider(gear, item, race) {
    const slot = item.category;
    let spare = item;
    if (!gear[slot] || score(item)>score(gear[slot])) {
      spare = gear[slot];
      gear[slot] = item;
    }
    if (race==="goblin" && spare && ["necklace","ring"].includes(slot) &&
        (!gear.accessory || score(spare)>score(gear.accessory))) gear.accessory = spare;
  }

  let gear,rotation,cd,castAt,points,uses;
  const step=gameClockRules.stepMs;
  showHealth=tellPlayer=addDamageNumber=dropEnemyItem=abilities.refresh=()=>{};
  finishRun=()=>{player.finished=true};
  inventoryView.getEquipped=slot=>gear[slot]||null;
  inventoryView.getEquippedItems=()=>Object.values(gear);
  floor.tiles.fill(1);floor.chests=[];floor.drops=[];floor.stairs={left:800,right:810,top:800,bottom:810};floor.pendingDrops=[];depth=1;
  function refresh(){
    const {slots,cooldowns}=abilities.inspect();cd=cooldowns;
    rotation=priority.filter(id=>slots.includes(id)).map(id=>({skill:abilityCatalog.find(a=>a.id===id),slot:slots.indexOf(id)}));
  }
  function init(race,job,seed){
    gameTime=0;doubleUntil=0;basicAttackReadyAt=0;regenerationElapsedMs=0;stride=0;facing=1;lastDirection=0;castAt=0;uses=0;
    clearPlayerOrder();clearSwings();floor.enemies=[];Math.random=rng(seed);experienceRandomState=(seed^0x58502031)>>>0;
    gear={weapon:{...gameItems.shortSword}};
    player={...initialCharacterStats(race,job),race,characterClass:job,level:1,xp:0,titleId:null,finished:false,x:160,y:160,
      overload:0,resourceDebt:[],overlife:0,snowReadyAt:3000,combatUntil:0,skillTestMode:false};
    refreshEquipmentBonuses();player.health=player.maxHealth;player.energy=player.maxEnergy;abilities.reset();refresh();
    points=["strength","stamina","power","willpower"].sort((a,b)=>player.intrinsicAttributes[b]-player.intrinsicAttributes[a])[0];
  }
  function loot(e,item){
    player.xp+=calculateEnemyExperience(e.level,player.level,nextExperienceRoll());
    if(player.xp>=experiencePerLevel){player.xp-=experiencePerLevel;player.level++;grantHeroAttribute(player,points);grantHeroAttribute(player,points)}
    if(item){consider(gear,item,player.race);refreshEquipmentBonuses();abilities.syncEquipment();refresh()}
  }
  function tryCast(e){
    if(!rotation.length||gameTime<castAt||gameTime<doubleUntil)return;
    const choice=rotation.find(({skill:s})=>{
      if(!e&&!s.healing)return false;
      if(s.healing&&(player.race==="ghost"||player.maxHealth-freeResource(player,"health")<Math.min(.30*player.maxHealth,abilityHealingPower(player,skillPower(player)))))return false;
      if((cd.get(s.id)||0)>gameTime&&!(player.specialization==="overcharge"&&["fire","chain","circle","double","snowball"].includes(s.id)&&freeResource(player,"energy")>.6*player.maxEnergy))return false;
      if(player.race==="ghost"&&freeResource(player,"energy")<.4*player.maxEnergy)return false;
      return abilities.castStatus(s).available;
    });
    if(!choice)return;
    const {skill,slot}=choice;
    abilities.activate(slot);
    if(abilities.isAiming()&&!abilities.confirm({x:e.x,y:e.y-10})){castAt=gameTime+250;return}
    if(!(cd.get(skill.id)>gameTime))throw Error("cast failed "+skill.id);
    uses++;castAt=gameTime+250;
  }
  function tick(e,skills){
    gameTime+=step;
    if(skills)tryCast(e);
    if(e&&e.health>0&&playerOrder?.target!==e)playerOrder={type:"attack",target:e};
    updateSimulation(gameTime,step/1000);
  }
  function rest(ms,skills){
    floor.enemies=[];clearPlayerOrder();
    for(let i=0;i<ms&&!player.finished;i+=step)tick(null,skills);
  }
  function battle(source,skills,seed){
    Math.random=rng(seed);
    player.x=player.x+80>world.width-80?160:player.x+80;
    const e={...source,x:player.x+16,y:160};floor.enemies=[e];const start=gameTime;
    while(e.health>0&&!player.finished&&gameTime-start<60000)tick(e,skills);
    if(e.health>0&&!player.finished)throw Error("timeout "+[e.type,player.race,player.characterClass,e.health]);
  }
  const life=()=>100*freeResource(player)/player[livingResource(player)==="energy"?"maxEnergy":"maxHealth"];
  const pairs=Object.keys(raceDefinitions).filter(r=>!races.length||races.includes(r)).flatMap(r=>Object.keys(classDefinitions).map(c=>[r,c]));
  const seeds=[42,701,19061,90001,13017,27182,50021,31337];
  const nextSeed=rng(20261216);
  while(seeds.length<n)seeds.push(Math.floor(nextSeed()*4294967296));
  const maps=seeds.slice(0,n).map(seed=>{
    const f=generateFloor(seed,1),commons=f.enemies.filter(e=>!e.isBoss),boss=f.enemies.find(e=>e.isBoss);
    const shuffle=rng(seed^0xc4a99825);
    for(let i=commons.length-1;i>0;i--){let j=Math.floor(shuffle()*(i+1));[commons[i],commons[j]]=[commons[j],commons[i]]}
    const rand=rng(seed^0xafe19911),items=commons.map(()=>rand()<enemyDropChance?createItemInstance(createDroppedItem(1,rand),rand):null);
    return {seed,commons,boss,items};
  });

  let exit=false;
  enterFloor=()=>{exit=true};
  const dist=e=>Math.hypot(e.x-player.x,e.y-player.y);
  function navigate(base,items,careful){
    exit=false;
    floor={...base,enemies:base.enemies.map(e=>({...e})),chests:base.chests.map(e=>({...e})),drops:[],paths:null,pathOrigin:-1};
    Object.assign(player,floor.spawn);Math.random=rng(runSeed^0x63a7ce98);
    const {left,right,top,bottom}=floor.stairs;
    let kills=0,b=0,last=0,target=null,waiting=false;
    while(!exit&&!player.finished&&gameTime<360000&&gameTime-last<40000){
      const alive=floor.enemies.filter(e=>e.health>0);
      const engage=alive.filter(e=>dist(e)<=enemyRules.notice&&clearPath(player,e,0)).sort((a,b)=>dist(a)-dist(b));
      if(engage.length){
        waiting=false;
        if(!target||!engage.includes(target)||dist(target)>attackDistance)target=engage[0];
      }else if(waiting&&life()<75&&gameTime-last<12000){
        target=null;clearPlayerOrder();
      }else if(!target||!target.health){
        waiting=false;target=alive.sort((a,b)=>dist(a)-dist(b))[0]||null;
      }
      gameTime+=step;
      tryCast(target&&dist(target)<=18&&clearPath(player,target,0)?target:null);
      if(target?.health>0&&playerOrder?.target!==target)playerOrder={type:"attack",target};
      if(!alive.length&&!playerOrder&&!waiting)playerOrder={type:"move",target:{x:(left+right)/2,y:(top+bottom)/2}};
      updateSimulation(gameTime,.05);
      for(const [idx,e] of floor.enemies.entries()){
        if(e.health<=0&&!e.tallied){
          e.tallied=true;last=gameTime;if(careful&&life()<75)waiting=true;
          if(e.isBoss)b++;else kills++;
          if(!player.finished&&!exit)loot(e,e.isBoss?null:items[idx]);
        }
      }
    }
    const win=exit&&!player.finished;
    return [+win,+player.finished,+(!win&&!player.finished),kills,b,+(player.level>1),+(kills>=5),uses,gameTime];
  }
  const presets=[[5000,true,true],[1000,true,true],[10000,true,true],[5000,false,true],[5000,false,false],[0,false,true],[0,false,false]];
  const orders=["RRRRR","SSSSS","SSRRR","RRRSS","RSRSR"];
  const pool=maps.flatMap(m=>m.commons),common={R:pool.find(e=>e.type==="rat"),S:pool.find(e=>e.type==="slime-blue")};
  const scenarios=mode==="map"?["aggressive","careful"]:mode==="five"?orders:["5s","1s","10s","fixed","basic","boss","bossBasic"];
  const metrics=mode==="map"?["exit","dead","cut","kills","boss","level2","five","casts","ms"]:["clear","bossWin","kills","first","three","five","level2","casts","bossAttempts"];
  const rows=pairs.map(pair=>[...pair,...scenarios.map(()=>Array(metrics.length).fill(0))]);
  for(const {seed,commons,boss,items} of maps){
    const base=mode==="map"?generateFloor(seed,1):null;
    for(const [k,scenario] of scenarios.entries()){
      for(const [idx,[r,j]] of pairs.entries()){
        runSeed=seed;init(r,j,seed);
        const totals=rows[idx][k+2];
        if(mode==="map"){
          navigate(base,items,k===1).forEach((v,i)=>totals[i]+=v);
          continue;
        }
        rest(3000,false);
        const [delay,progress,skills]=mode==="five"?[5000,false,true]:presets[k];
        const sequence=mode==="five"?[...scenario].map(c=>common[c]):delay?commons:[];
        let kills=0,won=0,attempt=0;
        for(const [i,e] of sequence.entries()){
          battle(e,skills,(seed^Math.imul(i+1,0x9e3779b9))>>>0);
          if(player.finished)break;
          kills++;if(progress)loot(e,items[i]);
          rest(mode==="five"&&i===4?4000:delay,skills);
          if(player.finished)break;
        }
        const cleared=sequence.length>0&&kills===sequence.length&&(mode!=="five"||!player.finished);
        if(!player.finished&&mode==="arena"){
          attempt=1;battle(boss,skills,(seed^0xa572dcda)>>>0);rest(4000,skills);won=+!player.finished;
        }
        [+cleared,won,kills,+(kills>=1),+(kills>=3),+(kills>=5),+(player.level>1),uses,attempt].forEach((v,i)=>totals[i]+=v);
      }
    }
  }
  return {seeds:seeds.slice(0,n),scenarios,metrics,rows};
}
main().catch(error=>{console.error(error);process.exitCode=1});
