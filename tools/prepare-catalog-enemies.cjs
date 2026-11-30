"use strict";
// Bestiary UI preparation only. Creature art and combat definitions stay intact.
const fs=require("node:fs"),path=require("node:path");
const modules={paths:[path.dirname(process.execPath)]};
const sharp=require(require.resolve("sharp",modules)),raster=require(require.resolve("@napi-rs/canvas",modules));
const root=path.resolve(__dirname,".."),dest=path.join(root,"assets/catalog/enemies");
async function prepareCatalogEnemies(){
  fs.mkdirSync(dest,{recursive:true});
  const load=file=>raster.loadImage(path.join(root,file));
  const [items,clean,header]=await Promise.all([
    load("assets/catalog/items-background.webp"),
    load("docs/catalogo-amostras/inimigos-v2/livro-sem-linhas.png"),load("docs/catalogo-amostras/inimigos-v2/cabecalho-inimigos.png")
  ]);
  const canvas=raster.createCanvas(1672,941),ctx=canvas.getContext("2d");ctx.drawImage(clean,0,0,1672,941);
  function headerPart(image,x,y,w,h,edges){
    const part=raster.createCanvas(w,h),p=part.getContext("2d");
    p.drawImage(image,x/1672*image.width,y/941*image.height,w/1672*image.width,h/941*image.height,0,0,w,h);
    const mask=raster.createCanvas(w,h),m=mask.getContext("2d"),pixels=m.createImageData(w,h);
    for(let row=0;row<h;row++)for(let col=0;col<w;col++){
      const a=Math.max(0,Math.min(1,edges[0]?col/edges[0]:1,edges[1]?(w-1-col)/edges[1]:1,edges[2]?row/edges[2]:1,edges[3]?(h-1-row)/edges[3]:1));
      pixels.data[(row*w+col)*4+3]=Math.round(a*255);
    }
    m.putImageData(pixels,0,0);p.globalCompositeOperation="destination-in";p.drawImage(mask,0,0);ctx.drawImage(part,x,y);
  }
  // Apply only title/back/navigation, with transitions in their empty margins.
  // No straight full-width cut through the torches or the book's top edge.
  headerPart(header,260,92,1160,99,[14,14,3,5]);
  headerPart(items,480,0,720,108,[14,14,0,5]);
  headerPart(items,20,12,355,83,[5,5,4,6]);
  fs.writeFileSync(path.join(dest,"background.png"),canvas.toBuffer("image/png"));
  for(const [name,rect,width,height]of [
    ["family.png",{left:396,top:80,width:743,height:256},236,101],
    ["level.png",{left:22,top:458,width:1494,height:199},340,50]
  ])await sharp(path.join(root,"docs/catalogo-amostras/itens-v2/placas.png")).extract(rect)
    .resize(width,height,{fit:"fill"}).png().toFile(path.join(dest,name));
  console.log("Bestiary: blank table paper, shared header, coherent family/level plaques.");
}
module.exports=prepareCatalogEnemies;
if(require.main===module)prepareCatalogEnemies().catch(error=>{console.error(error);process.exitCode=1;});
