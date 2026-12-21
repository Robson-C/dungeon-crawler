"use strict";
// Silhueta sem espada na tela de revisão, antes de qualquer comparação de cor.
const round=n=>Math.round(n*10)/10;
const extent=values=>Math.max(...values)-Math.min(...values);
function palette({width,height,data},pose){
  // Faixas proporcionais à figura. Apenas amostras opacas para evitar o fundo.
  return [[0,.235],[.24,.34],[.34,.54],[.71,1]].map(([lo,hi])=>{
    const sums=[0,0,0];
    let n=0;
    for(let y=pose.top+Math.floor(lo*pose.height);y<Math.min(height,pose.top+Math.ceil(hi*pose.height));y++)
      for(let i=y*width*4;i<(y+1)*width*4;i+=4){
        if(data[i+3]<180)continue;
        for(let k=0;k<3;k++)sums[k]+=data[i+k];
        n++;
      }
    if(n<16)return null;
    const [r,g,b]=sums.map(v=>v/n);
    return {luma:round(.2126*r+.7152*g+.0722*b),rg:round(r-g),gb:round(g-b)};
  });
}
function legChange(a,b,top){
  let xor=0,union=0;
  for(let i=4*a.width*top+3;i<a.data.length;i+=4){
    const x=a.data[i]>=128,y=b.data[i]>=128;
    if(x||y)union++;
    if(x!==y)xor++;
  }
  return union?round(xor*100/union):null;
}
// O revisor marca a mão livre e o quadril no atlas original. Não inferir anatomia de alfa.
function freeArm(points){
  if(points.length!==8||points.some(p=>!p||p.length!==4||!p.every(Number.isFinite)))
    return {review:true,reason:"trajetória incompleta ou mão encoberta"};
  const dx=points.map(([x,,hip])=>x-hip);
  const dy=points.map(([,y,,hip])=>y-hip);
  const still=extent(dx)<20&&extent(dy)<20;
  const reach=[],jumps=[];
  for(let i=0;i<8;i++){
    if(Math.abs(dx[i])>62)reach.push(i);
    if(Math.hypot(dx[i]-dx.at(i-1),dy[i]-dy.at(i-1))>26)jumps.push(i);
  }
  return {x:extent(dx),y:extent(dy),dx,still,reach,jumps,review:still||!!(reach.length+jumps.length)};
}
// Os pontos da bota são centrais. Traçar o contorno e a dobra do punho à vista.
function anatomy({freeArm:points,feet}){
  const arm=freeArm(points||[]);
  const passages=[],wrists=[];
  for(let i=0;i<8;i++){
    if(!arm.dx || Math.abs(arm.dx[i])<38 || arm.reach.includes(i))wrists.push(i);
    const b=feet?.[i];
    if(!b||Math.abs(b.near[0]-b.far[0])<50)passages.push(i);
  }
  return {arm,wrists,passages};
}
function lateral(frames,poses,read,rotation,warn){
  if(!poses.every(Boolean))return null;
  const imgs=frames.map(f=>read(f.index));
  const bands=imgs.map((im,i)=>palette(im,poses[i]));
  const cut=Math.round(poses.reduce((s,p)=>s+p.bottom-p.height*.30,0)/poses.length);
  const legs=imgs.map((im,i)=>legChange(imgs.at(i-1),im,cut));
  for(const [i,values] of bands.entries()){
    const prev=bands.at(i-1);
    const changes=values.flatMap((v,k)=>v&&prev[k]?[{light:v.luma-prev[k].luma,
      color:Math.hypot(v.rg-prev[k].rg,v.gb-prev[k].gb)}]:[]);
    if([1,-1].some(sign=>changes.filter(c=>sign*c.light>=6).length>=3))
      warn(i,"iluminação muda em várias faixas");
    if(changes.filter(c=>c.color>9).length>=2)warn(i,"mudança de cor entre poses");
    const a=legs.at(i-1),b=legs[i];
    if(a!==null&&b!==null&&Math.max(a,b)>=80&&Math.abs(a-b)>30)
      warn(i,"ritmo desigual nas duas passagens adjacentes");
  }
  if(rotation===0)warn(0,"ângulo constante · conferir balanço e braço livre");
  return {legs,bands,freeHand:"marcar em relação ao quadril e conferir o braço sem espada"};
}
// Pares opostos em células 320 × 288, anotados a partir das pernas reais.
// A projeção em duas dimensões permite conferir também as fases de passagem.
function alternancia(feet){
  const vectors=Array.from({length:8},(_,i)=>{
    const f=feet?.[i];
    if(![f?.near,f?.far].every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)))return null;
    return f.near.map((x,j)=>x-f.far[j]);
  });
  return vectors.slice(0,4).map((a,i)=>{
    const b=vectors[i+4],pair=[i,i+4];
    if(!a||!b||Math.min(Math.hypot(...a),Math.hypot(...b))<16)return {pair,status:"inconclusivo"};
    const cos=(a[0]*b[0]+a[1]*b[1])/(Math.hypot(...a)*Math.hypot(...b));
    return {pair,status:cos<-.5?"alterna":"rever apoio"};
  });
}
module.exports={lateral,freeArm,anatomy,alternancia};
