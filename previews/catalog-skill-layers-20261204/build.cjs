"use strict";
// Native UI composition for review only; production and previous preview untouched.
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,"../.."),git=cp.execFileSync("git",["rev-parse","--absolute-git-dir"],{cwd:root,encoding:"utf8"}).trim();
function polygon(ctx,x,y,w,h,c){ctx.moveTo(x+c,y);ctx.lineTo(x+w-c,y);ctx.lineTo(x+w,y+c);ctx.lineTo(x+w,y+h-c);ctx.lineTo(x+w-c,y+h);ctx.lineTo(x+c,y+h);ctx.lineTo(x,y+h-c);ctx.lineTo(x,y+c);ctx.closePath();}
function overlay(img,inset,corner){
  const canvas=raster.createCanvas(img.width,img.height),ctx=canvas.getContext("2d");ctx.drawImage(img,0,0);
  ctx.globalCompositeOperation="destination-out";ctx.beginPath();polygon(ctx,inset,inset,img.width-inset*2,img.height-inset*2,corner);ctx.fill();
  return canvas;
}
function fillClipped(ctx,img,box,corner){
  const {x,y,w,h}=box,scale=Math.max(w/img.width,h/img.height);
  ctx.save();ctx.beginPath();polygon(ctx,x,y,w,h,corner);ctx.clip();
  ctx.drawImage(img,x+(w-img.width*scale)/2,y+(h-img.height*scale)/2,img.width*scale,img.height*scale);ctx.restore();
  return 1-w*h/(img.width*img.height*scale*scale);
}
async function main(){
  const load=file=>raster.loadImage(path.join(root,file));
  const [background,frame,plate,slot,previous]=await Promise.all([
    load("assets/catalog/skills/background.png"),load("assets/catalog/skill-card.png"),
    load("assets/catalog/items/heading.png"),load("assets/catalog/items/slot.png"),
    raster.loadImage(path.join(git,"codex-evidence/catalogo-layout-corrigido-20261204/heal.png"))]);
  raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Layer Preview");
  const canvas=raster.createCanvas(1672,941),ctx=canvas.getContext("2d");ctx.drawImage(previous,0,0);
  ctx.drawImage(background,100,247,1020,550,100,247,1020,550);
  const border=overlay(frame,19,9),detailBorder=overlay(slot,11,5);
  fs.writeFileSync(path.join(__dirname,"frame-overlay.png"),border.toBuffer("image/png"));
  const examples=[["fire","Sopro de Fogo"],["ice","Prisão de Gelo"],["chain","Corrente Elétrica"],["poison","Frasco Venenoso"],["double","Golpe Duplo"],["decoy","Isca Ilusória"],["circle","Ataque Circular"],["heal","Cura"]];
  const width=(1672*.605-48)/4,height=(941*.576-18)/2,metrics=[];
  for(let i=0;i<examples.length;i++){
    const [id,name]=examples[i],art=await load(`assets/catalog/skills/${id}.webp`),x=1672*.062+(i%4)*(width+16),y=941*.2678+Math.floor(i/4)*(height+18);
    const ix=19/frame.width*width,iy=19/frame.height*height;
    const box={x:x+ix,y:y+iy,w:width-2*ix,h:height-2*iy};
    // 1 Base. 2 Picture confined to the actual transparent opening.
    ctx.drawImage(frame,x,y,width,height);
    const crop=fillClipped(ctx,art,box,9/frame.width*width);
    // 3 Separate transparent overlay covers all four picture edges.
    ctx.drawImage(border,x,y,width,height);
    // 4 Plaque stays inside frame; text stays inside plaque's bevels.
    const px=x+ix+2,py=y+height-iy-41,pw=width-2*ix-4,ph=36;
    ctx.drawImage(plate,px,py,pw,ph);
    const safeWidth=pw-40;let font=24;
    do{ctx.font=`600 ${font}px "Layer Preview"`;if(ctx.measureText(name).width<=safeWidth)break;font--;}while(font>=16);
    const measured=ctx.measureText(name);if(measured.width>safeWidth)throw Error("Name exceeds plaque: "+id);
    ctx.save();ctx.beginPath();ctx.rect(px+20,py+6,safeWidth,ph-12);ctx.clip();
    ctx.fillStyle="#ffe5b0";ctx.textAlign="center";ctx.textBaseline="alphabetic";
    const baseline=py+ph/2+(measured.actualBoundingBoxAscent-measured.actualBoundingBoxDescent)/2;
    ctx.fillText(name,px+pw/2,baseline);ctx.restore();
    metrics.push({id,font,textWidth:measured.width,safeWidth,cropPercent:Math.round(crop*1000)/10,clippedBeforeDrawing:true,frameAboveImage:true,textInsidePlaque:true});
  }
  const x=1672*.743,y=941*.2455,w=1672*.14,h=941*.202,art=await load("assets/catalog/skills/heal.webp"),ix=11/slot.width*w,iy=11/slot.height*h;
  ctx.drawImage(slot,x,y,w,h);fillClipped(ctx,art,{x:x+ix,y:y+iy,w:w-ix*2,h:h-iy*2},5/slot.width*w);ctx.drawImage(detailBorder,x,y,w,h);
  const pager=await load("assets/catalog/items/badge.png"),px=1672*.3645-88,py=941*.866;ctx.drawImage(pager,px,py,176,56);
  ctx.font='600 32px "Layer Preview"';ctx.fillStyle="#ffe5b0";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("1 / 2",px+88,py+28);
  fs.writeFileSync(path.join(__dirname,"previa.png"),canvas.toBuffer("image/png"));
  const close=raster.createCanvas(1530,825);close.getContext("2d").drawImage(canvas,100,247,1020,550,0,0,1530,825);fs.writeFileSync(path.join(__dirname,"slots.png"),close.toBuffer("image/png"));
  fs.writeFileSync(path.join(__dirname,"layout.json"),JSON.stringify({previewOnly:true,columns:4,rows:2,layerOrder:["base","clipped picture","transparent frame","plaque","clipped name"],metrics},null,2)+"\n");
  console.log("Layered preview built. Active catalog unchanged.");
}
main().catch(error=>{console.error(error);process.exitCode=1;});
