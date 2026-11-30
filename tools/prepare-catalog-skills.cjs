"use strict";
// UI backgrounds only. Existing skill/item illustrations are never rewritten.
const fs=require("node:fs"),path=require("node:path");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),dest=path.join(root,"assets/catalog/skills");
async function prepareCatalogSkills(){
  fs.mkdirSync(dest,{recursive:true});
  const load=file=>raster.loadImage(path.join(root,file));
  const [items,skills,cleanItems]=await Promise.all([
    load("assets/catalog/items-background.webp"),
    load("docs/catalogo-amostras/habilidades-v2/fundo-habilidades.png"),
    load("docs/catalogo-amostras/habilidades-v2/itens-sem-paginacao.png")
  ]);
  const canvas=raster.createCanvas(1672,941),ctx=canvas.getContext("2d");
  function part(image,x,y,w,h,edges){
    const tile=raster.createCanvas(w,h),p=tile.getContext("2d");
    p.drawImage(image,x/1672*image.width,y/941*image.height,w/1672*image.width,h/941*image.height,0,0,w,h);
    const pixels=p.getImageData(0,0,w,h);
    for(let row=0;row<h;row++)for(let col=0;col<w;col++){
      const alpha=Math.max(0,Math.min(1,edges[0]?col/edges[0]:1,edges[1]?(w-1-col)/edges[1]:1,edges[2]?row/edges[2]:1,edges[3]?(h-1-row)/edges[3]:1));
      pixels.data[(row*w+col)*4+3]=Math.round(pixels.data[(row*w+col)*4+3]*alpha);
    }
    p.putImageData(pixels,0,0);ctx.drawImage(tile,x,y);
  }
  ctx.drawImage(skills,0,0,1672,941);
  // Title and return button share the exact approved artwork across all tabs.
  // Feather only empty margins, never the lettering or the panel frames.
  part(items,480,0,720,108,[14,14,0,5]);
  part(items,20,12,355,83,[5,5,4,6]);
  fs.writeFileSync(path.join(dest,"background.png"),canvas.toBuffer("image/png"));
  ctx.clearRect(0,0,1672,941);ctx.drawImage(items,0,0,1672,941);
  // Keep the entire Items page intact except the obsolete baked pager below it.
  part(cleanItems,500,852,680,89,[24,24,7,0]);
  fs.writeFileSync(path.join(dest,"items-background.png"),canvas.toBuffer("image/png"));
  console.log("Skills: shared header, empty gallery and clean floor for live pagers.");
}
module.exports=prepareCatalogSkills;
if(require.main===module)prepareCatalogSkills().catch(error=>{console.error(error);process.exitCode=1;});
