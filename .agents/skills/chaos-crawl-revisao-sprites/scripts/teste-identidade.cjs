"use strict";
const assert=require("node:assert/strict"),path=require("node:path");
const {inspect}=require("./identidade-pernas.cjs");
const {report}=require(path.resolve(__dirname,"../../../../docs/arte/revisao-sprites/guardiao-lateral-02/medidas.json"));
// Leitura visual separada da 02. A placa externa sobre a coxa de trás em
// 5:1 e a caneleira sobreposta em 5:2 contradizem a anotação original.
// Os outros desenhos não são completados por inferência.
const old={sha256:"f4ea41f414e759d605efaa24ebef41f3d8e384f31005ae5b9b403b1cae831a85",method:"leitura-cega",poses:{
 "5:0":{source:"placas da cintura sobre a coxa recuada",hip:[152,159],near:{knee:[113,200],boot:[70,254],loaded:false}},
 "5:1":{source:"placa lateral, coxa recolhida, canela quase horizontal",hip:[154,162],near:{knee:[130,203],boot:[80,207],loaded:false},far:{knee:[194,190],boot:[186,254],loaded:true}},
 "5:2":{source:"canela reta passa à frente da outra bota",hip:[155,155],near:{knee:[140,202],boot:[129,254],loaded:true},far:{knee:[191,176],boot:[155,220],loaded:false}},
 "5:7":{source:"saia externa sobre a coxa estendida atrás",hip:[151,158],near:{knee:[124,203],boot:[84,255],loaded:true}}
}};
function test(){
  assert.equal(report.views.L.rows.flatMap(r=>r.flags).length,0);
  const r=inspect(report,old);
  for(const dir of ["L","O"]){
    assert(r.issues.some(f=>f.dir===dir&&f.pose==="5:1"&&f.code==="identidade"));
    assert(r.issues.some(f=>f.dir===dir&&f.from==="5:1"&&f.pose==="5:2"&&f.code==="sem-avanco"));
  }
  assert.equal(inspect(report,{...old,sha256:"outra"}).status,"inconclusivo");
  assert.equal(inspect(report,null).status,"inconclusivo");
  console.log("02 · identidade de 5:1 e avanço ausente em 5:1→5:2 detectados nos dois sentidos.");
}
if(require.main===module)test();
module.exports=test;
