const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { setup } = require("./harness.cjs");

// Presentation-only Canvas contact sheets. They sample the same approved art
// and the actual portrait canvas, but do not simulate browser layout or CSS.
function polygon(ink, points) {
  ink.beginPath();
  points.forEach(([x,y], index) => index ? ink.lineTo(x,y) : ink.moveTo(x,y));
  ink.closePath();
}

function portrait(ink, art, face, x, y, size) {
  const unit = size / 172;
  ink.save();
  ink.translate(x,y);
  polygon(ink, [[.06,0],[.94,0],[1,.06],[1,.94],[.94,1],[.06,1],[0,.94],[0,.06]].map(([a,b])=>[a*size,b*size]));
  ink.clip();
  ink.drawImage(art,1512,262,172,172,0,0,size,size);
  ink.drawImage(face,16*unit,15*unit,143*unit,146*unit);
  ink.restore();
}

function bar(ink, art, x, y, width, fraction, energy) {
  const unit = width/411, height = 80*unit;
  ink.save();
  ink.translate(x,y);
  polygon(ink, [[.08,0],[.92,0],[1,.5],[.92,1],[.08,1],[0,.5]].map(([a,b])=>[a*width,b*height]));
  ink.clip();
  ink.drawImage(art,1717,energy?353:264,411,80,0,0,width,height);
  const left=.127*width, top=.25*height, trackWidth=.753*width, trackHeight=.48*height;
  ink.translate(left,top);
  polygon(ink, [[.02,0],[.98,0],[1,.14],[1,.86],[.98,1],[.02,1],[0,.86],[0,.14]].map(([a,b])=>[a*trackWidth,b*trackHeight]));
  ink.clip();
  ink.fillStyle="#151514";ink.fillRect(0,0,trackWidth,trackHeight);
  const shade=ink.createLinearGradient(0,0,0,trackHeight);
  const colors=energy?["#f6dc8c","#d5a746","#9d722d"]:["#e36b48","#b72d25","#8b2424"];
  colors.forEach((color,index)=>shade.addColorStop(index/2,color));
  ink.fillStyle=shade;ink.fillRect(0,0,trackWidth*fraction,trackHeight);
  ink.restore();
}

async function main() {
  const root = path.resolve(__dirname,"..");
  const css = fs.readFileSync(path.join(root,"style.css"),"utf8");
  const desktop = fs.readFileSync(path.join(root,"inventory-desktop.css"),"utf8");
  const block = selector => css.slice(css.indexOf(selector+" {"),css.indexOf("}",css.indexOf(selector+" {")));
  const layer = selector => Number(block(selector).match(/z-index:\s*(\d+)/)[1]);
  assert(layer("#inventory") > layer("#player-hud"));
  assert(layer("#inventory") > layer("#minimap"));
  assert(layer("#inventory") > layer(".game-hud"));
  assert(!desktop.slice(0,desktop.indexOf("#inventory::before")).includes("z-index"),"Desktop layout inherits the corrected inventory layer");
  assert(block("#player-hud").includes("background: transparent"),"No common rectangular HUD background");

  const {run,elements,races,classes,calls,raster,loaded,inventory,window,document} = await setup();
  const face = elements.get("hud-portrait-canvas").surface;
  const snapshot = () => Buffer.from(face.getContext("2d").getImageData(0,0,152,152).data);
  const choose = (race,characterClass) => {
    races.forEach(option=>option.checked=option.value===race);
    classes.forEach(option=>option.checked=option.value===characterClass);
    run("updateCharacter()");
  };

  // A delayed character image must recover, even after switching back to a
  // previously cached character while the new image is still unavailable.
  // Block all instances of this asset, including private class-module images.
  // prepareCharacter's cached Image no longer owns every renderer's Image.
  run(`const hudDelayedAsset=additionalCharacterProfiles['ghost-guardian']?.sheet || 'assets/characters/ghost-guardian.webp';
    const hudOriginalComplete=Object.getOwnPropertyDescriptor(Image.prototype,'complete');
    let hudAssetPending=true;
    Object.defineProperty(Image.prototype,'complete',{configurable:true,get(){return this.assetPath===hudDelayedAsset&&hudAssetPending?false:hudOriginalComplete.get.call(this);}});`);
  const original = snapshot();
  choose("ghost","guardian");
  assert.equal(run("hudPortraitAppearance"),null);
  choose("human","adventurer");
  assert.deepEqual(snapshot(),original,"Returning to the cached character restores its face after a failed load");
  choose("ghost","guardian");run("hudAssetPending=false");
  run("drawHudPortrait()");
  assert.equal(run("hudPortraitAppearance"),"ghost-guardian");
  run("Object.defineProperty(Image.prototype,'complete',hudOriginalComplete)");

  const art=loaded.get("assets/hud-approved.png");
  const board=raster.createCanvas(classes.length*220,races.length*214),ink=board.getContext("2d");
  ink.fillStyle="#1b2422";ink.fillRect(0,0,board.width,board.height);
  const resourceBoard=raster.createCanvas(840,420),out=resourceBoard.getContext("2d");
  out.fillStyle="#1b2422";out.fillRect(0,0,840,420);
  const hashes = new Set();
  let index=0;
  run("const hudOriginalRandom=Math.random;Math.random=()=>{throw Error('Portrait rendering must not use RNG')}");
  for(const race of races.map(option=>option.value)) for(const characterClass of classes.map(option=>option.value)) {
    const before=calls.length;
    run("hudPortraitAppearance=null");choose(race,characterClass);
    const visual=run(`characterAppearance('${race}','${characterClass}')`);
    assert.equal(run("hudPortraitAppearance"),`${visual.race}-${visual.characterClass}`);
    assert(elements.get("hud-player-portrait").getAttribute("aria-label").includes("Raça"));
    const painted = calls.slice(before).filter(call => call.src.includes("characters/") || call.src.includes("human-"));
    const appearance=`${visual.race}-${visual.characterClass}`;
    const registeredSheet=run(`additionalCharacterProfiles[${JSON.stringify(appearance)}]?.sheet`);
    assert(painted.some(call=>registeredSheet ? call.src===registeredSheet : call.src.includes(`${appearance}.webp`)),`${appearance} draws its registered or legacy portrait sheet`);
    assert(!painted.some(call=>call.src.includes("assets/items/")),"A face portrait has no drawn weapon");
    const pixels=snapshot();hashes.add(require("node:crypto").createHash("sha256").update(pixels).digest("hex"));
    const drawCount=calls.length;run("drawHudPortrait();drawHudPortrait()");
    assert.equal(calls.length,drawCount,"A loaded portrait is cached across frames");
    assert.deepEqual(snapshot(),pixels);
    const x=(index%classes.length)*220+32,y=Math.floor(index/classes.length)*214+12;
    portrait(ink,art,face,x,y,156);
    ink.fillStyle="#f2d5a1";ink.font="14px Georgia";ink.textAlign="center";
    ink.fillText(`${race} / ${characterClass}`,x+78,y+179);
    if([0,5,15].includes(index)) {
      const row=[0,5,15].indexOf(index),fraction=[1,.5,0][row],size=120;
      portrait(out,art,face,24,row*140+10,size);
      bar(out,art,166,row*140+12,size*2.42,fraction,false);
      bar(out,art,166,row*140+76,size*2.42,fraction,true);
      out.fillStyle="#f2d5a1";out.font="17px Georgia";
      out.fillText(`${Math.round(fraction*100)}% — ${race}`,500,row*140+72);
    }
    index++;
  }
  run("Math.random=hudOriginalRandom");
  // Integration gives every one of the 100 race/class origins its own portrait.
  assert.equal(hashes.size,100,"Ten races x ten classes have independent portraits");

  // The layer correction must preserve a non-modal inventory and its controls.
  inventory.showModal = () => { throw Error("The inventory must stay non-modal"); };
  inventory.close();window.dispatch("keydown",{code:"KeyI"});assert(inventory.open);
  window.dispatch("keydown",{code:"Escape"});assert(!inventory.open);
  window.dispatch("keydown",{code:"KeyI"});
  document.dispatch("pointerdown",{target:elements.get("room"),isPrimary:true,button:0});assert(!inventory.open);
  const beforeMove=run("JSON.stringify({x:player.x,y:player.y})");
  window.dispatch("keydown",{code:"KeyI"});
  const beforeTime=run("gameTime");
  run("floor.enemies=[];frame(1000);frame(1050)");assert(inventory.open);
  assert(run("gameTime") > beforeTime,"The simulation continues with the inventory open");
  assert.equal(run("JSON.stringify({x:player.x,y:player.y})"),beforeMove);

  const evidence=execFileSync("git",["rev-parse","--git-path","codex-evidence/hud-retrato-camadas-20261128"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  fs.writeFileSync(path.join(evidence,`retratos-${hashes.size}.png`),board.toBuffer("image/png"));
  fs.writeFileSync(path.join(evidence,"hud-aplicado.png"),resourceBoard.toBuffer("image/png"));
  console.log(JSON.stringify({result:"passed",portraits:hashes.size,
    cases:"Inventory CSS layers above both corner HUDs; all actual character portraits; cached draws; late-image retry and switching; no RNG; I/Esc/outside click; non-modal simulation",
    evidence,limitation:"Canvas contact sheets and simulated DOM/events; native browser layout and hit testing remain unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
