"use strict";
// Generated inpainting supplies the vacant stone. A mask retains the original
// outlines, bevels, cracks and glow, replacing only the old lettering/shadows.
const fs=require('fs'),path=require('path');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),folder=path.join(root,'docs/arte/menu-texto-html-20261210');
async function main(){
 const report=[],output=path.join(root,'assets/menu');fs.mkdirSync(output,{recursive:true});
 const {data:menu,info:mi}=await sharp(path.join(folder,'sources/menu-before.png')).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const background=Buffer.from(menu);
 for(const name of ['play','help','catalog','ranking']){
  const source=path.join(folder,`sources/${name}-generated.png`);
  const {data,info}=await sharp(source).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  let left=info.width,top=info.height,right=0,bottom=0;
  for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++)if(data[(y*info.width+x)*4+3]>64){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
  const old=await sharp(path.join(folder,`sources/${name}-before.png`)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const w=old.info.width,h=old.info.height;
  const fresh=await sharp(source).extract({left,top,width:right-left+1,height:bottom-top+1}).resize(w,h,{fit:'fill'}).ensureAlpha().raw().toBuffer();
  const mask=new Float32Array(w*h),pixels=Buffer.from(old.data);
  const region=name==='play'?{x:135,right:333,y:13,bottom:87}:{x:74,right:385,y:10,bottom:76};
  for(let y=region.y;y<region.bottom;y++)for(let x=region.x;x<region.right;x++){
   const i=(y*w+x)*4;
   if(!(old.data[i]>150&&old.data[i+1]>125&&old.data[i+2]>85&&old.data[i]-old.data[i+1]<65))continue;
   for(let dy=-10;dy<=12;dy++)for(let dx=-10;dx<=12;dx++){
    const d=Math.hypot(dx,dy);if(d>12)continue;
    const px=x+dx,py=y+dy;
    if(px<60||px>=w-60||py<9||py>=h-9)continue;
    const weight=d<=8?1:(12-d)/4;
    mask[py*w+px]=Math.max(mask[py*w+px],weight);
   }
  }
  let changed=0;
  for(let i=0;i<mask.length;i++){
   if(!mask[i])continue;
   for(let c=0;c<3;c++)pixels[i*4+c]=Math.round(old.data[i*4+c]*(1-mask[i])+fresh[i*4+c]*mask[i]);
   if(!pixels.subarray(i*4,i*4+4).equals(old.data.subarray(i*4,i*4+4)))changed++;
  }
  const file=`assets/menu/${name}-blank.png`;
  await sharp(pixels,{raw:old.info}).png().toFile(path.join(root,file));
  if(name==='play'||name==='help'){
   const x0=name==='play'?598:599,y0=name==='play'?392:514;
   for(let y=0;y<h;y++)pixels.copy(background,((y+y0)*mi.width+x0)*4,y*w*4,(y+1)*w*4);
  }
  report.push({name,file,width:w,height:h,changedPixels:changed,generatedCrop:{left,top,width:right-left+1,height:bottom-top+1}});
 }
 await sharp(background,{raw:mi}).webp({lossless:true,effort:6}).toFile(path.join(output,'background.webp'));
 fs.writeFileSync(path.join(folder,'preparation.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify(report));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
