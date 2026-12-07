// Anomaly replaced intentionally in P-ANOMALIA-DEZ-20261205; its current fixture preserves all other 90 origins. Historical fixture bytes remain unchanged.
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const {setup,historicalShortSword} = require("./harness.cjs");
const {canvasFor, poseDigest} = require("./integracao-frentes-20261204.cjs");
const sharp = require(require.resolve("sharp", {paths:[path.dirname(process.execPath)]}));
const root = path.resolve(__dirname, "..");
const directory = "assets/characters/goblin-scholar";
const digest = value => crypto.createHash("sha256").update(value).digest("hex");

async function main() {
  const {run, raster, races, classes, calls, elements, inventory} = await setup();
  const art = run("gameplayArt");
  const preservedContext = canvasFor(raster);
  const context = elements.get("room").getContext("2d");
  const fixture = JSON.parse(fs.readFileSync(path.join(__dirname, "fixtures/goblin-scholar-preservacao.json")));
  assert.equal(fixture.origins.length, 99);
  // Later Goblin replacements are covered by their own pre-change fixtures.
  const preserved=fixture.origins.filter(entry=>entry.race!=="anomaly"&&entry.race!=="vampire"&&entry.race!=="demon"&&entry.race!=="skeleton"&&entry.race!=="draconic"&&(entry.race!=="goblin"||!["monk","accumulator"].includes(entry.job)));
  for (const entry of preserved) {
    assert.equal(poseDigest(art, preservedContext, entry.race, entry.job,await historicalShortSword()), entry.sha256,
      entry.race + "/" + entry.job + " preserved");
  }

  const atlas = directory + "/goblin-scholar.webp";
  const lateral = directory + "/scholar.webp";
  const pixels = new Map();
  for (const [file, width, height] of [[atlas,2880,1440], [lateral,2560,288]]) {
    const metadata = await sharp(path.join(root,file)).metadata();
    assert.equal(metadata.width,width);
    assert.equal(metadata.height,height);
    assert(metadata.hasAlpha);
    pixels.set(file, {data:await sharp(path.join(root,file)).ensureAlpha().raw().toBuffer(),width});
  }
  for (let row = 0; row < 5; row++) {
    const signatures = new Set();
    for (let column = 1; column <= 4; column++) {
      signatures.add(digest(await sharp(path.join(root,atlas))
        .extract({left:column*320,top:row*288,width:320,height:288}).raw().toBuffer()));
    }
    assert.equal(signatures.size,4,"Four distinct running poses per view");
  }
  const lateralSignatures = new Set();
  for (let frame = 0; frame < 8; frame++) {
    lateralSignatures.add(digest(await sharp(path.join(root,lateral))
      .extract({left:frame*320,top:0,width:320,height:288}).raw().toBuffer()));
  }
  assert.equal(lateralSignatures.size,8);

  const weapons = run('itemCatalog.filter(item => item.category === "weapon")');
  assert.equal(weapons.length,25);
  const states = [{moving:false,stride:0,blade:null},
    ...[0,9,18,27].map(stride=>({moving:true,stride,blade:null})),
    ...[.1,.5,.9].map(sweep=>({moving:false,stride:0,blade:{phase:.5,sweep}})),
    {moving:false,stride:0,blade:{phase:.9,sweep:1}}];
  let poses = 0;
  const gripFailures = [];
  function draw(direction,state,item) {
    calls.length = 0;
    context.resetTransform();
    context.clearRect(0,0,160,160);
    assert(art.character(context,80,140,"goblin","scholar",direction*Math.PI/4,
      state.moving,state.stride,false,state.blade,item));
    const body = calls.find(call=>[atlas,lateral].includes(call.src)&&call.args[2]===320);
    assert(body,"New body atlas is used");
    const weapon = item && calls.find(call=>call.src===item.weaponSprite);
    if (item) {
      assert(weapon);
      assert.equal(calls.filter(call=>call.src===item.weaponSprite).length,1);
      const [sx,sy,sw,sh,dx,dy,dw,dh] = body.args;
      const x = Math.round(sx+((weapon.matrix[4]-body.matrix[4])/body.matrix[0]-dx)/dw*sw);
      const y = Math.round(sy+((weapon.matrix[5]-body.matrix[5])/body.matrix[3]-dy)/dh*sh);
      const sheet = pixels.get(body.src);
      const alpha = sheet.data[(y*sheet.width+x)*4+3] || 0;
      if (alpha < 96) gripFailures.push({direction,state,cell:[sx/320,sy/288],hand:[x-sx,y-sy],alpha});
    } else assert(!calls.some(call=>call.src?.startsWith("assets/items/")));
    assert.equal(context.getTransform().a,1);
    poses++;
  }
  for (const item of weapons) for (let direction=0;direction<8;direction++) {
    for (const state of states) draw(direction,state,item);
  }
  for (let frame=0;frame<8;frame++) for (const direction of [0,4]) {
    draw(direction,{moving:true,stride:frame*4.5,blade:null},weapons[0]);
  }
  for (let direction=0;direction<8;direction++) draw(direction,states[0],null);
  assert.equal(gripFailures.length,0,JSON.stringify([...new Map(gripFailures.map(f=>[JSON.stringify([f.cell,f.hand]),f])).values()]));

  races.forEach(option=>option.checked=option.value==="goblin");
  classes.forEach(option=>option.checked=option.value==="scholar");
  calls.length=0;
  run("updateCharacter()");
  assert.equal(elements.get("preview").dataset.appearance,"goblin-scholar");
  assert(elements.get("preview").style.backgroundImage.includes(atlas));
  assert(calls.some(call=>call.src===atlas));
  run("startRun(); floor.enemies=[]; floor.tiles.fill(1); player.x=160; player.y=160; updateCamera()");
  assert.equal(run("player.race"),"goblin");
  assert.equal(run("player.characterClass"),"scholar");
  assert.equal(run("characterAppearance('goblin','scholar').characterClass"),"scholar");
  assert.equal(run("abilities.inspect().slots.length"),6);
  assert.equal(run("player.strength"),9);
  assert.equal(run("player.stamina"),8);
  calls.length=0;
  inventory.show();
  run("drawInventoryFigure(); drawHudPortrait()");
  inventory.close();
  assert(calls.some(call=>call.src===atlas));
  const beforeAlpha=context.globalAlpha;
  context.save();context.globalAlpha=.5;
  assert(art.character(context,80,140,"goblin","scholar",0,false,0,false,null,weapons[0]));
  context.restore();assert.equal(context.globalAlpha,beforeAlpha);

  const out = path.join(root,"previews/races/goblin-scholar");
  const board = raster.createCanvas(1280,740), ink=board.getContext("2d"), native=ink.drawImage;
  ink.drawImage=function(image,...args){return native.call(this,image.surface||image,...args);};
  const frames=[];
  for (let frame=0;frame<16;frame++) {
    ink.resetTransform();ink.fillStyle="#17262c";ink.fillRect(0,0,1280,740);
    ink.fillStyle="#efce90";ink.textAlign="center";ink.font="bold 22px Georgia";
    ink.fillText("GOBLIN / ESTUDIOSO",640,32);
    for (let row=0;row<4;row++) for(let direction=0;direction<8;direction++) {
      ink.save();ink.translate(direction*160+80,row*172+188);ink.scale(5,5);
      const phase=(frame%8)/8;
      art.character(ink,0,0,"goblin","scholar",direction*Math.PI/4,row===1||row===3,
        frame*4.5,false,row>=2?{phase,sweep:Math.min(1,phase/.83)}:null,weapons[0]);
      ink.restore();
    }
    frames.push(board.toBuffer("image/png"));
  }
  fs.writeFileSync(path.join(out,"oito-direcoes.png"),frames[4]);
  await sharp(frames,{join:{animated:true}}).webp({quality:90,loop:0,delay:100})
    .toFile(path.join(out,"animacoes.webp"));
  const result={result:"passed",preservedOrigins:preserved.length,preservedPoses:preserved.length*72,poses,weapons:25,
    atlas:[2880,1440],cell:[320,288],lateralFrames:8,grips:true,
    consumers:["selection","world renderer","inventory","HUD","decoy shared renderer"],
    limitations:"Canvas and simulated DOM. Manual hand/pose review is required. No native browser playback or full-run balance validation."};
  fs.writeFileSync(path.join(out,"validation.json"),JSON.stringify(result,null,2));
  console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
