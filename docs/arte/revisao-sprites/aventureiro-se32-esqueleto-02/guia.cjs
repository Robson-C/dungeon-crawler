'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const {createCanvas}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const M=require('../humano-esqueleto-02/mestre.js'),base=require('../aventureiro-se32-previa-01/base.json');
const save=(name,data)=>fs.writeFileSync(path.join(__dirname,name),data);
function check(){for(const [f,h] of Object.entries(base))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.resolve(__dirname,'../../../..',f))).digest('hex'),h,f)}
check();
const rad=Math.PI/180,add=(p,q)=>p.map((v,i)=>v+q[i]),diff=(p,q)=>p.map((v,i)=>v-q[i]),len=(p,q)=>Math.hypot(...diff(p,q));
const vec=(l,ang,side=0)=>[Math.sign(l)*Math.sqrt(l*l-side*side)*Math.cos(rad*ang),side,Math.sign(l)*Math.sqrt(l*l-side*side)*Math.sin(rad*ang)];
function hinge(p,q,l,r,s){
 const [x,y,z]=diff(q,p),d=Math.hypot(x,z),a=((l*l-r*r)+d*d)/2/d,h=Math.sqrt(l*l-a*a);
 return add(p,[(a*x-s*h*z)/d,0,(a*z+s*h*x)/d]);
}
const b=structuredClone(M.stride[6]);
delete b.i;
const n=b.near,f=b.far;
for(const k of ['hip','neck','head'])b[k][2]-=4;
for(const o of [n,f])for(const k of ['hip','shoulder'])o[k][2]-=4;
n.knee=add(n.hip,vec(58,-14,0));
n.ankle=add(n.knee,vec(59,-150,10));
const foot=(o,a)=>{
 for(const [k,x] of [['heel',-11],['toe',26]])o[k]=add(add(o.ankle,vec(x,-a)),vec(13,-90-a));
};
foot(n,70);
f.ankle=[-10,-16,13];foot(f,0);
f.knee=hinge(f.hip,f.ankle,58,Math.sqrt(59*59-9),1);
n.hand=[23-7*Math.SQRT2,23,99+.36*(46-7*Math.SQRT2)/Math.SQRT2];
n.elbow=hinge(n.shoulder,n.hand,36,40,-1);
f.hand=[53,-23,124];f.elbow=hinge(f.shoulder,f.hand,36,40,-1);
delete b.tip;
const pair={near:n,far:f},px=(p,a=45)=>M.project(a,p);
for(const o of [n,f]){
 for(const [p,q,v] of [['hip','knee',58],['knee','ankle',59],['heel','toe',37],['shoulder','elbow',36],['elbow','hand',40]])assert(Math.abs(len(o[p],o[q])-v)<1e-5);
 assert(o.knee[0]>o.hip[0]&&o.knee[0]>o.ankle[0]);
}
assert.deepEqual(px(n.hand).map(Math.round),[153,165]);
assert(Math.min(n.heel[2],n.toe[2])>12);assert.equal(f.heel[2],0);assert.equal(f.toe[2],0);
const pose={id:'3:2',unit:'célula',axes:['avanço','lado próximo','altura'],body:b,projection:{}};
for(const [k,o] of Object.entries(pair)){
 const pts=pose.projection[k]={};
 for(const [name,v] of Object.entries(o))if(Array.isArray(v))pts[name]=px(v).map(x=>+x.toFixed(1));
}
console.log(pose.projection);
save('pose.json',JSON.stringify(pose,null,2)+'\n');
const ink='#08171d',gold='#efc080',mint='#59dfc5',light='#e1eaea',dim='#9eb3bc';
function draw(c,a,x,y,z,mode,flip=false,only=null){
 const p=v=>px(v,a),color=k=>mode==='color'?(k==='near'?mint:gold):mode==='mono'?light:k==='near'?'#e1eaea':'#93a8b1';
 c.save();c.translate(x,y);c.scale(flip?-z:z,z);c.translate(-160,0);
 function rod(v,u,w,fill){
  const [X,Y]=p(v),[U,V]=p(u);
  c.lineCap='round';
  c.beginPath();c.moveTo(X,Y);c.lineTo(U,V);c.lineWidth=w;c.strokeStyle=fill;c.stroke();
 }
 function joint(v,r,fill,ring=true){
  const [X,Y]=p(v);c.beginPath();c.arc(X,Y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();c.lineWidth=1.5;c.strokeStyle=ink;c.stroke();
  if(ring){c.beginPath();c.arc(X,Y,r*.37,0,Math.PI*2);c.fillStyle=ink;c.fill()}
 }
 function bone(v,u,w,col){rod(v,u,w+3,ink);rod(v,u,w,col)}
 function leg(k){
  const o=b[k],col=color(k);
  bone(o.hip,o.knee,12,col);bone(o.knee,o.ankle,9,col);
  const back=diff(o.toe,o.heel).map(x=>x/37),up=diff(o.ankle,add(o.heel,back.map(x=>11*x))).map(x=>x/13);
  const sole=t=>add(add(o.heel,back.map(x=>t*x)),up.map(x=>4*x));
  const heel=sole(4),toe=sole(33);
  bone(o.ankle,heel,8,col);bone(heel,toe,8,col);
  joint(o.hip,6,col);joint(o.knee,7,col);joint(o.ankle,5,col);
 }
 function arm(o){bone(o.shoulder,o.elbow,10,dim);bone(o.elbow,o.hand,8,dim);joint(o.shoulder,6,light);joint(o.elbow,5,light);joint(o.hand,6,light)}

 rod(add(f.heel,[-35,0,0]),add(f.toe,[35,0,0]),1.1,'#55757a');
 if(!only)arm(f);if(only!=='near')leg('far');
 bone(n.hip,f.hip,13,'#829da7');
 bone(b.hip,b.neck,11,dim);bone(add(b.hip,[7,0,26]),add(b.neck,[-4,0,-14]),28,'#718e99');
 bone(n.shoulder,f.shoulder,13,'#a3b9bd');joint(b.head,21,light,false);
 rod(add(b.head,[17,0,2]),add(b.head,[24,0,-1]),4,dim);
 joint(add(b.head,[16,7,5]),1.5,ink,false);
 if(only!=='far')leg('near');if(!only)arm(n);
 c.restore();
}
function text(c,s,x,y,size,col,align='center',weight='bold'){
 c.textAlign=align;c.fillStyle=col;c.font=weight+' '+size+'px Arial';c.fillText(s,x,y);
}
function panel(mode,mirror=false){
 const w=960,h=570,can=createCanvas(w,h),c=can.getContext('2d');
 c.fillStyle='#0b1921';c.fillRect(0,0,w,h);
 text(c,'HUMANO   /   AVENTUREIRO',34,35,14,gold,'left');
 text(c,'Corrida diagonal inferior',32,73,32,light,'left');
 text(c,'3:2',922,70,38,gold,'right');
 c.fillStyle='#1d363e';c.fillRect(32,92,896,1);
 for(const [i,a] of [45,0].entries()){
  const x=254+i*450;
  text(c,i?'Perfil da mesma pose':'Direção do jogo',x,126,19,'#bed1d4');
  draw(c,a,x+(mirror?12:-12),114,1.45,mode,mirror);
 }
 c.fillStyle='#254048';c.fillRect(480,115,1,373);
 if(mode==='color'){
  for(const [i,txt] of ['Perna em avanço','Perna de apoio'].entries()){
   const x=253+i*449,col=i?gold:mint;
   c.fillStyle=col;c.fillRect(x-101,530,18,5);text(c,txt,x+13,538,18,col);
  }
 }
 save((mirror?'espelho':mode)+'.png',can.toBuffer('image/png'));
}
panel('mono');panel('color');panel('mono',true);
const parts=createCanvas(900,420),ct=parts.getContext('2d');
ct.fillStyle=ink;ct.fillRect(0,0,900,420);
for(const [i,part] of ['near','far',null].entries()){
 const x=150+i*300;
 text(ct,['Perna em avanço','Perna de apoio','Pose completa'][i],x,43,20,[mint,gold,light][i]);
 draw(ct,45,x-10,47,1.3,'color',false,part);
}
save('pernas.png',parts.toBuffer('image/png'));
const contour=createCanvas(640,288),cc=contour.getContext('2d');
cc.fillStyle=ink;cc.fillRect(0,0,640,288);
for(const flip of [false,true])draw(cc,45,flip?480:160,0,1,'mono',flip);
save('celulas.png',contour.toBuffer('image/png'));
assert(len(px(n.knee),px(f.knee))>14);
assert(len(px(n.ankle),px(n.knee))>35);
assert(len(px(n.toe),px(n.heel))>=len(px(f.toe),px(f.heel))*.85);
console.log('Coxa 58, canela 59, sola 37 em ambas. Espelho, posições de apoio, mão e 12 hashes conferidos.');
check();
