"use strict";
// Sample only: writes exclusively under this folder, never into active assets.
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),vm=require("node:vm");
const modules={paths:[path.dirname(process.execPath)]};
const sharp=require(require.resolve("sharp",modules)),raster=require(require.resolve("@napi-rs/canvas",modules));
const folder=__dirname,root=path.resolve(folder,"../../.."),file=path.join(folder,"producao.json");
const sha=bytes=>crypto.createHash("sha256").update(bytes).digest("hex");
async function bounds(bytes){
  const {data,info}=await sharp(bytes).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  let left=info.width,top=info.height,right=-1,bottom=-1,transparent=0;
  for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++){
    const alpha=data[(y*info.width+x)*4+3];if(!alpha)transparent++;
    if(alpha>8){left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);}
  }
  if(right<left)throw Error("Empty alpha silhouette");
  if(!transparent)throw Error("Image has no transparent background");
  for(const [x,y]of [[0,0],[info.width-1,0],[0,info.height-1],[info.width-1,info.height-1]])
    if(data[(y*info.width+x)*4+3]!==0)throw Error("Corner is not transparent");
  return{size:[info.width,info.height],crop:{left,top,width:right-left+1,height:bottom-top+1},transparentFraction:transparent/(info.width*info.height)};
}
async function fit(bytes,width,height,contentWidth,contentHeight){
  const measured=await bounds(bytes),crop=measured.crop;
  const scale=Math.min(contentWidth/crop.width,contentHeight/crop.height,1);
  const w=Math.max(1,Math.round(crop.width*scale)),h=Math.max(1,Math.round(crop.height*scale));
  const offset={left:Math.floor((width-w)/2),top:Math.floor((height-h)/2)};
  const small=await sharp(bytes).extract(crop).resize(w,h,{kernel:"lanczos3"}).png().toBuffer();
  const output=await sharp({create:{width,height,channels:4,background:"#00000000"}}).composite([{input:small,...offset}]).png().toBuffer();
  return{output,registration:{...measured,scale,resized:[w,h],offset,output:[width,height]}};
}
async function main(){
  const data=JSON.parse(fs.readFileSync(file,"utf8"));
  if(data.redesign.length!==7||data.preserve.length!==18||data.samples.length!==3)throw Error("Approved scope changed");
  const box=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,"items.js"),"utf8"),box);
  const items=vm.runInContext("itemCatalog",box);
  for(const sub of ["fontes","mestras","amostras-256","detalhes","cartoes","tamanho-90"])fs.mkdirSync(path.join(folder,sub),{recursive:true});
  const slot=await raster.loadImage(path.join(root,"assets/catalog/items/slot.png"));
  for(const sample of data.samples){
    const source=path.join(folder,sample.source);
    if(!fs.existsSync(source))fs.copyFileSync(sample.generatedSource,source);
    const original=fs.readFileSync(source),originalMeta=await sharp(original).metadata();
    if(originalMeta.width<1024)throw Error("Generation too small for a real high-resolution master");
    const master=await fit(original,1024,640,960,544);
    fs.writeFileSync(path.join(folder,sample.master),master.output);
    const runtime=await fit(master.output,256,160,248,144);
    const detail=await fit(master.output,600,420,568,388);
    fs.writeFileSync(path.join(folder,"amostras-256",sample.id+".png"),runtime.output);
    fs.writeFileSync(path.join(folder,"detalhes",sample.id+".png"),detail.output);
    // Same orientation and fit as the actual catalog, sourced from the master.
    const masterBox=(await bounds(master.output)).crop;
    const rotated=await sharp(master.output).extract(masterBox).rotate(-45,{background:"#00000000"}).png().toBuffer();
    const icon=await fit(rotated,138,140,110,112);
    const iconImage=await raster.loadImage(icon.output),card=raster.createCanvas(138,140),ctx=card.getContext("2d");
    ctx.drawImage(slot,0,0);ctx.drawImage(iconImage,0,0);
    const cardBytes=card.toBuffer("image/png");
    fs.writeFileSync(path.join(folder,"cartoes",sample.id+".png"),cardBytes);
    const tiny=await sharp(cardBytes).resize({width:90,kernel:"lanczos3"}).png().toBuffer();
    fs.writeFileSync(path.join(folder,"tamanho-90",sample.id+".png"),tiny);
    const old=items.find(i=>i.id===sample.id);
    sample.originalGameIcon=old.icon;sample.originalGameIconSha256=sha(fs.readFileSync(path.join(root,old.icon)));
    sample.sourceSha256=sha(original);sample.sourceSize=[originalMeta.width,originalMeta.height];
    sample.masterSha256=sha(master.output);sample.masterRegistration=master.registration;
    sample.masterAlpha=await bounds(master.output);
    sample.outputs={runtimeSample:{path:`amostras-256/${sample.id}.png`,sha256:sha(runtime.output),registration:runtime.registration,notRegisteredInGame:true},detail:{path:`detalhes/${sample.id}.png`,sha256:sha(detail.output),registration:detail.registration},card:{path:`cartoes/${sample.id}.png`,size:[138,140],sha256:sha(cardBytes)},small:{path:`tamanho-90/${sample.id}.png`,width:90,sha256:sha(tiny)}};
    sample.refs=sample.refs.map(p=>p.replace(root.replaceAll("\\","/")+"/","").replace(root+path.sep,""));
  }
  fs.writeFileSync(file,JSON.stringify(data,null,2)+"\n");
  raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Sample Lora");
  const board=raster.createCanvas(1160,990),ctx=board.getContext("2d");
  ctx.fillStyle="#11201f";ctx.fillRect(0,0,1160,990);
  const text=(s,x,y,size=22,color="#f0dfba",align="left")=>{ctx.fillStyle=color;ctx.font=`600 ${size}px "Sample Lora"`;ctx.textAlign=align;ctx.fillText(s,x,y);};
  text("Armas — amostra do padrão equilibrado",28,44,30);
  text("18 artes preservadas · 7 redesenhos previstos · nenhuma substituição no jogo",28,75,17,"#b9b5a0");
  text("Referências preservadas",28,116,21,"#d9b970");
  const refs=[["curved-sabre","Sabre"],["crystal-sword","Espada de cristal"],["machado-de-ferro","Machado de ferro"],["machado-draconico","Machado dracônico"],["peixe-parrudo","Peixe"],["cenoura-gigante","Cenoura"]];
  for(let i=0;i<refs.length;i++){const [id,name]=refs[i],x=83+i*168;const img=await raster.loadImage(path.join(root,"assets/catalog/items/tile-"+id+".png"));ctx.drawImage(img,x,135,138,140);text(name,x+69,297,15,"#d5c8aa","center");}
  ctx.strokeStyle="#9a793c66";ctx.beginPath();ctx.moveTo(28,321);ctx.lineTo(1132,321);ctx.stroke();
  const names={"short-sword":"Espada curta","machado-de-batalha":"Machado de batalha",florete:"Florete"};
  for(let i=0;i<data.samples.length;i++){
    const sample=data.samples[i],x=202+i*309; text(names[sample.id],x+102,360,21,"#e8c77e","center");
    const old=await raster.loadImage(path.join(root,"assets/catalog/items/tile-"+sample.id+".png"));
    const fresh=await raster.loadImage(path.join(folder,"cartoes",sample.id+".png"));
    ctx.drawImage(old,x,382,207,210);ctx.drawImage(fresh,x,635,207,210);
    const small=await raster.loadImage(path.join(folder,"tamanho-90",sample.id+".png"));ctx.drawImage(small,x+58,875);
  }
  text("Atual",28,489,22,"#b9b5a0");text("Amostra",28,742,22,"#e8c77e");
  text("Leitura em",28,912,17,"#b9b5a0");text("90 pixels",28,936,17,"#b9b5a0");
  fs.writeFileSync(path.join(folder,"comparacao.png"),board.toBuffer("image/png"));
  // A separate high-resolution overview without slot frames.
  const detailBoard=raster.createCanvas(1200,720),d=detailBoard.getContext("2d");d.fillStyle="#142422";d.fillRect(0,0,1200,720);
  for(let i=0;i<data.samples.length;i++){
    const sample=data.samples[i],bytes=fs.readFileSync(path.join(folder,"detalhes",sample.id+".png"));
    const img=await raster.loadImage(bytes),b=(await bounds(bytes)).crop,scale=Math.min(680/b.width,190/b.height);
    const w=b.width*scale,h=b.height*scale;
    d.drawImage(img,b.left,b.top,b.width,b.height,20+(680-w)/2,i*240+(240-h)/2,w,h);
    d.fillStyle="#e8c77e";d.font='600 24px "Sample Lora"';d.fillText(names[sample.id],745,i*240+120);
  }
  fs.writeFileSync(path.join(folder,"detalhes.png"),detailBoard.toBuffer("image/png"));
  console.log(JSON.stringify({samples:data.samples.map(s=>({id:s.id,source:s.sourceSize,master:s.masterRegistration.output,alpha:s.masterAlpha.transparentFraction})),comparison:path.join(folder,"comparacao.png"),activeGameModified:false},null,2));
}
main().catch(error=>{console.error(error.stack);process.exitCode=1;});
