"use strict";
// Isolated item-tab preparation. It does not touch menu/bestiary/skill assets.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),crypto=require("node:crypto");
const modules={paths:[path.dirname(process.execPath)]};
const sharp=require(require.resolve("sharp",modules)),raster=require(require.resolve("@napi-rs/canvas",modules));
const root=path.resolve(__dirname,".."),source=path.join(root,"docs/catalogo-amostras/itens-v2"),dest=path.join(root,"assets/catalog/items");
async function prepareCatalogItems(){
  fs.mkdirSync(dest,{recursive:true});
  const box=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,"items.js"),"utf8"),box);
  const items=vm.runInContext("itemCatalog",box);
  // Every icon comes from the same original file as gameplay. No exceptions
  // for sample artwork: the reference defines the slot, not a different item.
  const base=await sharp(path.join(source,"slot.png")).resize(138,140,{fit:"fill"}).png().toBuffer();
  fs.writeFileSync(path.join(dest,"slot.png"),base);
  const background=await raster.loadImage(base),sources=[];
  for(const item of items){
      let bytes=await sharp(path.join(root,item.icon)).trim({background:"#00000000"}).png().toBuffer();
      if(item.category==="weapon"){
        const rotated=await sharp(bytes).rotate(-45,{background:"#00000000"}).png().toBuffer();
        bytes=await sharp(rotated).trim({background:"#00000000"}).png().toBuffer();
      }
      const icon=await raster.loadImage(bytes),canvas=raster.createCanvas(138,140),ctx=canvas.getContext("2d");
      ctx.drawImage(background,0,0);const scale=Math.min(110/icon.width,112/icon.height);
      ctx.drawImage(icon,(138-icon.width*scale)/2,(140-icon.height*scale)/2,icon.width*scale,icon.height*scale);
      fs.writeFileSync(path.join(dest,"tile-"+item.id+".png"),canvas.toBuffer("image/png"));
    fs.copyFileSync(path.join(root,"assets/catalog","detail-"+item.id+".webp"),path.join(dest,"detail-"+item.id+".webp"));
    sources.push({id:item.id,icon:item.icon,sha256:crypto.createHash("sha256").update(fs.readFileSync(path.join(root,item.icon))).digest("hex"),thumbnailPose:item.category==="weapon"?"original icon rotated -45 degrees":"original icon",detailSource:"assets/catalog/detail-"+item.id+".webp"});
  }
  // The plaques are whole generated objects: no borrowed center strip and no
  // border-image slices stretching the stone or duplicating frame fragments.
  for(const [name,rect,width,height]of [
    ["filter.png",{left:396,top:80,width:743,height:256},128,58],
    ["heading.png",{left:22,top:458,width:1494,height:199},340,42],
    ["badge.png",{left:309,top:776,width:921,height:178},172,40]
  ])await sharp(path.join(source,"placas.png")).extract(rect).resize(width,height,{fit:"fill"}).png().toFile(path.join(dest,name));
  fs.writeFileSync(path.join(dest,"sources.json"),JSON.stringify(sources,null,2));
  console.log(JSON.stringify({items:items.length,allIcons:"original game icons",output:"assets/catalog/items"}));
}
module.exports=prepareCatalogItems;
if(require.main===module)prepareCatalogItems().catch(error=>{console.error(error);process.exitCode=1;});
