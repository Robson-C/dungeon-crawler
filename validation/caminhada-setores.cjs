const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, calls, races, classes, inventory, clickWorld } = await setup();
  const radians = degrees => degrees * Math.PI / 180;
  const expected = [
    {row:0,facing:1}, {row:3,facing:1}, {row:1,facing:1}, {row:3,facing:-1},
    {row:0,facing:-1}, {row:4,facing:-1}, {row:2,facing:1}, {row:4,facing:1}
  ];
  const view = degrees => JSON.parse(run(`JSON.stringify(gameplayArt.characterView(${radians(degrees)}))`));
  let sectorChecks = 0, renderChecks = 0;
  for (let sector = 0; sector < 8; sector++) {
    for (const offset of [-22.499999, 0, 22.499999]) {
      for (const turn of [-720, -360, 0, 360, 720]) {
        assert.deepEqual(view(sector*45+offset+turn), expected[sector]);
        sectorChecks++;
      }
    }
    // Immediately after each boundary belongs to the following sector.
    assert.deepEqual(view(sector*45+22.500001), expected[(sector+1)%8]);
    sectorChecks++;
  }
  for (const degrees of [75, 89.999, 90, 90.001, 95, 105, 110]) {
    assert.deepEqual(view(degrees), expected[2]);
    assert.deepEqual(view(-degrees), expected[6]);
  }

  // Compare actual body/weapon crops and transforms with the canonical pose.
  // This covers both special human renderers and every generic combination.
  const poses = [
    {moving:false,stride:0,blade:null},
    ...[0,9,18,27].map(stride=>({moving:true,stride,blade:null})),
    ...[.1,.5,.9].map(sweep=>({moving:true,stride:18,blade:{phase:.5,sweep}}))
  ];
  for (const race of races) for (const characterClass of classes) {
    function render(degrees, pose) {
      calls.length = 0;
      assert(run(`gameplayArt.character(ctx,160,160,${JSON.stringify(race.value)},
        ${JSON.stringify(characterClass.value)},${radians(degrees)},${pose.moving},
        ${pose.stride},false,${JSON.stringify(pose.blade)},gameItems.shortSword)`));
      assert(calls.length > 0);
      return JSON.stringify(calls);
    }
    for (let sector = 0; sector < 8; sector++) for (const pose of poses) {
      const canonical = render(sector*45, pose);
      for (const offset of [-20,-5,5,20]) {
        assert.equal(render(sector*45+offset,pose), canonical,
          `${race.value}/${characterClass.value}: ${sector*45+offset} degrees`);
        renderChecks++;
      }
    }
  }

  // Real mouse events: the chosen artwork is quantized, the route is not.
  inventory.close();
  for (const degrees of [1,20,45,75,90,95,105,135,175,195,225,265,270,275,285,315,359]) {
    run(`floor=generateFloor(19061,1);floor.tiles.fill(0);
      for(let y=1;y<rows-1;y++)for(let x=1;x<columns-1;x++)floor.tiles[y*columns+x]=1;
      floor.enemies=[];floor.drops=[];floor.chests=[];floor.stairs={left:800,right:832,top:400,bottom:432};
      Object.assign(player,{x:300,y:300,health:100,maxHealth:100,energy:100,maxEnergy:100,finished:false});
      clearPlayerOrder();clearSwings();gameTime=0;basicAttackReadyAt=0;previous=null;
      updateCamera();frame(0);`);
    const angle = radians(degrees), dx = Math.cos(angle), dy = Math.sin(angle);
    const target = {x:300+dx*80,y:300+dy*80};
    clickWorld(target.x,target.y);
    assert.equal(run("playerOrder.type"), "move");
    run("updatePlayerOrder(50,.05)");
    const x = run("player.x")-300, y = run("player.y")-300, length = Math.hypot(x,y);
    assert(length>0);
    assert(Math.abs(x/length-dx)<1e-8 && Math.abs(y/length-dy)<1e-8,
      `Movement keeps the exact click angle ${degrees}`);
    const heading = run("lastDirection");
    assert(Math.abs(Math.sin(heading-angle))<1e-8);
    assert.deepEqual(JSON.parse(run("JSON.stringify(gameplayArt.characterView(lastDirection))")), view(degrees));
    for (let step=2;step<=200 && run("playerOrder!==null");step++) {
      run(`updatePlayerOrder(${step*50},.05)`);
    }
    assert.equal(run("playerOrder"), null);
    assert(Math.hypot(run("player.x")-target.x,run("player.y")-target.y)<=.35);
    assert(Math.abs(run("lastDirection")-heading)<1e-8, "Stopping preserves the last orientation");
    calls.length = 0;
  }
  console.log(JSON.stringify({sectorChecks,renderChecks,combinations:races.length*classes.length,mouseRoutes:17}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
