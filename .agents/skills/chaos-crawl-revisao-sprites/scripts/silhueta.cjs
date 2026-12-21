"use strict";
// Inspeção independente dos pixels finais, sem o esqueleto, a arma ou o chão.
const assert = require("node:assert/strict");
function inspect({width,height,data}){
  const scale=height/288, w=width/8;
  assert(w===320*scale && [1,.5].includes(scale) && data.length===4*width*height);
  const alpha=(i,x,y)=>data[4*(y*width+i*w+x)+3]>=128;
  const bands=[[0,288],[20,179],[179,270]];
  function overlap(i,j,[a,b]){
    let both=0, either=0;
    for(let y=Math.ceil(a*scale);y<Math.ceil(b*scale);y++){
      for(let x=0;x<w;x++){
        const u=alpha(i,x,y),v=alpha(j,x,y);
        if(u||v)either++;
        if(u&&v)both++;
      }
    }
    return either ? both/either : null;
  }
  const pairs=Array.from({length:4},(_,i)=>{
    const [whole,upper,legs]=bands.map(b=>overlap(i,i+4,b));
    return {pair:[i,i+4],whole,upper,legs};
  });
  const ground=Array.from({length:8},(_,i)=>{
    for(let y=height-1;y>=0;y--){
      let xs=[];
      for(let x=0;x<w;x++)if(alpha(i,x,y))xs.push(x);
      if(xs.length)return {bottom:y/scale,left:xs[0]/scale,right:xs.at(-1)/scale};
    }
    return null;
  });
  const flags=[];
  if(ground.includes(null)||pairs.some(p=>p.legs===null))flags.push("silhueta incompleta ou sem pernas visíveis");
  if(pairs.every(p=>p.legs>=.98))flags.push("contorno inferior repetido nos quatro pares opostos");
  if(pairs.every(p=>p.whole>=.98))flags.push("silhueta inteira repetida a cada meia volta");
  return {pairs,ground,flags,visual:"pendente"};
}
module.exports={inspect};
if(require.main===module){
  const path=require("node:path"),raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath),__dirname]}));
  const fs=require("node:fs"),root=path.resolve(__dirname,"../../../..");
  const folder=path.join(root,"docs/arte/revisao-sprites/aventureiro-lateral-05");
  async function sample(file){
    const image=await raster.loadImage(file);
    const ctx=raster.createCanvas(image.width,image.height).getContext("2d");
    ctx.drawImage(image,0,0);
    return inspect(ctx.getImageData(0,0,image.width,image.height));
  }
  async function main(){
    const files=process.argv.slice(2);
    const verify=!files.length;
    if(verify)for(const suffix of ["","-50"]){
      files.push(path.join(folder,"base/original"+suffix+".webp"),path.join(folder,"previa"+suffix+".webp"));
    }
    for(const [idx,f] of files.entries()){
      assert(fs.existsSync(f),f);
      const report=await sample(f);
      console.log(path.basename(f),report.pairs.map(p=>p.legs?.toFixed(4)),report.flags);
      if(verify)assert.equal(report.flags.some(s=>s.includes("inferior repetido")),idx%2===1);
    }
  }
  main().catch(e=>{console.error(e);process.exitCode=1});
}