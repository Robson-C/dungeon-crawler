'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{loadImage,createCanvas}=dep('@napi-rs/canvas');
const file=n=>path.join(__dirname,n),save=(n,b)=>fs.writeFileSync(file(n),b);
(async()=>{
const raw={width:1280,height:576,channels:4},buf=await sharp(file('antes.png')).raw().toBuffer();
const art=await sharp(file('fonte.png')).resize(1280,576,{fit:'fill'}).raw().toBuffer();
const rects=[[[103,150,163,198],[111,163,179,205],[98,162,167,199],[107,168,171,208]],[[91,156,150,195],[104,158,158,199],[99,156,157,197],[109,163,163,201]]];
for(let k=0;k<2;k++)for(let i=0;i<4;i++){
 const [l,t,r,b]=rects[k][i];
 for(let y=t;y<=b;y++)for(let x=l;x<=r;x++){
 const j=4*((288*k+y)*1280+320*i+x);
 let w=Math.min(1,(x-l)/5,(r-x)/5,(y-t)/4,(b-y)/5)*art[j+3]/255;
 for(let c=0;c<3;c++)buf[j+c]=Math.round(w*art[j+c]+(1-w)*buf[j+c]);
 }
}
save('corrigidos.png',await sharp(buf,{raw}).png().toBuffer())
})()
