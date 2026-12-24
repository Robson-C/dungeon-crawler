'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{loadImage,createCanvas}=dep('@napi-rs/canvas');
const file=n=>path.join(__dirname,n),save=(n,b)=>fs.writeFileSync(file(n),b);
const arms=require('./bracos.json');
const project=([x,y,z])=>[157+.755*x-.656*y,260-.98*z+.199*(.656*x+.755*y)];
const width=1280,height=576,raw={width,height,channels:4};
const names=['Elementalista','Berserker','Curandeiro','Ferreiro','Estudioso','Monge','Acumulador'];
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const old=n=>file('../humano-rig-diagonal-05/'+n);
const hands=[
[[235,211,305,214],[698,228,794,216],[1140,225,1280,182],[1640,232,1740,210]],
[[234,636,312,635],[699,650,794,636],[1140,651,1278,605],[1642,653,1741,629]],
[[219,216,311,217],[681,228,794,217],[1133,220,1279,185],[1618,230,1735,211]],
[[223,633,313,637],[680,648,795,636],[1129,641,1278,606],[1622,651,1734,632]],
[[175,177,247,178],[554,188,636,176],[928,184,1032,153],[1329,190,1409,174]],
[[177,523,248,517],[554,534,636,517],[929,525,1031,494],[1321,536,1407,516]],
[[170,866,249,864],[547,876,636,863],[912,868,1031,838],[1327,878,1408,859]]];
const soleY=[[5,3,3,3],[7,3,6,4],[6,2,5,1],[6,2,4,1],[8,2,7,5],[6,1,6,4],[9,4,8,7]];
const soleX=[[1,1,3,0],[1,1,3,1],[1,0,1,0],[1,1,3,1],[1,-6,-6,-10],[1,-6,-6,-10],[1,-6,-6,-10]];
const report={classes:names,hashes:{},frames:[],views:0};
async function main(){
 const base=require('./base.json');for(const [p,h] of Object.entries(base))assert.equal(hash(fs.readFileSync(file('../../../../'+p))),h,p);
 report.sources=Object.keys(base).length;
 for(const f of ['bracos.json','movimento.json'])assert.equal(hash(fs.readFileSync(file(f))),hash(fs.readFileSync(old(f))));
 const layer=await sharp(old('espadas.png')).extract({left:0,top:0,width,height:288}).png().toBuffer();
 const sheets=[],equipped=[];
 for(let k=0;k<7;k++){
 const j=k<2?0:k<4?2:4,rows=j===4?3:2;
 const {data,info}=await sharp(file('fonte'+j+'.png')).ensureAlpha().raw().toBuffer({resolveWithObject:true});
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
    const r=Math.hypot(X-a,Y-b),t=Math.max(0,Math.min(1,(45-r)/34)),weight=t*t*(3-2*t);
    dx+=(c-(i*320+a)*u)*weight;dy+=(d-((k-j)*288+b)*v)*weight;
   }
   const foot=Math.max(0,Math.min(1,(Y-175)/52));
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
  let bottom=0;for(let y=210;y<288;y++)for(let x=0;x<320;x++)if(buf[(y*1280+i*320+x)*4+3]>128)bottom=y;assert.equal(bottom,[249,263,254,264][i]);report.frames.push({k,i,bottom,grip:[x,y],free:[xx,yy]});
 }
 const naked=await sharp(buf,{raw:{...raw,height:288}}).png().toBuffer();
 sheets.push(naked);equipped.push(await sharp(naked).composite([{input:layer}]).png().toBuffer());
 }
 for(const [n,arr] of [['figuras',sheets],['armados',equipped]]){
 const im=await sharp({create:{width,height:2016,channels:4,background:'#00000000'}}).composite(arr.map((input,k)=>({input,left:0,top:k*288}))).png().toBuffer();
 save(n+'.png',im);
 const half=await sharp(im).resize(640).png().toBuffer();save(n+'-50.png',half);report.hashes[n]=[hash(im),hash(half)];
 for(const [r,b] of [im,half].entries())for(const mirror of [false,true]){
 const src=await loadImage(b),w=320>>r,h=288>>r;
 const panel=createCanvas(w*4,h*7),g=panel.getContext('2d');g.fillStyle='#152831';g.fillRect(0,0,w*4,h*7);
 for(let k=0;k<7;k++)for(let i=0;i<4;i++){
 const c=createCanvas(w,h),ctx=c.getContext('2d');if(mirror){ctx.translate(w,0);ctx.scale(-1,1)}
 ctx.drawImage(src,w*i,h*k,w,h,0,0,w,h);
 const data=ctx.getImageData(0,0,w,h).data;
 let count=0;for(let p=3;p<data.length;p+=4)if(data[p]>128){count++;const x=(p>>2)%w,y=Math.floor((p>>2)/w);assert(x>0&&x<w-1&&y>0&&y<h-1)}
 assert(count>1900);report.views++;g.drawImage(c,w*i,h*k)
 }
 if((r===0&&!mirror)||(r===1&&mirror))save(n+(mirror?'-espelho':'-fundo')+'.png',panel.toBuffer('image/png'));
 }
 }
 save('validacao.json',JSON.stringify(report,null,2));console.log(report.sources,report.views)
}
main().catch(e=>{console.error(e);process.exitCode=1})
