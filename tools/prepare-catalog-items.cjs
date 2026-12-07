"use strict";
// Isolated item-tab preparation. It does not touch menu/bestiary/skill assets.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),crypto=require("node:crypto");
const modules={paths:[path.dirname(process.execPath)]};
const sharp=require(require.resolve("sharp",modules)),raster=require(require.resolve("@napi-rs/canvas",modules));
const root=path.resolve(__dirname,".."),source=path.join(root,"docs/catalogo-amostras/itens-v2"),dest=path.join(root,"assets/catalog/items");
async function prepareCatalogItems(options={}){
  fs.mkdirSync(dest,{recursive:true});
  const box=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,"items.js"),"utf8"),box);
  const allItems=vm.runInContext("itemCatalog",box);
  const only=options.only?new Set(options.only):null;
  const items=allItems.filter(item=>!only||only.has(item.id));
  if(only&&items.length!==only.size)throw Error("Unknown item in selective catalog preparation");
  const standard=JSON.parse(fs.readFileSync(path.join(root,"item-art-standard.json"),"utf8"));
  const catalogSources=JSON.parse(fs.readFileSync(path.join(root,"catalog-item-sources.json"),"utf8"));
  // Every view uses the same approved drawing as gameplay. Registered masters
  // supply sharp thumbnails; legacy items keep their original runtime source.
  const base=await sharp(path.join(source,"slot.png")).resize(138,140,{fit:"fill"}).png().toBuffer();
  if(!only)fs.writeFileSync(path.join(dest,"slot.png"),base);
  const background=await raster.loadImage(base),sources=[];
  for(const item of items){
      const approved=standard.weapons.find(w=>w.id===item.id);
      const catalogSource=catalogSources.items.find(i=>i.id===item.id);
      const master=approved||catalogSource?.master&&catalogSource;
      const thumbnailSource=master?.master||item.icon;
      if(master&&crypto.createHash("sha256").update(fs.readFileSync(path.join(root,thumbnailSource))).digest("hex")!==master.masterSha256)throw Error("Approved master changed: "+item.id);
      let bytes=await sharp(path.join(root,thumbnailSource)).trim({background:"#00000000"}).png().toBuffer();
      if(item.category==="weapon"){
        const rotated=await sharp(bytes).rotate(-45,{background:"#00000000"}).png().toBuffer();
        bytes=await sharp(rotated).trim({background:"#00000000"}).png().toBuffer();
      }
      const icon=await raster.loadImage(bytes),canvas=raster.createCanvas(138,140),ctx=canvas.getContext("2d");
      ctx.drawImage(background,0,0);const scale=Math.min(110/icon.width,112/icon.height);
      ctx.drawImage(icon,(138-icon.width*scale)/2,(140-icon.height*scale)/2,icon.width*scale,icon.height*scale);
      fs.writeFileSync(path.join(dest,"tile-"+item.id+".png"),canvas.toBuffer("image/png"));
    fs.copyFileSync(path.join(root,"assets/catalog","detail-"+item.id+".webp"),path.join(dest,"detail-"+item.id+".webp"));
    sources.push({id:item.id,icon:item.icon,sha256:crypto.createHash("sha256").update(fs.readFileSync(path.join(root,item.icon))).digest("hex"),thumbnailPose:item.category==="weapon"?(master?"approved master rotated -45 degrees":"original icon rotated -45 degrees"):"original icon",...(master?{thumbnailSource,masterSha256:master.masterSha256,artStandard:approved?"item-art-standard.json":"catalog-item-sources.json"}:{}),detailSource:"assets/catalog/detail-"+item.id+".webp"});
  }
  // The plaques are whole generated objects: no borrowed center strip and no
  // border-image slices stretching the stone or duplicating frame fragments.
  if(!only)for(const [name,rect,width,height]of [
    ["filter.png",{left:396,top:80,width:743,height:256},128,58],
    ["heading.png",{left:22,top:458,width:1494,height:199},340,42],
    ["badge.png",{left:309,top:776,width:921,height:178},172,40]
  ])await sharp(path.join(source,"placas.png")).extract(rect).resize(width,height,{fit:"fill"}).png().toFile(path.join(dest,name));
  const previous=only?JSON.parse(fs.readFileSync(path.join(dest,"sources.json"),"utf8")):[];
  const merged=only?previous.map(entry=>sources.find(s=>s.id===entry.id)||entry):sources;
  fs.writeFileSync(path.join(dest,"sources.json"),JSON.stringify(merged,null,2));
  console.log(JSON.stringify({items:items.length,allIcons:"original game icons",output:"assets/catalog/items"}));
}
module.exports=prepareCatalogItems;
if(require.main===module){const only=process.argv.find(a=>a.startsWith("--only="))?.slice(7).split(",");prepareCatalogItems({only}).catch(error=>{console.error(error);process.exitCode=1;});}
