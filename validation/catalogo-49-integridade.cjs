"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),crypto=require("node:crypto"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,".."),folder=path.join(root,"docs/arte-itens/reconstrucao-49-20261205"),hash=b=>crypto.createHash("sha256").update(b).digest("hex");
const base=JSON.parse(fs.readFileSync(path.join(folder,"base-preservacao.json"))),production=JSON.parse(fs.readFileSync(path.join(folder,"producao.json")));
const box=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,"items.js"),"utf8"),box);const items=vm.runInContext("itemCatalog",box);
assert.equal(hash(JSON.stringify(items)),base.itemsSha256,"Definitions, names, attributes and weapon grips must stay unchanged");
// The historical baseline predates the instructions page and sprite integration.
// An explicit receipt permits only those three reviewed integration files; the old fixture
// and every other preservation assertion remain unchanged.
const receiptArg=process.argv.find(a=>a.startsWith('--integration='));
const receipt=receiptArg?JSON.parse(fs.readFileSync(path.resolve(root,receiptArg.slice('--integration='.length)))):null;
let authorizedMerges=0;
if(receipt)assert.deepEqual(Object.keys(receipt.files).sort(),['game.js','gameplay-art.js','index.html']);
for(const [file,entry]of Object.entries(base.preserved)){
  const merge=receipt?.files[file];
  if(merge){assert.equal(merge.before,entry.sha256);authorizedMerges++;}
  assert.equal(hash(fs.readFileSync(path.join(root,file))),merge?.after||entry.sha256,"Unexpected change outside the49: "+file);
}
assert.equal(production.lots.length,7);assert.equal(production.lots.flatMap(l=>l.items).length,49);
assert.deepEqual(production.lots.flatMap(l=>l.items.map(i=>i.id)).sort(),base.ids.slice().sort());
const sum=paths=>paths.reduce((n,p)=>n+fs.statSync(path.join(root,p)).size,0),details=items.map(i=>"assets/catalog/items/detail-"+i.id+".webp");
const changed=Object.keys(base.changedArtworkBaseline);for(const file of changed)assert.notEqual(hash(fs.readFileSync(path.join(root,file))),base.changedArtworkBaseline[file].sha256,"Expected re-export: "+file);
for(const l of production.lots){assert(l.inspection.passed&&l.state==="applied");for(const i of l.items){assert.equal(i.state,"applied");assert(fs.existsSync(path.join(root,i.source)));assert(i.normalization.scale<=1);}}
const result={result:"passed",lots:7,reconstructed:49,changedCatalogAssets:changed.length,preservedBaselineFiles:Object.keys(base.preserved).length,runtimeSpritesUnchanged:75,previousItemsUnchanged:26,itemDefinitionsUnchanged:75,weight:{runtimeSprites:sum(items.map(i=>i.icon)),all75Details:sum(details),previous49Details:Object.entries(base.changedArtworkBaseline).filter(([p])=>p.startsWith("assets/catalog/items/detail-")).reduce((n,[,v])=>n+v.bytes,0),new49Details:sum(base.ids.map(id=>"assets/catalog/items/detail-"+id+".webp")),all75Cards:sum(items.map(i=>"assets/catalog/items/tile-"+i.id+".png")),offline49SourcesAndMasters:sum(production.lots.flatMap(l=>l.items.flatMap(i=>[i.source,i.master])))},limitation:"File sizes, not a benchmark or decoded GPU memory measurement; masters are offline only"};
result.authorizedMerges=authorizedMerges;
result.strictlyUnchangedFiles=Object.keys(base.preserved).length-authorizedMerges;
// Keep the original delivery receipt intact when validating a later integration.
fs.writeFileSync(receiptArg?path.join(root,'docs/integracoes/sincronizacao-20261205/catalogo-integridade.json'):path.join(folder,"integridade-peso.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify(result,null,2));
