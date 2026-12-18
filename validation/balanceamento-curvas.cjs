"use strict";
const assert=require("node:assert/strict");
const {setup}=require("./catalogo-idiomas.cjs");

async function main(){
  const {run,inventory,clickWorld}=await setup();inventory.close();
  run("characterLoading.stop()");
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
  const rate=v=>Math.min(.05,.05*(Math.max(0,v)/100)**.2);
  assert.equal(run("combatRules.armorScale"),30);
  let checks=0;
  for(const raw of [0,1,13,27,50,100,1000])for(const armor of [-10,0,5,10,30,40,100,1000]){
    near(run(`physicalDamageAfterArmor(${raw},${armor})`),Math.max(1,raw*30/(30+Math.min(90,Math.max(0,armor)))));checks++;
  }
  const recovery=[];
  for(const vigor of [-10,0,1,4,10,20,40,60,80,99,100,150]){
    near(run(`healthRegenerationPerSecond(${vigor})`),rate(vigor));
    for(const maxHealth of [40,100,250,1000]){
      const actor=run(`(()=>{const actor={health:1,maxHealth:${maxHealth},stamina:${vigor},energy:1,maxEnergy:200,willpower:20};
        regenerateActorResources(actor,.05);return actor})()`);
      near(actor.health,1+maxHealth*rate(vigor)*.5);near(actor.energy,1+200*rate(20)*.5);
      checks++;
    }
    if(vigor>0){
      const pulses=Math.ceil((.6/rate(vigor))/.5-1e-10);
      run(`globalThis.healingActor={health:400,maxHealth:1000,stamina:${vigor},energy:0,maxEnergy:0,willpower:0}`);
      for(let pc=1;pc<pulses;pc++)run("regenerateActorResources(healingActor,.05)");
      assert(run("healingActor.health")<1000-1e-8,"Cannot recover 60% before the calculated PC");
      run("regenerateActorResources(healingActor,.05)");near(run("healingActor.health"),1000);
      assert(pulses*.5>=12);recovery.push({vigor,percentPerSecond:rate(vigor)*100,secondsToHeal60Percent:pulses*.5});
    }
  }
  // The production timer feeds the same fractional pulses to the hero and all five families.
  run(`floor.enemies=['skeleton','slime','rat','beetle','armor'].map(type=>({...enemySpawn,...enemyStatsAtLevel(type,9),type,health:1,energy:0}));
    Object.assign(player,{race:"human",health:1,maxHealth:1000,stamina:150,energy:0,maxEnergy:100,willpower:20});
    regenerationElapsedMs=0;regenerateResources(499)`);
  near(run("player.health"),1);assert(run("floor.enemies.every(e=>e.health===1)"));
  run("regenerateResources(1)");near(run("player.health"),16);near(run("player.energy"),100*rate(20)*.5);
  for(const e of run("floor.enemies")){near(e.health,1+e.maxHealth*rate(e.stamina)*.5);near(e.energy,e.maxEnergy*rate(e.willpower)*.5);}
  run("floor.enemies[0].health=0;floor.enemies[0].energy=0;regenerateResources(500)");
  near(run("floor.enemies[0].health"),0);near(run("floor.enemies[0].energy"),0);
  // Numeric stationary-duel model: actual damage/resource functions, no AI, movement,
  // random loot, title, elemental extras or skill casting. Old formulas exist only in this VM.
  const comparisons=run(`(()=>{
    const currentPhysical=physicalDamageAfterArmor,currentHealing=healthRegenerationPerSecond,random=Math.random;
    const results=[];
    try{
      Math.random=()=>.5;
      for(const level of [1,9,20])for(const build of ['strength','stamina','power'])for(const type of ['skeleton','beetle']){
        const outcome={level,build,type};
        for(const mode of ['before','after']){
          physicalDamageAfterArmor=mode==='before'?((raw,armor=0)=>Math.max(1,Math.max(0,raw)*10/(10+Math.max(0,armor)))):currentPhysical;
          healthRegenerationPerSecond=mode==='before'?(v=>Math.max(0,v)*.002):currentHealing;
          const hero={...initialCharacterStats('human','adventurer')};hero[build]+=2*(level-1);setIntrinsicAttributes(hero);
          Object.assign(hero,resourceMaximums(hero));hero.health=hero.maxHealth;
          if(!(hero.maxHealth>0))throw Error('Invalid simulated hero health');
          const enemy=enemyStatsAtLevel(type,level),weapon={damage:scaleWeaponDamage(level)};
          let hits=0,received=0,time=0,nextHit=150,nextEnemy=400;
          for(time=50;time<=120000&&hero.health>0&&enemy.health>0;time+=50){
            if(time>=nextHit){enemy.health=Math.max(0,enemy.health-calculateDamage(hero.strength,weapon,enemy.armor));if(mode==='after')registerHeroCombat(hero,time);hits++;nextHit+=700;}
            if(enemy.health<=0)break;
            if(time>=nextEnemy){hero.health=Math.max(0,hero.health-calculateDamage(enemy.strength,null,hero.armor));received++;nextEnemy+=1200;}
            if(hero.health<=0)break;
            if(time%500===0){regenerateActorResources(hero,.05,time);regenerateActorResources(enemy,.05,time);}
          }
          outcome[mode]={result:enemy.health<=0?'win':hero.health<=0?'death':'timeout',hits,received,seconds:Math.min(time,120000)/1000,health:hero.health};
        }
        results.push(outcome);
      }
    }finally{physicalDamageAfterArmor=currentPhysical;healthRegenerationPerSecond=currentHealing;Math.random=random;}
    return results;
  })()`);
  // A real mouse order/frame duel preserves the ninth-floor matchup with the reduced Vigor growth.
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawInventoryFigure=()=>{};drawHudPortrait=()=>{};abilities.draw=()=>{};abilities.drawGround=()=>{}");
  const actualDuels=[];
  for(const type of ["skeleton","beetle"]){
    await run("startRun()");
    run(`characterLoading.stop();floor.tiles.fill(1);floor.drops=[];floor.stairs={left:800,right:832,top:800,bottom:832};
      Object.assign(player,{race:"human",characterClass:"adventurer",titleId:null,x:160,y:160,strength:28,health:100,maxHealth:100,stamina:10,willpower:9,armor:10});
      inventoryView.getEquipped('weapon').damage=scaleWeaponDamage(9);Math.random=()=>.5;
      floor.enemies=[{...enemySpawn,...enemyStatsAtLevel('${type}',9),type:'${type}',x:176,y:160,state:'idle',remaining:0}];
      globalThis.curveHitCount=0;globalThis.curveRecordDamage=addDamageNumber;
      addDamageNumber=(target,amount,...args)=>{if(target===floor.enemies[0]&&amount>0)curveHitCount++;curveRecordDamage(target,amount,...args)};
      gameTime=0;previous=null;regenerationElapsedMs=0;updateCamera();frame(0);`);
    clickWorld(176,150);let time=50;
    for(;time<=15000&&run("floor.enemies[0].health>0&&player.health>0");time+=50)run(`frame(${time})`);
    run("addDamageNumber=curveRecordDamage");
    assert.equal(run("floor.enemies[0].health"),0);assert(run("player.health>0"));
    run("addDamageNumber=curveRecordDamage");
    // At level 9 the fixed roll is 28+5. Armor 5/6 reduces that to 28.29/27.5
    // against 50/70 HP. The fractional pulses do not add another hit here.
    const hits=run("curveHitCount");assert.equal(hits,type==="skeleton"?2:3);
    actualDuels.push({level:9,type,strength:28,hits,seconds:(time-50)/1000,health:run("player.health")});
  }
  assert.equal(comparisons.length,18);assert(comparisons.every(c=>c.before.hits>0&&c.after.hits>0));assert.equal(run("combatRules.armorScale"),30);
  near(run("healthRegenerationPerSecond(150)"),.05);
  console.log(JSON.stringify({result:"passed",checks,recovery,comparisons,actualDuels,
    cases:"Independent K=30 matrix; rate boundaries/cap; fractional PC; direct max-HP bonuses; shared hero/five families; unchanged Energy; no resurrection; 18 before/after numeric duels",
    limitation:"Stationary numeric duels complement real-frame suites; they do not represent full runs, AI decisions, loot randomness or native browser playtesting"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
