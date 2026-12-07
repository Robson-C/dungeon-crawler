"use strict";
// Offline asset registration only. Artwork comes from the approved image_gen outputs.
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),file=path.join(root,"weapon-art-production.json");
const standard=require("./prepare-standard-weapons.cjs");
async function main(){
  const production=JSON.parse(fs.readFileSync(file,"utf8"));
  const approved=standard.readManifest();
  const only=process.argv.find(a=>a.startsWith("--only="))?.slice(7).split(",");
  const selected=production.weapons.filter(w=>!only||only.includes(w.id));
  if(only&&selected.length!==new Set(only).size)throw Error("Unknown legacy weapon in --only");
  const sourceDir=path.join(root,"docs/armas-75/originais");
  fs.mkdirSync(sourceDir,{recursive:true});
  for(const weapon of selected){
    const revised=approved.weapons.find(w=>w.id===weapon.id);
    if(revised){
      await standard.prepareOne(revised);
      standard.updateLegacyEntry(weapon,revised);
      continue;
    }
    const localSource=`docs/armas-75/originais/${weapon.id}.png`;
    if(weapon.source!==localSource){
      fs.copyFileSync(weapon.source,path.join(root,localSource));
      weapon.generationSource=weapon.source;weapon.source=localSource;
    }
    const original=fs.readFileSync(path.join(root,weapon.source));
    const {data,info}=await sharp(original).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    let left=info.width,top=info.height,right=0,bottom=0;
    for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++)if(data[(y*info.width+x)*4+3]>8){
      left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
    }
    if(left>right)throw Error("Empty artwork: "+weapon.id);
    const crop={left,top,width:right-left+1,height:bottom-top+1};
    const scale=Math.min(248/crop.width,144/crop.height);
    const width=Math.round(crop.width*scale),height=Math.round(crop.height*scale);
    const offset={left:Math.floor((256-width)/2),top:Math.floor((160-height)/2)};
    const resized=await sharp(original).extract(crop).resize(width,height).png().toBuffer();
    const output=await sharp({create:{width:256,height:160,channels:4,background:"#00000000"}})
      .composite([{input:resized,...offset}]).png().toBuffer();
    weapon.icon=`assets/items/${weapon.id}.png`;
    weapon.weaponGrip=[+(offset.left+(weapon.grip[0]*info.width-left)*width/crop.width).toFixed(3),
      +(offset.top+(weapon.grip[1]*info.height-top)*height/crop.height).toFixed(3)];
    weapon.registration={sourceSize:[info.width,info.height],crop,output:[256,160],offset};
    weapon.sourceSha256=crypto.createHash("sha256").update(original).digest("hex");
    weapon.spriteSha256=crypto.createHash("sha256").update(output).digest("hex");
    fs.writeFileSync(path.join(root,weapon.icon),output);
    const detailSource=require("./prepare-catalog-details.cjs").readManifest().items.find(i=>i.id===weapon.id);
    if(detailSource?.master)await require("./prepare-catalog-details.cjs").prepareDetail(detailSource);
    else await sharp(output).trim({background:"#00000000"}).webp({quality:92}).toFile(path.join(root,"assets/catalog",`detail-${weapon.id}.webp`));
  }
  fs.writeFileSync(file,JSON.stringify(production,null,2)+"\n");
  standard.saveManifest(approved);
  console.log(JSON.stringify(production.weapons.map(({id,icon,weaponGrip})=>({id,icon,weaponGrip})),null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
