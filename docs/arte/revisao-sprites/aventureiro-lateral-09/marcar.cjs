'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const file=f=>path.join(__dirname,f),hash=f=>crypto.createHash('sha256').update(fs.readFileSync(file(f))).digest('hex');
const save=(f,data)=>fs.writeFileSync(file(f),JSON.stringify(data,null,2)+'\n');
// Leitura visual das figuras sem guias. Origem da coxa sob a bolsa.
// quadril, joelho e pé próximos, joelho e pé distantes, contato observado
const readings=[
 [[156,146],[209,164],[254,221],[126,190],[67,217],"-"],
 [[160,157],[202,188],[192,253],[160,201],[106,185],"near"],
 [[156,146],[159,188],[145,250],[197,159],[185,220],"near"],
 [[158,144],[155,194],[100,244],[226,129],[234,196],"near"],
 [[159,144],[126,183],[77,218],[211,162],[251,223],"-"],
 [[164,151],[170,192],[117,183],[200,182],[192,252],"far"],
 [[162,146],[205,158],[186,216],[165,187],[146,252],"far"],
 [[157,141],[224,128],[242,198],[143,186],[101,240],"far"]
];
const sha256=hash('previa-50.webp');
const blind={method:'leitura-cega',sha256,poses:{}};
for(const [i,[hip,k,b,k2,b2,leg]] of readings.entries())blind.poses['5:'+i]={hip,source:'Leitura do contorno pela cintura, dobras e punhos das botas em quadros.png e espelho.png',near:{knee:k,boot:b,loaded:leg==='near'},far:{knee:k2,boot:b2,loaded:leg==='far'}};
save('observacoes.json',blind);
// Anotações da figura integral. Centro dos dedos e orientação da lâmina.
const grips=[
 [194,119,-32],
 [204,131,-30],
 [209,108,-34],
 [215,105,-38],
 [220,107,-40],
 [222,116,-38],
 [203,117,-35],
 [208,110,-33]
];
const poses={},regions={cabelo:[],couro:[],manga:[],capa:[]};
const marks=[
 [[154,144],[162,94],[147,116],[124,144],[209,164],[253,221],[126,190],[66,217],null],
 [[162,156],[176,105],[163,128],[131,161],[202,188],[191,253],[162,202],[107,186],[210,263]],
 [[154,144],[165,89],[162,112],[134,144],[159,189],[146,252],[199,160],[186,220],[168,263]],
 [[158,141],[173,88],[171,111],[139,143],[155,195],[101,245],[225,128],[234,197],[112,263]],
 [[160,145],[169,93],[173,111],[125,141],[126,183],[77,217],[212,163],[252,225],null],
 [[164,152],[176,100],[181,122],[139,148],[170,192],[118,182],[200,182],[192,252],[211,263]],
 [[161,145],[170,93],[167,117],[129,150],[206,158],[186,216],[165,188],[146,251],[163,263]],
 [[158,142],[170,90],[169,114],[129,146],[224,129],[241,197],[144,186],[102,241],[114,263]]
];
for(const [i,[hip,shoulder,elbow,free,kneeNear,near,kneeFar,far,sole]] of marks.entries()){
 const support=['flight','near','near','near','flight','far','far','far'][i];
 poses['5:'+i]={phase:i,support,sole,hip,shoulder,elbow,free,kneeNear,kneeFar,near,far};
 regions.cabelo.push([163,31+[0,16,2,0][i%4],30,15]);
 regions.couro.push([grips[i][0]-20,grips[i][1]-5,12,10]);
 regions.manga.push([shoulder[0]-10,shoulder[1]+2,14,9]);
 regions.capa.push([139,79+[0,16,2,0][i%4],23,11]);
}
save('marcos.json',{id:'human-adventurer',sha256,fullHash:hash('previa.webp'),poses,grips,regions});
