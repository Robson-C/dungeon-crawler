"use strict";
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {setup,historicalShortSword}=require('./harness.cjs');
const {canvasFor,poseDigest}=require('./integracao-frentes-20261204.cjs');
const root=path.resolve(__dirname,'..'),target=path.join(__dirname,'fixtures/human-personalidade-preservacao.json');
async function main(){
 if(fs.existsSync(target))throw Error('Never overwrite the pre-production fixture');
 const h=await setup(),ctx=canvasFor(h.raster),art=h.run('gameplayArt'),historical=await historicalShortSword(),current=h.run('gameItems.shortSword'),origins=[];
 for(const race of h.races)for(const job of h.classes){
  if(race.value==='human'&&job.value!=='adventurer')continue;
  origins.push({race:race.value,job:job.value,sha256:poseDigest(art,ctx,race.value,job.value,historical),currentWeaponSha256:poseDigest(art,ctx,race.value,job.value,current)});
 }
 if(origins.length!==91)throw Error('Expected 91 protected origins');
 const files=['gameplay-art.js','index.html','game.js','character-rules.js','items.js','abilities.js','inventory.js','titles.js','catalog.js','style.css'];
 const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,f))).digest('hex');
 fs.writeFileSync(target,JSON.stringify({task:'P-PERSONALIDADE-RACAS-20261206',capturedBefore:'First Human personality runtime change',base:'Validated P-INTEGRACAO-FRENTE2-20261206: own Robot/Snowman/Ghost plus Principal Demon/Vampire/Anomaly',origins,files:Object.fromEntries(files.map(f=>[f,hash(f)])),nativeBrowser:false},null,2)+'\n');
 console.log(JSON.stringify({captured:91,poses:13104,weapons:['historical','current'],runtimeChanged:false,output:target}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
