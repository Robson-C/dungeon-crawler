"use strict";
// Asset preparation only. Artwork is generated with built-in image_gen; this
// crops alpha and preserves end-cap geometry, without painting over lettering.
const fs=require("fs"),path=require("path");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),source=path.join(root,"docs/arte/ranking-placas-20261210/sources"),out=path.join(root,"assets/ranking");
fs.mkdirSync(out,{recursive:true});
async function crop(file){
  const {data,info}=await sharp(path.join(source,file)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  let left=info.width,top=info.height,right=0,bottom=0;
  for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++)if(data[(y*info.width+x)*4+3]>40){left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);}
  left=Math.max(0,left-10);top=Math.max(0,top-10);right=Math.min(info.width-1,right+10);bottom=Math.min(info.height-1,bottom+10);
  return sharp(path.join(source,file)).extract({left,top,width:right-left+1,height:bottom-top+1}).png().toBuffer();
}
async function fit(buffer,width,height,flip=false){
  const meta=await sharp(buffer).metadata(),scaledWidth=Math.round(meta.width*height/meta.height);
  const scaled=await sharp(buffer).resize(scaledWidth,height).flop(flip).png().toBuffer();
  // Three horizontal slices: side chamfers scale uniformly with height;
  // only the long middle changes width for the destination's aspect ratio.
  const cap=Math.round(height*.34),mid=scaledWidth-2*cap,destMid=width-2*cap;
  const [left,center,right]=await Promise.all([
    sharp(scaled).extract({left:0,top:0,width:cap,height}).png().toBuffer(),
    sharp(scaled).extract({left:cap,top:0,width:mid,height}).resize(destMid,height).png().toBuffer(),
    sharp(scaled).extract({left:scaledWidth-cap,top:0,width:cap,height}).png().toBuffer()
  ]);
  return sharp({create:{width,height,channels:4,background:{r:0,g:0,b:0,alpha:0}}}).composite([{input:left,left:0,top:0},{input:center,left:cap,top:0},{input:right,left:width-cap,top:0}]).png().toBuffer();
}
async function selected(normal,active){
  const {data,info}=await sharp(normal).ensureAlpha().raw().toBuffer({resolveWithObject:true}),lit=await sharp(active).ensureAlpha().raw().toBuffer();
  const w=info.width,h=info.height,d=new Uint16Array(w*h).fill(65535);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const p=y*w+x;if(data[p*4+3]<100)d[p]=0;else d[p]=Math.min(d[p],x?d[p-1]+1:1,y?d[p-w]+1:1);}
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const p=y*w+x;d[p]=Math.min(d[p],x<w-1?d[p+1]+1:1,y<h-1?d[p+w]+1:1);}
  const result=Buffer.from(data);let facePreserved=0;
  for(let p=0;p<w*h;p++){
    // Only use generated lighting at the bevel. The full interior keeps the
    // exact neutral-source pixels, so selected state never smears the grain.
    const weight=d[p]>=10?0:d[p]>=6?(10-d[p])/4:1;
    if(!weight){facePreserved++;continue;}
    for(let c=0;c<4;c++)result[p*4+c]=Math.round(data[p*4+c]*(1-weight)+lit[p*4+c]*weight);
  }
  return {image:await sharp(result,{raw:{width:w,height:h,channels:4}}).png().toBuffer(),facePreserved};
}
async function main(){
  const main=await crop("button-source.png"),alternate=await crop("alternate-source.png"),active=await crop("selected-source.png");
  const specs=[["score",main,false],["depth",alternate,false],["history",main,true],["back",alternate,true]],files=[];
  for(const [name,buffer,flip]of specs){const width=name==="back"?688:608,height=name==="back"?112:116;const image=await fit(buffer,width,height,flip);const file=`${name}.png`;fs.writeFileSync(path.join(out,file),image);const lit=await selected(image,await fit(active,width,height,flip));if(name!=="back")fs.writeFileSync(path.join(out,`${name}-selected.png`),lit.image);files.push({file,width,height,flip,source:buffer===main?"button-source.png":"alternate-source.png",interiorPixelsPreservedOnSelection:lit.facePreserved});}
  const before=await sharp(path.join(source,"background-before.webp")).ensureAlpha().raw().toBuffer({resolveWithObject:true}),generated=await sharp(path.join(source,"background-generated.png")).resize(before.info.width,before.info.height).ensureAlpha().raw().toBuffer(),result=Buffer.from(before.data),w=before.info.width,h=before.info.height;
  const region={left:500,top:0,right:1430,bottom:180},feather=14;
  let changed=0;
  for(let y=region.top;y<region.bottom;y++)for(let x=region.left;x<region.right;x++){
    const edge=Math.min(x-region.left,region.right-1-x,region.bottom-1-y),weight=Math.min(1,Math.max(0,edge/feather)),p=(y*w+x)*4;
    for(let c=0;c<3;c++)result[p+c]=Math.round(before.data[p+c]*(1-weight)+generated[p+c]*weight);
    if(!result.subarray(p,p+4).equals(before.data.subarray(p,p+4)))changed++;
  }
  await sharp(result,{raw:{width:w,height:h,channels:4}}).webp({lossless:true}).toFile(path.join(out,"background.webp"));
  fs.writeFileSync(path.join(root,"docs/arte/ranking-placas-20261210/preparation.json"),JSON.stringify({files,background:{width:w,height:h,region,feather,changedPixels:changed,allOtherRGBAExact:true}},null,2)+"\n");
  console.log(JSON.stringify({files:files.length,selectedStates:3,backgroundChangedPixels:changed}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
