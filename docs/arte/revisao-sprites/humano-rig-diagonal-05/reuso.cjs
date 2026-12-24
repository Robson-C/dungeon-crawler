'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{loadImage,createCanvas}=dep('@napi-rs/canvas');
const file=n=>path.join(__dirname,n),save=(n,b)=>fs.writeFileSync(file(n),b);
const old=file('../humano-rig-diagonal-04/gerar.cjs'),source=fs.readFileSync(old,'utf8');
const {poses,arms,renderLegs,palettes,project}=new Function('require','__dirname',source.slice(0,source.indexOf('const skins='))+';return {poses,arms,renderLegs,palettes,project}')(require('module').createRequire(old),path.dirname(old));
assert.deepEqual(JSON.parse(JSON.stringify(poses)),require('./movimento.json'));assert.deepEqual(arms,require('./bracos.json'));
const root=file('../../../../assets/characters'),table={};
for(const name of fs.readdirSync(root).filter(n=>n.startsWith('human-')&&n!=='human-guardian')){
 const f=path.join(root,name,'registration.js');if(!fs.existsSync(f))continue;
 const text=fs.readFileSync(f,'utf8');
 const reg=JSON.parse(text.slice(text.indexOf('{'),text.lastIndexOf('}')+1));
 table[name]=reg.frames[3].slice(1,5).map(([x,y],i)=>{
  const [a,b]=project(arms[i][0].palm);return +Math.hypot(a-x,b-y).toFixed(1);
 });
}
console.table(table);assert.equal(Object.keys(table).length,8);
async function test(){
 const image=await sharp(path.join(root,'human-alchemist/human-alchemist.webp')).extract({left:320,top:864,width:1280,height:288}).ensureAlpha().raw().toBuffer();
 const colors=[];
 for(let n=0;n<image.length;n+=4)if(image[n+3]>220)colors.push([...image.subarray(n,n+3)]);
 colors.sort((a,b)=>a[0]+2*a[1]+a[2]-b[0]-2*b[1]-b[2]);
 const range=[.05,.25,.5,.75,.95].map(t=>colors[Math.floor(colors.length*t)]);
 const material=[palettes.cloth,palettes.green],counts=[];
 for(let i=0;i<4;i++)for(const arm of [null,...arms[i]]){
  async function layer(cloth,green){
   palettes.cloth=cloth;palettes.green=green;
   const im=await renderLegs(arm?[]:poses[i],0,arm),g=createCanvas(320,288).getContext('2d');
   g.drawImage(im,0,0);return g.getImageData(0,0,320,288).data;
  }
  const before=await layer(...material),after=await layer(range,range);
  let diff=0;for(let j=0;j<before.length;j+=4){assert.equal(before[j+3],after[j+3]);if(before[j]!==after[j])diff++}
  assert(diff>0);counts.push(diff);
 }
 save('reuso.json',JSON.stringify({nativeGripDistancePx:table,alchemistSample:range,changedRedPixelsPerLayer:counts},null,2));console.log(counts);
}
test().catch(e=>{console.error(e);process.exitCode=1})
