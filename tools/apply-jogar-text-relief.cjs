"use strict";
// Use only the generated letters/shadow. Keep every pixel outside the union
// of old/new text masks intact, especially the approved stone bevel and glow.
const fs=require('fs'),path=require('path');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),folder=path.join(root,'docs/arte/jogar-texto-3d-20261210');
async function main(){
 const source=path.join(folder,'sources/generated.png');
 const {data:g,info:gi}=await sharp(source).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 let l=gi.width,t=gi.height,r=0,b=0;
 for(let y=0;y<gi.height;y++)for(let x=0;x<gi.width;x++)if(g[(y*gi.width+x)*4+3]>64){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}
 const crop={left:l,top:t,width:r-l+1,height:b-t+1};
 const next=await sharp(source).extract(crop).resize(456,96,{fit:'fill'}).ensureAlpha().raw().toBuffer();
 const previous=await sharp(path.join(folder,'sources/jogar-before.png')).ensureAlpha().raw().toBuffer();
 const mask=new Float32Array(456*96);
 const letter=(data,i)=>data[i]>160&&data[i+1]>130&&data[i+2]>85&&data[i]-data[i+1]<65;
 // Seed the mask from warm ivory letters only, well inside the unedited slab.
 // Include both old and new word silhouettes to remove any exposed old glyphs.
 let seedCount=0;
 for(let y=14;y<84;y++)for(let x=132;x<332;x++){
  const i=(y*456+x)*4;
  if(!letter(previous,i)&&!letter(next,i))continue;
  seedCount++;
  for(let dy=-6;dy<=7;dy++)for(let dx=-5;dx<=6;dx++){
   const d=Math.hypot(dx,dy);if(d>7)continue;
   const weight=d<=4?1:(7-d)/3;
   const px=x+dx,py=y+dy;
   // Text lies in the center; no patch reaches the stone border/glow.
   if(px<130||px>=335||py<13||py>=87)continue;
   mask[py*456+px]=Math.max(mask[py*456+px],weight);
  }
 }
 if(seedCount<1000)throw Error('Text mask unexpectedly small');
 const {data:original,info}=await sharp(path.join(root,'assets/chaos-crawl-menu.png')).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const output=Buffer.from(original);let changed=0,bounds={left:info.width,top:info.height,right:0,bottom:0};
 for(let y=0;y<96;y++)for(let x=0;x<456;x++){
  const w=mask[y*456+x];if(!w)continue;
  const local=(y*456+x)*4,i=((y+392)*info.width+x+598)*4;
  for(let c=0;c<3;c++)output[i+c]=Math.round(previous[local+c]*(1-w)+next[local+c]*w);
  if(output.subarray(i,i+4).equals(original.subarray(i,i+4)))continue;
  changed++;bounds.left=Math.min(bounds.left,x+598);bounds.top=Math.min(bounds.top,y+392);bounds.right=Math.max(bounds.right,x+598);bounds.bottom=Math.max(bounds.bottom,y+392);
 }
 await sharp(output,{raw:info}).png().toFile(path.join(folder,'menu-after.png'));
 await sharp(output,{raw:info}).extract({left:598,top:392,width:456,height:96}).png().toFile(path.join(folder,'jogar-after.png'));
 fs.writeFileSync(path.join(folder,'patch.json'),JSON.stringify({crop,seedCount,changedPixels:changed,bounds,textOnlyMask:true,slabBorderAndGlowUnchanged:true},null,2)+'\n');
 console.log(JSON.stringify({crop,seedCount,changed,bounds}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
