"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),crypto=require("node:crypto"),cp=require("node:child_process");
const root=path.resolve(__dirname,".."),dir=path.join(root,"docs/integracoes/goblin-monitor-20261206"),sha=b=>crypto.createHash("sha256").update(b).digest("hex");
function verify(){
  const receipt=JSON.parse(fs.readFileSync(path.join(dir,"receipt.json")));
  for(const [f,h]of Object.entries(receipt.protectedHashes))assert.equal(sha(fs.readFileSync(path.join(root,f))),h,f+" preserves Principal state / reviewed exact integration");
  // Source artwork and the monitor must be byte-for-byte the completed delivery.
  const imported=receipt.sourceFiles.filter(r=>r.file.startsWith("assets/")||/^performance-monitor\.(js|css)$/.test(r.file));
  for(const {file,sha256}of imported)assert.equal(sha(fs.readFileSync(path.join(root,file))),sha256,file+" imported exactly");
  for(const [f,h]of Object.entries(receipt.expectedRuntimeHashes))assert.equal(sha(fs.readFileSync(path.join(root,f))),h,f+" exact selective merge");
  const fixture=JSON.parse(fs.readFileSync(path.join(root,receipt.fixture)));assert(fixture.capturedBeforeImport);assert.equal(fixture.origins.length,100);
  assert.equal(fixture.origins.filter(e=>e.source==="primary").length,91);assert.equal(fixture.origins.filter(e=>e.source==="source").length,9);
  const html=fs.readFileSync(path.join(root,"index.html"),"utf8"),scripts=[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(scripts).size,scripts.length);for(const f of scripts){assert(fs.existsSync(path.join(root,f)),f);cp.execFileSync(process.execPath,["--check",path.join(root,f)],{stdio:"pipe"});}
  assert(html.includes('Força/Poder +12%, Vigor/Vontade +6%, Armadura +2%.'),"Current enemy catalog note preserved");
  const result={passed:true,protectedFiles:Object.keys(receipt.protectedHashes).length,exactImportedAssetsAndMonitor:imported.length,scripts:scripts.length,
    exactEdits:receipt.exactEdits,fixtureOrigins:100,historicalFixturesUnchanged:true,nativeBrowser:false};
  fs.writeFileSync(path.join(dir,"integridade.json"),JSON.stringify(result,null,2)+"\n");return result;
}
module.exports={verify};if(require.main===module)console.log(JSON.stringify(verify()));
