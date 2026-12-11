"use strict";
// Asset normalization only: trim empty generated canvas, set the approved
// Instruções button dimensions. Does not paint or alter the reference menu.
const fs=require('fs'),path=require('path');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),folder=path.join(root,'docs/arte/menu-botoes-20261210');
async function main(){
 const out=path.join(root,'assets/menu');fs.mkdirSync(out,{recursive:true});
 const results=[];
 for(const name of ['catalog','ranking']){
  const source=path.join(folder,'sources',name+'.png'),{data,info}=await sharp(source).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  let x1=info.width,y1=info.height,x2=0,y2=0;
  for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++)if(data[(y*info.width+x)*4+3]>16){x1=Math.min(x1,x);x2=Math.max(x2,x);y1=Math.min(y1,y);y2=Math.max(y2,y);}
  const crop={left:x1,top:y1,width:x2-x1+1,height:y2-y1+1};
  await sharp(source).extract(crop).resize(454,84,{fit:'fill',kernel:'lanczos3'}).png().toFile(path.join(out,name+'.png'));
  results.push({name,source:`sources/${name}.png`,crop,output:`assets/menu/${name}.png`,width:454,height:84});
 }
 // Source composition for comparison at the exact on-screen art coordinates.
 // Preview is not a native-browser screenshot or a substitute for CSS QA.
 const preview=await sharp(path.join(root,'assets/chaos-crawl-menu.png')).composite([
  {input:path.join(out,'catalog.png'),left:599,top:625},
  {input:path.join(out,'ranking.png'),left:599,top:736}
 ]).png().toBuffer();
 fs.writeFileSync(path.join(folder,'menu-comparison.png'),preview);
 await sharp(preview).extract({left:580,top:380,width:495,height:459}).png().toFile(path.join(folder,'buttons-comparison.png'));
 fs.writeFileSync(path.join(folder,'normalization.json'),JSON.stringify(results,null,2)+'\n');
 console.log(JSON.stringify(results));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
