"use strict";
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),side=process.argv[2];assert(['principal','frente2'].includes(side));
const tests=side==='principal'?['origens-dez','fim-partida-titulos','segundo-plano','progressao-inimigos']:['integracao-goblin-monitor','performance-monitor','performance-monitor-integracao','curva-inimigos'];
const dir=path.join(root,'docs/publicacoes/20261206'),logs=path.join(dir,'logs-'+side);fs.mkdirSync(logs,{recursive:true});
const result={task:'P-PUBLICACAO-SYNC-20261206',side,executedIn:root,tests:[],complete:false,nativeBrowser:false,benchmark:false};
for(const test of tests){const start=Date.now();let passed=true,output='',status=0;try{output=cp.execFileSync(process.execPath,['validation/'+test+'.cjs'],{cwd:root,encoding:'utf8',timeout:300000,maxBuffer:8e6});}catch(e){passed=false;status=e.status;output=(e.stdout||'')+'\n'+(e.stderr||'')+'\n'+e.message;}
 fs.writeFileSync(path.join(logs,test+'.log'),output);result.tests.push({test,passed,status,elapsedSeconds:Math.round((Date.now()-start)/100)/10,log:'logs-'+side+'/'+test+'.log'});fs.writeFileSync(path.join(dir,'validacao-'+side+'.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result.tests.at(-1)));}
result.complete=true;result.passed=result.tests.every(t=>t.passed);fs.writeFileSync(path.join(dir,'validacao-'+side+'.json'),JSON.stringify(result,null,2)+'\n');if(!result.passed)process.exitCode=1;
