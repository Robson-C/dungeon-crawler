"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,"..");
{
 const p=path.join(root,"validation/goblin-personalidade.cjs");let s=fs.readFileSync(p,"utf8");
 const a=s.indexOf("const fixture=JSON.parse"),b=s.indexOf("\nconst weapons=",a);assert(a>=0&&b>a);
 const block="const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/integracao-goblin-monitor-20261206.json')));assert(fixture.capturedBeforeImport);assert.equal(fixture.origins.length,100);const comparison=canvasFor(raster),historical=await historicalShortSword(),current=run('gameItems.shortSword');assert.equal(fixture.origins.filter(e=>e.source==='primary').length,91);assert.equal(fixture.origins.filter(e=>e.source==='source').length,9);for(const e of fixture.origins)for(const [key,item]of [['body',null],['current',current],['historical',historical]])assert.equal(poseDigest(art,comparison,e.race,e.job,item),e[key],e.race+'/'+e.job+' pre-import '+e.source+' '+key);";
 s=s.slice(0,a)+block+s.slice(b);
 const old='synchronizedReferencePoses:19656,historicalAdditionalPoses:4392,baseline:"P-SINCRONIZACAO-20261206; historical fixture intact; 30 intentional migrated origins checked against synchronized reference"';assert(s.includes(old));
 s=s.replace(old,'composedReferencePoses:21600,importedOrigins:9,baseline:"P-INTEGRACAO-GOBLIN-MONITOR-20261206; 91 current Principal + 9 completed Frente2; historical fixtures intact"');
 s=s.replace("path.join(root,'previews/races/goblin-personalidade-20261206/validation-'+jobs.join('-')+'.json')","path.join(root,'docs/integracoes/goblin-monitor-20261206/goblin-'+jobs.join('-')+'.json')");fs.writeFileSync(p,s);
}
{
 const p=path.join(root,"validation/performance-monitor.cjs");let s=fs.readFileSync(p,"utf8");
 const a=s.indexOf("// No main-game code changes;"),b=s.indexOf("\nconst result=",a);assert(a>=0&&b>a);
 s=s.slice(0,a)+`// Preserve the source baseline; this one-way import has its own reviewed receipt.
const receiptPath=path.join(root,'docs/integracoes/goblin-monitor-20261206/receipt.json');
const receipt=fs.existsSync(receiptPath)?JSON.parse(fs.readFileSync(receiptPath)):null;
const base=JSON.parse(fs.readFileSync(path.join(root,'docs/desempenho/base-medidores.json'))),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
for(const [f,hash]of Object.entries(receipt?receipt.monitorProtectedHashes:base.hashes)){
 let b=fs.readFileSync(path.join(root,f));
 if(!receipt&&f==='index.html')b=Buffer.from(b.toString().replace('  <link rel="stylesheet" href="performance-monitor.css">\\n','').replace('  <script src="performance-monitor.js" defer></script>\\n',''));
 assert.equal(sha(b),hash,f+' matches the reviewed integration or original isolated monitor baseline');
}
`+s.slice(b);fs.writeFileSync(p,s);
}
{
 const p=path.join(root,"validation/goblin-personalidade-integridade.cjs"),s=fs.readFileSync(p,"utf8"),a=s.indexOf("const protectedFiles=");assert(a>0);
 const branch="const integrationReceipt=path.join(root,'docs/integracoes/goblin-monitor-20261206/receipt.json');\nif(fs.existsSync(integrationReceipt)){console.log(JSON.stringify(require('./integracao-goblin-monitor.cjs').verify()));}else{\n";
 fs.writeFileSync(p,s.slice(0,a)+branch+s.slice(a)+"\n}\n");
}
console.log("Three preservation checks reconciled against the new pre-import reference; historical fixtures and source receipts untouched.");
