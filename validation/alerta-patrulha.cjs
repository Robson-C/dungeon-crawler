const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, inventory, elements, equipAbility } = await setup();
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawInventoryFigure=()=>{};abilities.draw=()=>{}");
  let time=0,movementChecks=0;
  function fresh(enemyX=200,playerX=800) {
    inventory.close();elements.get("level-up").close();
    run(`abilities.reset();clearPlayerOrder();clearSwings();levelUpPending=0;gameTime=0;previous=null;
      game.hidden=false;runSeed=39591;depth=1;floor.tiles.fill(1);floor.drops=[];
      floor.stairs={left:800,right:832,top:400,bottom:432};
      Object.assign(player,{x:${playerX},y:200,health:100,maxHealth:100,energy:500,maxEnergy:500,
        strength:10,intellect:10,stamina:0,willpower:0,finished:false});
      floor.enemies=[{...enemySpawn,type:'skeleton',x:${enemyX},y:200,health:1000,maxHealth:1000,armor:0,stride:0}];
      enemyBehaviorFor(floor.enemies[0],0);`);
    time=0;
  }
  const position=()=>run("({x:floor.enemies[0].x,y:floor.enemies[0].y})");
  const behavior=()=>run("enemyBehaviors.get(floor.enemies[0])");
  const status=()=>run("floor.enemies[0].state");
  function step(at=time+25,dt=.025) {
    const before=position();time=at;
    run(`gameTime=${time};updateEnemy(floor.enemies[0],gameTime,${dt})`);
    const after=position();
    assert(Math.hypot(after.x-before.x,after.y-before.y)<=49*Math.min(dt,.05)+1e-6,"Movement cannot teleport or accelerate");
    assert(run("clearFloor(floor.enemies[0].x,floor.enemies[0].y,floor.enemies[0].radius)"),"Enemy stays on walkable floor");
    assert(run("floor.enemies.slice(1).every(other=>!other.health||Math.hypot(other.x-floor.enemies[0].x,other.y-floor.enemies[0].y)>=other.radius+floor.enemies[0].radius-1e-6)"),"Enemies cannot overlap");
    movementChecks++;
  }
  function cast(id,point={x:200,y:200}) {
    equipAbility(id);run(`abilities.assign(0,'${id}');abilities.activate(0)`);
    if(run("abilities.isAiming()"))assert(run(`abilities.confirm(${JSON.stringify(point)})`),id+" uses its real damage path");
  }
  function decide(roll=.1,direction=0,length=.99) {
    const due=behavior().nextPatrolAt;
    run(`globalThis.savedPatrolRandom=enemyBehaviorRandom;globalThis.patrolDraws=[${roll},${direction},${length}];
      enemyBehaviorRandom=()=>patrolDraws.shift()??.25;`);
    try {step(due,0);} finally {run("enemyBehaviorRandom=savedPatrolRandom");}
  }
  function finishPatrol(max=300) {
    for(let count=0;count<max&&behavior().patrol;count++)step();
    assert.equal(behavior().patrol,null,"A free return route completes the patrol");
    assert.equal(status(),"idle");
  }

  // Isolate alert deadlines from incidental patrol decisions.
  run("enemyBehaviorRules.patrolChance=0");
  fresh(260,200);step(0,0);assert.equal(status(),"idle");cast("fire",{x:270,y:200});
  assert.equal(run("floor.enemies[0].health"),985);assert.equal(behavior().alertUntil,2000);
  step(1);assert.equal(status(),"chase","A previously idle target hit outside radius 46 finds the player inside radius 92");
  step(2500,0);assert.equal(status(),"chase","Finding the player keeps normal pursuit after the alert expires");

  fresh(200,300);cast("chain");step(1500,0);assert.equal(status(),"idle","Damage beyond radius 92 does not reveal the attacker");
  run("player.x=270");step(2000,0);assert.equal(status(),"idle","The normal notice radius is restored at the exact deadline");
  fresh(200,300);cast("chain");run("player.x=270");step(1999,0);assert.equal(status(),"chase");
  fresh(200,300);cast("chain");
  run("for(let row=0;row<rows;row++)floor.tiles[row*columns+15]=0;player.x=270");
  step(1000,0);assert.equal(status(),"idle");assert.equal(run("floor.enemies[0].lastSeenPlayer"),null,"Alert never creates sight through a wall");
  run("floor.tiles.fill(1)");step(1500,0);assert.equal(status(),"chase");

  fresh(200,300);cast("poison");
  run("gameTime=350;abilities.tick(.05);gameTime=1350;abilities.tick(.05)");
  assert.equal(behavior().alertUntil,3350);
  run("gameTime=2350;abilities.tick(.05)");assert.equal(behavior().alertUntil,4350,"A new poison pulse renews two seconds, without stacking detection multipliers");
  run("floor.enemies[0].x=232;player.x=300");step(4350,0);assert.equal(status(),"idle");
  fresh(260,200);run("floor.enemies[0].fireResistance=100");cast("fire",{x:270,y:200});
  assert.equal(behavior().alertUntil,2000,"Full resistance retains minimum one and alerts on actual damage");
  assert.equal(run("floor.enemies[0].health"),999);
  fresh(260,200);run("alertEnemyFromDamage(floor.enemies[0],0)");
  assert.equal(behavior().alertUntil,0,"A zero damage notification never alerts");
  fresh(260,200);run("player.intellect=.1");cast("fire",{x:270,y:200});
  assert.equal(behavior().alertUntil,2000,"Low-power attacks keep minimum one and alert");
  fresh(260,200);run("alertEnemyFromDamage(floor.enemies[0],.1)");
  assert.equal(behavior().alertUntil,2000,"A fractional damage notification still alerts");
  fresh(260,200);run("floor.enemies[0].health=1");cast("fire",{x:270,y:200});step(3000,0);
  assert.equal(run("floor.enemies[0].health"),0);assert.equal(behavior().patrol,null,"Dead enemies never start patrol");
  fresh(200,300);cast("ice");assert.equal(behavior().alertUntil,0,"A non-damaging freeze alone causes no alert");
  run("abilities.breakIce(floor.enemies[0])");assert.equal(behavior().alertUntil,2000,"Breaking ice notifies real damage");
  fresh(218,200);run("swing={direction:0,started:0,checked:0,hit:false,x:player.x,y:player.y};checkSwordHit(150)");
  assert(run("floor.enemies[0].health<1000"));assert.equal(behavior().alertUntil,2150,"The basic weapon attack also alerts");
  fresh(260,200);run("floor.enemies.push({...floor.enemies[0],x:340});enemyBehaviorFor(floor.enemies[1],0)");
  cast("fire",{x:270,y:200});assert.equal(run("enemyBehaviors.get(floor.enemies[1]).alertUntil"),0,"Alert belongs only to the damaged enemy");

  run("enemyBehaviorRules.patrolChance=.5;globalThis.savedGameplayRandom=Math.random;Math.random=()=>{throw Error('Patrol cannot consume combat/drop RNG');}");
  fresh();const firstDue=behavior().nextPatrolAt;assert(firstDue>=0&&firstDue<10000);
  step(firstDue-.001,0);assert.equal(behavior().patrol,null,"A check never runs early");
  decide(.5);assert.equal(behavior().patrol,null,"The upper half of the roll declines patrol");
  assert.equal(behavior().nextPatrolAt,firstDue+10000);
  step(firstDue+9999,0);assert.equal(behavior().patrol,null);
  decide(.499999);assert.equal(status(),"patrol","The lower half starts a patrol");
  const origin={...behavior().patrol.origin};
  const distance=Math.hypot(behavior().patrol.destination.x-origin.x,behavior().patrol.destination.y-origin.y);
  assert(distance>=16-1e-6&&distance<=48+1e-6);finishPatrol();
  assert(Math.hypot(position().x-origin.x,position().y-origin.y)<=2,"Patrol returns within two world units of its own start");
  fresh();run("globalThis.savedPatrolRandom=enemyBehaviorRandom;globalThis.patrolRollCount=0;enemyBehaviorRandom=()=>{patrolRollCount++;return .75;}");
  try {step(300000,0);step(300000,0);assert.equal(run("patrolRollCount"),1,"A long frame cannot queue many patrol rolls");}
  finally {run("enemyBehaviorRandom=savedPatrolRandom");}

  fresh();decide();run("player.x=270");step(time+25,0);assert.equal(status(),"patrol","Patrolling retains the ordinary idle notice radius");
  run("alertEnemyFromDamage(floor.enemies[0],1,gameTime)");step();
  assert.equal(status(),"chase");assert.equal(behavior().patrol,null,"Damage alert can interrupt patrol on detection");
  fresh();decide();run("player.x=230");step();assert.equal(status(),"chase");assert.equal(behavior().patrol,null,"Ordinary sight also interrupts patrol");
  assert(run("floor.enemies[0].lastSeenPlayer.x===player.x"));
  fresh();decide();cast("decoy",{x:230,y:200});step();assert.equal(behavior().patrol,null,"A visible decoy retains priority over patrol");
  assert(run("abilities.lure(floor.enemies[0])===abilities.getDecoy()"));

  // A nearby wall shortens the chosen direction instead of cutting through it.
  fresh();run("for(let row=0;row<rows;row++)floor.tiles[row*columns+15]=0");decide();
  assert(behavior().patrol.destination.x<=234);finishPatrol();assert(Math.hypot(position().x-200,position().y-200)<=2);
  // Another enemy may block the outbound walk; wait briefly, then return safely.
  fresh();run("floor.enemies.push({...floor.enemies[0],x:236})");decide();finishPatrol(400);
  assert(Math.hypot(position().x-200,position().y-200)<=2);
  // The return route replans around a new wall.
  fresh();decide();while(!behavior().patrol.returning)step();
  run("floor.tiles[tileAt(232,200)]=0");let detour=false;
  for(let count=0;count<250&&behavior().patrol;count++){step();if(Math.abs(position().y-200)>6)detour=true;}
  assert(detour,"The existing pathfinder handles a return detour");assert.equal(behavior().patrol,null);
  assert(Math.hypot(position().x-200,position().y-200)<=2,`Return stopped at ${JSON.stringify(position())}`);
  fresh();decide();while(!behavior().patrol.returning)step();
  run("for(let row=0;row<rows;row++)floor.tiles[row*columns+14]=0");step();
  assert.equal(behavior().patrol,null,"A completely sealed return cancels safely instead of crossing a wall");assert(position().x>240);
  fresh();run("floor.tiles.fill(0);floor.tiles[tileAt(200,200)]=1");decide();
  assert.equal(status(),"idle");assert.equal(behavior().patrol,null,"No valid direction leaves the enemy safely idle");

  fresh();run("floor.enemies.push({...floor.enemies[0],x:300},{...floor.enemies[0],x:400});floor.enemies.forEach(enemy=>enemyBehaviorFor(enemy,0))");
  const phases=run("floor.enemies.map(enemy=>enemyBehaviors.get(enemy).nextPatrolAt)");
  assert.equal(new Set(phases).size,3,"Enemies have independent check phases");
  fresh();run("floor.enemies.push({...floor.enemies[0],x:300},{...floor.enemies[0],x:400});floor.enemies.forEach(enemy=>enemyBehaviorFor(enemy,0))");
  assert.deepEqual(run("floor.enemies.map(enemy=>enemyBehaviors.get(enemy).nextPatrolAt)"),phases,"The same seed and starting positions reproduce the behavior stream");

  fresh();decide();const frozen=position();run("floor.enemies[0].prison={until:gameTime+1000,power:0}");
  step(time+500);assert.deepEqual(position(),frozen,"Frozen enemies cannot patrol");step(time+501);assert.notDeepEqual(position(),frozen);
  // Use real frame callbacks: level allocation freezes both motion and alert time.
  run("alertEnemyFromDamage(floor.enemies[0],1,gameTime);gainExperience(experiencePerLevel)");
  const paused=run("JSON.stringify({enemy:floor.enemies[0],alert:enemyBehaviors.get(floor.enemies[0]).alertUntil,patrol:enemyBehaviors.get(floor.enemies[0]).patrol,time:gameTime})");
  run("frame(0);frame(60000)");
  assert.equal(run("JSON.stringify({enemy:floor.enemies[0],alert:enemyBehaviors.get(floor.enemies[0]).alertUntil,patrol:enemyBehaviors.get(floor.enemies[0]).patrol,time:gameTime})"),paused);
  elements.get("level-up-strength").dispatch("click");elements.get("level-up-strength").dispatch("click");
  const resume=run("gameTime");run("frame(90000)");assert.equal(run("gameTime"),resume);
  run("frame(90025)");assert.equal(run("gameTime"),resume+25);

  const previousEnemy=run("floor.enemies[0]");run("enterFloor(2)");assert(!run("floor.enemies").includes(previousEnemy));
  assert(run("floor.enemies.every(enemy=>!enemyBehaviors.has(enemy))"),"A new floor has no old patrol or alert");
  run("Math.random=savedGameplayRandom");
  console.log(JSON.stringify({result:"passed",movementChecks,alertRadius:92,alertMs:2000,patrolChance:.5,patrolIntervalMs:10000,
    cases:"Real weapon/fire/chain/poison/ice damage; expiry/renewal/walls; chance boundaries; independent seeded phases; return/collisions/detour; combat/decoy/freeze/level pause; clean floor state and no combat RNG",
    limitation:"Local simulation and frame callbacks; native browser observation unavailable"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
