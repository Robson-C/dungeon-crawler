"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");
const root=path.resolve(__dirname,".."),fixturePath=path.join(__dirname,"fixtures/integracao-frentes-20261204.json");
const states=[{moving:false,stride:0,blade:null},...[0,9,18,27].map(stride=>({moving:true,stride,blade:null})),
  ...[.1,.5,.9].map(sweep=>({moving:false,stride:0,blade:{phase:.5,sweep}})),{moving:false,stride:0,blade:{phase:.9,sweep:1}}];
function changedVisual(race,job){
  return ["human","robot","anomaly","snowman"].includes(race)&&["blacksmith","scholar","monk","accumulator"].includes(job)
    ||race==="goblin"&&["adventurer","scholar","monk","accumulator"].includes(job);
}
function canvasFor(raster){
  const ctx=raster.createCanvas(160,160).getContext("2d"),draw=ctx.drawImage;
  ctx.drawImage=function(img,...args){return draw.call(this,img.surface||img,...args);};return ctx;
}
function poseDigest(art,ctx,race,job,item){
  const hash=crypto.createHash("sha256");
  for(let dir=0;dir<8;dir++)for(const s of states){
    ctx.resetTransform();ctx.clearRect(0,0,160,160);ctx.setTransform(4,0,0,4,80,140);
    assert(art.character(ctx,0,0,race,job,dir*Math.PI/4,s.moving,s.stride,false,s.blade,item),race+"/"+job+" drawable");
    hash.update(ctx.getImageData(0,0,160,160).data);
  }
  return hash.digest("hex");
}
async function main(){
  const {run,raster,races,classes,elements,calls,inventory}=await setup();
  const fixture=JSON.parse(fs.readFileSync(fixturePath,"utf8")),art=run("gameplayArt"),item=run("gameItems.shortSword"),ctx=canvasFor(raster);
  assert.equal(fixture.origins.length,80);let preserved=0;
  // Goblin Guardian and Elementalist were deliberately replaced in later sprite tasks.
  for(const entry of fixture.origins.filter(entry=>entry.race!=="goblin"||!["guardian","elementalist","alchemist","berserker","healer","blacksmith","scholar","monk","accumulator"].includes(entry.job))){
    assert(!changedVisual(entry.race,entry.job));
    assert.equal(poseDigest(art,ctx,entry.race,entry.job,item),entry.sha256,entry.race+"/"+entry.job+" visually preserved");preserved++;
  }
  // All selectors use real IDs/stats; only the appearance fallback changes.
  let combinations=0;
  for(const race of races)for(const job of classes){
    races.forEach(x=>x.checked=x===race);classes.forEach(x=>x.checked=x===job);run("updateCharacter()");
    const visualRace=["robot","anomaly","snowman"].includes(race.value)?"human":race.value;
    const visualJob=visualRace!=="human"&&["scholar","monk","accumulator"].includes(job.value)?"adventurer":job.value;
    assert.equal(elements.get("preview").dataset.appearance,visualRace+"-"+visualJob);
    assert.equal(run("characterSelection().race.value"),race.value);
    combinations++;
  }
  const incoming=[
    ["human","blacksmith","blacksmith-master/human-blacksmith.webp"],
    ["human","scholar","scholar-librarian/human-scholar.webp"],
    ["human","monk","monk-ascetic/human-monk.webp"],
    ["human","accumulator","accumulator-runestones/human-accumulator.webp"],
    ["goblin","adventurer","goblin-explorer/goblin-adventurer.webp"]
  ];
  let consumers=0;
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/integracao-frentes-20261204"],{cwd:root,encoding:"utf8"}).trim();fs.mkdirSync(evidence,{recursive:true});
  const sheet=raster.createCanvas(1200,470),ink=sheet.getContext("2d"),native=ink.drawImage;ink.drawImage=function(img,...args){return native.call(this,img.surface||img,...args);};
  ink.fillStyle="#172727";ink.fillRect(0,0,1200,470);
  for(const [i,[race,job,asset]]of incoming.entries()){
    races.forEach(x=>x.checked=x.value===race);classes.forEach(x=>x.checked=x.value===job);calls.length=0;run("updateCharacter()");
    assert.equal(run("hudPortraitSource.width"),320);assert(calls.some(x=>x.src==="assets/characters/"+asset),"portrait consumes imported atlas");
    run("startRun();game.hidden=false;player.moving=true;stride=9;clearSwings()");calls.length=0;run("drawPlayerPose(gameTime)");assert(calls.some(x=>x.src.startsWith("assets/characters/"+asset.split("/")[0]+"/")),"world consumes imported atlas");
    calls.length=0;inventory.show();run("drawInventoryFigure()");inventory.close();assert(calls.some(x=>x.src==="assets/characters/"+asset),"inventory consumes imported atlas");
    ink.fillStyle="#f2d6a2";ink.font="bold 18px Georgia";ink.fillText(race+" / "+job,i*240+12,28);
    ink.drawImage(elements.get("hud-portrait-canvas").surface,i*240+12,45,152,152);
    ink.save();ink.translate(i*240+120,400);ink.scale(6,6);art.character(ink,0,0,race,job,0,true,9,false,null,item);ink.restore();consumers+=3;
  }
  fs.writeFileSync(path.join(evidence,"personagens-integrados.png"),sheet.toBuffer("image/png"));
  assert.equal(run("abilityCatalog.length"),15);assert.equal(run("raceDefinitions.robot.name"),"Robô");assert.equal(run("classDefinitions.monk.name"),"Monge");
  const result={result:"passed",combinations,preservedAppearances:preserved,preservedPoses:preserved*72,newArtConsumers:consumers,skills:15,limitation:"Canvas/DOM simulated, no native browser or full-run balance proof"};
  fs.writeFileSync(path.join(evidence,"integracao-atual-result.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
module.exports={changedVisual,canvasFor,poseDigest};
if(require.main===module)main().catch(error=>{console.error(error);process.exitCode=1;});
