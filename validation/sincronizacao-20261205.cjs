"use strict";
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {setup}=require('./harness.cjs'),{canvasFor,poseDigest}=require('./integracao-frentes-20261204.cjs');
async function main(){
  const h=await setup(),{run,raster,races,classes,calls,elements,inventory}=h,art=run('gameplayArt');
  const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/sincronizacao-20261205-corpos.json')));
  assert.equal(fixture.length,100);const bodyCtx=canvasFor(raster),ctx=elements.get("room").getContext("2d");
  for(const e of fixture)assert.equal(poseDigest(art,bodyCtx,e.race,e.job,null),e.sha256,e.race+'/'+e.job+' body preserved');
  const weapons=run('itemCatalog.filter(i=>i.category==="weapon")');assert.equal(weapons.length,25);
  let draws=0,consumers=0;const coverage=new Set();
  for(const race of races)for(const job of classes){
    races.forEach(r=>r.checked=r===race);classes.forEach(c=>c.checked=c===job);run('updateCharacter()');
    assert.equal(run('characterSelection().race.value'),race.value);assert.equal(run('characterSelection().characterClass.value'),job.value);
    run('startRun();floor.enemies=[];floor.tiles.fill(1);player.x=160;player.y=160;updateCamera()');
    calls.length=0;run('drawPlayerPose(gameTime);drawHudPortrait()');inventory.show();run('drawInventoryFigure()');inventory.close();consumers+=3;
    for(const weapon of weapons)for(let d=0;d<8;d++)for(const state of [
      {moving:false,stride:0,blade:null},
      {moving:true,stride:18,blade:null},
      {moving:false,stride:0,blade:{phase:.5,sweep:.5}}
    ]){
      calls.length=0;ctx.resetTransform();ctx.clearRect(0,0,160,160);
      assert(art.character(ctx,80,140,race.value,job.value,d*Math.PI/4,state.moving,state.stride,false,state.blade,weapon));
      const drawn=calls.filter(c=>c.src===weapon.weaponSprite);assert.equal(drawn.length,1,race.value+'/'+job.value+'/'+weapon.id);
      if(draws%600===0){const pixels=ctx.getImageData(0,0,160,160).data;let visible=false;for(let i=3;i<pixels.length;i+=4)if(pixels[i]){visible=true;break;}assert(visible);}
      assert.equal(ctx.getTransform().a,1);assert.equal(ctx.globalAlpha,1);coverage.add(weapon.id);draws++;
    }
    console.log("covered",race.value,job.value,draws);
  }
  assert.equal(draws,60000);assert.equal(coverage.size,25);
  const result={passed:true,origins:100,preservedBodyPoses:7200,weapons:25,draws,consumers,nativeBrowser:false};
  const out=path.join(__dirname,'../docs/integracoes/sincronizacao-20261205');fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'sprites-validacao.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
