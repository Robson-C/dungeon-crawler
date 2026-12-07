"use strict";
// Only locally inspected, authorized lots. Does not modify game sprites or rules.
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const {prepareDetail}=require("../../../tools/prepare-catalog-details.cjs");
const root=path.resolve(__dirname,"../../.."),sha=b=>crypto.createHash("sha256").update(b).digest("hex");
async function main(){
  const key=process.argv[2],file=path.join(__dirname,"producao.json"),production=JSON.parse(fs.readFileSync(file)),lot=production.lots.find(x=>x.id===key);
  if(!lot||!lot.inspection?.passed||lot.items.length!==7)throw Error("Inspect the complete lot before applying");
  const mf=path.join(root,"catalog-item-sources.json"),registry=JSON.parse(fs.readFileSync(mf));
  for(const i of lot.items){
    if(!i.master||sha(fs.readFileSync(path.join(root,i.master)))!==i.masterSha256)throw Error("Invalid prepared master: "+i.id);
    const e=registry.items.find(x=>x.id===i.id);if(!e)throw Error("Unknown item");
    const previousSource=e.previousSource||{status:e.status,source:e.source,sourceSha256:e.sourceSha256,sourceSize:e.sourceSize,detail:e.currentDetail};
    Object.assign(e,{status:"faithful-reconstructed-master",source:i.source,sourceSha256:i.sourceSha256,sourceSize:i.sourceSize,master:i.master,masterSha256:i.masterSha256,normalization:i.normalization,quality:92,provenance:"docs/arte-itens/reconstrucao-49-20261205/producao.json",previousSource,identityPreserved:true,inspection:{lot:key,passed:true,comparison:"docs/arte-itens/reconstrucao-49-20261205/revisao-"+key+".png"}});
    delete e.limitation;
    await prepareDetail(e);e.currentDetail={...e.detail};
  }
  registry.policy.noRedesign=true;registry.policy.faithfulReconstruction="49 paintings reconstructed with user authorization; runtime sprite identity and game definitions preserved";
  fs.writeFileSync(mf,JSON.stringify(registry,null,2)+"\n");
  await require("../../../tools/prepare-catalog-items.cjs")({only:lot.items.map(i=>i.id)});
  lot.state="applied";for(const i of lot.items)i.state="applied";
  fs.writeFileSync(file,JSON.stringify(production,null,2)+"\n");
  console.log(JSON.stringify({applied:key,items:lot.items.map(i=>i.id),runtimeSpritesChanged:false}));
}
main().catch(e=>{console.error(e.stack);process.exitCode=1;});
