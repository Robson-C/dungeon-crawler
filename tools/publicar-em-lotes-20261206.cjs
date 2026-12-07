"use strict";
// Explicitly authorized transport batches. No LFS, force push, reset or source removal.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),priv=path.join(root,'.git/codex-evidence/publicacao-sync-20261206'),planPath=path.join(priv,'batch-plan.json');
const git=(args,options={})=>cp.execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:32e6,...options}).trim();
const remote=()=>git(['ls-remote','origin','refs/heads/master']).split(/\s/)[0];
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
async function prepare(){
 assert(!fs.existsSync(planPath),'Plan already exists; resume the recorded pushes instead of creating another history');
 const before=JSON.parse(fs.readFileSync(path.join(priv,'before.json'))),base=git(['rev-parse','HEAD']);assert.equal(base,before.head);assert.equal(remote(),base);
 const validation=JSON.parse(fs.readFileSync(path.join(root,'docs/publicacoes/20261206/validacao-principal.json')));assert(validation.complete&&validation.passed);
 const sourceFiles=[...new Set(cp.execFileSync('git',['ls-files','-c','-o','--exclude-standard','-z'],{cwd:before.source,maxBuffer:32e6}).toString().split('\0').filter(Boolean))].filter(f=>fs.existsSync(path.join(before.source,f))&&fs.statSync(path.join(before.source,f)).isFile());
 assert.deepEqual(sourceFiles.sort(),Object.keys(before.sourceHashes).sort(),'New Frente2 files need integration');
 for(const f of sourceFiles)assert.equal(sha(fs.readFileSync(path.join(before.source,f))),before.sourceHashes[f],f+' changed in Frente2 since import');
 const completeTree=git(['write-tree']),baseFiles=new Set(git(['ls-tree','-r','--name-only','-z',base]).split('\0').filter(Boolean));
 const entries=git(['ls-files','--stage','-z']).split('\0').filter(Boolean).map(s=>{const m=s.match(/^(\d+) ([a-f0-9]+) 0\t(.*)$/s);assert(m);return {mode:m[1],oid:m[2],file:m[3]};});
 const candidates=entries.filter(e=>!baseFiles.has(e.file)&&/^(assets\/characters\/|previews\/)/.test(e.file));
 const limit=1024**3,batches=[];let current=[],bytes=0;
 for(const e of candidates){const b=fs.statSync(path.join(root,e.file)).size;assert(b<limit);if(bytes+b>limit){batches.push({files:current,bytes});current=[];bytes=0;}current.push(e);bytes+=b;}
 if(current.length)batches.push({files:current,bytes});assert(batches.length>=2);
 const env={...process.env,GIT_INDEX_FILE:path.join(priv,'transport.index')},plan={task:'P-PUBLICACAO-SYNC-20261206',base,completeTree,branch:git(['branch','--show-current']),maxUncompressedBytes:limit,batches:[],published:[],sourceFilesChecked:sourceFiles.length};
 let parent=base;
 for(const [i,batch]of batches.entries()){
  git(['read-tree',parent],{env});git(['update-index','-z','--index-info'],{env,input:batch.files.map(e=>`${e.mode} ${e.oid}\t${e.file}\0`).join('')});const tree=git(['write-tree'],{env});
  const changes=git(['diff-tree','--no-commit-id','--name-status','-r',parent,tree]).split('\n').filter(Boolean);assert(changes.every(s=>s.startsWith('A\t')),'Transport commits may only add previously absent paths');assert.equal(changes.length,batch.files.length);
  const commit=git(['commit-tree',tree,'-p',parent,'-m',`Transporta artes inativas: lote ${i+1}/${batches.length}`]);
  plan.batches.push({number:i+1,commit,parent,tree,files:batch.files.map(e=>e.file),bytes:batch.bytes,codeActivated:false});parent=commit;
 }
 plan.finalCommit=git(['commit-tree',completeTree,'-p',parent,'-m','Consolida Chaos Crawl: sprites, inimigos, monitor e documentação']);
 assert.equal(git(['write-tree']),completeTree);git(['diff','--quiet']);
 cp.execFileSync('git',['merge-base','--is-ancestor',base,plan.finalCommit],{cwd:root,stdio:'pipe'});
 git(['update-ref','refs/heads/'+plan.branch,plan.finalCommit,base]);
 fs.writeFileSync(planPath,JSON.stringify(plan,null,2)+'\n');
 console.log(JSON.stringify({prepared:true,batches:plan.batches.map(b=>({number:b.number,files:b.files.length,MiB:Math.round(b.bytes/1024**2),commit:b.commit})),finalCommit:plan.finalCommit,sourceFilesChecked:sourceFiles.length}));
}
async function push(){
 const plan=JSON.parse(fs.readFileSync(planPath)),steps=[...plan.batches.map(b=>({label:'lote-'+b.number,commit:b.commit})),{label:'consolidado',commit:plan.finalCommit}],known=[plan.base,...steps.map(s=>s.commit)];
 const initial=remote();assert(known.includes(initial),'Remote changed outside the approved transport chain');
 const env={...process.env,GIT_TERMINAL_PROMPT:'0',GCM_INTERACTIVE:'never'};
 if(initial===plan.base){const dry=cp.spawnSync('git',['push','--dry-run','origin',plan.finalCommit+':refs/heads/master'],{cwd:root,env,encoding:'utf8',maxBuffer:1e6});assert.equal(dry.status,0,'Authentication/dry-run failed: '+(dry.stderr||'').slice(-1800));}
 let start=known.indexOf(initial);
 for(let i=start;i<steps.length;i++){
  const step=steps[i],expected=i===0?plan.base:steps[i-1].commit;assert.equal(remote(),expected,'Concurrent remote update; stop instead of forcing');
  console.log(JSON.stringify({pushing:step.label,commit:step.commit}));
  const log=fs.createWriteStream(path.join(priv,'push-'+step.label+'.log'));let tail='',lastPercent=-20,lastTime=0;
  const child=cp.spawn('git',['-c','pack.window=0','-c','pack.threads=2','push','--progress','origin',step.commit+':refs/heads/master'],{cwd:root,env,stdio:['ignore','pipe','pipe']});
  const handle=data=>{const text=data.toString();log.write(data);tail=(tail+text).slice(-12000);const m=[...text.matchAll(/Writing objects:\s+(\d+)%/g)].at(-1);if(m){const percent=Number(m[1]);if(percent>=lastPercent+20||Date.now()-lastTime>15000){lastPercent=percent;lastTime=Date.now();console.log(JSON.stringify({push:step.label,writingPercent:percent}));}}};child.stdout.on('data',handle);child.stderr.on('data',handle);
  const status=await new Promise((resolve,reject)=>{child.on('error',reject);child.on('close',resolve);});log.end();assert.equal(status,0,'Push failed; preserve plan and resume: '+tail.slice(-1800));assert.equal(remote(),step.commit,'Remote commit verification failed');
  plan.published.push({label:step.label,commit:step.commit,verified:true});fs.writeFileSync(planPath,JSON.stringify(plan,null,2)+'\n');console.log(JSON.stringify({published:step.label,verifiedCommit:step.commit}));
 }
 assert.equal(remote(),plan.finalCommit);console.log(JSON.stringify({complete:true,master:plan.finalCommit,next:'Reverse-sync Frente2 and validate there'}));
}
(process.argv[2]==='prepare'?prepare:process.argv[2]==='push'?push:()=>{throw Error('Use prepare or push');})().catch(e=>{console.error(e);process.exitCode=1;});
