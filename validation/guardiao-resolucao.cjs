"use strict";
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict'),cp=require('child_process');
const raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),dir='assets/characters/human-guardian/',controller=()=>vm.runInContext('humanGuardianResolutionTest',ctx);
const loaded=new Map(),requests=[],waiting=[];let delay=false,fail=false;
class Image {
 set src(file){this.assetPath=file;requests.push(file);if(delay){waiting.push(this);return;}if(fail){queueMicrotask(()=>this.onerror?.());return;}this.surface=loaded.get(file);if(this.surface)queueMicrotask(()=>this.onload?.());}
 get complete(){return !!this.surface;} get naturalWidth(){return this.surface?.width||0;}
}
class Element {
 constructor(tag){this.tagName=tag;this.children=[];this.events={};this.attrs={};this.hidden=false;}
 append(...els){this.children.push(...els);} setAttribute(k,v){this.attrs[k]=v;}
 addEventListener(n,f){(this.events[n]??=[]).push(f);}
 dispatch(n,extra={}){const e={preventDefault(){this.prevented=true;},stopPropagation(){this.stopped=true;},...extra};for(const f of this.events[n]||[])f(e);return e;}
}
const document=new Element('document');document.body=new Element('body');document.createElement=t=>new Element(t);
const ctx=vm.createContext({Image,console,document,Promise});const run=s=>vm.runInContext(s,ctx);
const renderer=fs.readFileSync(path.join(root,dir,'renderer.js'),'utf8');
function canvas(){const c=raster.createCanvas(360,220),ink=c.getContext('2d'),original=ink.drawImage;ink.drawImage=function(img,...args){return original.call(this,img.surface||img,...args);};return {c,ink};}
async function main(){
 if(fs.readFileSync(path.join(root,'index.html'),'utf8').includes('character-resolution-data.js')) {
  console.log('F7 experiment promoted; running production coverage instead.');
  require('./character-resolution-production.cjs'); return;
 }

 for(const name of ['human-guardian.webp','guardian.webp','resolution-test/human-guardian-75.webp','resolution-test/guardian-75.webp','resolution-test/human-guardian-50.webp','resolution-test/guardian-50.webp'])loaded.set(dir+name,await raster.loadImage(path.join(root,dir,name)));
 for(const file of ['items.js',dir+'registration.js',dir+'renderer.js','gameplay-art.js'])run(fs.readFileSync(path.join(root,file),'utf8'));
 const weapons=Array.from(run('Object.values(gameItems).filter(x=>x.category==="weapon")'));assert.equal(weapons.length,25);
 for(const item of weapons)loaded.set(item.weaponSprite,await raster.loadImage(path.join(root,item.weaponSprite)));
 assert(!requests.some(p=>p.includes('/resolution-test/')),'Variants must not download before selection');
 const base=run('createGameplayArt()');ctx.base=base;const art=run('createHumanGuardianArt(base)');
 const positions=[],shared={characterView:base.characterView,equippedWeapon(...args){positions.push(args.slice(2));return true;}};ctx.shared=shared;
 const measured=run('createHumanGuardianArt(shared)'),sheet=canvas(),poseStates=[{moving:false,stride:0},...[0,4.5,9,13.5,18,22.5,27,31.5].map(stride=>({moving:true,stride})),...[.1,.5,.9].map(sweep=>({moving:false,stride:0,blade:{phase:.5,sweep}})),{moving:false,stride:0,blade:{phase:.9,sweep:1}}];
 let drawings=0;const baseline=[];
 for(const factor of [1,.75,.5]){
  assert(await controller().select(factor));positions.length=0;
  for(const item of weapons)for(let d=0;d<8;d++)for(const pose of poseStates){
   sheet.ink.resetTransform();sheet.ink.clearRect(0,0,360,220);sheet.ink.setTransform(6,0,0,6,180,190);
   assert(measured.character(sheet.ink,0,0,'human','guardian',d*Math.PI/4,pose.moving,pose.stride,false,pose.blade||null,item));drawings++;
  }
  if(factor===1)baseline.push(...positions);else assert.deepEqual(positions,baseline,'Weapon registration and destination stay identical at '+factor);
 }
 assert.equal(measured.character(sheet.ink,0,0,'goblin','guardian',0,false,0,false,null,weapons[0]),false);
 // Validate the actual renderer against an untouched original implementation.
 const gitdir=cp.execFileSync('git',['rev-parse','--git-dir'],{cwd:root,encoding:'utf8'}).trim(),before=cp.execFileSync('git',['show','2fd9537:'+dir+'renderer.js'],{cwd:root,encoding:'utf8'});
 const original=run(before.replace('function createHumanGuardianArt(', 'function createBaselineHumanGuardianArt(')+'\ncreateBaselineHumanGuardianArt(base)');
 await controller().select(1);let originals=0;
 for(let d=0;d<8;d++)for(const pose of poseStates){
  const a=canvas(),b=canvas();for(const x of [a,b])x.ink.setTransform(6,0,0,6,180,190);
  for(const [target,x]of [[art,a],[original,b]])target.draw(x.ink,0,0,d*Math.PI/4,pose.moving,pose.stride,false,pose.blade||null,weapons[0]);
  assert(Buffer.from(a.ink.getImageData(0,0,360,220).data).equals(Buffer.from(b.ink.getImageData(0,0,360,220).data)));originals++;
 }
 // Late responses must not override Original or a more recent selection.
 const fresh=vm.createContext({Image,Promise});vm.runInContext(renderer,fresh);const api=vm.runInContext('humanGuardianResolutionTest',fresh);
 delay=true;const pending=api.select(.75);assert.equal(api.factor,1);await api.select(1);
 for(const img of waiting.splice(0)){img.surface=loaded.get(img.assetPath);img.onload();}assert.equal(await pending,false);assert.equal(api.factor,1);delay=false;
 fail=true;await assert.rejects(api.select(.5));assert.equal(api.factor,1);fail=false;assert(await api.select(.5));await assert.rejects(api.select(.4));
 // Optional panel keyboard/button/error paths without a game state or pause API.
 run('let hudPortraitAppearance="cached";');run(fs.readFileSync(path.join(root,'guardian-resolution-test.js'),'utf8'));
 assert.equal(document.body.children.length,0);const key=document.dispatch('keydown',{code:'F7'});assert(key.prevented&&key.stopped);const panel=document.body.children[0];
 const controls=panel.children[2],message=panel.children[3];assert.equal(controls.children.length,3);
 controls.children[1].dispatch('click');await new Promise(resolve=>setImmediate(resolve));assert.equal(controller().factor,.75);assert.equal(run('hudPortraitAppearance'),null);assert(message.textContent.includes('75%'));
 assert(panel.dispatch('pointerdown').stopped);document.dispatch('keydown',{code:'F7'});assert(panel.hidden);document.dispatch('keydown',{code:'F7'});assert(!panel.hidden);
 controls.children[0].dispatch('click');await new Promise(resolve=>setImmediate(resolve));assert.equal(controller().factor,1);
 const evidence=path.join(gitdir,'codex-evidence/humano-guardiao-resolucao-20261207');fs.mkdirSync(evidence,{recursive:true});
 const compare=raster.createCanvas(1080,620),ink=compare.getContext('2d');ink.fillStyle='#18282d';ink.fillRect(0,0,1080,620);ink.fillStyle='#f7e6bd';ink.font='22px serif';
 for(const [col,factor]of [1,.75,.5].entries()){
  await controller().select(factor);ink.fillText(factor===1?'Original':factor*100+'%',col*360+110,32);
  for(const [row,pose]of [{d:0,moving:false,stride:0},{d:Math.PI/4,moving:true,stride:18},{d:0,moving:false,stride:0,blade:{phase:.5,sweep:.5}}].entries()){
   const cell=canvas();cell.ink.setTransform(6,0,0,6,180,180);art.draw(cell.ink,0,0,pose.d,pose.moving,pose.stride,false,pose.blade||null,weapons[0]);ink.drawImage(cell.c,col*360,40+row*180);
  }
 }
 fs.writeFileSync(path.join(evidence,'comparacao.png'),compare.toBuffer('image/png'));await controller().select(1);
 const result={passed:true,drawings,weaponRegistrations:baseline.length,originalPixelComparisons:originals,lazyVariantLoad:true,lateResponseAndErrorRetry:true,keyboardAndPanel:true,nativeBrowser:false,limitation:'Renderer Canvas, simulated DOM; not native playback or download benchmark'};
 fs.writeFileSync(path.join(evidence,'validation.json'),JSON.stringify(result,null,2));console.log(result);
}
main().catch(e=>{console.error(e);process.exitCode=1;});
