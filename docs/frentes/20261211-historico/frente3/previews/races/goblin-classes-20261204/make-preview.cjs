"use strict";
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),assert=require("node:assert/strict");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const {createCanvas,loadImage}=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const dir=__dirname,hash=b=>crypto.createHash("sha256").update(b).digest("hex");
async function main(){
const prompts=JSON.parse(fs.readFileSync(path.join(dir,"prompts.json"))),classes=JSON.parse(fs.readFileSync(path.join(dir,"classes.json")));
assert.equal(prompts.jobs.length,9);assert(prompts.jobs.every(j=>j.status==="generated"));
const jobs=[{id:"adventurer",name:"Aventureiro",file:"goblin-adventurer.png",generatedSource:path.resolve(dir,classes.approvedGoblin),reusedApproved:true},...prompts.jobs];
const width=2000,height=1320,canvas=createCanvas(width,height),ctx=canvas.getContext("2d"),checks=[];
ctx.fillStyle="#132126";ctx.fillRect(0,0,width,height);ctx.textAlign="center";ctx.fillStyle="#f1d29b";ctx.font="bold 33px Georgia";ctx.fillText("GOBLIN — DEZ CLASSES",width/2,40);
ctx.fillStyle="#b8c7c6";ctx.font="18px Georgia";ctx.fillText("B — Esguio · personalidade ostentadora · pose de seleção",width/2,72);
for(const [i,j]of jobs.entries()){
const bytes=fs.readFileSync(path.join(dir,j.file)),meta=await sharp(bytes).metadata(),pixels=await sharp(bytes).ensureAlpha().raw().toBuffer();assert(meta.hasAlpha);
let x0=meta.width,y0=meta.height,x1=-1,y1=-1,clear=0,solid=0;
for(let y=0;y<meta.height;y++)for(let x=0;x<meta.width;x++){const a=pixels[(y*meta.width+x)*4+3];if(a===0)clear++;if(a>128)solid++;if(a>24){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}}
assert(clear>0&&solid>0);assert(x1>x0&&y1>y0);
const bounds={left:x0,top:y0,width:x1-x0+1,height:y1-y0+1},trim=await sharp(bytes).extract(bounds).png().toBuffer(),img=await loadImage(trim);
const x=i%5*400,y=90+Math.floor(i/5)*610,cx=x+200;
ctx.fillStyle=i%2?"#1c2c31":"#19282d";ctx.fillRect(x+7,y+4,386,598);
ctx.fillStyle="#f1d29b";ctx.font="bold 25px Georgia";assert(ctx.measureText(j.name).width<350);ctx.fillText(j.name,cx,y+37);
const scale=Math.min(350/bounds.width,385/bounds.height),w=bounds.width*scale,h=bounds.height*scale;ctx.drawImage(img,cx-w/2,y+437-h,w,h);
ctx.fillStyle="#b8c7c6";ctx.font="15px Georgia";ctx.fillText(j.reusedApproved?"Referência aprovada · 112 px":"Amostra a 112 px",cx,y+469);
const smallScale=112/bounds.height;ctx.drawImage(img,cx-bounds.width*smallScale/2,y+590-112,bounds.width*smallScale,112);
assert.equal(hash(bytes),hash(fs.readFileSync(j.generatedSource)));
checks.push({id:j.id,name:j.name,file:j.file,sha256:hash(bytes),width:meta.width,height:meta.height,bounds,transparentPixels:clear,solidPixels:solid,exactOriginalCopy:true,reusedApproved:Boolean(j.reusedApproved)});
}
assert.equal(new Set(checks.map(j=>j.sha256)).size,10);
for(const j of classes.jobs){
const reference=fs.readFileSync(path.join(dir,j.reference));
const source=fs.readFileSync(path.resolve(dir,"../../..",j.source));
assert.equal(hash(reference),hash(source));
}
fs.writeFileSync(path.join(dir,"dez-classes-goblin.png"),canvas.toBuffer("image/png"));
for(const [index,name]of ["linha-1.png","linha-2.png"].entries()){const part=await sharp(canvas.toBuffer("image/png")).extract({left:0,top:90+index*610,width:2000,height:610}).png().toBuffer();fs.writeFileSync(path.join(dir,name),part);}
const result={result:"passed",date:"2026-12-04",tool:"image_gen built-in; deterministic composition only",generated:9,reusedApproved:1,classes:checks,board:[width,height],smallHeight:112,costumeReferencesExact:9,scope:"Stationary previews only; not integrated into active game",limitations:"Identity and outfit consistency inspected visually; hashes/alpha do not establish anatomy. No animation, gameplay or native browser test."};
fs.writeFileSync(path.join(dir,"validacao.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify({result:"passed",classes:checks.length,generated:9,reusedApproved:1,board:result.board}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});

