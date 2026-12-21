"use strict";
const path=require("node:path"),fs=require("node:fs"),assert=require("node:assert/strict");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath),__dirname]}));
async function inspect(file) {
  const buf=fs.readFileSync(file);
  const {data,info:{width,height,channels}}=await sharp(buf).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const k=height/288;
  assert([.5,1].includes(k)&&width===2560*k&&channels===4);
  const passage=[2,6].map(frame=>{
    // Na passagem, buscar fresta interna entre a bota suspensa e a perna apoiada.
    const rows=[];
    for(let y=Math.ceil(212*k);y<237*k;y++){
      const spans=[];
      for(let x=0;x<320*k;x++){
        if(data[4*(width*y+frame*320*k+x)+3]<128)continue;
        if(spans.length && spans.at(-1)[1]===x) spans.at(-1)[1]++;
        else spans.push([x,x+1]);
      }
      const parts=spans.filter(([a,b])=>b-a>=6*k);
      if(parts.some(([a],i)=>i&&a-parts[i-1][1]>=4*k))rows.push(y/k);
    }
    return {frame,visible:rows.length/k,review:rows.length<5*k};
  });
  return {sha256:require("crypto").createHash("sha256").update(buf).digest("hex"),passage};
}
module.exports={inspect};
if(require.main===module)(async()=>{
  for(const file of process.argv.slice(2))console.log(file,await inspect(file));
})().catch(e=>{console.error(e);process.exitCode=1});
