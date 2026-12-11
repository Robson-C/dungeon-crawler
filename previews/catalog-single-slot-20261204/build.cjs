"use strict";
const fs=require("node:fs"),path=require("node:path");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,"../.."),data=require("./content.json");
const geometry={width:322,height:350,image:{x:19,y:19,width:284,height:267,corner:8},footer:{x:19,y:286,width:284,height:45},text:{x:40,y:293,width:242,height:30,font:26}};
function opening(ctx){const b=geometry.image;ctx.moveTo(b.x+b.corner,b.y);ctx.lineTo(b.x+b.width-b.corner,b.y);ctx.lineTo(b.x+b.width,b.y+b.corner);ctx.lineTo(b.x+b.width,b.y+b.height);ctx.lineTo(b.x,b.y+b.height);ctx.lineTo(b.x,b.y+b.corner);ctx.closePath();}
async function main(){
  const [frame,plaque,art]=await Promise.all(["assets/catalog/skill-card.png","assets/catalog/items/heading.png",data.art].map(f=>raster.loadImage(path.join(root,f))));
  raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Slot Lora");
  const base=raster.createCanvas(322,350);base.getContext("2d").drawImage(frame,0,0,322,350);
  fs.writeFileSync(path.join(__dirname,"base.png"),base.toBuffer("image/png"));
  // Closed opaque footer joins the main border, with no floating second frame.
  const cover=raster.createCanvas(322,350),cc=cover.getContext("2d");cc.drawImage(base,0,0);
  const f=geometry.footer;
  cc.drawImage(plaque,45,8,250,26,f.x,f.y,f.width,f.height);
  cc.drawImage(plaque,35,0,270,5,f.x,f.y,f.width,4);
  cc.globalCompositeOperation="destination-out";cc.beginPath();opening(cc);cc.fill();
  fs.writeFileSync(path.join(__dirname,"frame-footer.png"),cover.toBuffer("image/png"));
  const image=raster.createCanvas(322,350),ic=image.getContext("2d"),b=geometry.image;
  ic.beginPath();opening(ic);ic.clip();const scale=Math.max(b.width/art.width,b.height/art.height);
  ic.drawImage(art,b.x+(b.width-art.width*scale)/2,b.y+(b.height-art.height*scale)/2,art.width*scale,art.height*scale);
  fs.writeFileSync(path.join(__dirname,"icon-layer.png"),image.toBuffer("image/png"));
  const canvas=raster.createCanvas(322,350),ctx=canvas.getContext("2d");ctx.drawImage(base,0,0);ctx.drawImage(image,0,0);ctx.drawImage(cover,0,0);
  const name=data.locales[data.locale],t=geometry.text;ctx.font=`600 ${t.font}px "Slot Lora"`;const measured=ctx.measureText(name);
  if(measured.width>t.width||measured.actualBoundingBoxAscent+measured.actualBoundingBoxDescent>t.height)throw Error("Text does not fit safe footer area");
  ctx.fillStyle="#ffe5b0";ctx.textAlign="center";ctx.textBaseline="alphabetic";
  ctx.fillText(name,t.x+t.width/2,t.y+(t.height+measured.actualBoundingBoxAscent-measured.actualBoundingBoxDescent)/2);
  fs.writeFileSync(path.join(__dirname,"slot.png"),canvas.toBuffer("image/png"));
  const preview=raster.createCanvas(483,525);preview.getContext("2d").drawImage(canvas,0,0,483,525);
  fs.writeFileSync(path.join(__dirname,"previa.png"),preview.toBuffer("image/png"));
  // Check actual alpha over the whole footer, not only a center sample.
  const pixels=ic.getImageData(0,0,322,350).data;let leakingPixels=0;
  for(let y=f.y;y<350;y++)for(let x=0;x<322;x++)if(pixels[(y*322+x)*4+3])leakingPixels++;
  if(leakingPixels)throw Error("Picture leaks into footer");
  const footerPixels=cc.getImageData(f.x,f.y,f.width,f.height).data;
  for(let i=3;i<footerPixels.length;i+=4)if(footerPixels[i]!==255)throw Error("Footer must be opaque");
  fs.writeFileSync(path.join(__dirname,"validation.json"),JSON.stringify({previewOnly:true,geometry,locale:data.locale,name,textWidth:measured.width,safeWidth:t.width,imagePixelsBelowFooter:leakingPixels,footerOpaque:true,frameHasNoText:true,visibleCropPercent:100*(1-b.width*b.height/(art.width*art.height*scale*scale))},null,2)+"\n");
  console.log("Single slot: no image below footer; frame and localized text separate.");
}
main().catch(e=>{console.error(e);process.exitCode=1;});
