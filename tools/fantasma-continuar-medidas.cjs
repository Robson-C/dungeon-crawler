"use strict";
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..'),out=path.join(root,'previews/races/ghost-dez-20261205');
// These proposals inherit the revised Adventurer coordinates for inspection,
// never approval. Corrected samples remain separate in each class proof.
for(const j of ['alchemist','berserker','healer','blacksmith','scholar','monk','accumulator']){
 const f=path.join(out,'maos-'+j+'.proposta.json');if(fs.existsSync(f))continue;
 const m=JSON.parse(fs.readFileSync(path.join(out,'maos-adventurer.json')));m.inspection={anatomical:false,reason:'Revised Adventurer used only as measurement proposal, inspect class-specific crop proof.'};fs.writeFileSync(f,JSON.stringify(m,null,2)+'\n');
}
const fixes={guardian:{'0:2':[221,103],'2:6':[240,73],'4:1':[230,121],'4:4':[224,117],'5:2':[198,116]},elementalist:{'2:6':[240,74]}};
for(const[j,fix]of Object.entries(fixes))for(const suffix of ['.json','.proposta.json']){const f=path.join(out,'maos-'+j+suffix),m=JSON.parse(fs.readFileSync(f));for(const[k,v]of Object.entries(fix)){const[r,c]=k.split(':').map(Number);(r===5?m.lateralHands:m.frames[r])[c]=v;}m.inspection.followup=fix;fs.writeFileSync(f,JSON.stringify(m,null,2)+'\n');}
