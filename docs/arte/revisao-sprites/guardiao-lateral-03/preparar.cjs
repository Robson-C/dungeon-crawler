"use strict";
// Prévia local. Peças pintadas com pivôs e dimensões fixas, sem esticar membros.
// A mesma perna completa o ciclo. A outra está quatro poses adiante.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,"../../../.."),local=f=>path.join(__dirname,f);
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath),root]}));
const {createCanvas,loadImage}=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath),root]}));
const hash=b=>require("node:crypto").createHash("sha256").update(b).digest("hex");
const read=f=>fs.readFileSync(local(f)),json=f=>JSON.parse(read(f)),write=(f,b)=>fs.writeFileSync(local(f),b);
const save=(f,obj)=>write(f,JSON.stringify(obj,null,2)+"\n");
function check(){
 for(const {file,sha256} of json("base/producao.json"))assert.equal(hash(fs.readFileSync(path.join(root,file))),sha256.toLowerCase(),file);
}
const D=Math.PI/180,add=([x,y],[u,v])=>[x+u,y+v],rot=([x,y],a)=>[x*Math.cos(a)-y*Math.sin(a),y*Math.cos(a)+x*Math.sin(a)];
const rounded=p=>p.map(x=>Math.round(x*10)/10);
const parts={
 // folha, limites, pivô e escala constante
 chest:[1,35,12,335,645,164,564,.235],
 plate:[1,284,447,459,657,386,477,.178],
 flap:[1,464,500,573,639,513,519,.216],
 cloak:[0,500,5,1370,487,1290,107,.138],
 upper:[0,566,440,810,710,682,551,.196],
 glove:[0,831,534,1248,700,909,613,.171],
 thigh:[0,1307,207,1525,695,1411,322,.169],
 shin:[0,1592,230,1802,694,1696,326,.171],
 boot:[0,1842,516,2139,696,1926,594,.17]
};
const zoom=3,W=320,H=288,board=createCanvas(W*8*zoom,H*zoom),g=board.getContext("2d");
const layers={},sprites={},poses={},lateralHands=[],samples=[];
const masks=createCanvas(8*W,H),mask=masks.getContext("2d");
function paint(key,p,a,side,region){
 const [s,x,y,right,bottom,px,py,k]=parts[key];
 const draw=(ctx,img)=>{
   ctx.save();ctx.translate(...p);ctx.rotate(a);ctx.scale(k,k);ctx.drawImage(img,x-px,y-py);ctx.restore();
 };
 draw(g,sprites[key][side==="far"?1:0]);
 if(region){
   const layer=layers[side][region].getContext("2d");
   draw(layer,sprites[key][0]);
   draw(mask,sprites[key][side==="far"?3:2]);
 }
}
function solve(origin,end,a,b,reverse=false){
 const dx=end[0]-origin[0],dy=end[1]-origin[1],d=Math.hypot(dx,dy);
 assert(d<=a+b+.001&&d>Math.abs(a-b),"Alcance impossível "+d);
 const angle=Math.atan2(dy,dx)+(reverse?1:-1)*Math.acos(Math.min(1,(d*d+a*a-b*b)/(2*d*a)));
 const joint=add(origin,rot([a,0],angle));
 return {joint,angle,second:Math.atan2(end[1]-joint[1],end[0]-joint[0])};
}
const step=4.5*236/21;
const cycle=[[220,233,-13],[189,249,0],[189-step,249,0],[95,237,30],[76,216,56],[111,192,68],[169,213,49],[202,208,12]];
function leg(hip,j,side){
 const [x,y,deg]=cycle[j],ankle=[x,y],d=deg*D;
 const {joint:knee,angle,second}=solve(hip,ankle,56,54);
 paint("thigh",hip,angle-Math.PI/2,side,"thigh");
 paint("boot",ankle,d,side,"boot");
 paint("shin",knee,second-Math.atan2(310,-18),side,"shin");
 return {knee:rounded(knee),boot:rounded(add(ankle,rot([9,4],d))),angle,
  sole:j===1||j===2?rounded([x+5,264]):null};
}
function arm(shoulder,elbow,angle,side){
 const d=Math.atan2(elbow[1]-shoulder[1],elbow[0]-shoulder[0]);
 paint("upper",shoulder,(d-Math.PI/2)*(side==="far"?1:.68),side);
 paint("glove",elbow,angle,side);
 return add(elbow,rot([44,0],angle));
}
function frame(i){
 g.save();g.translate(W*i,0);
 mask.save();mask.translate(W*i,0);
 for(const group of Object.values(layers))for(const l of Object.values(group))l.getContext("2d").setTransform(1,0,0,1,W*i,0);
 const hip=[153,[152,160,155,150][i%4]],pitch=[5,7,6,5,5,7,6,5][i]*D;
 const at=(x,y)=>add(hip,rot([(x-164)*.235,(y-564)*.235],pitch));
 const shoulder=at(119,348),other=at(229,349);
 const off=add(hip,[[20,-23],[12,-14],[-10,-6],[-30,-2],[-39,-2],[-29,-1],[-8,-4],[12,-16]][i]);
 const back=solve(other,off,32,44,true);
 const free=arm(other,back.joint,back.second,"far");
 paint("cloak",at(129,308),[-14,-21,-18,-10,-6,-9,-13,-11][i]*D);
 const far=leg(hip,(i+4)%8,"far"),near=leg(hip,i,"near");
 paint("chest",hip,pitch);
 paint("flap",at(224,552),-Math.max(0,Math.PI/2-far.angle)*.52);
 paint("plate",at(132,551),.57*(near.angle-Math.PI/2)-.02);
 const elbow=add(shoulder,rot([0,29],[13,10,3,-6,-10,-7,1,9][i]*D));
 const hand=arm(shoulder,elbow,[9,8,5,3,2,4,6,9][i]*D,"near");
 lateralHands.push([...rounded(hand),[-30,-32,-35,-39,-42,-39,-35,-32][i]]);
 const sample=add(hip,rot([39,0],near.angle));samples.push(sample.map(Math.round));
 poses["5:"+i]={phase:i,support:i%4===0?"flight":i<4?"near":"far",hip,shoulder:rounded(shoulder),elbow:rounded(elbow),free:rounded(free),kneeNear:near.knee,kneeFar:far.knee,near:near.boot,far:far.boot,sole:near.sole||far.sole};
 g.restore();mask.restore();
}
async function main(){
 check();
 const sheets=[];
 for(const src of ["pecas","cintura"]){
   const b=read("fontes/"+src+".png");assert.equal(hash(b),json("fontes/"+src+".json").sha256);
   sheets.push(await loadImage(local('fontes/'+src+'.png')));
 }
 for(const [key,[s,x,y,right,bottom]] of Object.entries(parts)){
   sprites[key]=[null,"rgba(30,28,36,.27)","#62e1c2","#ffa748"].map(tint=>{
     const c=createCanvas(right-x,bottom-y),p=c.getContext("2d");
     if(key==="chest"||key==="cloak"||key==="upper"||key==="plate"){
       const borders={chest:[[35,12],[335,12],[335,432],[278,601],[278,645],[35,645]],plate:[[284,598],[346,447],[459,447],[459,657],[284,657]],cloak:[[500,5],[1370,5],[1370,180],[1300,290],[925,430],[726,444],[572,487],[500,487]],upper:[[566,498],[625,448],[810,448],[810,710],[566,710]]};
       p.beginPath();for(const [u,v] of borders[key])p.lineTo(u-x,v-y);p.closePath();p.clip();
     }
     p.drawImage(sheets[s],-x,-y);
     if(tint){p.globalCompositeOperation="source-atop";p.fillStyle=tint;p.fillRect(0,0,c.width,c.height)}
     return c;
   });
 }
 for(const k of ["near","far"])layers[k]=Object.fromEntries(["thigh","shin","boot"].map(key=>[key,createCanvas(W*8,H)]));
 g.scale(zoom,zoom);for(let i=0;i<8;i++)frame(i);
 const packed=await sharp(board.toBuffer("image/png")).resize(W*8,H).webp({lossless:true}).toBuffer();
 const half=await sharp(packed).resize(1280,144).webp({lossless:true}).toBuffer();
 write("previa.webp",packed);write("previa-50.webp",half);
 const sha256=hash(half);save("marcos.json",{id:"human-guardian",sha256,poses});
 save("recortes.json",{parts,lateralHands,samples});
 write("pernas.png",masks.toBuffer("image/png"));
 for(const [name,group] of Object.entries(layers))for(const [piece,c] of Object.entries(group))write(name+"-"+piece+".png",c.toBuffer("image/png"));
 check();
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1});
module.exports={check,hash,local,root,read,json,write,sharp};
