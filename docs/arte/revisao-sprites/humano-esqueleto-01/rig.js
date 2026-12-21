"use strict";
// Coordenadas da célula, y para baixo, ângulos em graus.
const step=4.5*236/21, floor=264, dt=62.5;
const vec=(len,a)=>[len*Math.cos(a*Math.PI/180),len*Math.sin(a*Math.PI/180)];
const plus=([x,y],[u,v])=>[x+u,y+v];
function joint([x,y],[u,v],a,b){
  const r=Math.hypot(u-x,v-y),d=((a*a-b*b)/r+r)/2,h=Math.sqrt(a*a-d*d);
  if(!Number.isFinite(h))throw Error("Fora do alcance");
  return [x+(d*(u-x)+h*(v-y))/r,y+(d*(v-y)-h*(u-x))/r];
}
function leg(hip,i){
  const deg=[-17,0,0,42,95,115,34,6][i];
  const toes=plus(vec(26,deg),vec(13,deg+90));
  const ground=i>=1&&i<=3;
  const ankle=ground?[160+32+26-step*(i-1)-toes[0],floor-toes[1]]:
    [160+[80,0,0,0,-78,-33,38,66][i],[220,0,0,0,213,186,224,201][i]];
  return {deg,hip,knee:joint(hip,ankle,58,59),ankle,toe:plus(ankle,toes),
    heel:plus(ankle,plus(vec(-11,deg),vec(13,deg+90))),contact:ground?(i===3?"ponta":"sola"):"ar"};
}
function pose(i){
  const hip=[160,[143,154,142,140][i%4]];
  const lean=[14,16,15,14][i%4],neck=plus(hip,vec(69,lean-90)),head=plus(neck,[6,-19]);
  const twist=[5,3,0,-3,-5,-3,0,3][i];
  function side(near){
    const shoulder=plus(hip,plus(vec(55,lean-90),[near?-twist:twist,0]));
    const upper=near?[120,115,105,97,94,99,109,118]:[148,150,154,158,161,158,154,150];
    const lower=near?[-2,0,-6,-10,-14,-10,-7,-4]:[101,102,106,112,116,112,106,102];
    const elbow=plus(shoulder,vec(36,upper[i])),hand=plus(elbow,vec(40,lower[i]));
    const socket=plus(hip,[near?twist:-twist,near?2:-2]);
    return {...leg(socket,(i+(near?0:4))%8),shoulder,elbow,hand};
  }
  return {i,hip,neck,head,near:side(true),far:side(false),angle:[-32,-30,-34,-38,-40,-38,-35,-33][i]};
}
const cycle=Array.from({length:8},(_,i)=>pose(i));
function draw(g,f,opt={}){
  const {mirror=false,only='both',color=false,blade=false,guides=false}=opt;
  const ink='#09171e',body='#d1ddd9',base='#a4b9ba';
  g.save();if(mirror){g.translate(320,0);g.scale(-1,1)}
  const circ=(p,r,c,w=0)=>{g.beginPath();g.arc(...p,r,0,2*Math.PI);g.fillStyle=c;g.fill();if(w){g.lineWidth=w;g.strokeStyle=ink;g.stroke()}};
  function poly(pts,c,w=2){
    g.beginPath();pts.forEach(p=>g.lineTo(...p));g.closePath();g.fillStyle=c;g.fill();g.lineWidth=w;g.strokeStyle=ink;g.stroke();
  }
  function bone(a,b,r,s,c){
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
    const p=(o,r,d)=>plus(o,vec(r,d+angle));
    poly([p(a,r,-90),p(b,s,-90),p(b,s,0),p(b,s,90),p(a,r,90),p(a,r,180)],c);
  }
  const tint=n=>color?(n?'#62dfbf':'#ffc379'):body;
  function limb(n){
    const {deg,hip,knee,ankle,toe,heel}=n?f.near:f.far,c=tint(n);
    if(only===(n?'far':'near'))return;
    bone(hip,knee,12,8,c);bone(knee,ankle,9,5,c);
    g.save();g.translate(...ankle);g.rotate(deg*Math.PI/180);poly([[-11,13],[-10,0],[-5,-5],[6,-5],[13,3],[23,6],[26,13]],c);g.restore();
    for(const p of [hip,knee,ankle]){circ(p,p===ankle?5:8,c,1.8);circ(p,2,ink)}
  }
  function arm(n){
    const {shoulder,elbow,hand}=n?f.near:f.far,c=tint(n);
    if(n&&blade){
      g.save();g.translate(...hand);g.rotate(f.angle*Math.PI/180);
      poly([[-12,-2],[14,-2],[14,-10],[17,-10],[17,-4],[84,-3],[95,0],[84,3],[17,4],[17,10],[14,10],[14,2],[-12,2]],'#e8c583',1.5);g.restore();
    }
    bone(shoulder,elbow,8,6,c);bone(elbow,hand,7,4,c);
    for(const p of [shoulder,elbow,hand]){circ(p,p===elbow?6:8,c,1.7);circ(p,1.8,ink)}
  }
  g.lineJoin='round';limb(false);if(only==='both')arm(false);
  bone(f.hip,f.neck,13,11,base);bone(plus(f.hip,[7,-28]),plus(f.neck,[-3,16]),14,19,base);
  circ(f.hip,14,base,2);limb(true);
  const [x,y]=f.head;
  circ(f.head,22,body,2);
  poly([[x+12,y-13],[x+20,y-6],[x+26,y+4],[x+21,y+5],[x+19,y+17],[x+6,y+18],[x-2,y+11]],body,1.3);circ([x+16,y-2],2,ink);
  if(only==='both')arm(true);
  if(guides){
    for(const s of [f.far,f.near])if(s.contact!=='ar'){
      circ(s.toe,3.5,'#ffcf67');if(s.contact==='sola')circ(s.heel,3.5,'#ffcf67')
    }
  }
  g.restore();
}
if(typeof module!=='undefined')module.exports={cycle,draw,step,floor,dt};








