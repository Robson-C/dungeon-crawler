"use strict";
const Master=(()=>{
 const lat=typeof module==="undefined"?{draw,cycle}:require("../humano-esqueleto-01/rig.js");
 const rad=Math.PI/180,C=a=>Math.cos(a*rad),S=a=>Math.sin(a*rad);
 const add=(a,b)=>a.map((x,k)=>x+b[k]),mul=(a,t)=>a.map(x=>x*t),sub=(a,b)=>add(a,mul(b,-1));
 const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0),unit=a=>mul(a,1/Math.hypot(...a));
 const ray=(az,el,len)=>[len*C(az)*C(el),len*S(az)*C(el),len*S(el)];
 function hinge(a,b,l,r,pole){
   const v=sub(b,a),d=Math.hypot(...v),u=unit(v),m=(l*l-r*r+d*d)/(2*d);
   if(d>l+r||d<Math.abs(l-r))throw Error("Alcance "+d);
   return add(add(a,mul(u,m)),mul(unit(sub(pole,mul(u,dot(pole,u)))),Math.sqrt(l*l-m*m)));
 }
 const views={E:0,SE:45,S:90,NE:-45,N:-90},flip={W:"E",SW:"SE",NW:"NE"};
 const sides=["near","far"];
 // Espaço local em unidades da célula. Avanço, lateral da mão armada, altura.
 function run(i){
   const src=lat.cycle[i],lift=([x,y],d=0)=>[x-160,d,264-y];
   const f={i,hip:lift(src.hip),neck:lift(src.neck),head:lift(src.head)};
   for(const key of sides){
     const a=src[key],s=key==="near"?1:-1;
     const o=f[key]={contact:a.contact};
     for(const k of ["hip","knee","ankle","heel","toe","shoulder","elbow","hand"])
       o[k]=lift(a[k],s*(["shoulder","elbow","hand"].includes(k)?23:13));
   }
   f.tip=add(f.near.hand,ray(0,-src.angle,95));
   return f;
 }
 function stance(i,dir){
   const j=i+1, z=[114,106,103,101,110][j],turn=[0,-27,10,34,6][j];
   const hip=[ [0,-4,5,8,2][j],0,z],lean=[4,6,14,16,7][j];
   const neck=add(hip,ray(0,90-lean,69));
   const f={i,hip,neck,head:add(neck,[4,0,19])};
   for(const key of sides){
     const s=key==="near"?1:-1,h=add(hip,[0,13*s,0]);
     const ankle=[-s*(j?19:6),s*(j?(dir==="NE"?34:24):17),13];
     const knee=hinge(h,ankle,58,59,[1,s*.18,0]);
     const shoulder=add(add(hip,ray(0,90-lean,55)),[23*s*S(turn),23*s*C(turn),0]);
     const hand=add(shoulder,s===1?ray([8,68,0,dir==="NE"?-81:-65,16][j],[-47,4,-5,dir==="NE"?-14:-32,-54][j],[56,62,74,67,51][j]):
       [[2,-6,-71],[32,-6,-51],[-32,-18,-48],[-40,-15,-36],[6,-9,-63]][j]);
     const elbow=hinge(shoulder,hand,36,40,[-.7,s*.5,-1]);
     f[key]={hip:h,knee,ankle,toe:add(ankle,[26,0,-13]),heel:add(ankle,[-11,0,-13]),contact:"sola",shoulder,elbow,hand};
   }
   const [az,el]=({
     E:[[6,31],[57,66],[0,0],[-53,-65],[8,24]],
     S:[[28,-9],[74,32],[0,0],[-68,-30],[33,-12]],
     N:[[21,16],[74,32],[0,0],[-68,-30],[27,12]],
     NE:[[6,31],[74,32],[0,0],[-87,18],[12,24]],
     SE:[[6,31],[74,32],[0,0],[-74,-53],[12,24]]
   })[dir][j];
   f.tip=add(f.near.hand,ray(az,el,95));
   return f;
 }
 const stride=lat.cycle.map((_,i)=>run(i));
 const bank={};
 for(const [dir,a] of Object.entries(views)){
   bank[dir]={};
   const idle=stance(-1,dir),attack=[0,1,2,3].map(i=>stance(i,dir));
   for(const [mode,list] of Object.entries({idle:[idle],run:dir==="E"?stride:[1,3,5,7].map(i=>stride[i]),attack})){
     bank[dir][mode]=list.map((body,index)=>({dir,a,mode,index,body:mode==="run"&&["S","N"].includes(dir)?{...body,tip:add(body.near.hand,ray(dir==="S"?27:21,dir==="S"?-9:16,95))}:body}));
   }
 }
 function get(dir,mode){return bank[flip[dir]||dir][mode]}
 function project(a,[x,y,z]){return [160+x*C(a)-y*S(a),264-z+.36*(x*S(a)+y*C(a))]}
 function render(g,pose,opt={}){
   const {body:f,a}=pose,{mirror=false,blade=true,color=false,only="both",guides=false,xray=false}=opt;
   if(a===0&&pose.mode==="run")return lat.draw(g,lat.cycle[f.i],{mirror,blade,color,only,guides});
   const p=v=>project(a,v),ink="#09171e",base="#a4b9ba",pale="#d1ddd9";
   g.save();if(mirror){g.translate(320,0);g.scale(-1,1)}
   g.lineJoin=g.lineCap="round";
   const tint=k=>!color?pale:k==="near"?"#62dfbf":"#ffc379";
   function line(u,v,w,c){
     g.beginPath();g.moveTo(...p(u));g.lineTo(...p(v));g.lineWidth=w;g.strokeStyle=c;g.stroke();
   }
   function bone(u,v,w,c){line(u,v,w+3,ink);line(u,v,w,c)}
   function dotAt(v,r,c){
     g.beginPath();g.arc(...p(v),r,0,7);g.fillStyle=c;g.fill();g.strokeStyle=ink;g.lineWidth=1.6;g.stroke();
   }
   function jointAt(v,r,c){dotAt(v,r,c);dotAt(v,1.3,ink)}
   function leg(k){
     if(only!=="both"&&only!==k)return;
     const {hip,knee,ankle,toe,heel}=f[k],c=tint(k);
     bone(hip,knee,19,c);bone(knee,ankle,13,c);
     bone(ankle,add(heel,[4,0,6]),11,c);
     bone(add(heel,[5,0,5]),add(toe,[-4,0,5]),10,c);
     jointAt(hip,8,c);jointAt(knee,8,c);jointAt(ankle,5,c);
   }
   function arm(k){
     if(only!=="both")return;
     const {shoulder,elbow,hand}=f[k],c=tint(k);
     bone(shoulder,elbow,14,c);bone(elbow,hand,11,c);
     if(k==="near"&&blade){
       const [x,y]=p(hand),[X,Y]=p(f.tip),len=Math.hypot(X-x,Y-y);
       g.save();g.translate(x,y);g.rotate(Math.atan2(Y-y,X-x));g.scale(len/95,1);
       g.beginPath();for(const v of [[-12,-2],[14,-2],[14,-10],[17,-10],[17,-4],[84,-3],[95,0],[84,3],[17,4],[17,10],[14,10],[14,2],[-12,2]])g.lineTo(...v);
       g.closePath();g.fillStyle="#efc778";g.fill();g.strokeStyle=ink;g.lineWidth=1.5;g.stroke();g.restore();
     }
     jointAt(shoulder,8,c);jointAt(elbow,6,c);jointAt(hand,8,c);
   }
   const order=f.near.knee[0]*S(a)+f.near.knee[1]*C(a)>f.far.knee[0]*S(a)+f.far.knee[1]*C(a)?["far","near"]:sides;
   if(a<=0)arm("far");
   const behind=(a<0||a===0)&&f.near.hand[0]*S(a)+f.near.hand[1]*C(a)<0;
   if(behind)arm("near");
   leg(order[0]);bone(f.far.hip,f.near.hip,23,base);leg(order[1]);
   bone(f.hip,f.neck,20,base);bone(add(f.hip,[3,0,23]),add(f.neck,[-3,0,-16]),34,base);
   bone(f.far.shoulder,f.near.shoulder,21,base);
   if(a>0)arm("far");
   dotAt(f.head,22,pale);
   if(a>=0){
     for(const sign of [-1,1])if(a===90||sign===1)dotAt(add(f.head,[16,sign*8,6]),1.8,ink);
     line(add(f.head,[17,0,2]),add(f.head,[24,0,-1]),4,base);
   }
   if(!behind)arm("near");
   if(xray&&behind){g.globalAlpha=.53;arm("near");g.globalAlpha=1}
   if(guides)for(const k of sides){
     const b=f[k];if(only!=="both"&&only!==k)continue;
     if(b.contact!=="ar")dotAt(b.toe,3.5,"#ffcf67");
     if(b.contact==="sola")dotAt(b.heel,3.5,"#ffcf67");
   }
   g.restore();
 }
 return {get,bank,flip,project,render,stride};
})();
if(typeof module!=="undefined")module.exports=Master;
