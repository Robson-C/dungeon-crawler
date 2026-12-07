"use strict";
// Run once per checkout before integration. Never overwrites historical fixtures.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,".."),task="P-INTEGRACAO-GOBLIN-MONITOR-20261206";
async function main(){
  const [side,out]=process.argv.slice(2);assert(["primary","source"].includes(side));assert(out);
  assert(!fs.existsSync(out),"Capture already exists; do not recapture a changed reference");
  const checkout=side==="primary"?root:"C:/Users/Robson/.codex/worktrees/65a2/Hack Slash";
  const {setup,historicalShortSword}=require(path.join(checkout,"validation/harness.cjs"));
  const {canvasFor,poseDigest}=require(path.join(checkout,"validation/integracao-frentes-20261204.cjs"));
  const h=await setup(),ctx=canvasFor(h.raster),art=h.run("gameplayArt");
  const items={body:null,current:h.run("gameItems.shortSword"),historical:await historicalShortSword()},origins=[];
  for(const race of h.races)for(const job of h.classes){
    const incoming=race.value==="goblin"&&job.value!=="adventurer";
    if((side==="source")!==incoming)continue;
    const entry={race:race.value,job:job.value,source:side};
    for(const [mode,item]of Object.entries(items))entry[mode]=poseDigest(art,ctx,entry.race,entry.job,item);
    origins.push(entry);
  }
  assert.equal(origins.length,side==="primary"?91:9);
  fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,JSON.stringify({task,checkout,side,posesPerMode:72,origins},null,2)+"\n");
  console.log(JSON.stringify({side,origins:origins.length,poses:origins.length*216,output:out}));
  if(h.run("typeof stopGameClock" )==="function")h.run("stopGameClock()");
}
main().catch(e=>{console.error(e);process.exitCode=1;});
