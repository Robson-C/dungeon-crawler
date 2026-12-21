"use strict";
// Leitura da figura final sem espada em anatomia.png, independente das juntas das fontes.
const {save,read,hash,json}=require("./preparar.cjs");
const sha256="a5e09ce9e0726b9f597f54d1c2787010fff9f7b0e9396c7e92f96bebf1c1730e";
require("node:assert/strict").equal(hash(read("previa-50.webp")),sha256);
const poses={};
const rows=[
 [[152,156],[213,174],[252,216],[120,193],[76,233],false,false,"Coxa clara sobre a escura. Pernas abertas, ambas as botas suspensas."],
 [[158,174],[208,192],[202,252],[158,210],[109,209],true,false,"Joelho sobre a bota clara, o calcanhar escuro atrás da dobra da perna."],
 [[151,164],[155,200],[152,253],[213,178],[187,225],true,false,"A perna clara está quase vertical e a escura avança no ar, espaço entre as botas."],
 [[152,154],[128,201],[93,248],[229,155],[224,215],true,false,"Apoio claro na ponta. A bota escura levantada segue o joelho adiante."],
 [[147,153],[124,188],[76,230],[219,173],[255,208],false,false,"Atrás a clara sob as três placas. Escura estendida à frente, sem apoio."],
 [[153,166],[157,206],[106,205],[207,193],[200,253],false,true,"A canela clara dobra atrás do joelho, a bota escura pousa sob o joelho distante."],
 [[152,163],[212,174],[188,221],[148,200],[150,253],false,true,"Coxa clara levantada adiante, bota clara suspensa, canela escura apoia."],
 [[152,155],[227,153],[225,207],[126,201],[91,248],false,true,"Joelho claro conduz, bota clara livre. Ponta escura empurra atrás."]
];
for(const [i,[hip,knee,boot,k2,b2,a,b,source]] of rows.entries())poses['5:'+i]={hip,near:{knee,boot,loaded:a},far:{knee:k2,boot:b2,loaded:b},source};
save("observacoes.json",{sha256,method:"leitura-cega",poses});
