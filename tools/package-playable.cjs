"use strict";
// Conservative playable dependency closure; sources/previews stay in the repository.
const fs=require('fs'),path=require('path'),os=require('os');
const root=path.resolve(__dirname,'..'),files=new Set(['index.html']),missing=[];
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const m of html.matchAll(/(?:src|href)="([^"#]+)"/g))if(!/^(https?:|data:)/.test(m[1]))files.add(m[1]);
const assets=[];function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory()){if(!['backups','sources'].includes(e.name))walk(f);}else assets.push(path.relative(root,f).replaceAll('\\','/'));}}walk(path.join(root,'assets'));
const character=JSON.parse(fs.readFileSync(path.join(root,'assets/characters/runtime-50/manifest.json')));
for(const e of Object.values(character.sources))files.add(e.file);for(const e of Object.values(character.characters))files.add(e.static);
for(const file of [...files]){
 if(!fs.existsSync(path.join(root,file))){missing.push(file);continue;}
 if(!/\.(js|css|html)$/.test(file))continue;
 const text=fs.readFileSync(path.join(root,file),'utf8');
 for(const m of text.matchAll(/(?:["'`(])(assets\/[^"'`\s)]+\.(?:png|webp|svg|woff2?|ttf|mp3|ogg|wav))/g)){
  const value=m[1];if(value.startsWith('assets/characters/'))continue;
  if(value.includes('${')){const pattern=new RegExp('^'+value.split(/\$\{[^}]+\}/).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('.*')+'$');for(const f of assets)if(pattern.test(f))files.add(f);}
  else if(fs.existsSync(path.join(root,value)))files.add(value);else missing.push(value);
 }
}
if(missing.length)throw Error('Missing: '+missing.join(', '));
const entries=[...files].sort().map(file=>({file,bytes:fs.statSync(path.join(root,file)).size}));
const summary={bytes:entries.reduce((n,e)=>n+e.bytes,0),files:entries.length,entries,limitation:'Static dependency closure plus all 100 characters; native flow audit still required'};
const report=path.join(root,'docs/desempenho/resolucao-20261207');fs.mkdirSync(report,{recursive:true});fs.writeFileSync(path.join(report,'playable-manifest.json'),JSON.stringify(summary,null,2)+'\n');
if(process.argv.includes('--copy')){const dest=fs.mkdtempSync(path.join(os.tmpdir(),'chaos-playable-50-'));for(const e of entries){const target=path.join(dest,e.file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(path.join(root,e.file),target);}console.log('Package:',dest);}
console.log(JSON.stringify({bytes:summary.bytes,MiB:summary.bytes/1048576,files:summary.files}));
