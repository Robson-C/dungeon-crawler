'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{loadImage,createCanvas}=dep('@napi-rs/canvas');
const file=n=>path.join(__dirname,n),save=(n,b)=>fs.writeFileSync(file(n),b);
const old=n=>file('../humano-rig-diagonal-05/'+n),W=1280,H=288;
const raw={width:W,height:H,channels:4},decode=f=>sharp(f).ensureAlpha().raw().toBuffer();
function box(b,w,h,i){
 let l=w,r=0,t=h,d=0;
 for(let y=0;y<h;y++)for(let x=Math.floor(i*w/4);x<(i+1)*w/4;x++)if(b[4*(y*w+x)+3]>120){
  l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);d=Math.max(d,y);
 }
 return {left:l,top:t,width:r-l+1,height:d-t+1}
}
async function main(){
 const src=file('fonte.png'),{width,height}=await sharp(src).metadata(),b=await decode(src),model=await decode(file('modelo.png')),out=Buffer.from(model),log=[];
 for(let i=0;i<4;i++){
  const from=box(b,width,height,i),to=box(model,W,H,i);
  const zoom=[1.065,1.018,1.018,1.02][i];const w=Math.round(to.width*zoom);const h=Math.round(to.height*1.022);const a=await sharp(src).extract(from).resize(w,h,{fit:'fill'}).ensureAlpha().raw().toBuffer();
  const head=await sharp(src).extract({left:1729,top:151,width:309,height:427}).resize(184,233,{fit:"fill"}).ensureAlpha().raw().toBuffer();let filled=0,max=0,count=0;
  for(let y=0;y<H;y++)for(let x=320*i;x<320*i+320;x++){
   const j=4*(y*W+x);if(model[j+3]<8)continue;
   let best=Infinity,index=-1;
   for(let r=0;r<32&&best>r*r;r++)for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){
    if(Math.max(Math.abs(u),Math.abs(v))!==r)continue;
    const p=x-to.left+u+[0,-1,-1,-1][i],q=y-to.top+v+[1,1,2,1][i],k=4*(q*w+p);
    if(p>=0&&p<w&&q>=0&&q<h&&a[k+3]>110&&u*u+v*v<best){best=u*u+v*v;index=k}
   }
   assert(index>=0,JSON.stringify({x,y,from,to,alpha:model[j+3],width,height}));if(best>0)filled++;count++;max=Math.max(max,Math.sqrt(best));out.set(a.subarray(index,index+3),j);
const hx=x-i*320-60,hy=y-to.top+1;
if(hy<80&&hx>=0&&hx<184){const l=4*(hy*184+hx),weight=Math.max(0,Math.min(1,(80-hy)/15,(hx-73)/15))*head[l+3]/255;for(let c=0;c<3;c++)out[j+c]=Math.round(weight*head[l+c]+(1-weight)*out[j+c])}
  }
  log.push({i,from,to,filled,max,count});
 }
 const pair=async (a,b)=>sharp(Buffer.concat([a,b]),{raw:{...raw,height:576}}).png().toBuffer();
 const naked=await pair(model,out),weapon=fs.readFileSync(old('espadas.png'));
 const armed=await sharp(naked).composite([{input:weapon}]).png().toBuffer();
 save('espadas.png',weapon);save('figuras.png',naked);save('armados.png',armed);
 const guide=createCanvas(W,576),g=guide.getContext('2d');g.drawImage(await loadImage(naked),0,0);
 for(const [i,arr] of require(old('bracos.json')).entries())for(const a of arr)for(let k=0;k<2;k++){
  g.fillStyle=g.strokeStyle=a.s===1?'#ffdb57':'#52ffd6';g.lineWidth=2;g.beginPath();
  for(const key of ['shoulder','elbow','palm']){
   const [x,y,z]=a[key],X=320*i+157+.755*x-.656*y,Y=288*k+260-.98*z+.199*(.656*x+.755*y);
   g.lineTo(X,Y);g.fillRect(X-3,Y-3,6,6);
  }g.stroke();
 }
 save('guia.png',guide.toBuffer('image/png'));
 const crop=async f=>sharp(f).extract({left:0,top:0,width:W,height:H}).raw().toBuffer();
 const original=await sharp(file('referencia.png')).extract({left:320,top:0,width:W,height:H}).raw().toBuffer();
 save('originais.png',await pair(model,original));save('pintura.png',await pair(model,model));
 const sw=await crop(old('armados.png'));save('antes.png',await pair(sw,sw));
 save('painel.png',await sharp(Buffer.concat([original,model,out,await sharp(armed).extract({left:0,top:H,width:W,height:H}).raw().toBuffer()]),{raw:{...raw,height:4*H}}).flatten({background:'#142a32'}).png().toBuffer());
 save('encaixe.json',JSON.stringify(log,null,2));console.log(log)
}
main().catch(e=>{console.error(e);process.exitCode=1})
