"use strict";
// Offline extraction of the existing gold ornament. No stone strip is copied
// into the UI and the original complete background is never rewritten.
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
async function main(){
  const root=path.resolve(__dirname,".."),source="assets/catalog/skills/background.png",target="assets/catalog/skills/divider.png";
  const crop={x:1174,y:691,width:378,height:30},img=await raster.loadImage(path.join(root,source));
  const canvas=raster.createCanvas(crop.width,crop.height),ctx=canvas.getContext("2d");
  ctx.drawImage(img,crop.x,crop.y,crop.width,crop.height,0,0,crop.width,crop.height);
  const pixels=ctx.getImageData(0,0,crop.width,crop.height);
  const clamp=v=>Math.max(0,Math.min(1,v));
  for(let i=0;i<pixels.data.length;i+=4){
    const [r,g,b]=pixels.data.slice(i,i+3);
    pixels.data[i+3]=Math.round(255*Math.min(clamp((r-b-18)/20),clamp((g-b-8)/16),clamp((r-48)/48)));
  }
  ctx.putImageData(pixels,0,0);const data=canvas.toBuffer("image/png");fs.writeFileSync(path.join(root,target),data);
  const hash=data=>crypto.createHash("sha256").update(data).digest("hex");
  fs.writeFileSync(path.join(root,"assets/catalog/skills/divider.source.json"),JSON.stringify({source,sourceSha256:hash(fs.readFileSync(path.join(root,source))),crop,target,sha256:hash(data),method:"Keep source RGB; alpha from warm gold chroma and brightness, discard dark cool stone. No scene resampling or new ornament.",tool:"tools/prepare-catalog-divider.cjs"},null,2)+"\n");
  console.log(target);
}
main().catch(error=>{console.error(error);process.exitCode=1;});
