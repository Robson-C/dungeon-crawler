"use strict";
// Offline preparation only: crops approved borders and combines the clean layers
// made with imagegen. The browser never reads pixels or depends on this tool.
const fs = require("node:fs"), path = require("node:path"),vm=require("node:vm");
const raster = require(require.resolve("@napi-rs/canvas", {paths:[path.dirname(process.execPath)]}));
const root = path.resolve(__dirname,".."), dest = path.join(root,"assets/catalog");
async function prepareMenuButton() {
  const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
  await sharp(path.join(root,"docs/catalogo-amostras/botao-catalogo-pedra.png"))
    .trim({background:"#00000000"}).resize(455,85,{fit:"fill"}).png()
    .toFile(path.join(dest,"menu-plaque.png"));
}
async function prepareMenuHelp() {
  const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
  const menuFile=path.join(root,"assets/chaos-crawl-menu.png");
  // Apply only the plaque silhouette. The title, Jogar and scene stay exact.
  const bytes=await sharp(path.join(root,"docs/catalogo-amostras/menu-base-antes-relevo.png")).composite([{
    input:path.join(root,"docs/catalogo-amostras/instrucoes-relevo.png"),left:599,top:514
  }]).png().toBuffer();
  fs.writeFileSync(menuFile,bytes);
}
async function main() {
  fs.mkdirSync(dest,{recursive:true});
  if(process.argv.includes("--menu-help-only")) {
    await prepareMenuHelp();console.log("Instruções plaque relief applied; all other menu pixels preserved.");return;
  }
  if(process.argv.includes("--menu-only")) {
    await prepareMenuButton();console.log("Catalog menu button prepared from the complete stone artwork.");return;
  }
  const load = file => raster.loadImage(path.join(root,file));
  const [items,skills,clean,book] = await Promise.all([
    load("docs/catalogo-amostras/itens.png"), load("docs/catalogo-amostras/habilidades.png"),
    load("assets/catalog/items-background.webp"),load("docs/catalogo-amostras/inimigos.png")
  ]);
  const stone=await load("assets/catalog/enemies-background.webp");
  function frame(name,source,rect,inset,corner) {
    const [x,y,w,h] = rect, canvas = raster.createCanvas(w,h), ctx = canvas.getContext("2d");
    ctx.beginPath(); ctx.moveTo(corner,0); ctx.lineTo(w-corner,0);ctx.lineTo(w,corner);
    ctx.lineTo(w,h-corner);ctx.lineTo(w-corner,h);ctx.lineTo(corner,h);ctx.lineTo(0,h-corner);
    ctx.lineTo(0,corner);ctx.closePath();ctx.clip();
    ctx.drawImage(source,x,y,w,h,0,0,w,h);
    const [ix,iy]=Array.isArray(inset)?inset:[inset,inset];
    ctx.drawImage(stone,180,350,110,110,ix,iy,w-2*ix,h-2*iy);
    if(name==="heading-plaque.png"){
      // The source heading has an irregular right tip. Reuse its intact left
      // cap and continuous top/bottom edge so longer live labels keep a frame.
      const copy=raster.createCanvas(w,h);copy.getContext("2d").drawImage(canvas,0,0);
      ctx.drawImage(copy,40,0,40,h,40,0,w-80,h);
      ctx.save();ctx.translate(w,0);ctx.scale(-1,1);ctx.drawImage(copy,0,0,40,h,0,0,40,h);ctx.restore();
    }
    fs.writeFileSync(path.join(dest,name),canvas.toBuffer("image/png"));
  }
  frame("item-slot.png",items,[133,335,138,140],17,15);
  frame("skill-card.png",skills,[449,234,322,270],15,24);
  frame("plaque.png",items,[262,249,117,58],13,19);
  await prepareMenuButton();
  await prepareMenuHelp();
  frame("heading-plaque.png",items,[1158,501,300,40],[25,4],17);
  frame("enemy-plaque.png",book,[143,353,237,102],14,20);
  frame("level-plaque.png",book,[1056,231,340,50],[25,5],19);
  frame("caption-plaque.png",skills,[120,448,292,47],[15,5],16);
  const sharp = require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
  const box=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,"items.js"),"utf8"),box);
  const catalog=vm.runInContext("itemCatalog",box);
  const approved=[...catalog.filter(x=>x.category==="head").slice(0,3),...catalog.filter(x=>x.category==="armor").slice(0,3),
    ...catalog.filter(x=>x.category==="boots").slice(0,3),...["short-sword","curved-sabre","crystal-sword"].map(id=>catalog.find(x=>x.id===id)),
    ...catalog.filter(x=>x.category==="necklace").slice(0,3),...catalog.filter(x=>x.category==="ring").slice(0,3)];
  const normalFrame=await raster.loadImage(path.join(dest,"item-slot.png"));
  const edge=raster.createCanvas(138,140),edgeContext=edge.getContext("2d");
  edgeContext.drawImage(normalFrame,0,0,138,140);edgeContext.clearRect(20,20,98,100);
  for(const [index,item]of approved.entries()){
    const canvas=raster.createCanvas(138,140),ctx=canvas.getContext("2d");
    ctx.beginPath();ctx.moveTo(15,0);ctx.lineTo(123,0);ctx.lineTo(138,15);ctx.lineTo(138,125);
    ctx.lineTo(123,140);ctx.lineTo(15,140);ctx.lineTo(0,125);ctx.lineTo(0,15);ctx.closePath();ctx.clip();
    ctx.drawImage(items,[133,277,421,566,710,854][index%6],[335,484,633][Math.floor(index/6)],138,140,0,0,138,140);
    // Selection is live CSS, so do not bake the sample's selected sword border.
    if(index===11)ctx.drawImage(edge,0,0);
    fs.writeFileSync(path.join(dest,"tile-"+item.id+".png"),canvas.toBuffer("image/png"));
  }
  const detailPreparation=require("./prepare-catalog-details.cjs"),detailSources=detailPreparation.readManifest();
  for(const item of catalog){
    const entry=detailSources.items.find(i=>i.id===item.id);
    if(entry?.master)await detailPreparation.prepareDetail(entry);
    else await sharp(path.join(root,item.icon)).trim({background:"#00000000"}).webp({quality:96}).toFile(path.join(dest,"detail-"+item.id+".webp"));
  }
  fs.writeFileSync(path.join(root,"catalog-item-sources.json"),JSON.stringify(detailSources,null,2)+"\n");
  // Skill pictures come from clean originals, never from a UI mockup with labels.
  await require("./prepare-catalog-skill-illustrations.cjs")();
  const names={skeleton:"esqueleto-sem-cabeca",slime:"gosma",rat:"rato",beetle:"carapaca",armor:"armadura-possuida"};
  const approvedPortraits=JSON.parse(fs.readFileSync(path.join(root,"assets/catalog/portrait-illustrations.json"),"utf8"));
  // Dedicated approved portraits are rebuilt by prepare-pool-catalog, never by legacy concepts.
  for(const [id,name]of Object.entries(names).filter(([id])=>!approvedPortraits.some(entry=>entry.id===id))) await sharp(path.join(root,"assets/enemies/concepts",name+".png"))
    .trim({background:"#00000000"}).resize({width:600,height:640,fit:"inside",withoutEnlargement:true})
    .webp({quality:96}).toFile(path.join(dest,"enemy-"+id+".webp"));
  await require("./prepare-catalog-items.cjs")();
  await require("./prepare-catalog-enemies.cjs")();
  await require("./prepare-catalog-skills.cjs")();
  console.log("Catalog borders and five creature illustrations prepared from approved art.");
}
main().catch(error=>{console.error(error);process.exitCode=1;});
