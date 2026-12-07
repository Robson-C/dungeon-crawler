"use strict";
const fs=require('fs'),path=require('path'),raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),data=JSON.parse(fs.readFileSync(path.join(root,'assets/characters/runtime-50/manifest.json')));
async function main(){const out=path.join(root,'previews/resolucao-50-20261207');fs.mkdirSync(out,{recursive:true});const jobs=['adventurer','guardian','elementalist','alchemist','berserker','healer','blacksmith','scholar','monk','accumulator'];const races=['human','goblin','draconic','skeleton','demon','vampire','ghost','robot','snowman','anomaly'];
const overview=raster.createCanvas(1600,1200),big=overview.getContext('2d');big.fillStyle='#17252a';big.fillRect(0,0,1600,1200);
for(let j=0;j<jobs.length;j++){const job=jobs[j],canvas=raster.createCanvas(760,1440),ctx=canvas.getContext('2d');ctx.fillStyle='#17252a';ctx.fillRect(0,0,760,1440);ctx.fillStyle='#ead9b2';ctx.font='18px serif';ctx.fillText(job+' — Original / 50% em cada par',12,22);
for(let r=0;r<races.length;r++){const c=data.characters[races[r]+'-'+job],original=await raster.loadImage(path.join(root,c.main)),half=await raster.loadImage(path.join(root,data.sources[c.main].file));ctx.fillStyle='#ead9b2';ctx.fillText(races[r],12,46+r*138);
for(let pose=0;pose<3;pose++){const col=[0,2,6][pose],row=[0,3,1][pose];for(let k=0;k<2;k++){const f=k?.5:1;ctx.drawImage(k?half:original,col*320*f,row*288*f,320*f,288*f,pose*250+k*115,52+r*138,122,110);}}
}fs.writeFileSync(path.join(out,job+'.png'),canvas.toBuffer('image/png'));big.drawImage(canvas,(j%5)*320,Math.floor(j/5)*600,316,598);
}fs.writeFileSync(path.join(out,'overview.png'),overview.toBuffer('image/png'));console.log('10 comparison sheets + overview: '+out);}
main().catch(e=>{console.error(e);process.exitCode=1;});
