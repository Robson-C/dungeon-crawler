'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{createCanvas,loadImage}=dep('@napi-rs/canvas');
const root=path.resolve(__dirname,'../../../..'),local=f=>path.join(__dirname,f);
const read=f=>fs.readFileSync(path.join(root,f)),save=(f,b)=>fs.writeFileSync(local(f),b);
const hash=b=>require('crypto').createHash('sha256').update(b).digest('hex');
function check(){for(const [f,h] of Object.entries(require('./base.json')))assert.equal(hash(read(f)),h,f)}
const master=require('../humano-esqueleto-02/mestre.js');
const add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,s)=>a.map(x=>x*s),sub=(a,b)=>add(a,mul(b,-1)),len=v=>Math.hypot(...v),unit=v=>mul(v,1/len(v)),mix=(a,b,t)=>add(a,mul(sub(b,a),t));
const L=master.stride[0].near,A=len(sub(L.hip,L.knee)),B=len(sub(L.knee,L.ankle)),rad=Math.PI/180;
const project=([x,y,z])=>[157+.755*x-.656*y,260-.98*z+.199*(.656*x+.755*y),.98*(.656*x+.755*y)+.199*z];
// Uma única passada no espaço local. As chaves alternam voo e apoio.
const targets=[[77,35,-32],[-15,13,0],[-66,62,74],[-18,65,77]];
function pose(i){
 const legs=[];
 for(const s of [1,-1]){
  const phase=(i+(s===1?2:0))%4,[x,z,angle]=phase===3&&s===-1?[21,46,62]:phase===1&&s===-1?[14,13,0]:targets[phase],h=i%2?109:115;
  const hip=[0,s*18,h],ankle=[x,s*(phase===3?30:18),z],v=sub(ankle,hip),r=len(v),m=(A*A-B*B+r*r)/(2*r),offset=Math.sqrt(A*A-m*m);
  const knee=add(add(hip,mul(v,m/r)),mul(unit([-v[2],0,v[0]]),offset));
  const axis=[Math.cos(angle*rad),0,-Math.sin(angle*rad)],down=[axis[2],0,-axis[0]];
  const foot=(u,w)=>add(ankle,add(mul(axis,u),mul(down,w)));
  legs.push({s,phase,hip,knee,ankle,heel:foot(-11,13),toe:foot(26,13),axis,down});
 }
 return legs;
}
const poses=Array.from({length:4},(_,i)=>pose(i));
const palettes={
 cloth:['211717','372422','54382c','725140','a87d5b'],
 leather:['211515','3f261d','67402b','94603c','cf9661'],
 rim:['291914','503424','865634','bc8351','f7c587'],
 steel:['19191e','453c3b','897363','c3ac98','ffefda'],
 mail:['11111a','2c2727','4b4040','73655f','9f8c7b'],
 sole:['130f0f','251a18','38241f','553d31','795842']
};
for(const k in palettes)palettes[k]=palettes[k].map(c=>c.match(/../g).map(x=>parseInt(x,16)));
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
function renderLegs(legs,metal){
 const S=3,W=320*S,H=288*S,c=createCanvas(W,H),g=c.getContext('2d'),pic=g.createImageData(W,H),rgba=pic.data,Z=new Float32Array(W*H).fill(-999);
 let near;
 // Ellipsoïdes orientés en 3D, test de profondeur et éclairage commun.
 function solid(center,axis,l,w,h,material,gain=1){
  let [cx,cy,cz]=project(center),base=project([0,0,0]);
  const a=unit(axis),v=unit(cross(a,[0,1,0])),b=cross(v,a);
  const [u,t,d]=[a,b,v].map((vec,j)=>mul(sub(project(vec),base),1/[l,w,h][j]));
  const dot=(i,j)=>u[i]*u[j]+t[i]*t[j]+d[i]*d[j];
  const xx=dot(0,0),xy=dot(0,1),xz=dot(0,2),yy=dot(1,1),yz=dot(1,2),zz=dot(2,2);
  const R=Math.ceil(Math.max(l,w,h)+1),pal=palettes[material];
  for(let Y=Math.max(0,Math.floor((cy-R)*S));Y<Math.min(H,(cy+R)*S);Y++)
  for(let X=Math.max(0,Math.floor((cx-R)*S));X<Math.min(W,(cx+R)*S);X++){
   let k=Y*W+X,x=(X+.5)/S-cx,y=(Y+.5)/S-cy,f=x*xz+y*yz,D=f*f-zz*(x*x*xx+2*x*y*xy+y*y*yy-1);
   if(D<=0)continue;
   let z=(Math.sqrt(D)-f)/zz;
   if(z+cz<Z[k])continue;
   Z[k]=z+cz;
   let nx=x*xx+y*xy+z*xz,ny=x*xy+y*yy+z*yz,nz=Math.sqrt(D),n=Math.hypot(nx,ny,nz);nx/=n;ny/=n;nz/=n;
   const shine=material==='steel',grain=(Math.sin(X*12.9898+Y*78.233)*43758.5453)%1+.36*Math.sin(.36*X+.81*Y+1.7*Math.sin(Y*.13));
   let light=.29+.52*(.59*nx-.52*ny+.61*nz)+grain*.058;
   if(material==="leather")light+=.052*Math.cos(.44*y+.18*x+.7*Math.sin(x*.27));if(shine)light=.12+.62*light+.48*Math.pow(Math.max(0,.32*nx-.4*ny+.858*nz),12)+.12*Math.cos(nx*10+ny*2)+.03*grain;
   if(material==="cloth"||material==="mail")light+=.033*Math.sin((y+.28*x)*.72+Math.sin(.18*x));light*=Math.min(1,nz*3+.22);
   let q=Math.min(3.999,Math.max(0,light*4)),j=Math.floor(q);
   for(let a=0;a<3;a++)rgba[4*k+a]=((1-q+j)*pal[j][a]+(q-j)*pal[j+1][a])*gain*(near?1:.76);
   rgba[4*k+3]=255;
  }
 }
 for(const leg of legs){
  near=leg.s===1;
  const {hip,knee,ankle,axis,down}=leg,th=unit(sub(knee,hip)),sh=unit(sub(ankle,knee)),cloth=metal?'mail':'cloth',boot=metal?'steel':'leather';
  const front=unit(add([-sh[2],0,sh[0]],[1,0,.25]));
  const shoe=(u,w)=>add(ankle,add(mul(axis,u),mul(down,w)));
  solid(mix(hip,knee,.42),th,37,17,18,cloth,.95);
  solid(mix(hip,knee,.73),th,26,15,16,cloth);
  for(const t of [.53,.65,.81])solid(mix(hip,knee,t),unit(add(th,[t===.65?-.36:.31,0,.15])),6,17,17.6,cloth,.94);
  solid(knee,th,15,14,14,cloth);
  solid(mix(knee,ankle,.35),sh,30,13,14,cloth,.8);
  solid(mix(knee,ankle,.59),sh,26,13.4,13.4,boot);
  solid(mix(knee,ankle,.83),sh,19,12,12,boot,.88);
  for(let [t,r,width] of [[.34,16,9],[.23,16.4,3],[.46,15.4,2],[.74,13.9,4],[.85,13.2,3]]){
    solid(mix(knee,ankle,t),sh,width,r,r,metal?'steel':width===2?'rim':'leather',width===2?1.09:.97);
  }
  if(metal){
    solid(add(knee,mul(front,6)),sh,15,16,12,'steel');
    solid(add(knee,mul(front,9)),sh,12,16.2,10,'steel',1.14);
  }
  solid(shoe(0,0),axis,12,12,12,boot,.93);
  solid(shoe(4,0),axis,15,12,11,boot);solid(shoe(8,6),axis,21,12.7,9,boot);
  solid(shoe(17,5),axis,12,12,9,boot,1.05);
  solid(shoe(8,11.5),axis,22,13.4,3.5,'sole');
  solid(shoe(9,10),axis,21.1,13,2,metal?'mail':'rim',.81);
  if(metal)for(let j of [6,11])solid(shoe(j,3),axis,5,13,8,boot);
 }
 g.putImageData(pic,0,0);return sharp(c.toBuffer("image/png")).resize(320,288).png().toBuffer().then(loadImage);
}
// Recortes não deformados dos torsos ativos. Coordenadas no atlas original.
const skins=[
 {sheet:'explorer/human-adventurer',clips:[
 [[0,165],[94,165],[99,154],[115,154],[120,158],[123,169],[142,177],[157,176],[172,157],[183,161],[190,157],[192,149],[234,168]],
 [[0,173],[117,173],[122,166],[139,179],[159,178],[166,170],[179,169],[190,172],[186,152],[230,170]],
 [[0,165],[115,165],[120,155],[126,166],[142,172],[149,171],[160,157],[180,160],[186,156],[200,143],[230,150]],
 [[0,178],[117,178],[123,167],[141,176],[160,176],[165,164],[184,158],[192,162],[187,148],[232,166]]
 ],hands:[[147,155],[153,165],[155,155],[157,164]],shift:[0,0,0,0]},
 {sheet:'human-guardian/human-guardian',clips:[
 [[0,187],[99,187],[113,170],[118,160],[121,162],[130,177],[143,183],[154,179],[165,180],[165,172],[181,173],[190,167],[185,153],[240,173]],
 [[0,187],[101,187],[105,171],[117,166],[125,171],[141,176],[152,167],[166,163],[178,159],[190,152],[235,159]],
 [[0,188],[84,188],[92,167],[102,166],[113,156],[119,155],[128,179],[140,173],[159,179],[170,171],[186,171],[199,159],[212,154],[235,155]],
 [[0,190],[104,190],[108,161],[111,171],[119,178],[127,176],[130,178],[144,177],[150,168],[157,163],[166,155],[180,151],[228,165]]
 ],hands:[[153,162],[151,159],[194,142],[123,167]],shift:[-3,3,-6,5]}
];
function draw(g,i,k,armed,guide=false){
 const skin=skins[k],dy=skin.shift[i],legs=poses[i];
 g.drawImage(skin.legs[i],0,0,320,288);
 g.save();g.translate(0,dy);g.beginPath();g.moveTo(0,0);
 for(let p of skin.clips[i])g.lineTo(...p);
 g.lineTo(320,190);g.lineTo(320,0);g.closePath();g.clip();
 g.drawImage(skin.im,(i+1)*320,864,320,288,0,0,320,288);
 g.restore();
 if(armed){
  const [x,y]=skin.hands[i];g.save();g.translate(x,y+dy);g.rotate([-38,-42,-38,-34][i]*rad);
  const s=9.8*236/21/256;g.scale(s,s);g.drawImage(sword,-41.2,-80.275,256,160);g.restore();g.save();g.beginPath();g.arc(x,y+dy,8,0,7);g.clip();g.drawImage(skin.im,(i+1)*320,864,320,288,0,dy,320,288);g.restore();
 }
 if(guide)for(const leg of legs){
  g.strokeStyle=leg.s===1?'#62dfbf':'#ffc379';g.fillStyle=g.strokeStyle;g.lineWidth=2;
  g.beginPath();for(const p of [leg.hip,leg.knee,leg.ankle,leg.heel,leg.toe])g.lineTo(...project(p).slice(0,2));g.stroke();
  for(const p of [leg.hip,leg.knee,leg.ankle,leg.heel,leg.toe]){g.beginPath();g.arc(...project(p).slice(0,2),3,0,7);g.fill()}
 }
}
let sword;
async function main(){
 save("movimento.json",JSON.stringify(poses,null,2));check();sword=await loadImage(read('assets/short-sword.png'));
 for(const [k,skin] of skins.entries()){
  skin.im=await loadImage(read('assets/characters/'+skin.sheet+'.webp'));
  skin.legs=await Promise.all(poses.map(p=>renderLegs(p,k)));
 }
 for(const [name,armed,guide] of [['figuras',false,false],['armados',true,false],['guia',false,true]]){
  const c=createCanvas(1280,576),g=c.getContext('2d');
  for(let k=0;k<2;k++)for(let i=0;i<4;i++){g.save();g.translate(320*i,288*k);draw(g,i,k,armed,guide);g.restore()}
  save(name+'.png',c.toBuffer('image/png'));
  g.globalCompositeOperation='destination-over';g.fillStyle='#152831';g.fillRect(0,0,1280,576);save(name+'-fundo.png',c.toBuffer('image/png'));
 }
 check();
}
main().catch(e=>{console.error(e);process.exitCode=1});
