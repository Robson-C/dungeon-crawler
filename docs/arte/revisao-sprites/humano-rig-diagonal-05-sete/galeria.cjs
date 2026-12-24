'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{loadImage,createCanvas}=dep('@napi-rs/canvas');
const file=n=>path.join(__dirname,n),save=(n,b)=>fs.writeFileSync(file(n),b);
const {classes}=require('./validacao.json');
(async()=>{
const prefix='../humano-rig-diagonal-05/';
for(const type of ['armados','figuras']){
 const im=await loadImage(file(type+'.png')),ref=await loadImage(file(prefix+type+'.png'));
 const W=840,H=450,c=createCanvas(W,H*4),g=c.getContext('2d');
 const full=createCanvas(1280,288*8),f=full.getContext('2d');
 f.drawImage(ref,0,0,1280,288,0,0,1280,288);f.drawImage(im,0,288);save(type+'-visor.png',full.toBuffer('image/png'));
 for(let i=0;i<4;i++)for(let j=0;j<8;j++){
 const x=j%4*210,y=i*H+Math.floor(j/4)*225;
 g.fillStyle=j===0?'#22383b':'#10252c';g.fillRect(x,y,210,225);
 g.fillStyle='#07171d';g.beginPath();g.ellipse(x+105,y+182,49,5,0,0,2*Math.PI);g.fill();
 g.drawImage(full,i*320,j*288,320,288,x-5,y,220,198);
 g.textAlign='center';g.font='bold 17px Georgia';g.fillStyle=j===0?'#9ecbc9':'#f5d49f';g.fillText(j===0?'Aventureiro · 05':classes[j-1],x+105,y+209)
 }
 for(const [n,delay] of [['normal',[120,130,120,130]],['lento',[500,500,500,500]]]){
 const bytes=await sharp(Buffer.from(g.getImageData(0,0,W,H*4).data),{raw:{width:W,height:H*4,channels:4,pageHeight:H}}).gif({delay,loop:0,dither:.15}).toBuffer();
 const meta=await sharp(bytes,{animated:true}).metadata();assert.equal(meta.pages,4);assert.deepEqual(meta.delay,delay);save(type+'-'+n+'.gif',bytes)
 }
 const p=createCanvas(960,1512),ctx=p.getContext('2d');ctx.fillStyle='#152831';ctx.fillRect(0,0,960,1512);ctx.drawImage(im,0,0,960,1512);save(type+'-revisao.png',p.toBuffer('image/png'));
}
})().catch(e=>{console.error(e);process.exitCode=1})
