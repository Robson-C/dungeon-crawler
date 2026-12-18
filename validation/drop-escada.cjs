"use strict";
const assert = require("node:assert/strict");
const { setup } = require("./catalogo-idiomas.cjs");
const { itemName } = require("./harness.cjs");

async function main() {
  const {run,inventory,clickWorld,bag} = await setup();
  inventory.close();
  run(`stopGameClock();characterLoading.stop();drawMinimap=()=>{};
    const stairRandom=Math.random;
    const stairTestItem=gameItems.shortSword;
    const stairStartDepth=depth;
    function prepareLandingTest(dx,dy) {
      clearPlayerOrder();clearSwings();abilities.reset();inventoryView.clearBag();
      floor.tiles.fill(1);floor.enemies=[];floor.drops=[];floor.chests=[];
      floor.stairs={left:392,right:424,top:394,bottom:423};
      Object.assign(player,{x:408+dx*48,y:408+dy*48,xp:0,finished:false});
      gameTime=0;updateCamera();
    }
    function landingSafe(d) {
      const s=floor.stairs,c=tileCenter(tileAt(d.x,d.y));
      return (d.x<=s.left-tileSize||d.x>=s.right+tileSize||d.y<=s.top-tileSize||d.y>=s.bottom+tileSize)
        && (c.x+8<s.left||c.x-8>s.right||c.y+8<s.top||c.y-8>s.bottom)
        && clearMovementFloor(c.x,c.y,radius);
    }
    function killForLoot(x,y,boss,roll) {
      let n=0;
      const enemy={...enemySpawn,x,y,health:0,level:1,isBoss:boss,dropRolled:false};
      floor.enemies=[enemy];
      Math.random=()=>n++===0 ? roll : .25;
      try { dropEnemyItem(enemy,0);dropEnemyItem(enemy,1); }
      finally { Math.random=stairRandom; }
      floor.enemies=[];
    }`);
  const safe = () => assert(run("floor.drops.every(landingSafe)"),run("JSON.stringify(floor.drops.map(d=>[d.x,d.y]))"));
  const count = () => bag.filter(s=>itemName(s)!=="vazio").length;
  function collectAll(total) {
    const originalDepth=run("depth");
    run("gameTime=600");
    for(let i=0;i<total && run("floor.drops.length");i++) {
      const d=run("floor.drops[0]");
      clickWorld(d.x,d.y-2);
      assert.equal(run("playerOrder?.type"),"pickup");
      for(let j=0;j<90 && run("playerOrder !== null");j++){
        run("gameTime+=50;updateSimulation(gameTime,.05)");
        assert.equal(run("depth"),originalDepth,"accidental descent while collecting");
      }
    }
    assert.equal(run("floor.drops.length"),0);
    assert.equal(count(),total);
  }

  let cases=0;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]) {
    for(const [x,y] of [[408,408],[408+dx*25,408+dy*25],[408-dx*14,408-dy*14]]){
      run(`prepareLandingTest(${dx},${dy});killForLoot(${x},${y},true,.99)`);
      assert.equal(run("floor.drops.length"),3);safe();
      assert.equal(run("new Set(floor.drops.map(d=>tileAt(d.x,d.y))).size"),3);
      assert(run(`floor.drops.every(d=>(d.x-408)*${dx}+(d.y-408)*${dy}>0)`),"player side");
      assert(run("floor.drops.every(d=>dropPose(d,599).airborne&&!dropPose(d,600).airborne)"));
      collectAll(3);cases++;
    }
  }
  for (const [roll,total] of [[0,1],[.5,2],[.99,3]]) {
    run(`prepareLandingTest(1,0);killForLoot(408,408,true,${roll})`);
    assert.equal(run("floor.drops.length"),total);safe();
    assert.equal(run("new Set(floor.drops.map(d=>d.item)).size"),total);
    collectAll(total);
  }
  run("prepareLandingTest(1,0);killForLoot(425,408,false,.5)");
  assert.equal(run("floor.drops.length"),0);
  run("killForLoot(425,408,false,.49)");
  assert.equal(run("floor.drops.length"),1);safe();collectAll(1);
  run("prepareLandingTest(1,0);killForLoot(408,408,true,.99);inventoryView.clearBag();for(let i=0;i<30;i++)inventoryView.addItem(stairTestItem);const keptLoot=floor.drops.slice();Object.assign(player,{x:keptLoot[0].x,y:keptLoot[0].y});collectPlayerTileDrops(700)");
  assert.equal(run("floor.drops.length"),3);assert(run("floor.drops.every((d,i)=>d===keptLoot[i])"));
  run("inventoryView.clearBag()");collectAll(3);

  // The hero is above the top right corner, still inside the horizontal bounds.
  run("prepareLandingTest(1,0); Object.assign(player,{x:424,y:393});killForLoot(408,408,true,.99)");
  assert(run("floor.drops.every(d=>d.y<=floor.stairs.top-tileSize)"));safe();collectAll(3);

  // Simulate a chest closer than normal generation allows and a blocked landing.
  run(`prepareLandingTest(1,0);
    floor.chests=[{x:440,y:408,opened:true,openedAt:0,lootReleased:false}];
    Object.assign(player,{x:425,y:408});updateChests(240);updateChests(241)`);
  assert.equal(run("floor.drops.length"),2);safe();
  assert(run("floor.chests[0].lootReleased && floor.drops.every(d=>!chestBlocksPoint(d.x,d.y,radius))"));
  run(`prepareLandingTest(1,0);floor.tiles[tileAt(440,408)]=0;
    floor.chests=[{x:440,y:392}];killForLoot(408,408,true,.99)`);
  assert.equal(run("floor.drops.length"),3);safe();
  assert(run("floor.drops.every(d=>clearPath({x:408,y:408},d,3)&&!chestBlocksPath({x:408,y:408},d,3))"));

  // Artificially remove the landing ring. A retry must keep the exact same rolls.
  run(`prepareLandingTest(1,0);floor.tiles.fill(0);floor.tiles[tileAt(408,408)]=1;
    killForLoot(408,408,true,.99);const held=floor.pendingDrops.map(d=>d.item);
    updateSimulation(50,.05);updateSimulation(100,.05)`);
  assert.equal(run("floor.drops.length"),0);
  assert.equal(run("floor.pendingDrops.length"),3);
  run("floor.tiles.fill(1);updateSimulation(150,.05);updateSimulation(200,.05)");
  assert.equal(run("floor.drops.length"),3);safe();
  assert(run("floor.drops.every((d,i)=>d.item===held[i]) && !floor.pendingDrops.length"));
  run("prepareLandingTest(1,0);launchGroundItem(stairTestItem,{x:160,y:160},100,0)");
  assert(run("floor.drops[0].x===169 && floor.drops[0].y===160"));
  run("Object.assign(player,{x:408,y:408});updateSimulation(750,.05)");
  assert(run("depth===stairStartDepth+1"),"stairs remain automatic");

  // Real landings, including the edge of the 5x5 walkable area.
  const result=run(`(()=>{
    let tested=0;
    for(let n=1;n<=50;n++){
      floor=generateFloor(3917+n,n);
      const s=floor.stairs,x=s.left+16,y=s.top+14;
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
        Object.assign(player,{x:x+dx*32,y:y+dy*32});
        for(const offset of [-32,-16,0,16,32]){
          floor.drops=[];
          const origin={x:x+dx*offset,y:y+dy*offset};
          for(const angle of [-1,0,1])launchGroundItem(stairTestItem,origin,0,Math.atan2(-dy,-dx)+angle,18);
          if(floor.drops.length!==3||!floor.drops.every(landingSafe))throw Error("floor "+n+" offset "+offset);
          tested+=3;
        }
      }
    }
    return tested;
  })()`);
  assert.equal(result,3000);
  for(let n=1;n<=50;n++){
    run(`depth=${n};floor=generateFloor(3917+depth,depth);floor.enemies=[];inventoryView.clearBag();
      player.x=floor.stairs.left-16;player.y=floor.stairs.top+14;player.xp=0;
      gameTime=0;clearPlayerOrder();updateCamera();
      killForLoot(floor.stairs.left+16,floor.stairs.top+14,true,.99)`);
    safe();collectAll(3);
  }
  console.log("PASS 150 pickups on generated maps,",cases,"boss pickup scenarios,",result,"landings on 50 floors, chest, wall, ordinary drop, full bag and auto descent");
}
main().catch(error=>{console.error(error);process.exitCode=1});
