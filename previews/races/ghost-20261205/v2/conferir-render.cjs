"use strict";
// Preview render/comparison only. Never changes original PNG pixels or alpha.
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
async function main(){
 const p=JSON.parse(fs.readFileSync(path.join(__dirname,'prompts.json'))),policy=JSON.parse(fs.readFileSync(path.join(__dirname,'render-policy.json')));
 const board=raster.createCanvas(1800,690),ctx=board.getContext('2d'),records=[];
 for(const[i,v]of p.variants.entries()){
  const file=path.join(__dirname,v.file),{data,info}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const mask=new Uint8Array(info.width*info.height);
  for(let a=0;a<mask.length;a++)mask[a]=data[a*4+3]>8?255:0;
  const eroded=await sharp(mask,{raw:{width:info.width,height:info.height,channels:1}}).erode(8).greyscale().raw().toBuffer();
  assert.equal(eroded.length,mask.length);
  const im=await raster.loadImage(file),render=raster.createCanvas(info.width,info.height),r=render.getContext('2d');
  r.globalAlpha=policy.opacity;r.drawImage(im,0,0);const pixels=r.getImageData(0,0,info.width,info.height).data;
  let interior=0,partialSource=0,partialRender=0,clothing=0,partialClothing=0,maxRenderAlpha=0;
  const b=v.visibleBounds;
  for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++){
   const n=y*info.width+x;if(eroded[n]<250)continue;
   interior++;if(data[n*4+3]<245)partialSource++;
   const a=pixels[n*4+3];maxRenderAlpha=Math.max(maxRenderAlpha,a);if(a<245)partialRender++;
   if(y>b.top+b.height*.25&&y<b.top+b.height*.94){clothing++;if(a<245)partialClothing++;}
  }
  assert(interior>10000);assert.equal(partialRender/interior,1);assert.equal(partialClothing/clothing,1);assert(maxRenderAlpha<=180);
  records.push({id:v.id,sourceFile:v.file,sourcePartialInteriorFraction:partialSource/interior,renderOpacity:policy.opacity,renderPartialInteriorFraction:partialRender/interior,renderPartialClothingFraction:partialClothing/clothing,maxRenderAlpha});
  const bx=i*600;ctx.fillStyle='#14272a';ctx.fillRect(bx,0,600,690);ctx.fillStyle='#efdab2';ctx.font='bold 23px Georgia';ctx.fillText(v.label,bx+20,34);
  const scale=Math.min(260/b.width,570/b.height);
  for(let k=0;k<2;k++){
   const left=bx+10+k*295,top=58;ctx.fillStyle=k?'#b6b0a0':'#233339';ctx.fillRect(left,top,280,595);ctx.strokeStyle=k?'#777569':'#42545a';ctx.lineWidth=2;
   for(let yy=top;yy<top+595;yy+=70){ctx.beginPath();ctx.moveTo(left,yy);ctx.lineTo(left+280,yy);ctx.stroke();}
   for(let xx=left+70;xx<left+280;xx+=90){ctx.beginPath();ctx.moveTo(xx,top);ctx.lineTo(xx,top+595);ctx.stroke();}
   ctx.save();ctx.globalAlpha=policy.opacity;ctx.drawImage(im,b.left,b.top,b.width,b.height,left+(280-b.width*scale)/2,top+12,b.width*scale,b.height*scale);ctx.restore();
  }
  ctx.fillStyle='#d2d3c1';ctx.font='17px Georgia';ctx.fillText('Figura a 70% sobre fundo escuro / claro',bx+20,678);
 }
 fs.writeFileSync(path.join(__dirname,'transparencia-fundos.png'),board.toBuffer('image/png'));
 const result={result:'passed',method:'Unmodified source painted with Canvas globalAlpha .7; measurement uses single-channel eroded silhouette and final rendered alpha. Original interior opacity limitation retained.',records,runtimeApplied:false};
 fs.writeFileSync(path.join(__dirname,'render-validation.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
