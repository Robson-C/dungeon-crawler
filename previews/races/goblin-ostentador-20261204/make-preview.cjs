"use strict";
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),assert=require("node:assert/strict");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const {createCanvas,loadImage}=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const dir=__dirname,root=path.resolve(dir,"../../.."),hash=b=>crypto.createHash("sha256").update(b).digest("hex");
async function main(){
const prompts=JSON.parse(fs.readFileSync(path.join(dir,"prompts.json"))),canvas=createCanvas(1440,980),ctx=canvas.getContext("2d"),checks=[];
const backgroundFile=path.join(root,"assets/chaos-crawl-creation-floor.png"),background=await loadImage(backgroundFile);
ctx.fillStyle="#132126";ctx.fillRect(0,0,1440,980);ctx.textAlign="center";ctx.fillStyle="#f1d29b";ctx.font="bold 29px Georgia";ctx.fillText("GOBLIN OSTENTADOR — POSE DE SELEÇÃO",720,40);
ctx.font="17px Georgia";ctx.fillStyle="#b8c7c6";ctx.fillText("Três aparências · traje Aventureiro · braços relaxados",720,71);
const descriptions=["Rosto largo · nariz curto · sorriso convencido","Rosto fino · nariz curvo · olhar esperto","Queixo marcado · orelhas longas · expressão orgulhosa"];
for(const [i,v]of prompts.variants.entries()){
const bytes=fs.readFileSync(path.join(dir,v.file)),meta=await sharp(bytes).metadata(),raw=await sharp(bytes).ensureAlpha().raw().toBuffer();assert(meta.hasAlpha);let x0=meta.width,y0=meta.height,x1=-1,y1=-1,clear=0,solid=0;
for(let y=0;y<meta.height;y++)for(let x=0;x<meta.width;x++){const a=raw[(y*meta.width+x)*4+3];if(a===0)clear++;if(a>128)solid++;if(a>24){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}}assert(clear>0&&solid>0);
const bounds={left:x0,top:y0,width:x1-x0+1,height:y1-y0+1};const crop=await sharp(bytes).extract(bounds).png().toBuffer(),img=await loadImage(crop),cx=240+i*480;
ctx.fillStyle=i%2?"#1b2b30":"#19282d";ctx.fillRect(i*480+8,94,464,872);ctx.fillStyle="#f1d29b";ctx.font="bold 25px Georgia";ctx.fillText(v.id+" — "+v.name,cx,126);
const scale=Math.min(420/bounds.width,460/bounds.height),w=bounds.width*scale,h=bounds.height*scale;ctx.drawImage(img,cx-w/2,601-h,w,h);
ctx.fillStyle="#b8c7c6";ctx.font="15px Georgia";ctx.fillText(descriptions[i],cx,631);ctx.font="16px Georgia";ctx.fillText("No pedestal da seleção",cx,668);
const stage=createCanvas(580,300),ink=stage.getContext("2d");ink.drawImage(background,540,70,580,300,0,0,580,300);
const height=185,sw=bounds.width/bounds.height*height;ink.drawImage(img,813-540-sw/2,310-70-height,sw,height);
fs.writeFileSync(path.join(dir,"selecao-"+v.id.toLowerCase()+".png"),stage.toBuffer("image/png"));ctx.drawImage(stage,i*480+8,684,464,240);
ctx.fillStyle="#93aaa9";ctx.font="13px Georgia";ctx.fillText("Composição estática com o fundo atual do jogo",cx,949);
assert.equal(hash(bytes),hash(fs.readFileSync(v.generatedSource)));checks.push({id:v.id,file:v.file,sha256:hash(bytes),width:meta.width,height:meta.height,bounds,transparentPixels:clear,solidPixels:solid,exactOriginalCopy:true,stageHeight:185,stageAnchor:[813,310]});
}
fs.writeFileSync(path.join(dir,"comparacao-goblin.png"),canvas.toBuffer("image/png"));const result={result:"passed",tool:"image_gen built-in; deterministic cropping/scaling/composition only in Canvas",variants:checks,board:[1440,980],stage:{background:"assets/chaos-crawl-creation-floor.png",backgroundSha256:hash(fs.readFileSync(backgroundFile)),sourceCrop:[540,70,580,300],characterHeight:185,feetAnchor:[813,310]},scope:"Three static appearance proposals only",limitations:"Stage is a static composition using real art, not a native-browser screenshot or integrated game. Aesthetic approval belongs to user."};fs.writeFileSync(path.join(dir,"validacao.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify({result:"passed",variants:checks.length,board:result.board}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});

