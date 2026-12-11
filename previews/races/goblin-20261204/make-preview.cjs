"use strict";
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),assert=require("node:assert/strict");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const {createCanvas,loadImage}=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const dir=__dirname,hash=b=>crypto.createHash("sha256").update(b).digest("hex");
async function main(){
const prompts=JSON.parse(fs.readFileSync(path.join(dir,"prompts.json"))),canvas=createCanvas(1440,830),ctx=canvas.getContext("2d"),checks=[];
ctx.fillStyle="#132126";ctx.fillRect(0,0,1440,830);ctx.textAlign="center";ctx.fillStyle="#f1d29b";ctx.font="bold 29px Georgia";ctx.fillText("GOBLIN — AVENTUREIRO",720,39);
ctx.font="17px Georgia";ctx.fillStyle="#b8c7c6";ctx.fillText("Três propostas de aparência · mesmo traje aprovado",720,69);
const descriptions=["Esguio · orelhas longas · expressão alerta","Corpo largo · mandíbula forte · pequenas presas","Rosto anguloso · nariz curvo · olhar desconfiado"];
for(const [i,v]of prompts.variants.entries()){
const bytes=fs.readFileSync(path.join(dir,v.file)),meta=await sharp(bytes).metadata(),raw=await sharp(bytes).ensureAlpha().raw().toBuffer();assert(meta.hasAlpha);
let x0=meta.width,y0=meta.height,x1=-1,y1=-1,clear=0,solid=0;
for(let y=0;y<meta.height;y++)for(let x=0;x<meta.width;x++){const a=raw[(y*meta.width+x)*4+3];if(a===0)clear++;if(a>128)solid++;if(a>24){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}}
assert(clear>0&&solid>0);const bounds={left:x0,top:y0,width:x1-x0+1,height:y1-y0+1};
const crop=await sharp(bytes).extract(bounds).png().toBuffer(),img=await loadImage(crop),cx=240+i*480;
ctx.fillStyle=i%2?"#1b2b30":"#19282d";ctx.fillRect(i*480+8,92,464,726);
ctx.fillStyle="#f1d29b";ctx.font="bold 25px Georgia";ctx.fillText(v.id+" — "+v.name,cx,124);
const scale=Math.min(430/bounds.width,480/bounds.height),w=bounds.width*scale,h=bounds.height*scale;
ctx.drawImage(img,cx-w/2,614-h,w,h);
ctx.fillStyle="#b8c7c6";ctx.font="15px Georgia";ctx.fillText(descriptions[i],cx,646);
ctx.font="14px Georgia";ctx.fillText("Amostra a 112 px",cx,678);
const smallScale=112/bounds.height;ctx.drawImage(img,cx-bounds.width*smallScale/2,800-112,bounds.width*smallScale,112);
assert.equal(hash(bytes),hash(fs.readFileSync(v.generatedSource)));
checks.push({id:v.id,file:v.file,sha256:hash(bytes),width:meta.width,height:meta.height,bounds,transparentPixels:clear,solidPixels:solid,exactOriginalCopy:true});
}
fs.writeFileSync(path.join(dir,"comparacao-goblin.png"),canvas.toBuffer("image/png"));
const result={result:"passed",tool:"image_gen built-in; composition only in Node/Canvas",variants:checks,board:[1440,830],smallHeight:112,scope:"Stationary proposals only; no animation or game integration",limitations:"Visual preference is decided by user. No native browser or gameplay test."};
fs.writeFileSync(path.join(dir,"validacao.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify({result:result.result,variants:checks.length,board:result.board}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});

