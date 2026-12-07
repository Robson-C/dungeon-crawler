"use strict";
// Deterministic preparation from approved masters; no generation or stat edits.
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),manifestFile=path.join(root,"item-art-standard.json");
const hash=bytes=>crypto.createHash("sha256").update(bytes).digest("hex");
const readManifest=()=>JSON.parse(fs.readFileSync(manifestFile,"utf8"));
function saveManifest(data){fs.writeFileSync(manifestFile,JSON.stringify(data,null,2)+"\n");}
async function visibleBounds(bytes){
  const {data,info}=await sharp(bytes).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  let left=info.width,top=info.height,right=-1,bottom=-1;
  for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++)if(data[(y*info.width+x)*4+3]>8){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
  if(right<left)throw Error("Empty artwork");
  return{left,top,width:right-left+1,height:bottom-top+1};
}
async function prepareOne(entry){
  if(!entry.approved)throw Error("Unapproved artwork: "+entry.id);
  const master=fs.readFileSync(path.join(root,entry.master));
  if(hash(master)!==entry.masterSha256)throw Error("Approved master changed: "+entry.id);
  const meta=await sharp(master).metadata();if(meta.width!==1024||meta.height!==640||!meta.hasAlpha)throw Error("Invalid master: "+entry.id);
  const crop=await visibleBounds(master),scale=Math.min(248/crop.width,144/crop.height);
  const width=Math.round(crop.width*scale),height=Math.round(crop.height*scale),offset={left:Math.floor((256-width)/2),top:Math.floor((160-height)/2)};
  const resized=await sharp(master).extract(crop).resize(width,height,{kernel:"lanczos3"}).png().toBuffer();
  const sprite=await sharp({create:{width:256,height:160,channels:4,background:"#00000000"}}).composite([{input:resized,...offset}]).png().toBuffer();
  const weaponGrip=[+(offset.left+(entry.gripMaster[0]-crop.left)*width/crop.width).toFixed(3),+(offset.top+(entry.gripMaster[1]-crop.top)*height/crop.height).toFixed(3)];
  const raw=await sharp(sprite).ensureAlpha().raw().toBuffer();const gripAlpha=raw[(Math.round(weaponGrip[1])*256+Math.round(weaponGrip[0]))*4+3];
  if(gripAlpha<100)throw Error("Grip outside solid handle: "+entry.id);
  fs.writeFileSync(path.join(root,entry.icon),sprite);
  // Unlike the legacy path, the large detail is never enlarged from the sprite.
  const detailScale=Math.min(568/crop.width,388/crop.height),dw=Math.round(crop.width*detailScale),dh=Math.round(crop.height*detailScale);
  const detailItem=await sharp(master).extract(crop).resize(dw,dh,{kernel:"lanczos3"}).png().toBuffer();
  const detailCanvas=await sharp({create:{width:600,height:420,channels:4,background:"#00000000"}}).composite([{input:detailItem,left:Math.floor((600-dw)/2),top:Math.floor((420-dh)/2)}]).png().toBuffer();
  // The live catalog uses object-fit:contain in a wide, shallow box. Export
  // a tight alpha crop so transparent canvas padding does not shrink the art.
  const visible=await visibleBounds(detailCanvas),left=Math.max(0,visible.left-4),top=Math.max(0,visible.top-4);
  const detailCrop={left,top,width:Math.min(600,visible.left+visible.width+4)-left,height:Math.min(420,visible.top+visible.height+4)-top};
  const detail=await sharp(detailCanvas).extract(detailCrop).webp({quality:96}).toBuffer();
  const detailPath=`assets/catalog/detail-${entry.id}.webp`;fs.writeFileSync(path.join(root,detailPath),detail);
  entry.weaponGrip=weaponGrip;entry.runtimeSha256=hash(sprite);entry.detail=detailPath;entry.detailSha256=hash(detail);
  entry.runtimeRegistration={masterSize:[1024,640],cropMaster:crop,scale,resized:[width,height],offset,output:[256,160]};
  entry.detailRegistration={source:entry.master,preparationCanvas:[600,420],crop:detailCrop,size:[detailCrop.width,detailCrop.height],resized:[dw,dh],fromRuntimeSprite:false};
  return entry;
}
function updateLegacyEntry(legacy,entry){
  if(!legacy)return;
  if(!legacy.previousProduction)legacy.previousProduction={source:legacy.source,sourceSha256:legacy.sourceSha256,prompt:legacy.prompt,weaponGrip:legacy.weaponGrip,spriteSha256:legacy.spriteSha256};
  const provenance=JSON.parse(fs.readFileSync(path.join(root,entry.provenance),"utf8")),record=provenance[entry.provenanceCollection].find(x=>x.id===entry.id);
  if(legacy.previousProduction.description===undefined)legacy.previousProduction.description=legacy.description;
  legacy.description=record.conceptName||entry.name;
  const r=record.masterRegistration;
  legacy.grip=[(r.crop.left+(entry.gripMaster[0]-r.offset.left)*r.crop.width/r.resized[0])/record.sourceSize[0],(r.crop.top+(entry.gripMaster[1]-r.offset.top)*r.crop.height/r.resized[1])/record.sourceSize[1]];
  legacy.source=entry.source;legacy.sourceSha256=entry.sourceSha256;legacy.master=entry.master;legacy.prompt=record.prompt;legacy.references=record.refs;
  legacy.icon=entry.icon;legacy.weaponGrip=entry.weaponGrip;legacy.spriteSha256=entry.runtimeSha256;legacy.registration=entry.runtimeRegistration;
  legacy.artStandard={manifest:"item-art-standard.json",id:entry.id,detailFromMaster:true};
}
async function main(){
  const data=readManifest(),only=process.argv.find(a=>a.startsWith("--only="))?.slice(7).split(","),selected=data.weapons.filter(w=>!only||only.includes(w.id));
  if(only&&selected.length!==new Set(only).size)throw Error("Unknown weapon in --only");
  for(const weapon of selected)await prepareOne(weapon);
  saveManifest(data);
  const legacyFile=path.join(root,"weapon-art-production.json"),legacy=JSON.parse(fs.readFileSync(legacyFile,"utf8"));
  for(const entry of selected)updateLegacyEntry(legacy.weapons.find(w=>w.id===entry.id),entry);
  legacy.activeArtStandard={manifest:"item-art-standard.json",ids:data.weapons.filter(e=>legacy.weapons.some(w=>w.id===e.id)).map(w=>w.id)};
  fs.writeFileSync(legacyFile,JSON.stringify(legacy,null,2)+"\n");
  await require("./prepare-catalog-items.cjs")({only:selected.map(w=>w.id)});
  console.log(JSON.stringify(selected.map(({id,weaponGrip})=>({id,weaponGrip})),null,2));
}
module.exports={readManifest,saveManifest,prepareOne,updateLegacyEntry};
if(require.main===module)main().catch(e=>{console.error(e.stack);process.exitCode=1;});
