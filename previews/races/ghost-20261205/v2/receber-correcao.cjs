"use strict";
const fs=require('fs'),path=require('path'),crypto=require('crypto'),dir=__dirname;
const p=JSON.parse(fs.readFileSync(path.join(dir,'prompts.json'))),c=JSON.parse(fs.readFileSync(path.join(dir,'correcao-alfa-prompt.json')));
const files=['exec-b0e309fd-a175-4efe-9707-c706548c233f.png','exec-782a4495-ce21-47af-b8f1-ea0da0214c69.png','exec-f1af0247-4fe7-455a-b3e7-744293fd8dfb.png'];
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
for(const [i,v]of p.variants.entries()){
 const source=path.join('C:/Users/Robson/.codex/generated_images/01a21f4b-11da-74e1-8d81-5d5c7d3fed38',files[i]),file=v.id+'-alfa.png',dest=path.join(dir,file);
 if(!fs.existsSync(dest))fs.copyFileSync(source,dest);
 if(hash(source)!==hash(dest))throw Error('Correction receipt mismatch');
 if(!v.originalAttempt)v.originalAttempt={file:v.file,generatedSource:v.generatedSource,sha256:v.sha256,reason:'Broad clothing interiors remained mostly opaque'};
 Object.assign(v,{file,generatedSource:source,sha256:hash(dest),correctionPrompt:'correcao-alfa-prompt.json'});
}
c.state='received-awaiting-validation';c.receipts=p.variants.map(v=>({id:v.id,file:v.file,generatedSource:v.generatedSource,sha256:v.sha256}));
fs.writeFileSync(path.join(dir,'prompts.json'),JSON.stringify(p,null,2)+'\n');fs.writeFileSync(path.join(dir,'correcao-alfa-prompt.json'),JSON.stringify(c,null,2)+'\n');
