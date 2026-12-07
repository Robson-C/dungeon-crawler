"use strict";
// Resume receipts only after checking saved project sources against originals.
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const dir=__dirname,hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const p=JSON.parse(fs.readFileSync(path.join(dir,'prompts.json')));
const originalDir='C:/Users/Robson/.codex/generated_images/01a21f4b-11da-74e1-8d81-5d5c7d3fed38';
const originals=['exec-5841fd92-60a4-4fad-a209-9d218dbaa39e.png','exec-05bbd3dc-5a05-43f6-bc32-9c9df1a5b846.png','exec-03cec01a-d401-43f4-b357-26bf37a8f7cf.png'];
for(const [i,v]of p.variants.entries()){
 const source=path.join(originalDir,originals[i]),file=v.id+'.png';
 if(hash(source)!==hash(path.join(dir,file)))throw Error('Source mismatch: '+v.id);
 if(v.generatedSource&&v.generatedSource!==source)throw Error('Conflicting receipt: '+v.id);
 Object.assign(v,{generatedSource:source,file,sha256:hash(source)});
}
fs.writeFileSync(path.join(dir,'prompts.json'),JSON.stringify(p,null,2)+'\n');
console.log('Three receipts recovered; project copies match generated originals.');
