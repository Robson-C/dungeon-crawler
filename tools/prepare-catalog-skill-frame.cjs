"use strict";
// Reusable border only. No picture, footer, label or text is embedded.
const fs=require('node:fs'),path=require('node:path');
const {createCanvas,loadImage}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..');
(async()=>{
 const frame=await loadImage(path.join(root,'assets/catalog/skill-card.png'));
 const w=322,h=322,c=createCanvas(w,h),ctx=c.getContext('2d');
 const xs=[0,28,w-28,w],ys=[0,28,h-28,h],sx=[0,28,frame.width-28,frame.width],sy=[0,28,frame.height-28,frame.height];
 for(let y=0;y<3;y++)for(let x=0;x<3;x++)ctx.drawImage(frame,sx[x],sy[y],sx[x+1]-sx[x],sy[y+1]-sy[y],xs[x],ys[y],xs[x+1]-xs[x],ys[y+1]-ys[y]);
 ctx.globalCompositeOperation='destination-out';ctx.beginPath();ctx.moveTo(28,14);ctx.lineTo(294,14);ctx.lineTo(308,28);ctx.lineTo(308,294);ctx.lineTo(294,308);ctx.lineTo(28,308);ctx.lineTo(14,294);ctx.lineTo(14,28);ctx.closePath();ctx.fill();
 const pixels=ctx.getImageData(28,28,266,266).data;
 for(let i=3;i<pixels.length;i+=4)if(pixels[i]!==0)throw Error('Border center must be fully transparent');
 fs.writeFileSync(path.join(root,'assets/catalog/skills/card-frame.png'),c.toBuffer('image/png'));
 console.log('Square border generated: transparent center, no footer/text.');
})().catch(e=>{console.error(e);process.exitCode=1;});
