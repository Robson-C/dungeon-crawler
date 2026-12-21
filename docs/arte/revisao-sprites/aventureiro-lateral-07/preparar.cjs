"use strict";
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../../..'),skill=path.join(root,'.agents/skills/chaos-crawl-revisao-sprites/scripts');
const dir="assets/characters/lateral-run-eight/",read=f=>fs.readFileSync(path.join(root,f));
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const hash=x=>require('node:crypto').createHash('sha256').update(x).digest('hex');
const local=f=>path.join(__dirname,f),save=(f,b)=>fs.writeFileSync(local(f),b),json=(f,obj)=>save(f,JSON.stringify(obj,null,2)+'\n');
const source=fs.readFileSync(local('fontes/alcance.png'));
const full=read(dir+'adventurer.webp'),small=read('assets/characters/runtime-50/human-adventurer-lateral.webp');
const marks=structuredClone(require(path.join(skill,'../references/marcos-laterais.json'))['human-adventurer']);
assert.equal(hash(small),marks.sha256);
assert(full.equals(fs.readFileSync(local('../aventureiro-lateral-05/base/original.webp'))));
const base={...structuredClone(marks),fullHash:hash(full)};
const areas=JSON.parse(read(dir+'materials-adventurer.json'));
const regions07=structuredClone(areas);
const grips=JSON.parse(read('gameplay-art.js').toString().match(/const lateralRunHands = \{\s*adventurer: (\[.*\]),/)[1]);
// Coordenadas na fonte completa, direita em 0 e esquerda em 4.
const poses=[
 [0,1,1391,172,244,259,[1341,526],[1330,321],[1292,400],[1431,448],[1228,464],[1500,580],[1275,656],[1551,813],[1100,768]],
 [4,0,503,172,244,259,[450,525],[432,320],[403,391],[561,430],[265,496],[387,655],[619,578],[214,767],[675,812]]
];
// Mesma paleta e pesos da 04 (tools/pack-explorer-lateral.cjs), limitados a duas células.
async function matchPalette(atlas,raw){
 const src=dir+"sources/run-v2/material-key",key=read(src+".png");
 assert.equal(hash(key),JSON.parse(read(src+".json")).sha256);
 const {data,info}=await sharp(key).removeAlpha().raw().toBuffer({resolveWithObject:true});
 const regions=regions07;
 const reduced=await sharp(atlas,{raw}).resize(1280,144,{kernel:"lanczos3"}).raw().toBuffer();
 function sample(buffer,factor,i,[x,y,w,h]){
   const sum=[0,0,0];
   let n=0;
   for(let v=Math.round(y*factor);v<Math.round((y+h)*factor);v++)
     for(let u=Math.round(x*factor);u<Math.round((x+w)*factor);u++){
       const j=4*((raw.width*v+320*i)*factor+u);
       if(buffer[j+3]<220)continue;
       n++;
       for(let c=0;c<3;c++)sum[c]+=buffer[j+c];
     }
   assert(n>w*h*factor**2*.7);
   return sum.map(v=>v/n);
 }
 const clip=t=>Math.min(1,Math.max(0,t));
 const names=["cabelo","couro","manga","capa"];
 const colors=names.map((_,i)=>{
   const x=Math.floor(info.width*(i%2 ? .75 : .25)),y=Math.floor(info.height*(i>1 ? .75 : .25));
   return [0,1,2].map(c=>data[(y*info.width+x)*3+c]);
 });
 for(const i of [0,4]){
   const areas=names.map((name,k)=>{
     const rect=regions[name][i],[x,y,w,h]=rect;
     const full=sample(atlas,1,i,rect),game=sample(reduced,.5,i,rect);
     const gain=name==="couro" ? 1.38 : name==="manga" ? 1.2 : 1;
     const delta=full.map((v,c)=>Math.max(-11,Math.min(11,gain*(colors[k][c]-.4*v-.6*game[c]))));
     return {cx:x+w/2,cy:y+h/2,delta};
   });
   for(let y=0;y<175;y++)for(let x=0;x<320;x++){
     const j=4*(raw.width*y+320*i+x);
     if(!atlas[j+3])continue;
     const r=atlas[j],g=atlas[j+1],b=atlas[j+2];
     // Soft spatial falloff + hue discrimination where sleeve, vest and cape meet.
     const [hair,vest,shirt,cape]=areas;
     const green=clip((g-0.68*r-1)/9);
     const red=clip((.64*r-g)/12);
     const skin=clip((r-180)/45)*clip((g-110)/42);
     const weights=[
       clip((hair.cy+37-y)/17)*(1-skin),
       clip((y-vest.cy+27)/19)*clip((vest.cy+45-y)/22)*clip((x-vest.cx+36)/23)*(1-green*.65)*(1-skin),
       clip((30-Math.hypot(x-shirt.cx,y-shirt.cy))/17)*(.18+.82*green),
       clip((y-cape.cy+24)/16)*clip((cape.cx+42-x)/24)*clip((cape.cy+79-y)/25)*red
     ];
     const total=Math.max(1,weights.reduce((a,b)=>a+b,0));
     for(let c=0;c<3;c++){
       const shift=areas.reduce((s,p,k)=>s+weights[k]*p.delta[c],0)/total;
       atlas[j+c]=Math.round(atlas[j+c]+shift*clip(r/40)*clip((255-atlas[j+c])/16));
     }
   }
 }
}
async function main(){
 const {data:atlas,info:{width,height,channels}}=await sharp(full).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const raw={width,height,channels};assert.deepEqual(raw,{width:2560,height:288,channels:4});
 const before=Buffer.from(atlas);
 const sourceMeta=await sharp(source).metadata();assert.equal(sourceMeta.width,1774);assert.equal(sourceMeta.height,887);
 const keys=['hip','shoulder','elbow','hand','free','kneeNear','kneeFar','near','far'];
 for(const [idx,col,cx,x,size,ground,...points] of poses){
  const square=await sharp(source).extract({left:887*col,top:0,width:887,height:887}).resize(size,size,{kernel:'lanczos3'}).ensureAlpha().raw().toBuffer();
  let low=0;for(let q=3;q<square.length;q+=4)if(square[q]>127)low=Math.floor(q/(4*size));
  const scale=size/887,dx=Math.round(x-scale*(cx-887*col)),dy=ground-low;
  assert(dx>=0&&dx+size<=320&&dy>=0&&dy+size<=288);
  for(let row=0;row<height;row++){
    const start=4*(row*width+320*idx);
    atlas.fill(0,start,start+320*4);
    if(row>=dy&&row<dy+size)square.copy(atlas,start+dx*4,(row-dy)*size*4,(row-dy+1)*size*4);
  }
  const m=marks.poses['5:'+idx]={phase:idx,support:'flight',sole:null};
  for(let i=0;i<keys.length;i++){
    const [u,v]=points[i];
    m[keys[i]]=[Math.round(dx+(u-col*887)*scale),Math.round(dy+v*scale)];
  }
  grips[idx]=[...m.hand,grips[idx][2]];
 }
 await matchPalette(atlas,raw);
 const packed=await sharp(atlas,{raw}).webp({lossless:true,effort:6}).toBuffer();
 const half=await sharp(packed).resize(1280,144,{kernel:'lanczos3'}).webp({lossless:true,effort:6}).toBuffer();
 const outputs=[packed,half];
 const checks=[],silhouettes=[],quality=[];
 const q=require(path.join(skill,'proporcao-luz.cjs'));
 for(const [j,out] of outputs.entries()){
  const orig=[full,small][j],frame=320>>j;
  const {data,info}=await sharp(out).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const old=j?await sharp(orig).ensureAlpha().raw().toBuffer():before;
  const changed=[];
  for(let i=0;i<8;i++){
   let dif=0;
   for(let y=0;y<info.height;y++){
    const a=4*(info.width*y+frame*i);
    for(let b=a;b<a+frame*4;b+=4)if((data[b+3]||old[b+3])&&data.readUInt32LE(b)!==old.readUInt32LE(b))dif++;
   }
   if(dif)changed.push(i);
  }
  assert.deepEqual(changed,[0,4]);
  checks.push({width:info.width,changed,source:hash(orig),result:hash(out)});
  silhouettes.push(require(path.join(skill,'silhueta.cjs')).inspect({...info,data}));
  const baseline=q.sample({...info,data:old},base.poses,areas),preview=q.sample({...info,data},marks.poses,regions07);
  quality.push({baseline,preview,flags:q.compare(baseline,preview)});
  console.log(info.width,changed,quality[j].flags);
 }
 marks.fullHash=hash(packed);marks.sha256=hash(half);marks.grips=grips;marks.source=hash(source);marks.regions=regions07;
 save('previa.webp',packed);save('previa-50.webp',half);json('marcos.json',marks);json('pixels.json',checks);json('silhueta.json',silhouettes);json('proporcao.json',quality);
 const {createCanvas,loadImage}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
 const c=createCanvas(1280,576),g=c.getContext('2d'),img=await loadImage(packed);
 g.fillStyle='#12262d';g.fillRect(0,0,1280,576);
 for(let i=0;i<8;i++){
  const x=i%4*320,y=(i>>2)*288;
  g.drawImage(img,i*320,0,320,288,x,y,320,288);
  g.fillStyle=i%4?'#b6cbd1':'#ffd184';g.font='bold 15px Arial';g.fillText('5:'+i+(i%4?'':'   NOVO'),x+12,y+24);
  g.fillStyle='#557278';g.fillRect(x,y+264,320,1);
 }
 save('quadros.png',c.toBuffer('image/png'));
}
main().catch(err=>{console.error(err);process.exitCode=1});