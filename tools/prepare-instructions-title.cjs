"use strict";
// Normalize generated assets; no texture painting, blurring or text erasure.
const fs=require("fs"),path=require("path"),crypto=require("crypto"),sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),folder=path.join(root,"docs/instrucoes/placas-catalogo-20261211"),sha=b=>crypto.createHash("sha256").update(b).digest("hex");
async function main(){
 const original=path.join(root,"assets/instructions/background.webp"),edit=path.join(folder,"background-edit-source.png"),title=path.join(folder,"title-source.png");
 const region={left:510,top:0,width:910,height:180};const patch=await sharp(edit).extract(region).toBuffer();
 const bg=await sharp(original).ensureAlpha().composite([{input:patch,left:region.left,top:region.top}]).webp({lossless:true}).toBuffer();
 fs.writeFileSync(path.join(root,"assets/instructions/background-v2.webp"),bg);
 const bounds={left:11,top:180,width:2147,height:350};const plaque=await sharp(title).extract(bounds).webp({lossless:true}).toBuffer();
 fs.writeFileSync(path.join(root,"assets/instructions/title-basalt-v2.webp"),plaque);
 const a=await sharp(original).ensureAlpha().raw().toBuffer(),b=await sharp(bg).ensureAlpha().raw().toBuffer();let changedOutside=0,changedInside=0;
 for(let y=0;y<941;y++)for(let x=0;x<1672;x++){const i=(y*1672+x)*4;const differs=[0,1,2,3].some(c=>a[i+c]!==b[i+c]);if(differs){if(x>=region.left&&x<region.left+region.width&&y<region.height)changedInside++;else changedOutside++;}}
 if(changedOutside)throw Error("Outside header region changed: "+changedOutside);
 const result={builtInImagegen:true,original:{file:"assets/instructions/background.webp",sha256:sha(fs.readFileSync(original))},background:{file:"assets/instructions/background-v2.webp",bytes:bg.length,sha256:sha(bg),region,changedInside,changedOutside},title:{file:"assets/instructions/title-basalt-v2.webp",bytes:plaque.length,sha256:sha(plaque),bounds,ratio:bounds.width/bounds.height,alpha:true},sourceFiles:["background-edit-source.png","title-source.png"],processing:"Crop/composite/lossless encode only. Original and all pixels outside the header region preserved."};
 fs.writeFileSync(path.join(folder,"assets.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(e=>{console.error(e);process.exitCode=1});
