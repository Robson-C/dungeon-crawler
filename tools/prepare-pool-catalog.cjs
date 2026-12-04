"use strict";
// Approved catalog illustrations take priority; other variants reuse their atlas.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),box=vm.createContext({});
async function main(){
  for(const file of ["enemy-art-data.js","undead-art-data.js","slime-art-data.js","scorpion-art-data.js",
    "ghost-art-data.js","construct-art-data.js","natural-art-data.js","active-enemy-art.js"])
    vm.runInContext(fs.readFileSync(path.join(root,file),"utf8"),box);
  const art=vm.runInContext("enemyArtData",box),preserve=new Set(["skeleton","slime","rat","beetle","armor"]);
  const illustrations=JSON.parse(fs.readFileSync(path.join(root,"assets/catalog/portrait-illustrations.json"),"utf8"));
  const args=process.argv.slice(2);
  if(args.length>1 || (args.length===1&&!args[0].startsWith("--only=")))
    throw Error("Usage: node tools/prepare-pool-catalog.cjs [--only=id,id]");
  const only=args.length?new Set(args[0].slice(7).split(",")):null;
  if(only)for(const id of only)if(!art[id]||(preserve.has(id)&&!illustrations.some(entry=>entry.id===id)))throw Error("Invalid portrait selection: "+id);
  const manifest=path.join(root,"assets/catalog/pool-enemies-sources.json");
  const sources=only?JSON.parse(fs.readFileSync(manifest,"utf8")):[];
  let prepared=0;
  for(const [id,definition]of Object.entries(art)){
    const illustration=illustrations.find(entry=>entry.id===id);
    if((preserve.has(id)&&!illustration)||(only&&!only.has(id)))continue;
    const frame=definition.frames[0],output=`assets/catalog/enemy-${id}.webp`;
    let source;
    if(illustration){
      const bytes=fs.readFileSync(path.join(root,illustration.source));
      const hash=require("node:crypto").createHash("sha256").update(bytes).digest("hex");
      if(hash!==illustration.sourceSha256)throw Error("Approved portrait source changed: "+id);
      await sharp(bytes).extract(illustration.crop)
        .resize({width:illustration.maxWidth,height:illustration.maxHeight,fit:"inside",withoutEnlargement:true})
        .webp({quality:illustration.quality}).toFile(path.join(root,output));
      source={id,source:illustration.source,sourceSha256:hash,output,pipeline:"approved-catalog-illustration"};
    }else{
      // Sharp trims before extraction within one pipeline, shifting atlas coordinates.
      // Materialize the exact cell first so trimming cannot include a neighboring pose.
      const cell=await sharp(path.join(root,definition.image))
        .extract({left:frame.x,top:frame.y,width:frame.w,height:frame.h}).png().toBuffer();
      await sharp(cell).trim({background:"#00000000"}).resize({width:600,height:640,fit:"inside"}).webp({quality:96})
        .toFile(path.join(root,output));
      source={id,atlas:definition.image,frame:0,output,pipeline:"isolated-cell-before-trim"};
    }
    const index=sources.findIndex(entry=>entry.id===id);
    if(index===-1)sources.push(source);else sources[index]=source;
    prepared++;
  }
  fs.writeFileSync(manifest,JSON.stringify(sources,null,2)+"\n");
  console.log(JSON.stringify({preparedPortraits:prepared,preservedOriginalPortraits:[...preserve].filter(id=>!illustrations.some(entry=>entry.id===id)).length,
    selection:only?[...only]:"all catalog types except preserved originals"}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
