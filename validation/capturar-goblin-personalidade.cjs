"use strict";
const fs=require("fs"),path=require("path"),cp=require("child_process"),crypto=require("crypto");
const {setup,historicalShortSword}=require("./harness.cjs"),{canvasFor,poseDigest}=require("./integracao-frentes-20261204.cjs");
const root=path.resolve(__dirname,".."),target=path.join(__dirname,"fixtures/goblin-personalidade-preservacao.json");
async function main(){if(fs.existsSync(target))throw Error("Never overwrite pre-production fixture");const h=await setup(),ctx=canvasFor(h.raster),art=h.run("gameplayArt"),origins=[],current=h.run("gameItems.shortSword"),historical=await historicalShortSword();
for(const race of h.races)for(const job of h.classes)if(race.value!=="goblin"||job.value==="adventurer")origins.push({race:race.value,job:job.value,sha256:poseDigest(art,ctx,race.value,job.value,historical),currentWeaponSha256:poseDigest(art,ctx,race.value,job.value,current)});
const files=["gameplay-art.js","index.html","game.js","character-rules.js","items.js","abilities.js","inventory.js","titles.js","catalog.js","style.css"],hash=f=>crypto.createHash("sha256").update(fs.readFileSync(path.join(root,f))).digest("hex");
fs.writeFileSync(target,JSON.stringify({capturedBefore:"F2-GOBLIN-PERSONALIDADE-20261206 first runtime change",base:"P-SINCRONIZACAO-20261205 effective state plus completed Snowman and approved Ghost preview",origins,currentWeapon:"Actual updated short-sword; old sword used separately only to preserve historical fixture comparability",files:Object.fromEntries(files.map(f=>[f,hash(f)]))},null,2)+"\n");console.log(JSON.stringify({captured:origins.length,bothWeapons:true,output:target}));}
main().catch(e=>{console.error(e);process.exitCode=1;});
