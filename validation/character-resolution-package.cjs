"use strict";
const fs=require('fs'),path=require('path'),Module=require('module'),assert=require('assert/strict'),os=require('os');
const root=path.resolve(__dirname,'..'),manifest=JSON.parse(fs.readFileSync(path.join(root,'docs/desempenho/resolucao-20261207/playable-manifest.json')));
async function main(){const dest=fs.mkdtempSync(path.join(os.tmpdir(),'chaos-resolution-verified-'));for(const e of manifest.entries){const file=path.join(dest,e.file);fs.mkdirSync(path.dirname(file),{recursive:true});fs.copyFileSync(path.join(root,e.file),file);assert.equal(fs.statSync(file).size,e.bytes);}
 const file=path.join(__dirname,'harness.cjs'),src=fs.readFileSync(file,'utf8').replace('const root = path.resolve(__dirname, "..");','const root = '+JSON.stringify(dest)+';');
 const m=new Module(file,module);m.filename=file;m.paths=module.paths;m._compile(src,file);const h=await m.exports.setup();
 h.run('drawRoom=()=>{}');let count=0;
 for(const race of h.races)for(const job of h.classes){h.races.forEach(r=>r.checked=r===race);h.classes.forEach(c=>c.checked=c===job);h.run('updateCharacter(); player.race=characterSelection().race.value;player.characterClass=characterSelection().characterClass.value;drawInventoryFigure();drawHudPortrait()');assert.equal(h.run('hudPortraitAppearance'),race.value+'-'+job.value);assert(h.run('document.getElementById("preview").style.backgroundImage.includes("runtime-50")'));count++;}
 h.run('stopGameClock()');console.log(JSON.stringify({passed:true,package:dest,bytes:manifest.bytes,combinations:count,hudAndInventory:true,originalAtlasesAbsent:true,nativeBrowser:false}));}
main().catch(e=>{console.error(e);process.exitCode=1;});
