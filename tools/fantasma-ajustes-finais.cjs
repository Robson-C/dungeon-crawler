"use strict";
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..'),out=path.join(root,'previews/races/ghost-dez-20261205');
const fixes={berserker:{'2:4':[213,115]},healer:{'4:4':[220,109]},blacksmith:{'4:4':[220,102],'5:5':[191,129],'5:6':[187,120]},scholar:{'4:0':[213,170],'5:5':[188,133]},monk:{'2:7':[251,150]},accumulator:{'5:6':[195,119]}};
for(const[job,fix]of Object.entries(fixes))for(const suffix of ['.json','.proposta.json']){
 const f=path.join(out,'maos-'+job+suffix),m=JSON.parse(fs.readFileSync(f));
 for(const[k,v]of Object.entries(fix)){const[r,c]=k.split(':').map(Number);(r===5?m.lateralHands:m.frames[r])[c]=v;}
 m.inspection.finalFollowup=fix;fs.writeFileSync(f,JSON.stringify(m,null,2)+'\n');
}
const p=JSON.parse(fs.readFileSync(path.join(root,'previews/races/ghost-20261205/v2/prompts.json'))),v=p.variants.find(v=>v.id==='b-marcado');
const receipt={job:'adventurer',key:'master',localSource:'master.png',generatedSource:v.generatedSource,sha256:v.sha256,prompt:v.prompt,refs:[v.reference],accepted:true,reason:'Exact chosen B source copied; never regenerated'};
fs.writeFileSync(path.join(root,'assets/characters/ghost-adventurer/sources/master.json'),JSON.stringify(receipt,null,2)+'\n');
