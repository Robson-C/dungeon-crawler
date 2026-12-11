"use strict";
// Review-only composition of existing game assets. Does not change production.
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,"../.."),git=cp.execFileSync("git",["rev-parse","--absolute-git-dir"],{cwd:root,encoding:"utf8"}).trim();
async function main(){
  const load=file=>raster.loadImage(path.join(root,file));
  const previous=await raster.loadImage(path.join(git,"codex-evidence/catalogo-layout-corrigido-20261204/heal.png"));
  const [background,frame,label,slot]=await Promise.all([
    load("assets/catalog/skills/background.png"),load("assets/catalog/skill-card.png"),
    load("assets/catalog/items/heading.png"),load("assets/catalog/items/slot.png")]);
  raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Preview Lora");
  const canvas=raster.createCanvas(1672,941),ctx=canvas.getContext("2d");
  ctx.drawImage(previous,0,0);
  // Restore only the gallery from the empty native backdrop; sidebar unchanged.
  ctx.drawImage(background,100,247,1020,550,100,247,1020,550);
  function polygon(x,y,w,h,c){ctx.moveTo(x+c,y);ctx.lineTo(x+w-c,y);ctx.lineTo(x+w,y+c);ctx.lineTo(x+w,y+h-c);ctx.lineTo(x+w-c,y+h);ctx.lineTo(x+c,y+h);ctx.lineTo(x,y+h-c);ctx.lineTo(x,y+c);ctx.closePath();}
  function frameOnly(img,x,y,w,h,inset,corner){
    ctx.save();ctx.beginPath();polygon(x,y,w,h,corner);
    polygon(x+inset,y+inset,w-2*inset,h-2*inset,Math.max(2,corner-inset));ctx.clip("evenodd");
    ctx.drawImage(img,x,y,w,h);ctx.restore();
  }
  function cover(img,x,y,w,h){const scale=Math.max(w/img.width,h/img.height);ctx.drawImage(img,x+(w-img.width*scale)/2,y+(h-img.height*scale)/2,img.width*scale,img.height*scale);return 1-w*h/(img.width*img.height*scale*scale);}
  const examples=[["fire","Sopro de Fogo"],["ice","Prisão de Gelo"],["chain","Corrente Elétrica"],["poison","Frasco Venenoso"],["double","Golpe Duplo"],["decoy","Isca Ilusória"],["circle","Ataque Circular"],["heal","Cura"]];
  const width=(1672*.605-3*16)/4,height=(941*.576-18)/2,metrics=[];
  for(let i=0;i<examples.length;i++){
    const [id,name]=examples[i],img=await load(`assets/catalog/skills/${id}.webp`);
    const x=1672*.062+(i%4)*(width+16),y=941*.2678+Math.floor(i/4)*(height+18);
    ctx.save();ctx.beginPath();polygon(x,y,width,height,18);ctx.clip();
    // One picture fills the frame; label overlays only its bottom background.
    // No central stone tile, inset square or contain letterboxing.
    const crop=cover(img,x+6,y+7,width-12,height-13);
    frameOnly(frame,x,y,width,height,10,18);
    ctx.drawImage(label,x+7,y+height-48,width-14,39);
    const textWidth=width-48;let font=24;
    while(font>18){ctx.font=`600 ${font}px "Preview Lora"`;if(ctx.measureText(name).width<=textWidth)break;font--;}
    ctx.fillStyle="#ffe5b0";ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.shadowColor="#000";ctx.shadowBlur=2;ctx.shadowOffsetY=1;
    ctx.fillText(name,x+width/2,y+height-28.5);ctx.restore();
    metrics.push({id,name,font,cropAreaPercent:Math.round(crop*1000)/10,fill:true,graySideStrips:false});
  }
  // Apply the same edge-to-edge treatment to the selected Cure illustration.
  const px=1672*.743,py=941*.2455,pw=1672*.14,ph=941*.202,heal=await load("assets/catalog/skills/heal.webp");
  ctx.save();ctx.beginPath();polygon(px,py,pw,ph,16);ctx.clip();
  const detailCrop=cover(heal,px+6,py+6,pw-12,ph-12);
  frameOnly(slot,px,py,pw,ph,10,16);ctx.restore();
  const pager=await load("assets/catalog/items/badge.png"),pagerX=1672*.3645-198+110,pagerY=941*.866;
  ctx.drawImage(pager,pagerX,pagerY,176,56);ctx.font='600 32px "Preview Lora"';
  ctx.fillStyle="#ffe5b0";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("1 / 2",pagerX+88,pagerY+28);
  fs.writeFileSync(path.join(__dirname,"previa.png"),canvas.toBuffer("image/png"));
  const close=raster.createCanvas(1140,620);close.getContext("2d").drawImage(canvas,100,247,1020,550,0,0,1140,615);
  fs.writeFileSync(path.join(__dirname,"slots.png"),close.toBuffer("image/png"));
  fs.writeFileSync(path.join(__dirname,"layout.json"),JSON.stringify({previewOnly:true,columns:4,rows:2,width,height,metrics,detailCropPercent:Math.round(detailCrop*100),note:"Eight sample skills including Cure; illustrative order, no production pagination change. Header hover and descriptions are outside this preview scope."},null,2)+"\n");
  console.log("One preview created; active game unchanged.");
}
main().catch(error=>{console.error(error);process.exitCode=1;});
