'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{loadImage,createCanvas}=dep('@napi-rs/canvas');
const file=n=>path.join(__dirname,n),save=(n,b)=>fs.writeFileSync(file(n),b);
const arms=require('./bracos.json');
const project=([x,y,z])=>[157+.755*x-.656*y,260-.98*z+.199*(.656*x+.755*y)];
const width=1280,height=576,raw={width,height,channels:4};
const names=['Ferreiro','Acumulador'],old=n=>file('../humano-rig-diagonal-05/'+n),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const hands=[[[211,218,307,216],[675,228,778,215],[1134,217,1260,191],[1613,229,1722,215]],[[210,641,307,641],[676,652,778,642],[1134,638,1262,615],[1613,659,1723,639]]];
const soleX=[[-3,0,-3,-6],[-3,0,-3,-6]],soleY=[[16,8,13,9],[18,9,14,10]];
const report={classes:names,hashes:{},frames:[],views:0};
async function main(){
 const base=require('./base.json');for(const [p,h] of Object.entries(base))assert.equal(hash(fs.readFileSync(file('../../../../'+p))),h,p);
 report.sources=Object.keys(base).length;
 for(const f of ['bracos.json','movimento.json'])assert.equal(hash(fs.readFileSync(file(f))),hash(fs.readFileSync(old(f))));
 const layer=await sharp(old('espadas.png')).extract({left:0,top:0,width,height:288}).png().toBuffer();
 const sheets=[],equipped=[];
 for(let k=0;k<2;k++){
 const j=0,rows=2;
 const {data,info}=await sharp(file('fonte.png')).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const W=info.width,H=info.height,buf=Buffer.alloc(width*288*4);
 for(let i=0;i<4;i++){
  const [ax,ay,bx,by]=hands[k][i];
  const [x,y]=project(arms[i][0].palm),[xx,yy]=project(arms[i][1].palm);
  const pts=[[x,y,ax,ay],[xx,yy,bx,by]];
  const u=W/1280,v=H/(288*rows);
  // Register costume texture to the two projected hand locations. Keep the rest of the body at atlas scale.
  for(let Y=0;Y<288;Y++)for(let X=0;X<320;X++){
   let px=(i*320+X+.5)*u-.5,py=((k-j)*288+Y+.5)*v-.5;
   let dx=0,dy=0;
   for(const [a,b,c,d] of pts){
    const near=a===x;
const r=Math.hypot(X-a,Y-b),t=Math.max(0,Math.min(1,(51-r)/41));
let weight=t*t*(3-2*t);
if(near){
 const sx=Math.max(0,Math.min(1,(a+44-X)/34)),sy=Math.max(0,Math.min(1,(Y-79)/49,(214-Y)/31));
 weight=sx*sx*(3-2*sx)*sy*sy*(3-2*sy)*Math.max(0,Math.min(1,(X-64)/40));
}
    dx+=(c-(i*320+a)*u)*weight;dy+=(d-((k-j)*288+b)*v)*(near?t*t*(3-2*t):weight);
   }
   const foot=Math.max(0,Math.min(1,(Y-162)/78));
px+=dx+u*foot*soleX[k][i];py+=dy+v*foot*soleY[k][i];
   const left=Math.floor(px),top=Math.floor(py),dst=4*(Y*width+i*320+X);
   let alpha=0;
   const rgb=[0,0,0];
   for(let m=0;m<2;m++)for(let n=0;n<2;n++){
    if(left+m<0||left+m>=W||top+n<0||top+n>=H)continue;
    const p=4*((top+n)*W+left+m),weight=(1-Math.abs(px-left-m))*(1-Math.abs(py-top-n))*data[p+3];
    alpha+=weight;for(let c=0;c<3;c++)rgb[c]+=weight*data[p+c];
   }
   if(alpha>8){for(let c=0;c<3;c++)buf[dst+c]=Math.round(rgb[c]/alpha);buf[dst+3]=Math.round(alpha)}
  }
  for(const [a,b] of pts)assert(buf[4*(Math.round(b)*1280+320*i+Math.round(a))+3]>220);
  let bottom=0;for(let y=210;y<288;y++)for(let x=0;x<320;x++)if(buf[(y*1280+i*320+x)*4+3]>128)bottom=y;console.log(k,i,bottom);report.frames.push({k,i,bottom,grip:[x,y],free:[xx,yy]});
 }
 const naked=await sharp(buf,{raw:{...raw,height:288}}).png().toBuffer();
 sheets.push(naked);equipped.push(await sharp(naked).composite([{input:layer}]).png().toBuffer());
 }
 const pair=async arr=>sharp({create:{width,height:576,channels:4,background:'#00000000'}}).composite(arr.map((input,k)=>({input,left:0,top:288*k}))).png().toBuffer();
 const body=await pair(sheets);save('figuras.png',body);save('armados.png',await pair(equipped));
 const guide=createCanvas(1280,576),g=guide.getContext('2d');g.drawImage(await loadImage(body),0,0);
 for(const f of report.frames){
  [f.x,f.y]=f.grip;
  for(const arm of arms[f.i]){
   g.strokeStyle=arm.s===1?'#ffdb57':'#52ffd6';g.lineWidth=2;g.beginPath();
   for(const key of ['shoulder','elbow','palm']){const [x,y]=project(arm[key]);g.lineTo(320*f.i+x,288*f.k+y)}g.stroke()
  }
 }
 save('guia.png',guide.toBuffer('image/png'));save('registro.json',JSON.stringify(report.frames,null,2));
 save('pintura.png',fs.readFileSync(file('modelo.png')));
 const original=fs.readFileSync(file('../humanos-diagonal-inferior-05/corrigidos.png'));save('originais.png',original);
 save('antes.png',await sharp(original).composite([{input:file('espadas.png')}]).png().toBuffer());
 const panels=[];
 for(const [j,n] of ['originais','figuras','armados'].entries())for(let k=0;k<2;k++)for(let i=0;i<4;i++){
 panels.push({input:await sharp(file(n+'.png')).extract({left:320*i+84,top:288*k+92,width:150,height:120}).resize(300,240).png().toBuffer(),left:i*302,top:(k*3+j)*242})
 }
 save('painel.png',await sharp({create:{width:1208,height:1452,channels:3,background:'#142a32'}}).composite(panels).png().toBuffer());
}
main().catch(e=>{console.error(e);process.exitCode=1})
