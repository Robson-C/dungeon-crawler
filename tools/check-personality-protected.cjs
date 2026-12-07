"use strict";
const fs=require('fs'),crypto=require('crypto'),assert=require('assert/strict'),vm=require('vm');
const hash=x=>crypto.createHash('sha256').update(x).digest('hex'),p='.git/codex-evidence/personalidade-racas-20261206/';let files=0;
for(const f of ['protected-rules.json','protected-adventurer-files.json'])for(const [name,expected]of Object.entries(JSON.parse(fs.readFileSync(p+f)))){assert.equal(hash(fs.readFileSync(name)),expected,name+' preserved');files++;}
const expected=JSON.parse(fs.readFileSync(p+'protected-human-adventurer-function.json')),source=fs.readFileSync('gameplay-art.js','utf8'),start=source.indexOf(expected.start),end=source.indexOf('\n  function ',start+expected.start.length);assert(start>=0&&end>start);assert.equal(hash(source.slice(start,end)),expected.sha256,'Human Adventurer function preserved');
const manifest=JSON.parse(fs.readFileSync('.git/codex-evidence/sincronizacao-20261206/synchronized-working-tree-hashes.json')).primaryHashes;
let preservedSpriteFiles=0;for(const [name,expected]of Object.entries(manifest)){
  if(!name.startsWith('assets/characters/')||/^assets\/characters\/human-(guardian|elementalist|alchemist|berserker|healer|blacksmith|scholar|monk|accumulator)\//.test(name))continue;
  assert.equal(hash(fs.readFileSync(name)),expected,name+' synchronized sprite preserved');preservedSpriteFiles++;
}
const imports=[...fs.readFileSync('index.html','utf8').matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(imports).size,imports.length,'No duplicate scripts');for(const f of imports){assert(fs.existsSync(f),f+' exists');new vm.Script(fs.readFileSync(f,'utf8'),{filename:f});}
const result={passed:true,protectedFiles:files,preservedSpriteFiles,adventurerFunction:true,scriptCount:imports.length,scope:'Rules, three Adventurers, synchronized sprite sources except nine authorized Human replacements, script integrity; no browser playtest'};fs.writeFileSync(p+'protected-current.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result));
