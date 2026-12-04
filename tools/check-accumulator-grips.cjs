"use strict";
// Visual registration aid, not an anatomy validator. Does not alter sprite art.
const fs=require('fs'),path=require('path'),vm=require('vm');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const {createCanvas,loadImage}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),dir=path.join(root,'assets/characters/accumulator-runestones');
async function main(){
 const reg=vm.runInNewContext(fs.readFileSync(path.join(dir,'registration.js'),'utf8')+';accumulatorRunestonesRegistration'),failures=[];
 const cross=(ctx,x,y)=>{ctx.strokeStyle='#f27373';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.moveTo(x-10,y);ctx.lineTo(x+10,y);ctx.moveTo(x,y-10);ctx.lineTo(x,y+10);ctx.stroke();};
 for(const [row,view]of ['east','south','north','southeast','northeast'].entries()){
  const board=createCanvas(960,864),ctx=board.getContext('2d');ctx.drawImage(await loadImage(path.join(dir,'registration-'+view+'.png')),0,0);
  for(let col=0;col<9;col++){const [x,y]=reg.frames[row][col];cross(ctx,(col%3)*320+x,Math.floor(col/3)*288+y);
   const a=(await sharp(path.join(dir,'human-accumulator.webp')).extract({left:col*320+x,top:row*288+y,width:1,height:1}).ensureAlpha().raw().toBuffer())[3];
   if(a<96)failures.push({view,col,hand:[x,y],alpha:a});
  }fs.writeFileSync(path.join(dir,'hand-check-'+view+'.png'),board.toBuffer('image/png'));
 }
 if(fs.existsSync(path.join(dir,'accumulator.webp'))){const board=createCanvas(1280,656),ctx=board.getContext('2d');ctx.drawImage(await loadImage(path.join(dir,'accumulator-registration.png')),0,0);
  for(let i=0;i<8;i++){const [x,y]=reg.lateralHands[i];cross(ctx,(i%4)*320+x,Math.floor(i/4)*328+25+y);
   const a=(await sharp(path.join(dir,'accumulator.webp')).extract({left:i*320+x,top:y,width:1,height:1}).ensureAlpha().raw().toBuffer())[3];if(a<96)failures.push({frame:i,hand:[x,y],alpha:a});
  }fs.writeFileSync(path.join(dir,'hand-check-lateral.png'),board.toBuffer('image/png'));
 }
 const result={purpose:'Hand registration pixels only; inspect crosses on fists',failures};
 fs.writeFileSync(path.join(dir,'hand-check.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
