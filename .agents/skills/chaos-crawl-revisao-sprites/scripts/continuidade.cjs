"use strict";
// Atlas horizontal, 8 células de 320 × 288. Medir amostras equivalentes
// marcadas pelo revisor, não adivinhar a peça pelo nome ou pela posição.
const round=x=>Math.round(10*x)/10;
function patch(sheet,i,p){
  if(!p)return null;
  const [x,y,r=3]=p;
  if(![x,y,r].every(Number.isInteger)||r<1||x-r<0||x+r>=320||y-r<0||y+r>=288||
    sheet.width!==2560||sheet.height!==288)throw Error("Amostra fora da célula "+i);
  const rgb=[0,0,0];
  let n=0;
  for(let v=y-r;v<=y+r;v++)for(let u=x-r;u<=x+r;u++){
    const k=4*(sheet.width*v+320*i+u);
    if(sheet.data[k+3]<220)continue;
    for(let c=0;c<3;c++)rgb[c]+=sheet.data[k+c];
    n++;
  }
  if(n<(2*r+1)**2*.75)return null;
  return rgb.map(a=>round(a/n));
}
function compare(a,b){
  if(!a||!b)return {status:"inconclusivo"};
  const [r,g,bl]=a.map((v,k)=>b[k]-v);
  const light=round(.2126*r+.7152*g+.0722*bl),chroma=round(Math.max(Math.abs(r-g),Math.abs(g-bl)));
  return {light,chroma,status:Math.abs(light)>22||chroma>16?"rever":"sem alerta"};
}
function travel(feet){
  return feet.map((p,i)=>Object.fromEntries(["near","far"].map(k=>{
    const a=feet.at(i-1)?.[k],b=p?.[k];
    return [k,a&&b?round(Math.hypot(a[0]-b[0],a[1]-b[1])):null];
  })));
}
// Faixa manual de perfil em poses equivalentes. Nunca reescalar os recortes
// separadamente. Capacete, capuz e cabelo também influenciam a silhueta.
function profile(sheet,i,box){
  if(!box)return null;
  const [x0,y0,x1,y1]=box;
  if(sheet.width!==2560||sheet.height!==288||![i,...box].every(Number.isInteger)||
    i<0||i>=8||x0<0||x1>320||y0<0||y1>288||x0>=x1||y0>=y1)throw Error("Perfil fora da célula");
  let min=x1,max=x0-1;
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)
    if(sheet.data[4*(sheet.width*y+i*320+x)+3]>150){min=Math.min(min,x);max=Math.max(max,x)}
  if(min>max||min===x0||max===x1-1)return null;
  return max-min+1;
}
module.exports={patch,compare,travel,profile};
