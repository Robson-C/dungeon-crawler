"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict"),crypto=require("node:crypto"),cp=require("node:child_process");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));sharp.cache(false);
const root=path.resolve(__dirname,".."),hash=b=>crypto.createHash("sha256").update(b).digest("hex");
async function main(){
  const data=JSON.parse(fs.readFileSync(path.join(root,"catalog-item-sources.json"),"utf8")),standard=JSON.parse(fs.readFileSync(path.join(root,"item-art-standard.json"),"utf8"));
  const box=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,"items.js"),"utf8"),box);const items=vm.runInContext("itemCatalog",box);
  assert.equal(data.items.length,75);assert.equal(new Set(data.items.map(i=>i.id)).size,75);
  const preparation=require("../tools/prepare-catalog-details.cjs"),counts={approved:0,recovered:0,reconstructed:0,limited:0};
  const production=JSON.parse(fs.readFileSync(path.join(root,"docs/arte-itens/reconstrucao-49-20261205/producao.json"),"utf8"));
  for(const item of items){
    const entry=data.items.find(i=>i.id===item.id);assert(entry);assert.equal(entry.runtimeIcon,item.icon);
    const icon=await sharp(path.join(root,item.icon)).metadata();assert.deepEqual([icon.width,icon.height],item.category==="weapon"?[256,160]:[128,128]);
    const tile=await sharp(path.join(root,"assets/catalog/items/tile-"+item.id+".png")).metadata();assert.deepEqual([tile.width,tile.height],[138,140]);
    const detailFile=path.join(root,"assets/catalog/detail-"+item.id+".webp"),detail=fs.readFileSync(detailFile);
    assert.equal(hash(detail),hash(fs.readFileSync(path.join(root,"assets/catalog/items/detail-"+item.id+".webp"))));
    const meta=await sharp(detail).metadata();assert(meta.hasAlpha&&meta.width<=600&&meta.height<=420);
    if(entry.master){
      const master=fs.readFileSync(path.join(root,entry.master));assert.equal(hash(master),entry.masterSha256);
      const m=await sharp(master).metadata(),masterSize=entry.normalization?.output||[1024,640];assert.deepEqual([m.width,m.height],masterSize);
      const prepared=await preparation.encodeMaster(master,entry.quality);assert.equal(hash(prepared.output),hash(detail),"Detail must be exported directly from the verified master: "+item.id);
      assert(prepared.registration.scale<=1);const b=await preparation.bounds(master);assert(b.left>0&&b.top>0&&b.left+b.width<m.width&&b.top+b.height<m.height);
      if(entry.status==="approved-master"){counts.approved++;assert.equal(hash(detail),standard.weapons.find(w=>w.id===item.id).detailSha256);}
      else if(entry.status==="faithful-reconstructed-master"){
        counts.reconstructed++;assert.equal(entry.identityPreserved,true);assert(entry.inspection.passed);
        const lot=production.lots.find(l=>l.id===entry.inspection.lot),record=lot.items.find(i=>i.id===item.id);
        assert(lot.inspection.passed&&lot.state==="applied"&&record.state==="applied");
        assert.equal(entry.masterSha256,record.masterSha256);assert(record.prompt&&record.referenceSha256);
        assert.equal(hash(fs.readFileSync(path.join(root,record.reference))),record.referenceSha256);
        const original=fs.readFileSync(path.join(root,entry.source));assert.equal(hash(original),entry.sourceSha256);
        const sourceMeta=await sharp(original).metadata();assert(sourceMeta.hasAlpha&&sourceMeta.width>=1024);
        assert(entry.normalization.scale<=1);assert.deepEqual(masterSize,item.category==="weapon"?[1024,640]:[1024,1024]);
        // Verify reproducibility in memory, without touching files while UI tests read them.
        const n=entry.normalization,resized=await sharp(original).extract(n.crop).resize(...n.resized,{kernel:"lanczos3"}).png().toBuffer();
        const reproduced=await sharp({create:{width:n.output[0],height:n.output[1],channels:4,background:"#00000000"}}).composite([{input:resized,...n.offset}]).png().toBuffer();
        assert.equal(hash(reproduced),entry.masterSha256);
      }else{
        counts.recovered++;assert.equal(entry.designPreserved,true);const original=fs.readFileSync(path.join(root,entry.source));assert.equal(hash(original),entry.sourceSha256);assert(entry.normalization.scale<=1);
        if(entry.sourceRect){
          const sourcePixels=await sharp(original).extract(entry.sourceRect).ensureAlpha().raw().toBuffer();
          const masterPixels=await sharp(master).extract({left:entry.normalization.offset.left,top:entry.normalization.offset.top,width:entry.sourceRect.width,height:entry.sourceRect.height}).ensureAlpha().raw().toBuffer();
          assert(sourcePixels.every((v,i)=>Math.abs(v-masterPixels[i])<=1),"Atlas artwork must be copied without repainting or enlargement");
        }
      }
    }else{counts.limited++;assert.equal(entry.status,"higher-resolution-source-not-located");assert.equal(hash(fs.readFileSync(path.join(root,item.icon))),entry.sourceSha256);assert(entry.limitation);}
  }
  assert.deepEqual(counts,{approved:7,recovered:19,reconstructed:49,limited:0});
  // Production masters/manifests belong to offline tools, never runtime scripts.
  const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
  for(const src of [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1])){
    const code=fs.readFileSync(path.join(root,src),"utf8");assert(!/catalog-item-sources\.json|item-art-standard\.json|docs\/arte-itens\//.test(code),"Runtime must not request production masters: "+src);
  }
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/catalogo-49-fontes-20261205"],{cwd:root,encoding:"utf8"}).trim();fs.mkdirSync(evidence,{recursive:true});
  const result={result:"passed",items:75,counts,runtimeSprites:"256x160 weapons /128x128 equipment",tiles:[138,140],detailMax:[600,420],mastersLoadedInRuntime:false,limitation:"15 previously recovered equipment drawings retain native atlas resolution; 49 new faithful paintings use high-resolution sources, not artificial sprite enlargement"};
  fs.writeFileSync(path.resolve(root,evidence,"resolucao.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
}
main().catch(e=>{console.error(e.stack);process.exitCode=1;});
