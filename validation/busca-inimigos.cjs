const assert = require("node:assert/strict");
const {setup} = require("./harness.cjs");

async function main() {
  const {run,inventory,equipAbility} = await setup();
  inventory.close();
  let elapsed=0,movementSteps=0;
  function fresh(geometry="floor.tiles.fill(1)") {
    inventory.close();
    run(`abilities.reset();clearPlayerOrder();clearSwings();gameTime=0;playerMoved=false;
      floor.tiles.fill(0);${geometry};floor.drops=[];floor.stairs={left:800,right:832,top:400,bottom:432};
      Object.assign(player,{x:152,y:104,health:100,maxHealth:100,energy:100,maxEnergy:100,
        finished:false,stamina:0,willpower:0});
      floor.enemies=[{...enemySpawn,type:'skeleton',x:120,y:104,health:100,maxHealth:100,
        strength:18,stride:0}];`);
    elapsed=0;
  }
  function step(count=1) {
    for(let index=0;index<count;index++) {
      elapsed+=25;
      const before=run("({x:floor.enemies[0].x,y:floor.enemies[0].y})");
      run(`gameTime=${elapsed};updateEnemy(floor.enemies[0],gameTime,.025)`);
      const after=run("({x:floor.enemies[0].x,y:floor.enemies[0].y})");
      assert(run("clearFloor(floor.enemies[0].x,floor.enemies[0].y,floor.enemies[0].radius)"),"Search stays on walkable floor");
      assert(Math.hypot(after.x-before.x,after.y-before.y)<=49*.025+1e-6,"Search cannot teleport or change movement speed");
      movementSteps++;
    }
  }
  function position() { return run("({x:floor.enemies[0].x,y:floor.enemies[0].y})"); }
  function memory() { return run("floor.enemies[0].lastSeenPlayer && {...floor.enemies[0].lastSeenPlayer}"); }
  function untilIdle() {
    for(let index=0;index<300 && run("floor.enemies[0].state!=='idle'");index++)step();
    assert.equal(run("floor.enemies[0].state"),"idle","Search terminates rather than oscillating forever");
  }
  const corridor="carveCorridor(floor.tiles,[{x:6,y:6},{x:10,y:6},{x:10,y:12}],3)";

  fresh(corridor);step();
  const lastSeen=memory();assert.deepEqual(lastSeen,run("({x:player.x,y:player.y})"));
  run("player.x=168;player.y=200");
  assert(!run("clearPath(floor.enemies[0],player,0)"));
  assert(run("Math.hypot(player.x-floor.enemies[0].x,player.y-floor.enemies[0].y)>enemyRules.loseInterest"));
  step(5);assert.deepEqual(memory(),lastSeen,"Hidden movement cannot rewrite the destination");
  run("player.y=206");step();assert.deepEqual(memory(),lastSeen);
  untilIdle();
  const searched=position();assert(Math.hypot(searched.x-lastSeen.x,searched.y-lastSeen.y)<=6);
  assert.equal(memory(),null);step(20);assert.deepEqual(position(),searched,"No player found: remain stopped");
  run("player.x=170;player.y=110");step();
  assert.equal(run("floor.enemies[0].state"),"chase","Visible player inside aggression radius is detected again");
  assert.deepEqual(memory(),run("({x:player.x,y:player.y})"));

  // A narrow line of sight past a corner needs a wider route for the enemy's body.
  fresh(`for(let y=2;y<=16;y++)for(let x=2;x<=18;x++)floor.tiles[y*columns+x]=1;
    for(let y=2;y<=7;y++)floor.tiles[y*columns+8]=0`);
  run("player.x=136;player.y=136;floor.enemies=[{...enemySpawn,type:'skeleton',x:104,y:104,health:100,stride:0}]");
  assert(run("clearPath(floor.enemies[0],player,0)"));
  assert(!run("clearPath(floor.enemies[0],player,floor.enemies[0].radius)"));
  step();const cornerMemory=memory();
  run("player.x=232;player.y=80");
  assert(!run("clearPath(floor.enemies[0],player,0)"));
  let detourY=0;
  for(let index=0;index<300&&run("floor.enemies[0].state!=='idle'");index++) {
    step();detourY=Math.max(detourY,position().y);
  }
  assert.equal(run("floor.enemies[0].state"),"idle");
  assert(detourY>128,"The search goes around the corner instead of cutting through it");
  assert(Math.hypot(position().x-cornerMemory.x,position().y-cornerMemory.y)<=6);

  // Reacquiring sight before arrival refreshes memory and resumes pursuit.
  fresh(corridor);step();run("player.x=168;player.y=200");step(3);
  run("player.x=168;player.y=110");step();
  assert.deepEqual(memory(),run("({x:player.x,y:player.y})"));
  assert.equal(run("floor.enemies[0].state"),"chase");

  // Sight remains current during an attack's locked preparation and recovery.
  fresh(corridor);run("player.x=136;floor.enemies[0].state='windup';floor.enemies[0].remaining=.4;floor.enemies[0].direction=0");
  step();assert.deepEqual(memory(),run("({x:player.x,y:player.y})"));
  run("player.y=112");step();assert.deepEqual(memory(),run("({x:player.x,y:player.y})"));
  assert.equal(run("floor.enemies[0].direction"),0,"Remembering a sighting does not rotate a locked attack");
  const attackMemory=memory();run("player.x=168;player.y=200");step();assert.deepEqual(memory(),attackMemory);

  // Being nearby behind a wall is not enough to create a first sighting.
  fresh("for(let y=4;y<=8;y++)for(let x=5;x<=11;x++)if(x!==8)floor.tiles[y*columns+x]=1");
  run("player.x=152;floor.enemies[0].x=120");step(10);
  assert.equal(memory(),null);assert.equal(run("floor.enemies[0].state"),"idle");
  assert.equal(position().x,120);

  // If its remembered location leaves the configured search radius, the enemy stops.
  fresh();step();run("floor.enemies[0].x=300;player.x=600");step();
  assert.equal(run("floor.enemies[0].state"),"idle");assert.equal(memory(),null);
  assert.equal(position().x,300);

  // A newly sealed passage invalidates the route; a later sighting can start a fresh search.
  fresh(corridor);step();run("player.x=168;player.y=200;for(let y=0;y<rows;y++)floor.tiles[y*columns+8]=0");step();
  assert.equal(run("floor.enemies[0].state"),"idle");assert.equal(memory(),null);
  const blocked=position();step(10);assert.deepEqual(position(),blocked);

  // Looking at the player only beyond the idle notice radius does not immediately re-aggro.
  fresh();run("player.x=175;player.y=104");step();
  assert.equal(run("floor.enemies[0].state"),"idle");assert.equal(memory(),null);
  run("player.x=152");step();assert.equal(run("floor.enemies[0].state"),"chase");

  fresh();step();run("floor.enemies[0].x=152;player.x=214");step();
  assert.equal(run("floor.enemies[0].state"),"idle",
    "On arrival, a visible player beyond the aggression radius does not extend the old search");
  const arrived=position();step(10);assert.deepEqual(position(),arrived);

  // Memory snapshots are independent, even with multiple enemies watching the same point.
  fresh();run("floor.enemies.push({...floor.enemies[0],x:120,y:120});updateEnemy(floor.enemies[1],0,.01)");step();
  assert(run("floor.enemies[0].lastSeenPlayer!==floor.enemies[1].lastSeenPlayer"));

  // A decoy remains the priority and its positions do not become player sightings.
  fresh();equipAbility("decoy");run("abilities.assign(0,'decoy');abilities.activate(0);abilities.confirm({x:144,y:104})");
  assert(run("!!abilities.getDecoy()"));step();
  assert.equal(memory(),undefined);
  assert(run("abilities.lure(floor.enemies[0])===abilities.getDecoy()"));
  assert.equal(run("enemyRules.notice"),46);assert.equal(run("enemyRules.loseInterest"),96);
  assert.equal(run("enemyRules.speed"),49);
  console.log(JSON.stringify({result:"passed",movementSteps,searchRadius:96,noticeRadius:46,
    cases:"Last actual sighting, hidden movement, search despite distant player, corner route, arrival/idle, reacquisition, first-sight walls, range, blocked destination, independent memory and decoy priority",
    limitation:"Local world/AI simulation; no native browser interaction or performance verification"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
