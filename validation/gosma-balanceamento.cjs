const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const {run,inventory,elements,clickWorld} = await setup();
  inventory.close();
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{}");
  const profiles={
    skeleton:{health:40,strength:27,armor:5,fireResistance:0,iceResistance:25,poisonResistance:50,lightningResistance:0},
    slime:{health:70,strength:21,armor:2,fireResistance:25,iceResistance:0,poisonResistance:75,lightningResistance:0}
  };
  for(const [type,expected]of Object.entries(profiles))for(const [stat,value]of Object.entries(expected))
    assert.equal(run(`enemyBaseStats.${type}.${stat}`),value);
  assert.equal(run("enemyRules.speed"),49);assert.equal(run("enemyRules.notice"),46);
  assert.equal(run("enemyRules.loseInterest"),96);assert.equal(run("enemyRules.windup+enemyRules.recovery"),1.2);
  const duels=[];
  for(const type of ["skeleton","slime"])for(const roll of [0,.5,.999999]) {
    elements.get("reset").dispatch("click");inventory.close();
    // Use a generated enemy, so the test exercises actual spawn profile and maximum health.
    run(`{const generatedForDuel=generateFloor(19061,1).enemies.find(enemy=>enemy.type==='${type}');
      if(!generatedForDuel)throw Error('Missing generated ${type}');
      floor.tiles.fill(1);floor.drops=[];floor.stairs={left:800,right:832,top:400,bottom:432};
      floor.enemies=[{...generatedForDuel,x:176,y:160,state:'idle',remaining:0}];
      Object.assign(player,initialCharacterStats('human','adventurer'),{x:160,y:160,stamina:0,
        willpower:0,level:1,xp:0,finished:false});
      clearPlayerOrder();clearSwings();abilities.reset();previous=null;gameTime=0;playerMoved=false;
      basicAttackReadyAt=0;regenerationElapsedMs=0;Math.random=()=>${roll};updateCamera();}`);
    const profile=profiles[type],expectedDamage=type==="slime"?15.75:20.25;
    assert.equal(run("floor.enemies[0].health"),profile.health);
    assert.equal(run("floor.enemies[0].maxHealth"),profile.health);
    assert.equal(run("calculateDamage(floor.enemies[0].strength,null,player.armor)"),expectedDamage);
    clickWorld(176,150);
    let health=profile.health,playerHealth=100,hits=0,received=0,lastTime=0;
    for(let time=0;time<=6000&&health>0;time+=25) {
      run(`frame(${time})`);lastTime=time;
      const next=run("floor.enemies[0].health");if(next<health)hits++;health=next;
      const nextPlayer=run("player.health");
      if(nextPlayer<playerHealth){assert.equal(playerHealth-nextPlayer,expectedDamage);received++;}
      playerHealth=nextPlayer;
    }
    const weaponDamage=1+Math.floor(roll*5),damage=(12+weaponDamage)*30/(30+profile.armor);
    assert.equal(health,0);assert.equal(hits,({skeleton:[4,4,3],slime:[7,6,5]})[type][[0,.5,.999999].indexOf(roll)],"Expected hits include live enemy regeneration");
    assert(received>0);assert(playerHealth>0);assert.equal(run("player.xp"),run("floor.enemies[0].experienceReward"));
    if(type==="slime")assert(hits>=5&&hits<=7,"The slime survives the initial sword instead of dying in one hit");
    duels.push({type,weaponDamage,hits,received,damagePerEnemyHit:expectedDamage,playerHealth,seconds:lastTime/1000});
  }

  let origins=0;
  for(const race of ["human","goblin","skeleton","draconic"])for(const characterClass of ["adventurer","guardian","elementalist","alchemist"]) {
    const stats=run(`initialCharacterStats('${race}','${characterClass}')`);
    const damage=run(`calculateDamage(enemyBaseStats.slime.strength,null,${stats.armor})`);
    assert(Math.abs(damage-21*30/(30+stats.armor))<1e-8,"Slime damage is positive but lower than the skeleton for all starting origins");
    assert(damage<run(`calculateDamage(enemyBaseStats.skeleton.strength,null,${stats.armor})`));origins++;
  }

  const ctx=elements.get("room").getContext("2d"),original=ctx.fillRect,painted=[];
  ctx.fillRect=function(x,y,width,height){if(this.fillStyle==="#c84c43")painted.push(width);return original.call(this,x,y,width,height);};
  try {
    run("drawEnemyHealth({health:35,maxHealth:70},100,100)");
    assert(Math.abs(painted.reduce((sum,width)=>sum+width,0)-8.5)<1e-9,"Half of 70 HP paints half the health bar");
  } finally {ctx.fillRect=original;}
  console.log(JSON.stringify({result:"passed",profiles,duels,startingOrigins:origins,
    cases:"Actual generated slime, maximum HP, six sword duels, 5–7 slime hits with regeneration, damage 15.75 versus 20.25, all starting armors, XP, fractional proportional bar and preserved ranges/cadence",
    limitation:"Local DOM/events and actual combat loop; native browser interaction unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
