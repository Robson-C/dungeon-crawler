'use strict';
// Luz e desgaste em coordenadas do próprio segmento para acompanhar a rotação.
function seed(x,y){
 let a=Math.imul(x,1597334677)^Math.imul(y,3812015801);
 a=Math.imul(a^(a>>>16),2246822507);return ((a^(a>>>13))>>>0)/4294967296-.5
}
function noise(x,y){
 const i=Math.floor(x),j=Math.floor(y);let a=x-i,b=y-j;
 a*=a*(3-2*a);b*=b*(3-2*b);
 return (1-b)*((1-a)*seed(i,j)+a*seed(i+1,j))+b*((1-a)*seed(i,j+1)+a*seed(i+1,j+1))
}
const bell=v=>Math.exp(-v*v);
function paint(mat,U,V,R,nx,ny,nz,l,w){
 const u=U*l,v=V*w,r=R*w;
 const stroke=noise(.66*u+.29*v,.3*v+.13*r),patch=noise(.21*u,.19*v-.08*r),grain=noise(2*u,2*v+r);
 const patina=stroke*.13+patch*.14+grain*.15;
 const key=.43*nx-.65*ny+.63*nz;
 let light=.34+.47*key+patina;
 const fold=u+.23*v+2*Math.sin(.18*v+.12*r)+patch;
 if(mat==='steel'){
  const rough=.11*patch+.034*stroke;
  const reflection=.51*nx-.42*ny+.75*nz+rough;
  light=.32+.43*key+.42*Math.pow(Math.max(0,reflection),17)+.064*Math.sin(9*ny+3*nx+rough*12)+patina*.51;
  light+=.13*bell((ny-.48)*12)+.11*bell((nx+.71)*14);
  if(l>=10&&w>10){
   const edge=(Math.abs(U)-.47)*30;
   light+=.14*bell(edge)-.17*bell(edge-2);
   const rivet=Math.hypot((U-.1)*l,(V-.76)*w);
   light+=.44*bell(rivet/.86)-.32*bell((rivet-1.32)*2.7);
   light+=.16*bell((u+v*.32-2)*4)*bell(v*.23);
  }
 }else if(mat==='cloth'||mat==='mail'||mat==='green'){
  const wave=fold*(mat==='green'?.92:.71)+.3*Math.sin(v);
  light+=.055*Math.sin(wave)+.032*Math.sin(1.9*wave+.6)+.035*Math.sin(.47*(u-v)+patch);
  light-=.08*bell((Math.sin(wave)-.85)*6)*bell(v*.08);
  if(mat==='mail')light+=.047*Math.sin(3*v)*Math.cos(2*u);
 }else if(mat==='leather'||mat==='rim'){
  light+=.043*Math.sin(.86*fold)+.04*Math.sin(1.64*fold+.2*r)+.035*patch;
  if(l>11&&w>10){
   const seam=(V-.68)*w+.28*stroke;
   light-=.24*bell(seam*1.4);
   light+=.32*bell((seam-.55)*2.5)*Math.max(0,Math.cos(u*1.8));
   light+=.14*bell((Math.abs(U)-.67)*20);
  }else light+=.18*bell((U+.14)*6)-.12*bell((U-.36)*7);
 }else if(mat==='skin')light=.35+.5*key+patina*.46;
 return light*Math.min(1,nz*2.6+.22);
}
function shadows(z,rgba,W,S){
 for(let i=0;i<z.length;i++){
  if(z[i]===-999)continue;
  let shade=0;
  for(const dir of [-W+1,-W-1,1,-1,W]){
   for(const distance of [1,3,6]){
    const delta=z[i+dir*S*distance]-z[i];
    if(delta>distance*1.6)shade+=Math.min(1,(delta-distance)/7)*(dir<-1?.085:.036)*(1-distance*.09)
   }
  }
  for(let c=0;c<3;c++)rgba[4*i+c]*=Math.max(.54,1-shade)
 }
}
module.exports={paint,shadows,noise};
