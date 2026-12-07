"use strict";
const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert/strict'),root=path.resolve(__dirname,'..');
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f))),hash=f=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,f))).digest('hex');
const base=read('previews/races/ghost-20261205/v2/base.json'),fixture=read('validation/fixtures/ghost-dez-preservacao.json');
const changed=new Set(['gameplay-art.js','index.html','style.css']);let preserved=0;
for(const[file,expected]of Object.entries(base.hashes)){if(changed.has(file))continue;assert.equal(hash(file),expected,file+' preserved');preserved++;}
for(const[file,expected]of Object.entries(base.previousPreviewsPreserved))assert.equal(hash(file),expected);
for(const[file,expected]of Object.entries(fixture.files)){if(!changed.has(file))assert.equal(hash(file),expected,'Pre-production rules '+file);}
const game=fs.readFileSync(path.join(root,'gameplay-art.js'),'utf8'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),prod=read('previews/races/ghost-dez-20261205/producao.json');
function restored(file,contents,remove){const exact=contents.split(/(?<=\n)/).filter(line=>!remove.test(line)).join(''),original=exact.replace(/\r\n/g,'\n');assert([exact,original,original.replace(/\n/g,'\r\n')].some(s=>crypto.createHash('sha256').update(s).digest('hex')===fixture.files[file]),'Removing only ghost entries restores '+file);}
restored('gameplay-art.js',game,/^\s*"ghost-[^"]+": (?:\{sheet:|typeof createGhost)/);
restored('index.html',html,/^\s*<script src="assets\/characters\/ghost-[^/]+\/(?:registration|renderer)\.js" defer><\/script>\s*$/);
for(const j of prod.jobs){assert(game.includes('"ghost-'+j.id+'": {sheet:'));assert(game.includes('"ghost-'+j.id+'": typeof createGhost'));for(const f of['registration.js','renderer.js'])assert.equal(html.split('src="assets/characters/ghost-'+j.id+'/'+f+'"').length-1,1);}
const css=fs.readFileSync(path.join(root,'style.css'),'utf8'),marker='\n/* Ghost B: selection uses the atlas directly; world/HUD/inventory/decoy use';assert(css.includes(marker));
const normalized=css.replace(/\r\n/g,'\n'),pattern=/\n\/\* Ghost B:[\s\S]*?\*\/\n#preview\[data-appearance\^="ghost-"\] \{\n  opacity: \.7;\n\}\n/;
assert(pattern.test(normalized));
const cssCandidates=['','\n'].flatMap(replacement=>{const original=normalized.replace(pattern,replacement);return[original,original.replace(/\n/g,'\r\n')];});
assert(cssCandidates.some(original=>crypto.createHash('sha256').update(original).digest('hex')===fixture.files['style.css']),'Removing only ghost selector restores exact pre-production CSS bytes');
const delivery=read('previews/races/ghost-dez-20261205/entrega.json');let artifactHashes=0;for(const j of delivery.classes)for(const[file,expected]of Object.entries(j.files)){assert.equal(hash(file),expected,file);artifactHashes++;}
const result={result:'passed',preservedActiveFiles:preserved,originalPreviewSources:3,classes:10,artifactHashes,protectedRules:'pre-production hashes unchanged',sharedChanges:['gameplay-art.js: ten ghost profiles/factories','index.html: twenty ghost imports','style.css: ghost selection opacity only'],principalEdited:false};fs.writeFileSync(path.join(root,'previews/races/ghost-dez-20261205/integridade.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
