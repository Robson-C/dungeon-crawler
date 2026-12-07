"use strict";
// One-way import against the recorded per-copy working-tree audit. No source writes.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),crypto=require("node:crypto");
const root=path.resolve(__dirname,".."),evidence=path.join(root,".git/codex-evidence/integracao-goblin-monitor-20261206");
const audit=JSON.parse(fs.readFileSync(path.join(evidence,"audit.json"))),source=audit.source;
const sha=b=>crypto.createHash("sha256").update(b).digest("hex"),read=(r,f)=>fs.readFileSync(path.join(r,f));
const jobs=["guardian","elementalist","alchemist","berserker","healer","blacksmith","scholar","monk","accumulator"];
const receiptDir=path.join(root,"docs/integracoes/goblin-monitor-20261206"),receiptFile=path.join(receiptDir,"receipt.json");
assert(!fs.existsSync(receiptFile),"Import already recorded; do not reapply blindly");
const principal=JSON.parse(fs.readFileSync(path.join(evidence,"primary-poses.json"))),incoming=JSON.parse(fs.readFileSync(path.join(evidence,"source-poses.json")));
assert.equal(principal.origins.length,91);assert.equal(incoming.origins.length,9);
for(const row of audit.changes.sourceOnly){
  assert(row.source,"No source deletions authorized");assert.equal(sha(read(source,row.file)),row.source,row.file+" source changed since audit");
  const p=path.join(root,row.file);assert.equal(fs.existsSync(p)?sha(fs.readFileSync(p)):null,row.primary,row.file+" Principal changed since audit");
}
for(const f of ["gameplay-art.js","index.html","validation/hud-retrato-camadas.cjs"])assert.equal(sha(read(root,f)),audit.primaryHashes[f],f+" changed since audit");
const beforeGame=read(root,"gameplay-art.js").toString(),beforeHtml=read(root,"index.html").toString();
let game=beforeGame,html=beforeHtml;const sourceGame=read(source,"gameplay-art.js").toString(),sourceHtml=read(source,"index.html").toString();
for(const job of jobs){
  const re=new RegExp('^([ ]{2}|[ ]{4})"goblin-'+job+'":.*$','gm');
  const original=game.match(re),updated=sourceGame.match(re);assert.equal(original.length,2);assert.equal(updated.length,2);
  for(let i=0;i<2;i++)game=game.replace(original[i],updated[i]);
  for(const f of ["registration.js","renderer.js"]){
    const oldPath='assets/characters/goblin-'+job+'/'+f,newPath='assets/characters/goblin-personalizado-'+job+'/'+f;
    assert.equal(html.split(oldPath).length,2);assert(sourceHtml.includes(newPath));html=html.replace(oldPath,newPath);
  }
}
const monitorLines='  <link rel="stylesheet" href="performance-monitor.css">\n  <script src="performance-monitor.js" defer></script>\n';
assert(sourceHtml.includes(monitorLines));assert(!html.includes('performance-monitor'));html=html.replace('</head>',monitorLines+'</head>');
// Reverse exactly the approved edits to prove that Human/Dragon and enemy notes remain intact.
let reverseGame=game,reverseHtml=html.replace(monitorLines,"");
for(const job of jobs){
 const re=new RegExp('^([ ]{2}|[ ]{4})"goblin-'+job+'":.*$','gm');
 const old=beforeGame.match(re),now=reverseGame.match(re);for(let i=0;i<2;i++)reverseGame=reverseGame.replace(now[i],old[i]);
 reverseHtml=reverseHtml.replaceAll('assets/characters/goblin-personalizado-'+job+'/','assets/characters/goblin-'+job+'/');
}
assert.equal(reverseGame,beforeGame);assert.equal(reverseHtml,beforeHtml);
for(const row of audit.changes.sourceOnly){const p=path.join(root,row.file);fs.mkdirSync(path.dirname(p),{recursive:true});fs.copyFileSync(path.join(source,row.file),p);}
fs.writeFileSync(path.join(root,"gameplay-art.js"),game);fs.writeFileSync(path.join(root,"index.html"),html);
// Both chats independently fixed this assertion; use the exact registered path.
fs.copyFileSync(path.join(source,"validation/hud-retrato-camadas.cjs"),path.join(root,"validation/hud-retrato-camadas.cjs"));
const fixture={task:audit.task,base:audit.base,capturedBeforeImport:true,posesPerMode:72,modes:["body","current","historical"],origins:[...principal.origins,...incoming.origins]};
assert.equal(new Set(fixture.origins.map(e=>e.race+"/"+e.job)).size,100);
fs.writeFileSync(path.join(root,"validation/fixtures/integracao-goblin-monitor-20261206.json"),JSON.stringify(fixture,null,2)+"\n");
const monitorBase=JSON.parse(read(source,"docs/desempenho/base-medidores.json")),monitorProtectedHashes={};
for(const f of Object.keys(monitorBase.hashes))monitorProtectedHashes[f]=f==='index.html'?sha(Buffer.from(html)):f==='gameplay-art.js'?sha(Buffer.from(game)):audit.primaryHashes[f];
const oldProtection=JSON.parse(read(source,"previews/races/goblin-personalidade-20261206/protecao-pos-sincronizacao.json"));
const protectedHashes={};for(const f of Object.keys(oldProtection.hashes)){
 assert(audit.primaryHashes[f],f+" missing in Principal audit");
 protectedHashes[f]=monitorProtectedHashes[f]||audit.primaryHashes[f];
}
Object.assign(protectedHashes,monitorProtectedHashes);
protectedHashes['enemy-definitions.js']=audit.primaryHashes['enemy-definitions.js'];
protectedHashes['enemy-pool.js']=audit.primaryHashes['enemy-pool.js'];
// All existing Human/Dragon assets are protected in addition to the historical short list.
for(const [f,h]of Object.entries(audit.primaryHashes))if(/^assets\/characters\/(human-|draconic-)/.test(f))protectedHashes[f]=h;
const receipt={task:audit.task,status:"imported-pending-validation",base:audit.base,head:"76fee4473b5abc149f717949411ddacdc630b4d8",source,primary:root,sourceFiles: audit.changes.sourceOnly.map(r=>({file:r.file,sha256:r.source})),
 exactEdits:{profiles:9,factories:9,replacedGoblinImports:18,addedMonitorImports:2},
 expectedRuntimeHashes:{'gameplay-art.js':sha(Buffer.from(game)),'index.html':sha(Buffer.from(html))},monitorProtectedHashes,protectedHashes,
 fixture:'validation/fixtures/integracao-goblin-monitor-20261206.json',historicalFixturesUnchanged:true,sourceUnchanged:true,reverseSync:false,published:false,nativeBrowser:false};
fs.mkdirSync(receiptDir,{recursive:true});fs.writeFileSync(receiptFile,JSON.stringify(receipt,null,2)+"\n");
fs.writeFileSync(path.join(evidence,"approved-runtime-hashes.json"),JSON.stringify(receipt.expectedRuntimeHashes,null,2)+"\n");
console.log(JSON.stringify({copied:audit.changes.sourceOnly.length,exactEdits:receipt.exactEdits,protectedFiles:Object.keys(protectedHashes).length,fixtureOrigins:100,receipt:path.relative(root,receiptFile)}));
