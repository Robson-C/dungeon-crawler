"use strict";
// Verify protected files and exact, reversible edits of the 9 Goblin entries.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert/strict'),{execFileSync}=require('child_process');
const root=path.resolve(__dirname,'..'),out=path.join(root,'previews/races/goblin-personalidade-20261206'),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const integrationReceipt=path.join(root,'docs/integracoes/goblin-monitor-20261206/receipt.json');
if(fs.existsSync(integrationReceipt)){console.log(JSON.stringify(require('./integracao-goblin-monitor.cjs').verify()));}else{
const protectedFiles=JSON.parse(fs.readFileSync(path.join(out,'protecao-pos-sincronizacao.json')));for(const[f,h]of Object.entries(protectedFiles.hashes))assert.equal(hash(fs.readFileSync(path.join(root,f))),h,f+' protected after synchronization');
const meta=JSON.parse(fs.readFileSync(execFileSync('git',['rev-parse','--git-path','codex-integration-base.json'],{cwd:root,encoding:'utf8'}).trim())),manifest=JSON.parse(fs.readFileSync(meta.manifest));assert.equal(meta.syncId,'P-SINCRONIZACAO-20261206');
const before=manifest.sourceHashes||manifest.front2Hashes;assert(before,'Missing per-copy source hashes');
const jobs=['guardian','elementalist','alchemist','berserker','healer','blacksmith','scholar','monk','accumulator'];let game=fs.readFileSync(path.join(root,'gameplay-art.js'),'utf8'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const job of jobs){const P=job[0].toUpperCase()+job.slice(1);game=game.replaceAll('assets/characters/goblin-personalizado-'+job+'/goblin-personalizado-'+job+'.webp','assets/characters/goblin-'+job+'/goblin-'+job+'.webp').replaceAll('createGoblinPersonalizado'+P+'Art','createGoblin'+P+'Art');for(const file of ['registration.js','renderer.js'])html=html.replaceAll('assets/characters/goblin-personalizado-'+job+'/'+file,'assets/characters/goblin-'+job+'/'+file);}
// A subsequent, separately authorized diagnostic adds two standalone imports.
// Normalize only those exact additions; do not rewrite the synchronized fixture.
const monitorImports=['  <link rel="stylesheet" href="performance-monitor.css">\n','  <script src="performance-monitor.js" defer></script>\n'];
const monitorImportCount=monitorImports.filter(s=>html.includes(s)).length;
for(const line of monitorImports)html=html.replace(line,'');
assert.equal(hash(game),before['gameplay-art.js'],'Only nine Goblin profile/factory changes');assert.equal(hash(html),before['index.html'],'Only eighteen Goblin imports plus the explicitly authorized monitor');
const scripts=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(scripts).size,scripts.length);for(const f of scripts){assert(fs.existsSync(path.join(root,f)),f);execFileSync(process.execPath,['--check',path.join(root,f)],{stdio:'pipe'});}
const result={passed:true,protectedFiles:Object.keys(protectedFiles.hashes).length,base:meta.syncId,exactReversibleChanges:{profiles:9,factories:9,htmlImports:18},subsequentAuthorizedMonitorImports:monitorImportCount,scripts: scripts.length,historicalFixtureUntouched:true,integratedFixtureUntouched:true,nativeBrowser:false};fs.writeFileSync(path.join(out,'integridade.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));

}
