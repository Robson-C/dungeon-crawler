"use strict";
// Preview-only: crop/scale whole figures and compose a comparison. No anatomy,
// coloring, animation, weapons or active runtime files are drawn/modified.
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const folder=__dirname,root=path.resolve(folder,"../../../.."),hash=b=>crypto.createHash("sha256").update(b).digest("hex");
async function bounds(bytes){const {data,info}=await sharp(bytes).ensureAlpha().raw().toBuffer({resolveWithObject:true});let l=info.width,t=info.height,r=-1,b=-1;for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++)if(data[(y*info.width+x)*4+3]>8){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}if(r<l)throw Error("Empty image");return{left:l,top:t,width:r-l+1,height:b-t+1};}
async function main(){
  const recordsFile=path.join(folder,"prompts.json"),data=JSON.parse(fs.readFileSync(recordsFile)),base=JSON.parse(fs.readFileSync(path.join(folder,"base.json")));
  const metadata=[];fs.mkdirSync(path.join(folder,"reducoes"),{recursive:true});
  for(const v of data.variants){
    if(!v.generatedSource)throw Error("Missing generation receipt: "+v.id);
    const target=path.join(folder,v.file||v.id+".png");if(!fs.existsSync(target))fs.copyFileSync(v.generatedSource,target);
    const bytes=fs.readFileSync(target),meta=await sharp(bytes).metadata(),b=await bounds(bytes);
    if(!meta.hasAlpha||meta.width<1024)throw Error("Preview needs a large transparent source");
    if(b.left<8||b.top<8||meta.width-b.left-b.width<8||meta.height-b.top-b.height<8)throw Error("Insufficient margin: "+v.id);
    const {data:pixels,info}=await sharp(bytes).ensureAlpha().raw().toBuffer({resolveWithObject:true});let clear=0;for(let i=3;i<pixels.length;i+=4)if(pixels[i]===0)clear++;if(clear/(info.width*info.height)<.3)throw Error("Opaque background: "+v.id);
    const reductions=[];for(const h of [112,56,21]){const w=Math.round(b.width*h/b.height),file="reducoes/"+v.id+"-"+h+".png";await sharp(bytes).extract(b).resize(w,h,{kernel:"lanczos3"}).png().toFile(path.join(folder,file));reductions.push({height:h,width:w,path:file,scale:h/b.height});}
    Object.assign(v,{file:path.basename(target),sha256:hash(bytes),nativeSize:[meta.width,meta.height],visibleBounds:b,transparentFraction:clear/(info.width*info.height),reductions});metadata.push({id:v.id,alpha:true,margins:true,nativeSize:v.nativeSize,sha256:v.sha256});
  }
  const preservedPrevious=[];for(const[file,expected]of Object.entries(base.previousPreviewsPreserved||{})){if(hash(fs.readFileSync(path.join(root,file)))!==expected)throw Error("V1 source changed: "+file);preservedPrevious.push(file);}const preserved=[];for(const [file,expected]of Object.entries(base.hashes)){if(hash(fs.readFileSync(path.join(root,file)))!==expected)throw Error("Active file changed: "+file);preserved.push(file);}
  raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Ghost Lora");const c=raster.createCanvas(1680,1050),ctx=c.getContext("2d");ctx.fillStyle="#12221f";ctx.fillRect(0,0,c.width,c.height);ctx.font='600 32px "Ghost Lora"';ctx.fillStyle="#f1d39a";ctx.fillText("Fantasma · Persistência",36,49);ctx.font='20px "Ghost Lora"';ctx.fillStyle="#c6c7b8";ctx.fillText("Corpo e roupas espectrais · três formas de persistir",36,82);
  const captions=Object.fromEntries(data.variants.map(v=>[v.id,v.caption]));
  for(let i=0;i<data.variants.length;i++){
    const v=data.variants[i],x=28+i*552,w=528;ctx.fillStyle="#1b302c";ctx.fillRect(x,109,w,698);
    const im=await raster.loadImage(path.join(folder,v.file)),b=v.visibleBounds,s=Math.min(462/b.width,624/b.height);ctx.save();ctx.globalAlpha=v.previewOpacity||1;ctx.drawImage(im,b.left,b.top,b.width,b.height,x+(w-b.width*s)/2,141+(624-b.height*s)/2,b.width*s,b.height*s);ctx.restore();
    ctx.fillStyle="#f1d39a";ctx.font='600 27px "Ghost Lora"';ctx.fillText(v.label,x+20,845);ctx.fillStyle="#c9cbbd";ctx.font='19px "Ghost Lora"';ctx.fillText(captions[v.id],x+20,879);
    ctx.font='16px "Ghost Lora"';ctx.fillStyle="#9fae9f";ctx.fillText("Leitura reduzida: 112 / 56 / 21 px",x+20,912);
    for(let n=0;n<v.reductions.length;n++){const r=v.reductions[n],ri=await raster.loadImage(path.join(folder,r.path));ctx.save();ctx.globalAlpha=v.previewOpacity||1;ctx.drawImage(ri,x+45+n*146,1032-r.height,r.width,r.height);ctx.restore();}
  }
  fs.writeFileSync(path.join(folder,"comparacao.png"),c.toBuffer("image/png"));
  data.state="prepared-awaiting-visual-inspection";fs.writeFileSync(recordsFile,JSON.stringify(data,null,2)+"\n");
  const result={result:"passed",variants:3,metadata,preservedActiveFiles:preserved,preservedPreviousPreviews:preservedPrevious,productionApplied:false,selection:null,limitations:"Whole-image crop/reduction/composition and alpha checks; visual inspection and user choice still required; no animation/gameplay/native browser claimed"};
  fs.writeFileSync(path.join(folder,"validation.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify({result:"passed",variants:3,preserved:preserved.length,comparison:path.join(folder,"comparacao.png")},null,2));
}
main().catch(e=>{console.error(e.stack);process.exitCode=1;});
