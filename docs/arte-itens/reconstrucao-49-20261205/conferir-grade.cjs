"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.resolve(__dirname,"../../.."),raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
async function main(){
  raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Review Lora");
  const box=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,"items.js"),"utf8"),box);const items=vm.runInContext("itemCatalog",box);
  const c=raster.createCanvas(1440,1410),ctx=c.getContext("2d");ctx.fillStyle="#132521";ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle="#edcf98";ctx.font='600 26px "Review Lora"';ctx.fillText("75 cartões ativos — 49 fontes reconstruídas / 26 anteriores preservadas",20,38);
  for(let i=0;i<items.length;i++){const item=items[i],x=20+(i%10)*142,y=62+Math.floor(i/10)*166;ctx.drawImage(await raster.loadImage(path.join(root,"assets/catalog/items/tile-"+item.id+".png")),x,y,138,140);ctx.fillStyle="#dbc79f";ctx.font='12px "Review Lora"';ctx.fillText(item.name,x,y+154,138);}
  fs.writeFileSync(path.join(__dirname,"grade-final.png"),c.toBuffer("image/png"));
  const d=raster.createCanvas(1260,650),dc=d.getContext("2d");dc.fillStyle="#132521";dc.fillRect(0,0,d.width,d.height);const ids=["cutelo-do-alquimista","cenoura-gigante","peixe-parrudo"],captions=["Cutelo — fonte nova","Cenoura — fonte preservada","Peixe — fonte preservada"];
  for(let i=0;i<ids.length;i++){const x=20+i*415;dc.fillStyle="#edcf98";dc.font='600 21px "Review Lora"';dc.fillText(captions[i],x,40);const im=await raster.loadImage(path.join(root,"assets/catalog/items/detail-"+ids[i]+".webp")),s=Math.min(390/im.width,220/im.height);dc.drawImage(im,x+(390-im.width*s)/2,150-im.height*s/2,im.width*s,im.height*s);}
  dc.font='600 22px "Review Lora"';dc.fillText("Cutelo antes / depois — mesmo espaço de leitura",20,340);
  for(let i=0;i<2;i++){const file=path.join(root,i?"assets/catalog/items/detail-cutelo-do-alquimista.webp":"assets/items/cutelo-do-alquimista.png"),im=await raster.loadImage(file),b=await require("../../../tools/prepare-catalog-details.cjs").bounds(fs.readFileSync(file)),s=Math.min(570/b.width,220/b.height);dc.drawImage(im,b.left,b.top,b.width,b.height,20+i*620+(570-b.width*s)/2,490-b.height*s/2,b.width*s,b.height*s);}
  fs.writeFileSync(path.join(__dirname,"comparacao-final.png"),d.toBuffer("image/png"));
  console.log("Generated final inspection sheets from active catalog assets");
}
main().catch(e=>{console.error(e.stack);process.exitCode=1;});
