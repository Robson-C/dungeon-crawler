"use strict";
// Gera só as pranchas de avaliação locais. Eixo do chão em y=264, célula 320 × 288.
const fs=require('node:fs'), path=require('node:path'),assert=require('node:assert/strict');
const {createCanvas,loadImage}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const local=f=>path.join(__dirname,f), save=(f,d)=>fs.writeFileSync(local(f),d);
const rad=Math.PI/180, add=([x,y],[u,v])=>[x+u,y+v],sub=([x,y],[u,v])=>[x-u,y-v];
const spin=([x,y],d)=>[x*Math.cos(d)-y*Math.sin(d),x*Math.sin(d)+y*Math.cos(d)];
const pt=a=>a.map(v=>Math.round(v*10)/10);
const step=4.5*236/21, zoom=3, ink=createCanvas(8*320*zoom,288*zoom),g=ink.getContext('2d');
const parts={
 core:[30,0,415,720,208,615],cape:[490,0,1334,472,1265,97],
 sleeve:[600,445,815,698,688,523],glove:[854,530,1200,692,918,607],
 thigh:[1300,182,1548,682,1413,302],shin:[1595,206,1790,689,1691,294],boot:[1850,470,2140,690,1930,580]
};
let sprites={};
function piece(key,pos,angle,sx,sy=sx,distant=false){
 const [x,y,, ,px,py]=parts[key];g.save();g.translate(...pos);g.rotate(angle);g.scale(sx,sy);
 g.drawImage(sprites[key][+distant],x-px,y-py);g.restore();
}
function bone(key,root,end,axis,bodyWidth,shade=false){
 const [x,y]=sub(end,root),vertical=key!=='glove';
 const a=Math.atan2(y,x)-Math.atan2(axis[1],axis[0]),k=Math.hypot(x,y)/Math.hypot(...axis);
 piece(key,root,a,vertical?bodyWidth:k,vertical?k:bodyWidth,shade);
}
// Chegada, compressão, passagem, impulso e recuperação. A outra perna tem meia volta de atraso.
const ankle=[[222,232,-12],[182,249.5,0],[182-step,249.5,0],[91,242,31],[75,216,58],[116,184,68],[174,215,55],[209,208,16]];
const bodyY=[148,158,154,150], pitch=[6,8,7,6,6,8,7,6];
const wrist=[[-18,15],[-15,11],[-6,0],[6,-10],[10,-16],[6,-10],[-4,1],[-14,11]];
const swing=[[57,-58],[47,-47],[4,-7],[-33,3],[-49,-2],[-34,1],[3,-9],[46,-48]];
const tilt=[-25,-28,-34,-39,-43,-40,-34,-27];
const marks={},grips=[];
function leg(hip,j,distant){
 const [x,y,d]=ankle[j],foot=[x,y],a=d*rad;
 const [dx,dy]=sub(foot,hip),len=Math.hypot(dx,dy),u=Math.atan2(dy,dx);
 const k=u-Math.acos(Math.min(1,(len*len+56**2-55**2)/(112*len)));
 const knee=add(hip,spin([56,0],k));
 bone('thigh',hip,knee,[20,293],.172,distant);

 piece('boot',foot,a,.159,.165,distant);
 bone('shin',knee,foot,[0,336],.17,distant);
 return {knee:pt(knee),foot:pt(add(foot,spin([8,5],a))),sole:j===1||j===2?pt([x+4,264]):null};
}
function frame(i){
 const h=[155,bodyY[i%4]],rot=pitch[i]*rad;
 const at=(x,y)=>add(h,spin([(x-208)*.222,(y-615)*.222],rot));
 const shoulder=at(205,385),distant=at(272,377);
 const elbow=add(shoulder,spin([0,32],-wrist[i][0]/32));
 const hand=add(elbow,spin([43,0],wrist[i][1]*rad));
 const free=add(h,swing[i]),[ax,ay]=sub(free,distant),L=Math.hypot(ax,ay);
 const backElbow=add(distant,spin([35,0],Math.atan2(ay,ax)+Math.acos(Math.min(1,(L*L+35**2-41**2)/(70*L)))));
 g.save();g.translate(320*i,0);
 bone('sleeve',distant,backElbow,[54,104],.171,true);
 bone('glove',backElbow,free,[210,4],.167,true);
 piece('cape',at(196,316),[-6,-3,1,-2,-7,-4,1,-3][i]*rad,.151,.182);
 const far=leg(h,(i+4)%8,true);
 const near=leg(h,i,false);
 piece('core',h,rot,.222);
 bone('sleeve',shoulder,elbow,[54,104],.18);
 bone('glove',elbow,hand,[210,4],.18);
 g.restore();
 grips.push([...pt(hand),tilt[i]]);
 marks['5:'+i]={phase:i,hip:h,shoulder:pt(shoulder),elbow:pt(elbow),hand:pt(hand),free:pt(free),kneeNear:near.knee,kneeFar:far.knee,near:near.foot,far:far.foot,sole:near.sole||far.sole,support:i%4===0?'flight':i<4?'near':'far'};
}
async function main(){
 const src=await loadImage(local('partes.png'));assert.equal(src.width,2172);
 for(const [id,[x,y,r,b]] of Object.entries(parts)){
  sprites[id]=[false,true].map(dark=>{
   let c=createCanvas(r-x,b-y),ctx=c.getContext('2d');ctx.translate(-x,-y);
   if(id==='cape'){ctx.beginPath();ctx.moveTo(500,0);ctx.lineTo(1340,0);ctx.lineTo(1340,175);ctx.lineTo(1175,202);ctx.lineTo(850,434);ctx.lineTo(606,434);ctx.lineTo(578,472);ctx.lineTo(500,472);ctx.closePath();ctx.clip()}
   if(id==='boot'){ctx.beginPath();ctx.moveTo(1845,584);ctx.lineTo(1907,538);ctx.lineTo(1957,540);ctx.lineTo(2030,568);ctx.lineTo(2140,560);ctx.lineTo(2140,690);ctx.lineTo(1845,690);ctx.closePath();ctx.clip()}
   ctx.drawImage(src,0,0);
   if(dark){ctx.globalCompositeOperation='source-atop';ctx.fillStyle='rgba(22,12,13,.39)';ctx.fillRect(x,y,r-x,b-y)}
   return c;
  });
 }
 g.scale(zoom,zoom);for(let i=0;i<8;i++)frame(i);
 const source=ink.toBuffer('image/png');
 const atlas=await sharp(source).resize(2560,288).webp({lossless:true}).toBuffer();
 const half=await sharp(atlas).resize(1280,144).webp({quality:93,alphaQuality:100}).toBuffer();
 save('previa.webp',atlas);save('previa-50.webp',half);
 save('marcos.json',JSON.stringify({id:'human-adventurer',sha256:require('crypto').createHash('sha256').update(half).digest('hex'),poses:marks,grips},null,2)+'\n');
 const c=createCanvas(1280,576),ctx=c.getContext('2d');ctx.fillStyle='#142932';ctx.fillRect(0,0,1280,576);const img=await loadImage(atlas);
 for(let i=0;i<8;i++){let x=i%4*320,y=(i>>2)*288;ctx.drawImage(img,i*320,0,320,288,x,y,320,288);ctx.fillStyle='#627273';ctx.fillRect(x,y+264,320,1);ctx.fillStyle='#f9c675';ctx.font='bold 15px Arial';ctx.fillText('5:'+i,x+8,y+25)}
 save('quadros.png',c.toBuffer('image/png'));
}
main().catch(err=>{console.error(err);process.exitCode=1});
