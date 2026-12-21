"use strict";
const {save,json,read,hash}=require("./preparar.cjs");
const {placements,sha256}=json("enquadramento.json");
require('node:assert/strict').equal(hash(read('previa-50.webp')),sha256);
// Articulações observadas nas figuras inteiras antes de reduzir. Coordenadas globais da respectiva fonte.
const table=[
 [[218,230],[219,136],[196,172],[272,192],[166,213],[313,256],[171,290],[375,321],[94,344],null,-34,[276,250]],
 [[680,248],[690,152],[668,185],[736,207],[597,228],[765,272],[683,305],[750,376],[610,298],[750,390],-31,[728,263]],
 [[1109,237],[1123,140],[1094,178],[1168,193],[1054,223],[1118,292],[1206,261],[1107,378],[1170,332],[1107,395],-34,[1095,273]],
 [[1604,231],[1615,135],[1588,176],[1658,193],[1536,223],[1550,295],[1725,228],[1507,372],[1716,315],null,-37,[1576,267]],
 [[205,649],[210,548],[192,589],[265,608],[113,634],[168,697],[317,679],[94,755],[370,725],null,-40,[205,676]],
 [[680,660],[698,556],[668,596],[745,616],[590,644],[691,713],[762,696],[612,706],[759,794],[759,811],-38,[694,677]],
 [[1128,654],[1133,557],[1116,588],[1191,606],[1076,635],[1218,659],[1119,708],[1179,735],[1126,793],[1126,811],-36,[1181,651]],
 [[1612,645],[1627,553],[1590,583],[1666,607],[1569,628],[1728,628],[1569,720],[1723,717],[1513,786],null,-35,[1680,634]]
];
const poses={},lateralHands=[],samples=[];
for(const [i,row] of table.entries()){
 const {dx,dy,left,top,sx,sy}=placements[i];
 const project=p=>p&&[Math.round(dx+(p[0]-left)*sx),Math.round(dy+(p[1]-top)*sy)];
 const [hip,shoulder,elbow,hand,free,kneeNear,kneeFar,near,far,sole]=row.slice(0,10).map(project);
 lateralHands.push([...hand,row[10]]);samples.push(project(row[11]));
 poses["5:"+i]={phase:i,support:i%4===0?"flight":i<4?"near":"far",hip,shoulder,elbow,free,kneeNear,kneeFar,near,far,sole};
}
save("marcos.json",{id:"human-guardian",sha256,poses});save("recortes.json",{lateralHands,samples});
