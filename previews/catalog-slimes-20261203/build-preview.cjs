"use strict";
// Preview composition only. Active catalog files are never written by this script.
const fs=require("node:fs"),path=require("node:path");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const dir=__dirname,root=path.resolve(dir,"../.."),records=JSON.parse(fs.readFileSync(path.join(dir,"images.json"),"utf8"));
const names={slime:"Slime Venenoso","slime-fire":"Slime Incandescente","slime-ice":"Slime Glacial","slime-lightning":"Slime Relâmpago"};
async function main(){
  raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Catalog Lora");
  const backdrop=await raster.loadImage(path.join(root,"assets/catalog/enemies/background.png"));
  const board=raster.createCanvas(1710,1500),ink=board.getContext("2d");
  ink.fillStyle="#18272c";ink.fillRect(0,0,board.width,board.height);
  const cases=[{id:"slime-blue",name:"Slime Límpido",label:"ARTE ATUAL APROVADA",file:path.join(root,"assets/catalog/portrait-sources/slime-blue.png")},
    ...records.map(row=>({id:row.id,name:names[row.id],label:"NOVA ILUSTRAÇÃO — PRÉVIA",file:path.join(dir,row.id+".png"),bounds:row.bounds}))];
  const metrics=[];
  for(const [index,entry]of cases.entries()){
    const image=await raster.loadImage(entry.file),full=raster.createCanvas(1672,941),ctx=full.getContext("2d");
    ctx.drawImage(backdrop,0,0,1672,941);ctx.fillStyle="#321607";ctx.textAlign="center";ctx.textBaseline="middle";
    let size=53;do{ctx.font=`600 ${size}px "Catalog Lora"`;if(ctx.measureText(entry.name).width<=445)break;size--;}while(size>26);
    ctx.fillText(entry.name,1672*(.268+.274/2),941*.265-7);
    ctx.strokeStyle="#80532c";ctx.beginPath();ctx.moveTo(1672*.268,941*.30);ctx.lineTo(1672*(.268+.274),941*.30);ctx.stroke();
    ctx.font='italic 27px "Catalog Lora"';ctx.fillStyle="#45220f";ctx.fillText("Combate corpo a corpo",1672*(.278+.26/2),941*.33);
    let bounds=entry.bounds;
    if(!bounds){const data=await sharp(entry.file).ensureAlpha().raw().toBuffer({resolveWithObject:true});
      let left=data.info.width,top=data.info.height,right=-1,bottom=-1;
      for(let y=0;y<data.info.height;y++)for(let x=0;x<data.info.width;x++)if(data.data[(y*data.info.width+x)*4+3]>32){left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);}
      bounds={left,top,right,bottom};
    }
    const sw=bounds.right-bounds.left+1,sh=bounds.bottom-bounds.top+1,box={x:1672*.28,y:941*.358,w:1672*.265,h:941*.483},scale=Math.min(box.w/sw,box.h/sh);
    ctx.drawImage(image,bounds.left,bounds.top,sw,sh,box.x+(box.w-sw*scale)/2,box.y+(box.h-sh*scale)/2,sw*scale,sh*scale);
    const page=raster.createCanvas(570,700);page.getContext("2d").drawImage(full,392,190,570,700,0,0,570,700);
    fs.writeFileSync(path.join(dir,entry.id+"-ficha.png"),page.toBuffer("image/png"));
    const x=(index%3)*570,y=Math.floor(index/3)*750;
    ink.font='600 17px "Catalog Lora"';ink.fillStyle="#e8d6b3";ink.textAlign="center";ink.fillText(entry.label,x+285,y+30);
    ink.drawImage(page,x,y+45,570,700);
    metrics.push({id:entry.id,sourceVisible:[sw,sh],designBox:box,displayScale:scale,requiresUpscaling:scale>1});
  }
  ink.fillStyle="#e8d6b3";ink.font='600 27px "Catalog Lora"';ink.textAlign="center";ink.fillText("Família Slimes",1425,975);
  ink.font='21px "Catalog Lora"';for(const [i,name]of ["Slime Límpido","Slime Venenoso","Slime Incandescente","Slime Glacial","Slime Relâmpago"].entries())ink.fillText(name,1425,1040+i*48);
  ink.font='17px "Catalog Lora"';ink.fillText("Prévia — não aplicada ao jogo",1425,1360);
  fs.writeFileSync(path.join(dir,"comparacao-slimes.png"),board.toBuffer("image/png"));
  fs.writeFileSync(path.join(dir,"comparison-metrics.json"),JSON.stringify({metrics,note:"Canvas comparison at the same catalog design coordinates; not native browser screenshot. Originals preserved; bounds used only for display."},null,2));
  console.log(JSON.stringify(metrics,null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
