"use strict";
// Offline only: high-resolution masters never become runtime item sprites.
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),manifestFile=path.join(root,"catalog-item-sources.json");
const hash=b=>crypto.createHash("sha256").update(b).digest("hex");
async function bounds(bytes){
  const {data,info}=await sharp(bytes).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  let left=info.width,top=info.height,right=-1,bottom=-1;
  for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++)if(data[(y*info.width+x)*4+3]>8){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
  if(right<left)throw Error("Empty catalog artwork");
  return{left,top,width:right-left+1,height:bottom-top+1};
}
async function encodeMaster(master,quality=92){
  const crop=await bounds(master),scale=Math.min(568/crop.width,388/crop.height,1),dw=Math.round(crop.width*scale),dh=Math.round(crop.height*scale);
  const resized=await sharp(master).extract(crop).resize(dw,dh,{kernel:"lanczos3"}).png().toBuffer();
  const canvas=await sharp({create:{width:600,height:420,channels:4,background:"#00000000"}}).composite([{input:resized,left:Math.floor((600-dw)/2),top:Math.floor((420-dh)/2)}]).png().toBuffer();
  const visible=await bounds(canvas),left=Math.max(0,visible.left-4),top=Math.max(0,visible.top-4);
  const detailCrop={left,top,width:Math.min(600,visible.left+visible.width+4)-left,height:Math.min(420,visible.top+visible.height+4)-top};
  const output=await sharp(canvas).extract(detailCrop).webp({quality}).toBuffer();
  return{output,registration:{sourceCrop:crop,scale,resized:[dw,dh],preparationCanvas:[600,420],crop:detailCrop,size:[detailCrop.width,detailCrop.height],quality,fromRuntimeSprite:false}};
}
const readManifest=()=>JSON.parse(fs.readFileSync(manifestFile,"utf8"));
async function rebuildMaster(entry){
  if(!entry.status.startsWith("preserved-art-recovered-")&&entry.status!=="faithful-reconstructed-master")throw Error("Master rebuilding requires a verified recovered or authorized reconstructed source");
  const original=fs.readFileSync(path.join(root,entry.source));
  if(hash(original)!==entry.sourceSha256)throw Error("Original artwork changed: "+entry.id);
  const n=entry.normalization;let master;
  if(entry.sourceRect){
    const r=entry.sourceRect;
    master=await sharp(original).extract(r).extend({left:n.offset.left,top:n.offset.top,right:n.output[0]-r.width-n.offset.left,bottom:n.output[1]-r.height-n.offset.top,background:"#00000000"}).png().toBuffer();
  }else{
    const resized=await sharp(original).extract(n.crop).resize(n.resized[0],n.resized[1],{kernel:"lanczos3"}).png().toBuffer();
    master=await sharp({create:{width:n.output[0],height:n.output[1],channels:4,background:"#00000000"}}).composite([{input:resized,...n.offset}]).png().toBuffer();
  }
  if(hash(master)!==entry.masterSha256)throw Error("Recovered master reproduction mismatch: "+entry.id);
  fs.writeFileSync(path.join(root,entry.master),master);
}
async function prepareDetail(entry){
  if(!entry.master)throw Error("No verified high-resolution source: "+entry.id);
  const bytes=fs.readFileSync(path.join(root,entry.master));
  if(hash(bytes)!==entry.masterSha256)throw Error("Catalog master changed: "+entry.id);
  const prepared=await encodeMaster(bytes,entry.quality||92);
  const target=`assets/catalog/detail-${entry.id}.webp`;
  fs.writeFileSync(path.join(root,target),prepared.output);
  entry.detail={path:target,sha256:hash(prepared.output),bytes:prepared.output.length,...prepared.registration};
  return entry;
}
async function main(){
  const data=readManifest(),only=process.argv.find(a=>a.startsWith("--only="))?.slice(7).split(",");
  const selected=data.items.filter(i=>only?only.includes(i.id):i.status.startsWith("preserved-art-recovered-")||i.status==="faithful-reconstructed-master");
  if(only&&selected.length!==new Set(only).size)throw Error("Unknown item in --only");
  for(const entry of selected){
    if(process.argv.includes("--rebuild-masters"))await rebuildMaster(entry);
    await prepareDetail(entry);
  }
  fs.writeFileSync(manifestFile,JSON.stringify(data,null,2)+"\n");
  await require("./prepare-catalog-items.cjs")({only:selected.map(i=>i.id)});
  console.log(JSON.stringify({prepared:selected.map(i=>({id:i.id,detail:i.detail.size,bytes:i.detail.bytes})),runtimeSpritesChanged:false},null,2));
}
module.exports={bounds,encodeMaster,readManifest,prepareDetail,rebuildMaster};
if(require.main===module)main().catch(e=>{console.error(e.stack);process.exitCode=1;});
