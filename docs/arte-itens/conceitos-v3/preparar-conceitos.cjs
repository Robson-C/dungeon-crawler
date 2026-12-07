"use strict";
// Isolated concept previews. Never writes to active game assets or item rules.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),crypto=require("node:crypto");
const modules={paths:[path.dirname(process.execPath)]},sharp=require(require.resolve("sharp",modules)),raster=require(require.resolve("@napi-rs/canvas",modules));
const folder=__dirname,root=path.resolve(folder,"../../.."),hash=b=>crypto.createHash("sha256").update(b).digest("hex");
async function bounds(bytes){
  const {data,info}=await sharp(bytes).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  let left=info.width,top=info.height,right=-1,bottom=-1,transparent=0;
  for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++){const a=data[(y*info.width+x)*4+3];if(!a)transparent++;if(a>8){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}}
  if(right<left||!transparent)throw Error("Missing artwork or true transparency");
  // Generated sources can contain alpha1 quantization dust. Use the same
  // visible-alpha threshold as the crop; final masters get clean padded edges.
  const cornerAlpha=[[0,0],[info.width-1,0],[0,info.height-1],[info.width-1,info.height-1]].map(([x,y])=>data[(y*info.width+x)*4+3]);
  if(cornerAlpha.some(a=>a>8))throw Error("Visible opaque corner");
  return{size:[info.width,info.height],crop:{left,top,width:right-left+1,height:bottom-top+1},transparentFraction:transparent/(info.width*info.height),cornerAlpha};
}
async function fit(bytes,width,height,maxWidth,maxHeight){
  const b=await bounds(bytes),r=b.crop,scale=Math.min(1,maxWidth/r.width,maxHeight/r.height),w=Math.max(1,Math.round(r.width*scale)),h=Math.max(1,Math.round(r.height*scale));
  const offset={left:Math.floor((width-w)/2),top:Math.floor((height-h)/2)};
  const resized=await sharp(bytes).extract(r).resize(w,h,{kernel:"lanczos3"}).png().toBuffer();
  const output=await sharp({create:{width,height,channels:4,background:"#00000000"}}).composite([{input:resized,...offset}]).png().toBuffer();
  return{output,registration:{...b,scale,resized:[w,h],offset,output:[width,height]}};
}
async function main(){
  const file=path.join(folder,"producao.json"),data=JSON.parse(fs.readFileSync(file,"utf8"));
  if(data.concepts.length!==6)throw Error("Expected exactly six authorized concepts");
  const box=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,"items.js"),"utf8"),box);const items=vm.runInContext("itemCatalog",box);
  for(const name of ["fontes","mestras","detalhes","cartoes","tamanho-90"])fs.mkdirSync(path.join(folder,name),{recursive:true});
  const slot=await raster.loadImage(path.join(root,"assets/catalog/items/slot.png"));
  for(const item of data.concepts){
    const source=path.join(folder,item.source);if(!fs.existsSync(source))fs.copyFileSync(item.generatedSource,source);
    const original=fs.readFileSync(source),meta=await sharp(original).metadata();if(meta.width<1024)throw Error("Source too small");
    const master=await fit(original,1024,640,960,544);fs.writeFileSync(path.join(folder,item.master),master.output);
    const detail=await fit(master.output,600,420,568,388);fs.writeFileSync(path.join(folder,"detalhes",item.id+".png"),detail.output);
    const rotated=await sharp(master.output).extract((await bounds(master.output)).crop).rotate(-45,{background:"#00000000"}).png().toBuffer();
    const icon=await fit(rotated,138,140,110,112),image=await raster.loadImage(icon.output),card=raster.createCanvas(138,140),c=card.getContext("2d");c.drawImage(slot,0,0);c.drawImage(image,0,0);
    const bytes=card.toBuffer("image/png");fs.writeFileSync(path.join(folder,"cartoes",item.id+".png"),bytes);
    const small=await sharp(bytes).resize({width:90,kernel:"lanczos3"}).png().toBuffer();fs.writeFileSync(path.join(folder,"tamanho-90",item.id+".png"),small);
    item.sourceSize=[meta.width,meta.height];item.sourceSha256=hash(original);item.masterSha256=hash(master.output);item.masterRegistration=master.registration;item.masterAlpha=await bounds(master.output);
    item.outputs={detail:{path:`detalhes/${item.id}.png`,sha256:hash(detail.output),size:[600,420]},card:{path:`cartoes/${item.id}.png`,sha256:hash(bytes),size:[138,140]},small:{path:`tamanho-90/${item.id}.png`,sha256:hash(small),size:[90,91]}};
    const old=items.find(i=>i.id===item.id);item.activeName=old.name;item.activeIcon=old.icon;item.activeIconSha256=hash(fs.readFileSync(path.join(root,old.icon)));
    item.refs=item.refs.map(p=>p.replace(root.replaceAll("\\","/")+"/","").replace(root+path.sep,""));
    item.referenceHashes=Object.fromEntries(item.refs.map(p=>[p,hash(fs.readFileSync(path.resolve(root,p)))]));
  }
  fs.writeFileSync(file,JSON.stringify(data,null,2)+"\n");
  raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Concept Lora");
  const board=raster.createCanvas(1240,1090),ctx=board.getContext("2d");ctx.fillStyle="#11201f";ctx.fillRect(0,0,1240,1090);
  const text=(s,x,y,size=21,color="#eddfbf",align="left")=>{ctx.fillStyle=color;ctx.font=`600 ${size}px "Concept Lora"`;ctx.textAlign=align;ctx.fillText(s,x,y);};
  text("Armas — identidades com fantasia moderada",26,43,30);text("Estilo aprovado · um destaque por arma · estudos ainda não aplicados ao jogo",26,75,17,"#b7baa5");
  text("Referências preservadas",26,113,20,"#dcb674");
  const refs=[["curved-sabre","Sabre"],["crystal-sword","Cristal"],["machado-draconico","Machado dracônico"],["peixe-parrudo","Peixe"],["cenoura-gigante","Cenoura"],["frigideira-de-ferro","Frigideira"]];
  for(let i=0;i<refs.length;i++){const x=125+i*170,img=await raster.loadImage(path.join(root,"assets/catalog/items/tile-"+refs[i][0]+".png"));ctx.drawImage(img,x,136,110,112);text(refs[i][1],x+55,272,15,"#cfc5ad","center");}
  ctx.strokeStyle="#ad894d55";ctx.beginPath();ctx.moveTo(26,296);ctx.lineTo(1214,296);ctx.stroke();
  const labels={florete:["Florete de cristal","Cristal azul · guarda sóbria"],"machado-de-batalha":["Machado em brasa","Aço escuro · calor nos gumes"],"ancora-partida":["Âncora mineral","Ferro antigo · mineral verde-mar"],"espada-montante":["Montante de runas","Aço escuro · gravação dourada"],"martelo-de-guerra":["Martelo de ametista","Pedra escura · veios minerais"],alabarda:["Alabarda de osso","Osso polido · reforço de aço"]};
  for(let i=0;i<data.concepts.length;i++){const item=data.concepts[i],x=62+(i%3)*400,y=355+Math.floor(i/3)*376;const card=await raster.loadImage(path.join(folder,item.outputs.card.path)),small=await raster.loadImage(path.join(folder,item.outputs.small.path));text(labels[item.id][0],x+115,y-19,22,"#e6bd75","center");ctx.drawImage(card,x,y,230,233.333);ctx.drawImage(small,x+249,y+80);text("90 px",x+294,y+192,15,"#b7baa5","center");text(labels[item.id][1],x+165,y+266,16,"#d8ceb5","center");}
  text("Aparência proposta; não concede atributos, elementos ou habilidades fixas.",26,1068,16,"#b7baa5");
  fs.writeFileSync(path.join(folder,"prancha.png"),board.toBuffer("image/png"));
  // Same item order and 6-column geometry as the current second weapon page.
  const page=raster.createCanvas(848,340),p=page.getContext("2d");p.fillStyle="#11201f";p.fillRect(0,0,848,340);p.fillStyle="#dfc698";p.font='600 16px "Concept Lora"';p.fillText("Estudo da página 2 — frigideira preservada e seis propostas",5,23);
  const order=["frigideira-de-ferro","ancora-partida","espada-montante","machado-de-batalha","martelo-de-guerra","alabarda","florete"];
  for(let i=0;i<order.length;i++){const id=order[i],img=await raster.loadImage(id==="frigideira-de-ferro"?path.join(root,"assets/catalog/items/tile-"+id+".png"):path.join(folder,"cartoes",id+".png"));p.drawImage(img,2+(i%6)*142,36+Math.floor(i/6)*144);}
  fs.writeFileSync(path.join(folder,"pagina-2.png"),page.toBuffer("image/png"));
  const detailBoard=raster.createCanvas(1400,900),d=detailBoard.getContext("2d");d.fillStyle="#142422";d.fillRect(0,0,1400,900);
  for(let i=0;i<data.concepts.length;i++){const item=data.concepts[i],bytes=fs.readFileSync(path.join(folder,item.outputs.detail.path)),img=await raster.loadImage(bytes),b=(await bounds(bytes)).crop,scale=Math.min(630/b.width,208/b.height),w=b.width*scale,h=b.height*scale,x=20+(i%2)*700,y=Math.floor(i/2)*300;d.fillStyle="#e6bd75";d.font='600 22px "Concept Lora"';d.fillText(labels[item.id][0],x,y+30);d.drawImage(img,b.left,b.top,b.width,b.height,x+(650-w)/2,y+58+(210-h)/2,w,h);}
  fs.writeFileSync(path.join(folder,"detalhes.png"),detailBoard.toBuffer("image/png"));
  console.log(JSON.stringify({concepts:data.concepts.map(i=>({id:i.id,source:i.sourceSize,master:i.masterRegistration.output})),activeGameModified:false,board:path.join(folder,"prancha.png")},null,2));
}
main().catch(e=>{console.error(e.stack);process.exitCode=1;});
