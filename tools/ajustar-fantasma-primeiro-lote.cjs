"use strict";
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..'),out=path.join(root,'previews/races/ghost-dez-20261205');
const corrections={
 adventurer:{'0:2':[216,114],'0:6':[239,106],'1:4':[140,145],'2:6':[244,68],'2:7':[252,135],'4:5':[140,68]},
 guardian:{'0:1':[120,159],'0:2':[231,106],'0:3':[204,124],'0:4':[128,163],'0:5':[136,82],'0:6':[238,91],'1:0':[140,169],'1:1':[157,145],'1:2':[160,142],'1:3':[136,156],'1:4':[140,145],'2:7':[250,137],'3:3':[198,126],'3:5':[125,75],'3:6':[238,98],'3:8':[151,166],'4:0':[212,174],'4:1':[239,116],'4:2':[230,108],'4:4':[234,109],'4:5':[138,64],'4:8':[220,164],'5:1':[204,125],'5:2':[207,116],'5:7':[194,131]},
 elementalist:{'0:0':[146,169],'0:1':[131,154],'0:3':[213,114],'0:4':[135,154],'0:5':[133,81],'0:6':[246,101],'1:0':[135,167],'1:1':[150,158],'1:2':[163,146],'1:4':[139,145],'1:5':[141,104],'1:6':[175,105],'1:7':[174,148],'1:8':[136,166],'2:0':[211,168],'2:2':[212,114],'2:4':[212,114],'2:7':[253,134],'3:0':[147,163],'3:1':[143,146],'3:2':[153,151],'3:3':[197,129],'3:5':[131,67],'3:8':[145,162],'4:0':[207,179],'4:3':[163,156],'4:5':[146,77],'4:8':[214,162],'5:0':[212,115],'5:1':[207,116],'5:2':[203,117],'5:4':[207,130],'5:5':[188,135]}
};
for(const[job,fix]of Object.entries(corrections)){
 const file=path.join(out,'maos-'+job+'.proposta.json'),m=JSON.parse(fs.readFileSync(file));
 for(const[k,v]of Object.entries(fix)){const[r,c]=k.split(':').map(Number);(r===5?m.lateralHands:m.frames[r])[c]=v;}
 m.inspection={anatomical:true,method:'Whole pose sheets with coordinate grids and53 enlarged hand crops visually reviewed; manual center/cuff/knee corrections, not alpha-only guessing.',occluded:'North running1–4 can hide fingers; projected grip follows the bent right forearm/torso edge. Armed views still require inspection.',corrections:fix};
 fs.writeFileSync(path.join(out,'maos-'+job+'.json'),JSON.stringify(m,null,2)+'\n');fs.writeFileSync(file,JSON.stringify(m,null,2)+'\n');
}
const pack=path.join(root,'tools/prepare-ghost-classes.cjs');let s=fs.readFileSync(pack,'utf8');
if(!s.includes("require('./fantasma-opacidade.cjs').adaptRenderer"))s=s.replace('fs.writeFileSync(path.join(dir,"renderer.js"),renderer);','renderer=require(\'./fantasma-opacidade.cjs\').adaptRenderer(renderer);fs.writeFileSync(path.join(dir,"renderer.js"),renderer);');
s=s.replace('crop:[51,10,67]},\\n','crop:[51,10,67],opacity:.7},\\n');fs.writeFileSync(pack,s);
