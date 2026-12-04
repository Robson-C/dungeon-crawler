"use strict";
// Selective, offline preparation. Never writes HUD icons or other catalog art.
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),manifestPath=path.join(root,"assets/catalog/skills/illustrations.json");
async function prepareCatalogSkillIllustrations(ids){
  const manifest=JSON.parse(fs.readFileSync(manifestPath,"utf8"));
  if(ids)for(const id of ids)if(!manifest.entries.some(entry=>entry.id===id))throw Error("Unknown skill: "+id);
  for(const entry of manifest.entries.filter(entry=>!ids||ids.includes(entry.id))){
    const source=fs.readFileSync(path.join(root,entry.source));
    if(crypto.createHash("sha256").update(source).digest("hex")!==entry.sourceSha256)throw Error("Source changed: "+entry.id);
    await sharp(source).resize({width:512,height:512,fit:"inside",withoutEnlargement:true})
      .webp({lossless:true}).toFile(path.join(root,entry.output));
  }
}
module.exports=prepareCatalogSkillIllustrations;
if(require.main===module){
  const only=process.argv.find(arg=>arg.startsWith("--only="))?.slice(7).split(",");
  prepareCatalogSkillIllustrations(only).then(()=>console.log("Clean catalog skill illustrations prepared; HUD preserved."))
    .catch(error=>{console.error(error);process.exitCode=1;});
}
