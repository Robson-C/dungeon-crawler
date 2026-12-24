'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{loadImage,createCanvas}=dep('@napi-rs/canvas');
const file=n=>path.join(__dirname,n),save=(n,b)=>fs.writeFileSync(file(n),b);
const arms=require('./bracos.json');
const project=([x,y,z])=>[157+.755*x-.656*y,260-.98*z+.199*(.656*x+.755*y)];
const width=1280,height=576,raw={width,height,channels:4};
async function main(){
 const src=await sharp(file('fonte.png')).resize(width,height,{fit:'fill'}).ensureAlpha().raw().toBuffer();
 const out=await sharp(file('originais.png')).ensureAlpha().raw().toBuffer();
 const weapon=await loadImage(file('../../../../assets/short-sword.png'));
 const layer=createCanvas(width,height),g=layer.getContext('2d'),guide=createCanvas(width,height),h=guide.getContext('2d');
 const records=[];
 for(let k=0;k<2;k++)for(let i=0;i<4;i++){
  const X=i*320,Y=k*288,idx=(x,y)=>4*((y+Y)*width+x+X);
  let best=0,u=0,v=0;
  for(let dx=-8;dx<=8;dx++)for(let dy=-8;dy<=8;dy++){
   let union=0,both=0;
   for(let y=12;y<278;y+=2)for(let x=30;x<290;x+=2){
    const a=out[idx(x,y)+3]>128,b=src[idx(x+dx,y+dy)+3]>128;
    if(a||b)union++;if(a&&b)both++;
   }
   if(both/union>best){best=both/union;u=dx;v=dy}
  }
  let painted=0,total=0;
  for(let y=0;y<288;y++)for(let x=0;x<320;x++){
   const a=idx(x,y),b=idx(x+u,y+v);
   if(!out[a+3])continue;
   total++;
   if(src[b+3]>100){out.set(src.subarray(b,b+3),a);painted++}
  }
  const [x,y]=project(arms[i][0].palm);
  g.save();g.translate(X+x,Y+y);g.rotate(arms[i][0].angle*Math.PI/180);
  g.beginPath();g.rect(-100,-100,240,200);g.moveTo(8,0);g.arc(0,0,8,0,2*Math.PI);g.clip('evenodd');
  const s=9.8*236/21/256;g.scale(s,s);g.drawImage(weapon,-41.2,-80.275,256,160);g.restore();
  for(const a of arms[i]){
   h.fillStyle=h.strokeStyle=a.s===1?'#ffdb57':'#52ffd6';h.lineWidth=2;h.beginPath();
   for(const key of ['shoulder','elbow','palm']){
    const [px,py]=project(a[key]);h.lineTo(X+px,Y+py);h.fillRect(X+px-3,Y+py-3,6,6);
    assert(out[idx(Math.round(px),Math.round(py))+3]>200);
   }h.stroke();
  }
  records.push({k,i,u,v,best,painted,total,x,y});
 }
 const body=await sharp(out,{raw}).png().toBuffer();
 save('espadas.png',layer.toBuffer('image/png'));
 for(const [n,c] of [['figuras',null],['armados',layer],['guia',guide]]){
  const b=c?await sharp(body).composite([{input:c.toBuffer('image/png')}]).png().toBuffer():body;
  save(n+'.png',b);save(n+'-fundo.png',await sharp(b).flatten({background:'#152831'}).png().toBuffer());
 }
 save('registro.json',JSON.stringify(records,null,2));console.table(records);
}
main().catch(e=>{console.error(e);process.exitCode=1})
