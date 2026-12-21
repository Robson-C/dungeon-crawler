"use strict";
// Extrai observações de camadas isoladas de uma corrida em perfil. Nenhuma
// coordenada de junta, ordem temporal ou anotação de apoio é lida aqui.
const assert=require("node:assert/strict");
function layersEvidence(sheets,sha256){
 const poses={};
 for(const side of ["near","far"]){
   const {thigh,shin,boot}=sheets[side];
   for(const piece of [thigh,shin,boot])assert.equal(piece.length,2560*288*4);
   for(let i=0;i<8;i++){
     let n=0,t=0,u=0,sx=0,sy=0,kx=0,ky=0,contact=0,link=0,hipX=0,hipY=0;
     for(let y=0;y<288;y++)for(let x=0;x<320;x++){
       const k=(2560*y+320*i+x)*4+3;
       if(boot[k]>128){
         sx+=x;sy+=y;n++;
         if(y>=261)contact++;
         if(shin[k]>128)link++;
       }
       if(thigh[k]>128){
         if(shin[k]>128){kx+=x;ky+=y;t++}
         hipX+=x;hipY+=y;u++;
       }
     }
     assert(n&&u&&t>10&&link>10,"Verificar ligação da perna "+side+" em "+i);
     const obs=poses["5:"+i]??={source:"interseção de coxa e caneleira, centro da bota e faixa de contato na imagem"};
     obs[side]={boot:[Math.round(sx/n),Math.round(sy/n)],knee:[Math.round(kx/t),Math.round(ky/t)],
       loaded:contact>50,contact,link,thigh:[Math.round(hipX/u),Math.round(hipY/u)]};
   }
 }
 for(const p of Object.values(poses)){
   // Linha central aproximada entre coxas para identificar avanço. Não
   // substitui o ponto anatômico do quadril para as medidas de biomecânica.
   p.hip=p.near.thigh.map((v,j)=>Math.round((v+p.far.thigh[j])/2));
 }
 return {method:"camadas",poses,sha256};
}
module.exports={layersEvidence};
