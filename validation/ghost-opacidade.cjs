"use strict";
const assert=require('assert/strict'),fs=require('fs'),path=require('path'),{setup}=require('./harness.cjs');
async function main(){
 const h=await setup(),art=h.run('gameplayArt'),ctx=h.elements.get('room').getContext('2d'),native=ctx.drawImage,body=[],weapon=[];
 const manifest=require('../assets/characters/runtime-50/manifest.json');
 let expected;
 ctx.drawImage=function(image,...args){const src=image.assetPath||image.src||'';if(src===expected)body.push({src,alpha:this.globalAlpha});else if(src===h.run('gameItems.shortSword.weaponSprite'))weapon.push(this.globalAlpha);return native.call(this,image,...args);};
 const jobs=['adventurer','guardian','elementalist','alchemist','berserker','healer','blacksmith','scholar','monk','accumulator'];let samples=0;
 for(const job of jobs){
  const id='ghost-'+job;
  await h.run(`characterResolution.activate(${JSON.stringify(id)},url=>url)`);
  expected=manifest.sources[manifest.characters[id].main].file;
  for(const caller of [1,.5])for(const flashing of [false,true]){
  body.length=0;weapon.length=0;ctx.globalAlpha=caller;const actualCaller=ctx.globalAlpha;
  assert(art.character(ctx,80,140,'ghost',job,0,false,0,flashing,null,h.run('gameItems.shortSword')));
  // Host Canvas stores alpha on an8bit scale, including each multiply.
  assert(body.length>=1);for(const draw of body)assert(Math.abs(draw.alpha-actualCaller*.7*(flashing?.45:1))<=2/255,JSON.stringify(draw));
  assert.equal(ctx.globalAlpha,actualCaller,'Caller/decoy alpha restored');assert(weapon.length===1);samples++;
  }
 }
 ctx.globalAlpha=1;const css=fs.readFileSync(path.join(__dirname,'../style.css'),'utf8');assert(/#preview\[data-appearance\^="ghost-"\]\s*\{\s*opacity:\s*\.7;/.test(css));
 const result={result:'passed',samples,classes:10,normalOpacity:.7,decoyOpacity:.35,flashingMultipliesCaller:true,selection:'CSS selector inspected; no native browser claimed'};
 fs.writeFileSync(path.join(__dirname,'../previews/races/ghost-dez-20261205/opacidade.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
