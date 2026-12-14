"use strict";
const raster=require(require.resolve("@napi-rs/canvas",{paths:[require("path").dirname(process.execPath),__dirname]}));
function probe(draw,sign=1,alpha=1){
  const g=raster.createCanvas(192,96).getContext("2d");
  g.translate(96,48);g.scale(8*sign,8);g.globalAlpha=alpha;
  const before=g.getTransform();
  draw(g,0,0);
  const after=g.getTransform(),data=g.getImageData(0,0,192,96).data;
  const a=(x,y)=>data[((48+y)*192+96+x)*4+3];
  const jumps=[],asym=[];
  for(const [dx,dy,n] of [[1,0,95],[0,1,47]])for(let i=0;i<n;i++){
    jumps.push(Math.abs(a(dx*i,dy*i)-a(dx*(i+1),dy*(i+1))));
    asym.push(Math.abs(a(dx*i,dy*i)-a(-dx*(i+1),-dy*(i+1))));
  }
  const maxStep=Math.max(...jumps),offset=Math.max(...asym);
  return {center:a(0,0),maxStep,offset,cut:maxStep>14||offset>3||!!a(0,47)||!!a(95,0),
    restored:["a","b","c","d","e","f"].every(k=>before[k]===after[k])};
}
module.exports={probe};
