const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { setup } = require("./harness.cjs");

async function main() {
  const {run,elements,races,classes,inventory,calls} = await setup();
  inventory.close();
  const prototype = Object.getPrototypeOf(elements.get("room").getContext("2d"));
  const readPixels = prototype.getImageData;
  let blockedReads = 0;
  let callbacks = 0;
  const images = [];
  const rejectPixels = () => {
    blockedReads++;
    const error = new Error("Pixel access denied for local-file canvas");
    error.name = "SecurityError";
    throw error;
  };
  try {
    // Simulate a local-file restriction in every Canvas, including offscreen
    // canvases. Start with the selected character still loading, then deliver
    // its image before the first scheduled game frame: no world click needed.
    for(const [race,characterClass] of [["goblin","guardian"],["draconic","adventurer"]]) {
      elements.get("back-menu").dispatch("click");
      elements.get("play").dispatch("click");run("settleCharacterRolls()");
      const image=run(`gameplayArt.prepareCharacter('${race}','${characterClass}')`);
      const surface=image.surface;images.push([image,surface]);image.surface=null;
      races.forEach(option=>option.checked=option.value===race);
      classes.forEach(option=>option.checked=option.value===characterClass);
      prototype.getImageData=rejectPixels;
      assert.doesNotThrow(()=>run("hudPortraitAppearance=null;updateCharacter()"));
      assert.equal(run("hudPortraitAppearance"),null,"A pending image leaves the portrait ready for a retry");
      run("globalThis.startupFrames=[];globalThis.requestAnimationFrame=callback=>{startupFrames.push(callback);return startupFrames.length}");
      const before=calls.length;
      assert.doesNotThrow(()=>elements.get("start").dispatch("click"));
      assert.equal(run("startupFrames.length"),1,"Jogar schedules the first frame");
      if(race==="goblin") image.surface=surface;
      assert.doesNotThrow(()=>run("startupFrames.shift()(0)"),"The first scheduled frame must paint without pixel access");
      callbacks++;
      assert.equal(run("startupFrames.length"),1,"The next frame must be scheduled, rather than leaving a blank screen");
      if(race==="draconic") {
        assert.equal(run("hudPortraitAppearance"),null,"A delayed portrait does not stop the room drawing");
        image.surface=surface;
      }
      assert.doesNotThrow(()=>run("startupFrames.shift()(16)"));callbacks++;
      assert.equal(run("startupFrames.length"),1);
      assert.equal(run("hudPortraitAppearance"),`${race}-${characterClass}`);
      assert(calls.slice(before).some(call=>call.src.includes("terrain-")),"The actual terrain renderer runs after clicking Jogar");
      assert(calls.slice(before).some(call=>call.src.includes(`characters/${race}-${characterClass}.webp`)),"The selected character art is drawn");
      assert.equal(elements.get("game").hidden,false);
      assert.equal(run("player.finished"),false);
      prototype.getImageData=readPixels;
    }
  } finally {
    prototype.getImageData=readPixels;
    images.forEach(([image,surface])=>image.surface=surface);
  }
  assert.equal(blockedReads,0,"Startup and portrait rendering must not attempt any pixel readback");
  const room=elements.get("room").surface;
  const pixels=room.getContext("2d").getImageData(0,0,room.width,room.height).data;
  const colors=new Set();
  for(let y=0;y<room.height;y+=16)for(let x=0;x<room.width;x+=16) {
    const offset=(y*room.width+x)*4;
    if(pixels[offset+3]) colors.add(pixels.subarray(offset,offset+3).join(","));
  }
  assert(colors.size>500,"The room contains painted terrain rather than a blank Canvas");
  const root=path.resolve(__dirname,"..");
  const evidence=execFileSync("git",["rev-parse","--git-path","codex-evidence/inicio-sem-leitura-pixels-20261128"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  fs.writeFileSync(path.join(evidence,"primeiros-quadros.png"),room.toBuffer("image/png"));
  console.log(JSON.stringify({result:"passed",callbacks,blockedReads,paintedColors:colors.size,
    cases:"Jogar/first animation frame; local-file Canvas readback blocked globally; image before first frame and delayed until second; actual terrain and character; animation continues without world clicks",
    evidence,limitation:"Simulated origin restriction and DOM/events with real local Canvas; native browser remains unavailable"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
