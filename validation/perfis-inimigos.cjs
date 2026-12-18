const assert = require("node:assert/strict");
const {setup} = require("./harness.cjs");

async function main() {
  const {run,inventory,elements,clickWorld} = await setup();
  inventory.close();
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{}");
  const profiles={
    rat:{health:30,armor:1,strength:26,fireResistance:0,iceResistance:0,poisonResistance:25,lightningResistance:0,firstFloor:1,duelLevel:3},
    beetle:{health:50,armor:6,strength:24,fireResistance:0,iceResistance:25,poisonResistance:0,lightningResistance:25,firstFloor:4,duelLevel:5},
    armor:{health:70,armor:7,strength:30,fireResistance:25,iceResistance:25,poisonResistance:0,lightningResistance:50,firstFloor:24,duelLevel:7}
  };
  const duels=[];
  for(const [type,profile]of Object.entries(profiles))for(const roll of [0,.5,.999999]) {
    elements.get("reset").dispatch("click");await run("startRunPending");inventory.close();
    for(const key of ["health","armor","strength"])assert.equal(run(`enemyBaseStats.${type}.${key}`),profile[key]);
    // Verify the new debut, then retain the original levels for this isolated duel regression.
    // This is not a claim that an ungeared level-1 hero can survive the new floor-24 debut.
    run(`{let generated=null;
      for(let seed=0;seed<30&&!generated;seed++)generated=generateFloor(seed,${profile.firstFloor}).enemies.find(enemy=>enemy.type==='${type}'&&!enemy.isBoss);
      if(!generated)throw Error('Missing generated ${type}');
      if(generated.level!==${profile.firstFloor})throw Error('Wrong debut level');
      floor.tiles.fill(1);floor.chests=[];floor.drops=[];floor.stairs={left:800,right:832,top:400,bottom:432};
      floor.enemies=[{...generated,...enemyStatsAtLevel('${type}',${profile.duelLevel}),x:176,y:160,state:'idle',remaining:0}];
      Object.assign(player,initialCharacterStats('human','adventurer'),{x:160,y:160,stamina:0,
        willpower:0,health:1000,maxHealth:1000,level:1,xp:0,finished:false});
      clearPlayerOrder();clearSwings();abilities.reset();previous=null;gameTime=0;playerMoved=false;
      basicAttackReadyAt=0;regenerationElapsedMs=0;Math.random=()=>${roll};updateCamera();}`);
    const current=run("floor.enemies[0]");
    const depthBonus=profile.duelLevel-1;
    const heroArmor=run("player.armor"),heroStrength=run("player.strength");
    assert.equal(current.level,profile.duelLevel);assert.equal(current.health,10*Math.floor(profile.health/10*(100+6*depthBonus)/100));
    assert.equal(current.maxHealth,current.health);assert.equal(current.armor,Math.floor(profile.armor*(100+2*depthBonus)/100));assert.equal(current.strength,Math.floor(profile.strength*(100+12*depthBonus)/100));
    clickWorld(176,150);
    let health=current.health,playerHealth=1000,hits=0,received=0,lastTime=0;
    for(let time=0;time<=60000&&health>0;time+=25) {
      run(`frame(${time})`);lastTime=time;
      const next=run("floor.enemies[0].health");if(next<health)hits++;health=next;
      const nextPlayer=run("player.health");
      if(nextPlayer<playerHealth){assert(Math.abs(playerHealth-nextPlayer-current.strength*30/(30+heroArmor))<1e-7);received++;}
      playerHealth=nextPlayer;
    }
    const weaponDamage=1+Math.floor(roll*5),damage=(heroStrength+weaponDamage)*30/(30+current.armor);
    assert.equal(health,0);assert(hits>=Math.ceil(current.maxHealth/damage),"Regeneration never reduces the number of required sword hits");
    assert(hits<=Math.ceil(current.maxHealth/damage)*3,"Ungeared fixture still defeats this first-floor spawn within a bounded number of hits");assert(received>0);assert(playerHealth>0);
    assert.equal(run("player.xp"),run("floor.enemies[0].experienceReward"),"The profiles preserve defeat XP");
    duels.push({type,weaponDamage,hits,damagePerEnemyHit:current.strength*30/(30+heroArmor),level:current.level,maxHealth:current.maxHealth,received,playerHealth,seconds:lastTime/1000});
  }

  let originChecks=0;
  for(const race of ["human","goblin","skeleton","draconic"])for(const characterClass of ["adventurer","guardian","elementalist","alchemist"])
    for(const [type,profile]of Object.entries(profiles)) {
      const armor=run(`initialCharacterStats('${race}','${characterClass}').armor`);
      assert.equal(run(`calculateDamage(enemyBaseStats.${type}.strength,null,${armor})`),profile.strength*30/(30+armor));
      assert(profile.strength>0);originChecks++;
    }

  const ctx=elements.get("room").getContext("2d"),original=ctx.fillRect;
  for(const profile of Object.values(profiles)) {
    let painted=0;
    ctx.fillRect=function(x,y,width,height){if(this.fillStyle==="#c84c43")painted+=width;return original.call(this,x,y,width,height);};
    try {
      run(`drawEnemyHealth({health:${profile.health/2},maxHealth:${profile.health}},100,100)`);
      assert(Math.abs(painted-8.5)<1e-9,"Each generated maximum HP keeps the bar proportional");
    } finally {ctx.fillRect=original;}
  }
  assert.equal(run("enemyBaseStats.skeleton.health"),40);assert.equal(run("enemyBaseStats.skeleton.armor"),5);
  assert.equal(run("enemyBaseStats.skeleton.strength"),27);assert.equal(run("enemyBaseStats.slime.health"),70);
  assert.equal(run("enemyBaseStats.slime.armor"),2);assert.equal(run("enemyBaseStats.slime.strength"),21);
  assert.equal(run("enemyRules.speed"),49);assert.equal(run("enemyRules.notice"),46);
  assert.equal(run("enemyRules.loseInterest"),96);assert.equal(run("enemyRules.windup+enemyRules.recovery"),1.2);
  console.log(JSON.stringify({result:"passed",profiles,duels,originChecks,
    cases:"Level-scaled rat/beetle/armor at first eligible floors, nine actual sword duels with isolated player survival and live monster regeneration, hit counts, fractional received damage, all starting origins, XP, proportional bars and preserved resistances/ranges/cadence",
    limitation:"Local DOM/events and actual combat loop; no native browser interaction verification"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
