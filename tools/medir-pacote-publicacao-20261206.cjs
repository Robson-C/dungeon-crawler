"use strict";
const cp=require('node:child_process'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),tree=cp.execFileSync('git',['write-tree'],{cwd:root,encoding:'utf8'}).trim();
const child=cp.spawn('git',['pack-objects','--stdout','--revs','--thin','--delta-base-offset','--threads=2','--window-memory=64m'],{cwd:root,stdio:['pipe','pipe','pipe']});
let bytes=0,checkpoint=0,stderr='',exceeded=false;const cap=2*1024**3;
child.stdout.on('data',data=>{bytes+=data.length;if(bytes-checkpoint>256*1024**2){checkpoint=bytes;console.log(JSON.stringify({packedMiB:Math.round(bytes/1024**2)}));}if(bytes>cap&&!exceeded){exceeded=true;child.kill();}});
child.stderr.on('data',d=>{stderr+=d.toString();if(stderr.length>20000)stderr=stderr.slice(-20000);});
child.stdin.end(tree+'\n^HEAD\n');
child.on('close',(code,signal)=>{const result={tree,bytes,packedMiB:Math.round(bytes/1024**2),exceedsGitHub2GiB:exceeded,complete:!exceeded&&code===0,code,signal,note:'Local dry compression stream; no pack file retained and no network publication.'};const dir=path.join(root,'.git/codex-evidence/publicacao-sync-20261206');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'pack-size.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));if(code&&!exceeded){console.error(stderr);process.exitCode=1;}});
