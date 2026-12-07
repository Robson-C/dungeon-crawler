"use strict";
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict'),cp=require('child_process'),crypto=require('crypto');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),data=JSON.parse(read('assets/characters/runtime-50/manifest.json'));
const html=read('index.html'),art=read('gameplay-art.js'),files=[...html.matchAll(/src="([^"]*characters\/[^\"]*renderer.js)"/g)].map(m=>m[1]),factories=new Map();
for(const file of files)for(const m of read(file).matchAll(/function (create\w+Art)\(/g))factories.set(m[1],file);
const active=[...art.slice(art.indexOf('const additionalArt ='),art.indexOf('const terrainThemes =')).matchAll(/"([a-z-]+)": typeof (create\w+Art)/g)];
let calls=0,staticPixels=0;const requests=new Set();
async function main(){
 assert.equal(Object.keys(data.characters).length,100);assert.equal(Object.keys(data.sources).length,200);
 for(const [source,e]of Object.entries(data.sources)){
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,source))).digest('hex'),e.sourceHash);
  const m=await sharp(path.join(root,e.file)).metadata();assert.equal(m.width,e.width/2);assert.equal(m.height,e.height/2);
 }
 for(const [id,c]of Object.entries(data.characters)){
  for(const [key,index]of Object.entries(c.frames)){const [col,row]=key.split(',').map(Number);
   const a=await sharp(path.join(root,c.main)).extract({left:col*320,top:row*288,width:320,height:288}).raw().toBuffer();
   const b=await sharp(path.join(root,c.static)).extract({left:index*320,top:0,width:320,height:288}).raw().toBuffer();
   // WebP may alter RGB where alpha is zero; all visible channels and alpha must match.
   for(let i=0;i<a.length;i+=4){assert.equal(a[i+3],b[i+3]);if(a[i+3])for(let k=0;k<3;k++)assert.equal(a[i+k],b[i+k]);}staticPixels++;
  }
 }
 for(const [_,id,func]of active){
  const file=factories.get(func),registration=file.replace('renderer.js','registration.js');
  const dimensions=new Map(Object.entries(data.sources).map(([s,e])=>[e.file,[e.width/2,e.height/2]]));
  for(const c of Object.values(data.characters))dimensions.set(c.static,[640,288]);
  let baselineMode=false;
  class Image{set src(p){this.assetPath=p;if(!baselineMode)requests.add(p);[this.naturalWidth,this.naturalHeight]=dimensions.get(p)||[256,160];this.complete=true;}}
  const sandbox={Image,console},ctx=vm.createContext(sandbox),run=s=>vm.runInContext(s,ctx);
  for(const f of ['items.js','character-resolution-data.js','character-resolution.js',registration,file])run(read(f));
  const positions=[],base={characterView(direction){const n=((Math.round(direction/(Math.PI/4))%8)+8)%8;return {row:[0,3,1,3,0,4,2,4][n],facing:n>=3&&n<=5?-1:1};},equippedWeapon(...args){positions.push(args.slice(2));return true;}};
  sandbox.base=base;const current=run(func+'(base)');
  let original=cp.execFileSync('git',['show','2fd9537:'+file],{cwd:root,encoding:'utf8'}).replace('function '+func+'(', 'function Baseline(');
  baselineMode=true; const old=run(original+'\nBaseline(base)'); baselineMode=false;
  const ink=new Proxy({globalAlpha:1,createRadialGradient(){return {addColorStop(){}};},drawImage(image,...a){if(a.length===8){assert(a[0]>=0&&a[1]>=0);assert(a[0]+a[2]<=image.naturalWidth+.01);assert(a[1]+a[3]<=image.naturalHeight+.01);}calls++;}}, {get(t,p){return p in t?t[p]:()=>{};}});
  // Baseline source has full dimensions; compare weapon geometry, never reduced pixel equality.
  const oldInk=new Proxy({globalAlpha:1,createRadialGradient(){return {addColorStop(){}};}},{get(t,p){return p in t?t[p]:()=>{};}});
  const poses=[{moving:false,stride:0},...[0,4.5,9,13.5,18,22.5,27,31.5].map(stride=>({moving:true,stride})),...[.1,.5,.9].map(sweep=>({moving:false,stride:0,blade:{phase:.5,sweep}})),{moving:false,stride:0,blade:{phase:.9,sweep:1}}];
  const weapons=Array.from(run('Object.values(gameItems).filter(x=>x.category==="weapon")'));assert.equal(weapons.length,25);
  for(let w=0;w<25;w++)for(let d=0;d<8;d++)for(const p of poses){const item=weapons[w];positions.length=0;current.draw(ink,0,0,d*Math.PI/4,p.moving,p.stride,false,p.blade||null,item);const a=JSON.stringify(positions);positions.length=0;old.draw(oldInk,0,0,d*Math.PI/4,p.moving,p.stride,false,p.blade||null,item);assert.equal(JSON.stringify(positions),a,id);}
  for(const [angle,moving]of [[0,false],[Math.PI/4,true]])assert(run('characterResolution').high(ink,()=>current.draw(ink,0,0,angle,moving,0,false,null,{id:0}))!==false);
 }

 // The 100th combination uses the legacy shared renderer, not an imported module.
 {
 const dims=new Map(Object.entries(data.sources).flatMap(([source,e])=>[[source,[e.width,e.height]],[e.file,[e.width/2,e.height/2]]]));
 for(const c of Object.values(data.characters))dims.set(c.static,[640,288]);
 class Image{set src(p){this.assetPath=p;[this.naturalWidth,this.naturalHeight]=dims.get(p)||[256,160];this.complete=true;}}
 const ctx=vm.createContext({Image,console});const run=s=>vm.runInContext(s,ctx);
 for(const f of ['items.js','character-resolution-data.js','character-resolution.js','gameplay-art.js'])run(read(f));
 const current=run('createGameplayArt()');
 const baselineCode=cp.execFileSync('git',['show','2fd9537:gameplay-art.js'],{cwd:root,encoding:'utf8'}).replace('const additionalCharacterProfiles =','const baselineProfiles =').replaceAll('additionalCharacterProfiles','baselineProfiles').replace('function characterAppearance(', 'function baselineAppearance(').replaceAll('characterAppearance(','baselineAppearance(').replace('function createGameplayArt(', 'function baselineArt(');
 const old=vm.runInNewContext(read('items.js')+'\n'+baselineCode+'\nbaselineArt()',{Image,console});
 const ink=new Proxy({globalAlpha:1,createRadialGradient(){return {addColorStop(){}};}},{get(t,p){return p in t?t[p]:()=>{};}});

 for(let d=0;d<8;d++)for(let stride=0;stride<36;stride+=4.5)for(const blade of [null,{phase:.5,sweep:.1},{phase:.5,sweep:.5},{phase:.5,sweep:.9},{phase:.9,sweep:1}]){
 assert(current.character(ink,0,0,'human','adventurer',d*Math.PI/4,true,stride,false,blade,null));
 assert(old.character(ink,0,0,'human','adventurer',d*Math.PI/4,true,stride,false,blade,null));
 }
 assert(run('characterResolution').high(ink,()=>current.character(ink,0,0,'human','adventurer',0,false,0,false,null,null)));
 }
 for(const p of requests)assert(p.includes('/runtime-50/'),p);
 console.log(JSON.stringify({passed:true,modules:active.length,geometryCases:active.length*25*8*13,sourceBoundsCalls:calls,staticFramesPixelExact:staticPixels,sourcesPreserved:200,requests:requests.size,nativeBrowser:false},null,2));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
