'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{createCanvas,loadImage,Path2D}=dep('@napi-rs/canvas');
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
const {paint,shadows,noise}=require('./materiais.cjs');
const palettes={
 skin:["381f18","82482e","c27c54","edb788","fff1ce"],
 cape:["260d09","592119","973d25","c86037","f69853"],
 green:["211b11","43371e","746039","a88c50","dcbd7e"],
 cloth:['211717','372422','5e4032','79543e','ab8463'],
 leather:['211515','3f261d','66432f','966746','cf9661'],
 rim:['291914','503424','865634','bc8351','f7c587'],
 steel:['19191e','453c3b','8c796c','d4beab','ffefda'],
 mail:['11111a','2c2727','4b4040','73655f','9f8c7b'],
 sole:['130f0f','251a18','38241f','553d31','795842']
};
for(const k in palettes)palettes[k]=palettes[k].map(c=>c.match(/../g).map(x=>parseInt(x,16)));
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
function renderLegs(legs,metal,arm=null){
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
   const localCoord=p=>x*p[0]+y*p[1]+z*p[2];
   const light=paint(material,localCoord(u),localCoord(t),localCoord(d),nx,ny,nz,l,w);
   let q=Math.min(3.999,Math.max(0,light*4)),j=Math.floor(q);
   for(let a=0;a<3;a++)rgba[4*k+a]=((1-q+j)*pal[j][a]+(q-j)*pal[j+1][a])*gain*(near?1:.76);
   rgba[4*k+3]=255;
  }
 }
 if(arm){near=arm.s===1;modelArm(solid,metal,arm)}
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
 shadows(Z,rgba,W,S);g.putImageData(pic,0,0);return sharp(c.toBuffer("image/png")).resize(320,288).png().toBuffer().then(loadImage);
}
// Braço e antebraço até o centro da palma. A direção positiva aponta para a frente.
function armsAt(i){
 const bob=i%2?6:0,twist=[4,0,-4,0][i];
 return [1,-1].map(s=>{
  const armed=s===1;
  const shoulder=armed?[4+twist,34,158-bob]:[19-twist,-27,159-bob];
  const ray=(a,b,r)=>[r*Math.cos(a*rad)*Math.cos(b*rad),r*Math.cos(a*rad)*Math.sin(b*rad),r*Math.sin(a*rad)];
  const elbow=add(shoulder,armed?ray([-104,-121,-143,-116][i],-8,36):ray([-103,-94,-76,-89][i],12,36));
  const palm=add(elbow,armed?ray([16,-5,-33,-8][i],-4,40):ray([-12,-1,22,7][i],[0,-7,-11,-6][i],40));
  return {s,shoulder,elbow,palm,angle:armed?[-34,-36,-31,-33][i]:null};
 });
}
const arms=poses.map((_,i)=>armsAt(i));
function modelArm(solid,metal,{s,shoulder:a,elbow:b,palm:c}){
 const u=unit(sub(b,a)),v=unit(sub(c,b)),arm=metal?'mail':'skin',glove=metal?'steel':'leather',sleeve=metal?'steel':'green';
 const upper=t=>mix(a,b,t),lower=t=>mix(b,c,t);
 solid(upper(.45),u,26,12,12,arm);
 solid(b,u,11,10,10,arm,.94);
 solid(upper(.19),u,18,16,16,sleeve);if(!metal&&s===1){solid(upper(.04),u,12,16,17,"green",.83);solid(upper(.26),unit(add(u,[.3,0,0])),4,16.7,16.7,"green",.84)}
 for(const [t,r,l,light] of [[.42,15,6,.76],[.51,14,4,1.09],[.59,13.5,3,.9]]){
  solid(upper(t),u,l,r,r,sleeve,light);
 }
 if(metal){
  solid(upper(.09),u,14,18,18,'steel',1.04);
  solid(upper(.29),u,3,18.4,18.4,'steel',.84);
  solid(b,u,11,12,12,'steel',.88);
 }
 solid(lower(.37),v,21,10,10,arm);
 solid(lower(.52),v,14,10.5,11,glove);
 for(const [t,r] of [[.28,11.4],[.34,11.2],[.71,10.4]]){
   solid(lower(t),v,2.3,r,r,glove,t===.28?.73:1.08);
 }
 solid(c,v,12,11,11.5,glove,.89);
 const across=unit(cross(v,[0,1,0])),outside=[0,s,0];
 for(let j=0;j<4;j++){
  const p=add(add(c,mul(across,(j-1.5)*4.65)),mul(v,7.9-Math.abs(j-1.7)));
  solid(p,[.4,.94*s,-.15],8.3,4.3,3.15,metal?'steel':'skin',metal?.95:.93);
  solid(add(p,mul(outside,5)),v,4.6,4,3,glove,1.06);
 }
 solid(add(add(c,mul(across,7)),[4,-s*6,0]),v,7,5,5,glove,1.07);
}
const skins=[
 {sheet:'explorer/human-adventurer',col:1,clip:[[0,165],[98,165],[105,150],[114,147],[118,121],[141,110],[155,124],[155,141],[160,151],[155,164],[157,176],[170,157],[184,163],[195,159],[187,151],[184,139],[188,130],[203,113],[205,99],[255,86]]},
 {sheet:'human-guardian/human-guardian',col:4,clip:[[0,190],[104,190],[108,141],[116,123],[129,109],[145,95],[157,97],[154,114],[140,143],[136,164],[144,177],[152,168],[163,159],[181,151],[183,149],[178,144],[183,133],[201,116],[210,90]]}
];
function torso(g,i,k){
 const skin=skins[k],dy=(i%2?6:0)-(k?4:0);
 g.save();g.translate(0,dy);g.beginPath();g.moveTo(0,0);
 g.lineTo(0,70);g.lineTo(128,70);g.lineTo(128,103);g.lineTo(139,112);for(const p of skin.clip.slice(k?5:6))g.lineTo(...p);
 g.lineTo(320,0);g.closePath();g.clip();
 g.drawImage(skin.im,skin.col*320,864,320,288,0,0,320,288);
 g.restore();
 g.save();g.translate(0,dy);
 function piece(points,colors){
  const yy=points.map(p=>p[1]);const grad=g.createLinearGradient(132,Math.min(...yy),136,Math.max(...yy));
  colors.forEach((col,j)=>grad.addColorStop(j/(colors.length-1),col));
  grad.addColorStop(.42,colors[1]);g.fillStyle=grad;g.strokeStyle='#211517';g.lineWidth=1;
  g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();g.fill();g.stroke();
 }
 piece([[118,140],[125,116],[145,101],[157,116],[154,143],[138,154]],k?['#2a191a','#502b21','#190f10']:['#4a2017','#793321','#361913']);
 piece([[131,117],[149,109],[160,121],[160,145],[140,156],[128,143]],k?['#322d2d','#89786a','#594841','#211b1c']:['#39241b','#72452a','#4e311f','#654527','#301e17']);
 if(k){
   for(const [x,y] of [[134,152],[140,144]])piece([[x-9,y],[x+13,y+4],[x+19,y+3],[x+13,y+16],[x+7,y+19],[x-12,y+10]],['#252025','#635047','#d0ad92','#5b4941','#a68975']);
 }else{
   piece([[125,144],[143,141],[162,151],[154,174],[136,174],[120,162]],['#361e17','#59341f','#42241a']);
   piece([[121,143],[142,139],[158,148],[147,161],[124,154]],['#342019','#82553c','#573624']);
   g.strokeStyle="#965d37";g.lineWidth=.9;g.beginPath();g.moveTo(124,157);g.lineTo(139,163);g.lineTo(150,162);g.stroke();g.fillStyle='#d79d57';g.beginPath();g.arc(139,151,2,0,7);g.fill();
 }
 g.restore();
 // A gola por cima da manga e a borda da ombreira acompanham o tronco.
}

// Faixas do tecido em coordenadas do tronco. A onda chega primeiro à gola.
function mantle(g,i,k){
 const delay=k?.32:0,phase=i*Math.PI/2-delay;
 const start=k?[153,91]:[158,88];
 const points=[];
 for(let n=0;n<=4;n++){
  const u=n/4, wave=phase-.7*n;
  points.push([start[0]-u*(k?87:97)-6*u*u*Math.cos(wave),start[1]+u*(k?54:44)+u*u*13*Math.sin(wave)+6*u*Math.sin(phase-.85*n)])
 }
 const [x,rawY]=points[4],y=Math.min(rawY,k?150:143), [a,b]=points[2], [c,d]=points[3];
 const endY=Math.min(y+28,k?169:163),rise=(k?7:4)*Math.cos(phase-.9);
 const [sx,sy]=start;
 g.save();g.translate(x,y);
 const l=sx-x,h=sy-y,m=a-x,t=b-y,j=c-x,w=d-y,e=endY-y;
 function ribbon(shape,colors,from,to,edge){
  const p=new Path2D(shape),gr=g.createLinearGradient(...from,...to);
  colors.forEach((v,n)=>gr.addColorStop(n/(colors.length-1),v));
  g.fillStyle=gr;g.fill(p);
  g.save();g.clip();g.lineWidth=.33;
  for(let n=0;n<90;n++){
   const f=(n/90-.5)*42;
   g.strokeStyle=n%3?'#4016080e':'#ffd6aa0f';g.beginPath();g.moveTo(-3,9+f);
   g.bezierCurveTo(j-8,w+f,m+5,t+f*.7,l,h+f*.36);g.stroke()
  }
  if(k){g.fillStyle='#51162555';g.fill(p)}
  g.restore();if(edge){g.strokeStyle=edge;g.lineWidth=.85;g.stroke(p)}
 }
 const geo=String.raw;
 ribbon(geo`M${l} ${h} Q${m} ${t-6} 12 4 L20 ${e-1} Q32 ${e-13} 41 ${e-8} Q62 ${e+rise} ${l} ${h+11} Z`,['#461917','#853420','#411917','#270f0c'],[25,0],[39,e],'#2b110f');
 ribbon(geo`M${l} ${h-1} C${m+16} ${t-4} ${j-7} ${w-4} 3 ${e-1} Q15 ${e-16} 25 ${e-8} C38 ${e+3} ${m+17} ${t+18} ${l} ${h+9} Z`,['#431e1a','#863224','#bc5835','#66251c','#3b1411'],[12,-11],[30,e],'#351410');
 ribbon(geo`M${l} ${h} C${m+9} ${t-6} ${j-8} ${w-4} 6 ${e-9} Q18 ${e-18} 27 ${e-12} Q${m} ${t+13} ${l} ${h} Z`,['#b95336','#592016','#411711'],[8,-3],[13,e]);
 ribbon(geo`M${l} ${h-2} C${m+10} ${t-12} ${j-13} ${w-9} 0 4 Q-2 15 4 ${e} C10 ${w+5} ${m+8} ${t+13} ${l} ${h+5} Z`,['#69251a','#b75334','#cc6944','#893624','#421b14'],[9,-15],[23,15],'#431a14');
 g.lineWidth=.9;g.strokeStyle="#df86608a";g.stroke(new Path2D(geo`M2 9 C${j-12} ${w-6} ${m+6} ${t-9} ${l-4} ${h}`));
 g.restore();return {anchor:start,hem:[x+4,endY],points};
}
function shoulderTop(g,i,k){
 const skin=skins[k],dy=(i%2?6:0)-(k?4:0),[x,y]=project(arms[i][0].shoulder);
 g.save();g.translate(0,dy);
 function patch(shape,cols,from,to,edge='#271717'){
  const grad=g.createLinearGradient(...from,...to);cols.forEach((v,j)=>grad.addColorStop(j/(cols.length-1),v));
  const p=new Path2D(shape);g.fillStyle=grad;g.fill(p);g.strokeStyle=edge;g.lineWidth=1;g.stroke(p)
 }
 function stroke(shape,color,w){g.strokeStyle=color;g.lineWidth=w;g.stroke(new Path2D(shape))}
 if(k){
  // As placas acompanham a rotação do ombro.
  g.save();g.translate(x,y-dy);g.rotate([-.02,.13,.33,.11][i]);
  patch("M-16 0 Q-8 -25 15 -19 L27 -9 L27 0 L21 8 L-14 4Z",["#382227","#763728","#ab523a","#49251a"],[5,-20],[6,-5]);
  const steel=['#271f20','#756253','#bda18a','#ffeed1','#bb9b86','#4c3e3f','#261e1f'];
  for(let j=2;j>=0;j--){
   g.save();g.translate(-j*2,6*j);
   patch('M-18 3 Q-12 -16 3 -15 Q15 -14 22 -1 L17 9 Q0 -3 -18 7 Z',steel,[-17,-10],[18,3]);
   stroke('M-17 5 Q-1 -6 17 7','#dfc7a7',1);g.restore()
  }
  patch('M-18 0 C-12 -18 7 -24 21 -9 L25 2 L19 9 Q4 -6 -18 3Z',steel,[-14,-18],[18,6]);
  stroke('M-16 0 Q3 -10 19 6 L23 1','#f2d1a5',1.3);
  for(const [a,b] of [[18,1],[-11,-5]]){g.fillStyle='#392d23';g.beginPath();g.arc(a,b,1.75,0,7);g.fill();g.fillStyle='#ebc998';g.beginPath();g.arc(a+.2,b-.4,1,0,7);g.fill()}
  g.restore();
 }else{
  const fold=['#431b17','#93422c','#b25537','#733321','#401c16'];
  patch('M115 111 Q123 89 153 89 Q169 91 188 107 L184 119 Q167 119 149 110 Q132 102 115 111Z',fold,[150,88],[145,115]);
  stroke('M118 106 Q137 88 160 101 T186 109','#612318',2);
  stroke('M120 104 Q137 87 160 99 T187 107','#dc7b4c',1.2);
  stroke('M129 103 Q143 99 159 109 T186 115','#b65532',1.3)
 }
 g.save();
 g.clip(new Path2D(k?'M136 92 Q145 81 168 92 L183 101 L172 117 Q163 97 136 92Z':'M123 98 Q134 77 159 77 L201 104 L199 123 L181 120 L185 110 Q150 83 123 98Z'));
 g.drawImage(skin.im,skin.col*320,864,320,288,0,0,320,288);
 g.restore();g.restore();
}
// Pigmento de capa, bolsa e ombreira, mantendo a geometria.
function finish(g,i,k){
 const shift=(i%2?6:0)-(k?4:0);
 const x0=40,y0=75,w=153,h=115;
 const sheet=g.getTransform(),pic=g.getImageData(sheet.e+x0,sheet.f+y0,w,h),p=pic.data;
 const [sx,sy]=project(arms[i][0].shoulder);
 for(let n=0;n<p.length;n+=4){
  if(p[n+3]!==255)continue;
  const x=x0+n/4%w,y=y0+Math.floor(n/4/w),[r,b,c]=[p[n],p[n+1],p[n+2]];
  const red=r>1.78*b&&b<1.85*c&&r>49&&x<186&&y>=85+shift;
  const shoulder=k&&Math.hypot(x-sx,y-sy)<19&&b>r*.68;
  const pocket=!k&&x>=120&&x<=160&&y>=142+shift&&y<=172+shift&&!red;
  if(!red&&!shoulder&&!pocket)continue;
  let u=x-sx,v=y-sy;
  if(red){
   const [tx,ty]=cape[k][i].hem;
   u=(x-150)*90/(150-tx);v=y-shift-95+(ty-95)*u/90;
  }
  if(pocket){u=x-130;v=y-shift-145}
  const fleck=noise(u*.72,v*.87)*13+noise(.27*u+.14*v,v*.54)*16+noise(.18*u,.12*v)*19;
  const light=red?-10+4*Math.sin(.63*v+.055*u):shoulder?3:0;
  const bevel=pocket&&!k&&v>4&&v<23?6*Math.sin(.4*v-.12*u):0;
  const gain=(fleck*.87+light+bevel)*Math.min(1,r/100);
  for(let j=0;j<3;j++)p[n+j]+=gain*(red?[1,.73,.55][j]:1);
 }
 g.putImageData(pic,sheet.e+x0,sheet.f+y0);
}
function draw(g,i,k,armed,guide=false,skip=0){
 const skin=skins[k],layers=skin.layers[i],pair=arms[i];
 g.save();g.imageSmoothingQuality="high";g.drawImage(skin.capes[i],0,0,320,288);g.restore();g.drawImage(skin.legs[i],0,0);
 if(skip!==-1)g.drawImage(layers[1],0,0);
 torso(g,i,k);
 if(armed){
  const [x,y]=project(pair[0].palm);
  g.save();g.translate(x,y);g.rotate(pair[0].angle*rad);
  const s=9.8*236/21/256;g.scale(s,s);g.drawImage(sword,-41.2,-80.275,256,160);g.restore();
 }
 if(skip!==1)g.drawImage(layers[0],0,0);shoulderTop(g,i,k);
 finish(g,i,k);
 if(guide)for(const a of pair){
  g.strokeStyle=a.s===1?'#62dfbf':'#ffc379';g.fillStyle=g.strokeStyle;g.lineWidth=2;
  const points=[a.shoulder,a.elbow,a.palm].map(p=>project(p).slice(0,2));
  g.beginPath();for(const p of points)g.lineTo(...p);g.stroke();
  for(const p of points){g.beginPath();g.arc(...p,3,0,7);g.fill()}
 }
}
const cape=[[],[]];let sword;
function sameOutline(a,b){assert.equal(a.length,b.length);for(let j=3;j<a.length;j+=4)assert.equal(a[j],b[j])}
async function main(){
 save("movimento.json",JSON.stringify(poses,null,2));save("bracos.json",JSON.stringify(arms,null,2));check();sword=await loadImage(read('assets/short-sword.png'));
 for(const [k,skin] of skins.entries()){
  skin.capes=poses.map((_,i)=>{const c=createCanvas(960,864),ctx=c.getContext("2d");ctx.scale(3,3);ctx.translate(0,(i%2?6:0)-(k?4:0));cape[k][i]=mantle(ctx,i,k);return c});
  skin.im=await loadImage(read('assets/characters/'+skin.sheet+'.webp'));
  skin.layers=await Promise.all(arms.map(pair=>Promise.all(pair.map(a=>renderLegs([],k,a)))));skin.legs=await Promise.all(poses.map(p=>renderLegs(p,k)));
 }
 const art=createCanvas(1280,576),ctx=art.getContext('2d');
 for(const [i,skin] of skins.entries())ctx.drawImage(skin.im,320,864,1280,288,0,288*i,1280,288);
 save('pintura.png',art.toBuffer('image/png'));
 const old=fs.readFileSync(local('../humano-rig-diagonal-02/gerar.cjs'),'utf8');
 const refArms=new Function('require','__dirname','module',old.slice(0,old.indexOf('const skins='))+';return {renderLegs,arms}')(require,__dirname,module);
 const same=[];
 for(const [k,skin] of skins.entries())for(let i=0;i<4;i++)for(let j=0;j<2;j++){
  const reference=await refArms.renderLegs([],k,refArms.arms[i][j]);
  const rgba=im=>{const ctx=createCanvas(320,288).getContext('2d');ctx.drawImage(im,0,0);return Buffer.from(ctx.getImageData(0,0,320,288).data)};
  const bytes=rgba(skin.layers[i][j]);sameOutline(bytes,rgba(reference));same.push(hash(bytes))
 }
 save('camadas-bracos.json',JSON.stringify(same,null,2));
 const visibility=[];assert.deepEqual(arms,require("../humano-rig-diagonal-02/bracos.json"));
 for(const [i,pair] of arms.entries())for(const [k,skin] of skins.entries())for(const armed of [false,true]){
  for(const arm of pair){
   const [x,y]=project(arm.palm).map(Math.round);
   function sample(skip){const g=createCanvas(320,288).getContext('2d');draw(g,i,k,armed,false,skip);return g.getImageData(x-8,y-8,17,17).data}
   const actual=sample(0),without=sample(arm.s);
   let visible=0;
   for(let j=0;j<actual.length;j+=4)if(actual[j+3]>200&&Math.abs(actual[j]-without[j])+Math.abs(actual[j+1]-without[j+1])+Math.abs(actual[j+2]-without[j+2])+Math.abs(actual[j+3]-without[j+3])>20)visible++;
   visibility.push({i,k,armed,side:arm.s,visible});assert(visible>180,JSON.stringify(visibility.at(-1)));
  }
 }
 save("capa.json",JSON.stringify(cape,null,2));save('visibilidade.json',JSON.stringify(visibility,null,2));
 const approved=fs.readFileSync(local('../humano-rig-diagonal-01/gerar.cjs'),'utf8');
 const reference=new Function('require','__dirname','module',approved.slice(0,approved.indexOf('// Recortes'))+';return {renderLegs,poses}')(require,__dirname,module);
 assert.deepEqual(reference.poses,poses);
 const results=[];
 for(const [k,skin] of skins.entries())for(let i=0;i<4;i++){
  const original=await reference.renderLegs(reference.poses[i],k);
  function pixels(image){const c=createCanvas(320,288),g=c.getContext('2d');g.drawImage(image,0,0);return Buffer.from(g.getImageData(0,0,320,288).data)}
  const bytes=pixels(skin.legs[i]);sameOutline(bytes,pixels(original));results.push(hash(bytes));
 }
 save('pernas.json',JSON.stringify(results,null,2));
 for(const [name,armed,guide] of [['figuras',false,false],['armados',true,false],['guia',false,true]]){
  const c=createCanvas(1280,576),g=c.getContext('2d');
  for(let k=0;k<2;k++)for(let i=0;i<4;i++){g.save();g.translate(320*i,288*k);draw(g,i,k,armed,guide);g.restore()}
  save(name+'.png',c.toBuffer('image/png'));
  g.globalCompositeOperation='destination-over';g.fillStyle='#152831';g.fillRect(0,0,1280,576);save(name+'-fundo.png',c.toBuffer('image/png'));
 }
 check();
}
main().catch(e=>{console.error(e);process.exitCode=1});
