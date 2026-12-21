"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath),__dirname]}));
const {review,scale}=require("./biomecanica.cjs");

// Ler somente pixels e medidas da revisão arquivada. Nunca executar o HTML.
async function archive(folder,title,custom){
  const read=f=>fs.readFileSync(path.join(folder,f),"utf8");
  const data=JSON.parse(read("medidas.json")),html=read("revisao.html");
  const report=review(data,custom);
  assert(report.views,report.reason);
  assert(data.W===272 && data.H===224,"Verificar escala do visor");
  const films=[];
  for(const match of html.matchAll(/images\[(\d)\]\.src="data:image\/webp;base64,([^"]+)"/g)){
    const img=await raster.loadImage(Buffer.from(match[2],"base64"));
    assert(img.width===data.W*12&&img.height===data.H*7);
    const canvas=raster.createCanvas(data.W*8,data.H*2),g=canvas.getContext("2d");
    for(const [row,dir] of ["L","O"].entries()){
      data.sequences[dir].corrida.forEach(([i],col)=>
        g.drawImage(img,i%12*data.W,Math.floor(i/12)*data.H,data.W,data.H,col*data.W,row*data.H,data.W,data.H));
    }
    films[Number(match[1])]=canvas.toDataURL("image/webp",.98);
  }
  assert(films[0]&&films[1]);
  return {title:title||data.title,report,films};
}
function page(cases){
  const json=JSON.stringify({cases,scale}).replaceAll("<","\\u003c");
  return fs.readFileSync(path.join(__dirname,"biomecanica.html"),"utf8").replace("__CASES__",()=>json);
}
module.exports={archive,page};
if(require.main===module){
  const [folder,file,marks]=process.argv.slice(2);
  assert(folder&&file&&file.endsWith(".html"),"Informe pasta da revisão e saída .html inédita");
  const custom=marks&&JSON.parse(fs.readFileSync(marks,"utf8"));
  archive(folder,null,custom).then(c=>fs.writeFileSync(file,page([c]),{flag:"wx"}))
    .catch(e=>{console.error(e);process.exitCode=1});
}
