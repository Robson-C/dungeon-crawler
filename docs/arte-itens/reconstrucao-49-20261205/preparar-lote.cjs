"use strict";
// Offline faithful-source reconstruction. Active runtime sprites stay untouched.
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const {bounds}=require("../../../tools/prepare-catalog-details.cjs");
const folder=__dirname,root=path.resolve(folder,"../../.."),sha=b=>crypto.createHash("sha256").update(b).digest("hex");
async function main(){
  const key=process.argv[2];if(!key)throw Error("Supply one authorized lot ID");
  const file=path.join(folder,"producao.json"),production=JSON.parse(fs.readFileSync(file,"utf8")),lot=production.lots.find(l=>l.id===key);if(!lot||lot.items.length!==7)throw Error("Invalid lot");
  for(const dir of ["fontes","mestras"])fs.mkdirSync(path.join(folder,dir),{recursive:true});
  for(const item of lot.items){
    if(!item.generatedSource||!item.prompt)throw Error("Missing generation record: "+item.id);
    const source=path.join(folder,"fontes",item.id+".png");if(!fs.existsSync(source))fs.copyFileSync(item.generatedSource,source);
    const original=fs.readFileSync(source),meta=await sharp(original).metadata();
    if(!meta.hasAlpha||meta.width<1024)throw Error("Insufficient source or missing alpha: "+item.id);
    const crop=await bounds(original),size=item.category==="weapon"?[1024,640]:[1024,1024],content=item.category==="weapon"?[960,544]:[896,896];
    const scale=Math.min(1,content[0]/crop.width,content[1]/crop.height),w=Math.round(crop.width*scale),h=Math.round(crop.height*scale),offset={left:Math.floor((size[0]-w)/2),top:Math.floor((size[1]-h)/2)};
    const resized=await sharp(original).extract(crop).resize(w,h,{kernel:"lanczos3"}).png().toBuffer();
    const master=await sharp({create:{width:size[0],height:size[1],channels:4,background:"#00000000"}}).composite([{input:resized,...offset}]).png().toBuffer();
    const masterPath=path.join(folder,"mestras",item.id+".png");fs.writeFileSync(masterPath,master);
    Object.assign(item,{source:path.relative(root,source).replaceAll("\\","/"),sourceSha256:sha(original),sourceSize:[meta.width,meta.height],master:path.relative(root,masterPath).replaceAll("\\","/"),masterSha256:sha(master),normalization:{crop,scale,resized:[w,h],offset,output:size},referenceSha256:sha(fs.readFileSync(path.join(root,item.reference))),state:item.state==="applied"?"applied":"prepared-awaiting-local-inspection"});
  }
  lot.state="prepared-awaiting-local-inspection";fs.writeFileSync(file,JSON.stringify(production,null,2)+"\n");
  const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Lot Lora");
  const canvas=raster.createCanvas(1400,1300),ctx=canvas.getContext("2d");ctx.fillStyle="#142522";ctx.fillRect(0,0,1400,1300);ctx.fillStyle="#edcf98";ctx.font='600 28px "Lot Lora"';ctx.fillText("Lote "+key+" — original pequeno / fonte reconstruída",24,43);
  const names=lot.items;
  for(let i=0;i<names.length;i++){
    const item=names[i],x=24+(i%2)*690,y=90+Math.floor(i/2)*296;ctx.fillStyle="#edcf98";ctx.font='600 20px "Lot Lora"';ctx.fillText(item.name,x,y);
    const images=[fs.readFileSync(path.join(root,item.reference)),fs.readFileSync(path.join(root,item.master))];
    for(let col=0;col<2;col++){const bytes=images[col],im=await raster.loadImage(bytes),b=await bounds(bytes),s=Math.min(305/b.width,214/b.height);ctx.fillStyle=col?"#1c302b":"#20312e";ctx.fillRect(x+col*330,y+15,320,234);ctx.drawImage(im,b.left,b.top,b.width,b.height,x+col*330+(320-b.width*s)/2,y+25+(214-b.height*s)/2,b.width*s,b.height*s);}
  }
  fs.writeFileSync(path.join(folder,"revisao-"+key+".png"),canvas.toBuffer("image/png"));
  console.log(JSON.stringify({lot:key,prepared:lot.items.length,activeFilesChanged:false,review:path.join(folder,"revisao-"+key+".png")},null,2));
}
main().catch(e=>{console.error(e.stack);process.exitCode=1;});
