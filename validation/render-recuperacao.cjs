"use strict";
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const {setup} = require("./harness.cjs");
function digest(context) {
  const width=Math.min(128,context.canvas.width), height=Math.min(128,context.canvas.height);
  const left=Math.floor((context.canvas.width-width)/2), top=Math.floor((context.canvas.height-height)/2);
  return crypto.createHash("sha256").update(context.getImageData(left,top,width,height).data).digest("hex");
}

async function main() {
  const h = await setup();
  const {run, elements, inventory, races, classes} = h;
  inventory.close();
  races.forEach(race=>race.checked=race.value==="goblin");
  classes.forEach(job=>job.checked=job.value==="guardian");
  run("updateCharacter(); startRun(); floor.tiles.fill(1); floor.chests=[]; floor.enemies=[]; player.x=160; player.y=160; updateCamera()");
  const canvas=elements.get("room"), context=canvas.getContext("2d");
  let terrain;
  const draw=context.drawImage.bind(context);
  context.drawImage=function(source,...args) {
    if(source.tagName==="canvas"&&source.width===3584&&source.height===3584) terrain=source;
    return draw(source,...args);
  };
  run("frame(0)");
  assert(terrain,"The real terrain cache was drawn");
  const terrainBefore=digest(terrain.getContext("2d"));

  // A missing terrain blit must not preserve a previous frame's pixels or state.
  run("globalThis.completeDrawRoom=drawRoom; drawRoom=()=>{}; floor.enemies=[]; floor.drops=[]");
  context.resetTransform();context.globalAlpha=1;context.globalCompositeOperation="source-over";
  context.fillStyle="#ff00ff";context.fillRect(0,0,canvas.width,canvas.height);
  context.setTransform(2,0,0,2,37,49);
  context.globalAlpha=.25;context.globalCompositeOperation="lighter";
  context.filter="blur(2px)";context.shadowBlur=10;context.shadowOffsetX=9;context.shadowOffsetY=8;
  run("frame(16)");
  assert.deepEqual(Array.from(context.getImageData(5,5,1,1).data),[19,27,29,255],"Previous-frame trails must be removed even without the terrain draw");
  assert.equal(context.globalAlpha,1);
  assert.equal(context.globalCompositeOperation,"source-over");
  assert.equal(context.filter,"none");
  assert.equal(context.shadowBlur,0);
  assert.equal(context.shadowOffsetX,0);
  assert.equal(context.shadowOffsetY,0);
  run("drawRoom=completeDrawRoom");

  // Simulate a restored offscreen cache whose backing pixels were discarded.
  const cacheContext=terrain.getContext("2d");
  cacheContext.resetTransform();cacheContext.clearRect(0,0,terrain.width,terrain.height);
  assert.notEqual(digest(cacheContext),terrainBefore);
  terrain.dispatch("contextrestored");
  run("frame(32)");
  assert.equal(digest(terrain.getContext("2d")),terrainBefore,"Rebuild restored terrain with the same map and appearance");

  for(const surface of [run("hudPortraitSource"),elements.get("hud-portrait-canvas")]) {
    const ink=surface.getContext("2d");
    const before=digest(ink);
    ink.resetTransform();ink.clearRect(0,0,surface.width,surface.height);
    assert.notEqual(digest(ink),before);
    surface.dispatch("contextrestored");
    assert.equal(run("hudPortraitAppearance"),null);
    run("drawHudPortrait()");
    assert.equal(digest(surface.getContext("2d")),before,"Repaint restored portrait surface");
  }
  canvas.dispatch("contextrestored");
  assert.equal(run("hudPortraitAppearance"),null);
  run("frame(48)");
  assert.equal(digest(terrain.getContext("2d")),terrainBefore);
  assert.equal(run("hudPortraitAppearance"),"goblin-guardian");

  // Real ability casting and movement through both Ice versions, including shatter.
  h.equipAbility("ice");inventory.close();
  let drawnFrames=0;
  for(const power of [49,50]) {
    run(`player.power=${power}; player.health=player.maxHealth=10000; player.energy=player.maxEnergy=10000;
      player.x=160; player.y=160; gameTime=0; previous=null; clearPlayerOrder(); clearSwings();
      abilities.reset(); abilities.syncEquipment(); abilities.assign(4,'ice');
      floor.enemies=[{...enemySpawn,type:'skeleton',family:'undead',x:190,y:160,
        health:10000,maxHealth:10000,armor:0,state:'recovery',remaining:1000}];
      abilities.activate(4); abilities.confirm({x:190,y:160})`);
    assert.equal(run("floor.enemies[0].prison.evolved"),power>=50);
    h.clickWorld(240,160);
    for(let frame=0;frame<=16;frame++) {
      run(`frame(${frame*250})`);
      assert.equal(context.globalCompositeOperation,"source-over");
      assert.equal(context.globalAlpha,1);
      assert.equal(context.filter,"none");
      const transform=context.getTransform();
      assert.equal(transform.a,run("pixelsPerUnit"));
      assert.equal(transform.d,run("pixelsPerUnit"));
      drawnFrames++;
    }
    assert(run("player.x>160"),"Movement continues after casting Ice");
    assert.equal(run("floor.enemies[0].prison"),null);
  }
  console.log(JSON.stringify({result:"passed",drawnFrames,iceVersions:2,trailCleanup:true,
    restoredSurfaces:["terrain","main canvas","portrait source","portrait HUD"],
    limitation:"Simulated contextrestored events with real Canvas. The user's intermittent native-browser trigger remains unconfirmed."}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
