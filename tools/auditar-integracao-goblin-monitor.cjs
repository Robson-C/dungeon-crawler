"use strict";
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto');
const primary=path.resolve(__dirname,'..'),source='C:/Users/Robson/.codex/worktrees/65a2/Hack Slash',sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const reference=JSON.parse(fs.readFileSync(path.join(primary,'.git/codex-evidence/sincronizacao-20261206/synchronized-working-tree-hashes.json')));
const entries=dir=>[...new Set(cp.execFileSync('git',['ls-files','-c','-o','--exclude-standard','-z'],{cwd:dir,maxBuffer:32e6}).toString().split('\0').filter(Boolean))];
const hashes=dir=>Object.fromEntries(entries(dir).filter(f=>fs.existsSync(path.join(dir,f))&&fs.statSync(path.join(dir,f)).isFile()).map(f=>[f,sha(fs.readFileSync(path.join(dir,f)))]));
const primaryHashes=hashes(primary),sourceHashes=hashes(source),changes={sourceOnly:[],primaryOnly:[],sameChanges:[],bothChanged:[],unchanged:0};
for(const file of new Set([...Object.keys(reference.primaryHashes),...Object.keys(reference.sourceHashes),...Object.keys(primaryHashes),...Object.keys(sourceHashes)])){
  const p=primaryHashes[file]||null,s=sourceHashes[file]||null,bp=reference.primaryHashes[file]||null,bs=reference.sourceHashes[file]||null,pc=p!==bp,sc=s!==bs;
  if(!pc&&!sc){changes.unchanged++;continue;}const row={file,primary:p,source:s,basePrimary:bp,baseSource:bs};
  if(pc&&sc)(p===s?changes.sameChanges:changes.bothChanged).push(row);else (sc?changes.sourceOnly:changes.primaryOnly).push(row);
}
const dir=path.join(primary,'.git/codex-evidence/integracao-goblin-monitor-20261206');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'audit.json'),JSON.stringify({task:'P-INTEGRACAO-GOBLIN-MONITOR-20261206',base:'P-SINCRONIZACAO-20261206',primary,source,primaryHashes,sourceHashes,changes,created:new Date().toISOString()},null,2));
const groups={};for(const {file}of changes.sourceOnly){const group=file.startsWith('assets/characters/')?file.split('/').slice(0,3).join('/'):file.startsWith('previews/races/')?file.split('/').slice(0,3).join('/'):file.startsWith('docs/')?file.split('/').slice(0,2).join('/'):file;groups[group]=(groups[group]||0)+1;}
console.log(JSON.stringify({primaryFiles:Object.keys(primaryHashes).length,sourceFiles:Object.keys(sourceHashes).length,unchanged:changes.unchanged,sourceOnly:changes.sourceOnly.length,primaryOnly:changes.primaryOnly.length,sameChanges:changes.sameChanges.length,bothChanged:changes.bothChanged.map(r=>r.file),sourceGroups:groups,deletedSource:changes.sourceOnly.filter(r=>!r.source).map(r=>r.file)},null,2));
