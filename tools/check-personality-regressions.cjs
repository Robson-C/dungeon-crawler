"use strict";
const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process');
const root=path.resolve(__dirname,'..'),pub=path.join(root,'previews/races/draconic-personalidade-20261206'),file=path.join(pub,'regressions.json');
const tests=process.argv.slice(2).length?process.argv.slice(2):['hud-retrato-camadas','origens-dez','render-recuperacao','isca-controlavel','criacao-atributos','inventario-acoes-continuas'];
const current=fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):[];
for(const test of tests){if(!/^[a-z0-9-]+$/.test(test))throw Error('Invalid test');const start=new Date().toISOString(),r=spawnSync(process.execPath,['validation/'+test+'.cjs'],{cwd:root,encoding:'utf8',maxBuffer:8*1024*1024}),log=test+'-'+Date.now()+'.log';fs.writeFileSync(path.join(pub,log),r.stdout+r.stderr);const entry={test,exitCode:r.status,passed:r.status===0,started:start,finished:new Date().toISOString(),log};const old=current.findIndex(x=>x.test===test);if(old>=0)current[old]=entry;else current.push(entry);fs.writeFileSync(file,JSON.stringify(current,null,2));console.log(JSON.stringify(entry));if(r.status!==0){process.exitCode=1;break;}}
