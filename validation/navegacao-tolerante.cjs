const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, inventory, clickWorld, elements } = await setup();
  let elapsed = 0, movementSteps = 0, clicks = 0;
  function scene(extra) {
    inventory.close();
    run(`abilities.reset();clearPlayerOrder();clearSwings();floor.tiles.fill(0);floor.enemies=[];floor.drops=[];
      floor.stairs={left:800,right:832,top:400,bottom:432};
      Object.assign(player,{x:72,y:88,health:100,finished:false});gameTime=0;
      ${extra};camera.left=0;camera.top=0;`);
    elapsed = 0;
  }
  function arrive() {
    for (let step = 0; step < 400 && run("playerOrder !== null"); step++) {
      elapsed += 25;
      const before = run("({x:player.x,y:player.y})");
      run(`gameTime=${elapsed};updatePlayerOrder(gameTime,.025)`);
      assert(run("canStand(player.x,player.y)"), "Every step respects walls and living enemies");
      const after = run("({x:player.x,y:player.y})");
      assert(Math.hypot(after.x-before.x,after.y-before.y) <= 72*.025+1e-6, "Movement cannot teleport");
      movementSteps++;
    }
    assert.equal(run("playerOrder"), null, "The corrected order finishes without oscillating");
  }
  function clickAndArrive(x, y) {
    clickWorld(x, y);clicks++;
    assert.equal(run("playerOrder?.type"), "move");
    const goal = run("({...playerOrder.target})");
    assert(Math.hypot(goal.x-x,goal.y-y) <= 32+1e-6, "Correction stays within two cells of the click");
    assert(run("canStand(playerOrder.target.x,playerOrder.target.y)"));
    arrive();
    assert(Math.hypot(run("player.x")-goal.x,run("player.y")-goal.y) <= .35);
    return goal;
  }

  // The minimum-width passage bends around a solid corner; clicks need not hit its center.
  const passage = "carveCorridor(floor.tiles,[{x:4,y:5},{x:10,y:5},{x:10,y:8}],2)";
  const wallClicks = [[168,68],[168,62],[196,130],[198,152],[155,152],[174,159]];
  for (const [x,y] of wallClicks) {
    scene(passage);
    assert(!run(`clearFloor(${x},${y},radius)`), "The fixture deliberately clicks outside the valid footprint");
    clickAndArrive(x,y);
  }

  // The renderer's real torch is on solid cell (10,4), with floor immediately below it.
  scene(passage);
  assert(run("!floor.tiles[4*columns+10] && floor.tiles[5*columns+10] && (10+4)%7===0"));
  const torch = clickAndArrive(168,65);
  assert(torch.y >= 85, "Clicking the flame moves to the accessible floor below its wall");

  scene(passage + ";floor.enemies=[{...enemySpawn,x:168,y:88,state:'recovery',remaining:1000}]");
  clickAndArrive(196,65);

  scene(passage);
  const exact = clickAndArrive(175,139);
  assert(Math.abs(exact.x-175)<1e-6 && Math.abs(exact.y-139)<1e-6,
    "A valid floor click keeps its exact location");

  // A nearby inaccessible room must not win over a reachable point on this side of the wall.
  scene(`for(let y=2;y<=9;y++)for(let x=2;x<=16;x++)if(x!==9)floor.tiles[y*columns+x]=1;
    player.x=112;player.y=88;`);
  const nearSide = clickAndArrive(151,88);
  assert(nearSide.x<144, "Correction chooses the reachable side instead of crossing a wall");

  // A geometrically close destination may require a huge walk around a U-shaped wall.
  scene(`for(let y=2;y<=26;y++)for(let x=2;x<=5;x++)floor.tiles[y*columns+x]=1;
    for(let y=2;y<=26;y++)for(let x=10;x<=14;x++)floor.tiles[y*columns+x]=1;
    for(let y=24;y<=26;y++)for(let x=5;x<=10;x++)floor.tiles[y*columns+x]=1;
    player.x=72;player.y=72;`);
  const start = run("({x:player.x,y:player.y})");
  assert(run("findPlayerPath({x:168,y:72},0) !== null"), "A long route exists, so the limit is actually exercised");
  clickWorld(146,72);clicks++;
  assert.equal(run("playerOrder"),null,"A correction cannot start an unexpectedly large detour");
  assert.equal(elements.get("game-feedback").textContent,"Caminho bloqueado.");
  assert.deepEqual(run("({x:player.x,y:player.y})"),start);

  // No floor near the click: reject it without moving to an unrelated room.
  scene(passage);
  clickWorld(275,32);clicks++;
  assert.equal(run("playerOrder"),null);
  for(const point of ["{x:NaN,y:80}","{x:-1,y:80}","{x:world.width,y:80}","{x:80,y:Infinity}"])
    assert.equal(run(`movementOrderAt(${point})`),null);

  // Replanning a corrected order continues to respect a newly introduced wall.
  scene(passage);clickWorld(196,130);clicks++;
  assert(run("playerOrder?.maxRouteLength>0"));
  run("for(let y=1;y<rows-1;y++)floor.tiles[y*columns+7]=0");
  arrive();assert(run("player.x<112"), "A new obstruction cannot be crossed by a cached route");

  // Explicit width checks cover even/odd widths, reverse direction, endpoints and corners.
  let corridorChecks = 0;
  for(const requested of [1,2,3,4,5])for(const vertical of [false,true]) {
    const width=Math.max(2,requested),first=-Math.floor((width-1)/2),last=first+width-1;
    const points=vertical?[{x:8,y:5},{x:8,y:11}]:[{x:5,y:8},{x:11,y:8}];
    scene(`carveCorridor(floor.tiles,${JSON.stringify(points)},${requested})`);
    for(const along of [5,8,11]) {
      const cells = [];
      for(let offset=-4;offset<=4;offset++) {
        const x=vertical?8+offset:along,y=vertical?along:8+offset;
        if(run(`floor.tiles[${y}*columns+${x}]`))cells.push(offset);
      }
      assert.deepEqual(cells,Array.from({length:width},(_,index)=>first+index));corridorChecks++;
    }
    scene(`carveCorridor(floor.tiles,[{x:11,y:11},{x:5,y:11},{x:5,y:5}],${requested})`);
    for(let y=first;y<=last;y++)for(let x=first;x<=last;x++)
      assert(run(`floor.tiles[${11+y}*columns+${5+x}]`),"Turns retain the full square footprint");
  }
  console.log(JSON.stringify({result:"passed",clicks,movementSteps,corridorChecks,
    cases:"Off-center floor, wall/torch clicks, narrow turns, exact valid points, unreachable side, bounded detours, no nearby floor, invalid coordinates, replanning and widths 2–5",
    limitation:"Simulated pointer events and world geometry; native browser interaction remains unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
