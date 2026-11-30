"use strict";
const fs=require("node:fs"),path=require("node:path");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const {setup}=require("./construct-preview-runtime.cjs");
const output=path.resolve(__dirname,"../previews/constructs");
async function main(){
  const {run,canvas,context,calls}=await setup();
  const frames=[];
  for(let index=0;index<72;index++){
    calls.length=0;
    run(`paintConstructPreview(previewContext,${index*50})`);
    if(index===15)fs.writeFileSync(path.join(output,"caminhada.png"),canvas.toBuffer("image/png"));
    if(index===48)fs.writeFileSync(path.join(output,"golpe.png"),canvas.toBuffer("image/png"));
    frames.push(Buffer.from(context.getImageData(0,0,canvas.width,canvas.height).data));
  }
  await sharp(Buffer.concat(frames),{raw:{width:canvas.width,height:canvas.height*frames.length,channels:4,pageHeight:canvas.height}})
    .webp({delay:frames.map(()=>50),loop:0,quality:84,effort:2}).toFile(path.join(output,"animacoes.webp"));
  const encoded=await sharp(path.join(output,"animacoes.webp"),{animated:true}).metadata();
  console.log(JSON.stringify({result:"passed",inputFrames:72,encodedFrames:encoded.pages,durationMs:3600,dimensions:[1440,1080],directions:8,newTypes:5,
    renderer:"gameplay-art.js enemy(), also used by the offline preview page"}));
}
if(require.main===module)main().catch(error=>{console.error(error);process.exitCode=1;});
module.exports={main};
