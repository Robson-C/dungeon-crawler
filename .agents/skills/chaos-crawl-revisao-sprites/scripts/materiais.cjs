"use strict";
// Janelas internas marcadas à mão no atlas original, em ordem de reprodução.
function measure(sheet,regions){
  const {width,data}=sheet,scale=width/(320*8);
  const round=v=>Math.round(v*10)/10;
  const span=v=>round(Math.max(...v)-Math.min(...v));
  const report={};
  for(const [name,rects] of Object.entries(regions)){
    const samples=rects.map(([x,y,w,h],i)=>{
      let n=0, rgb=[0,0,0], squares=0;
      for(let v=Math.round(y*scale);v<Math.round((y+h)*scale);v++)
        for(let u=Math.round((320*i+x)*scale);u<Math.round((320*i+x+w)*scale);u++){
          const j=4*(v*width+u);
          if(data[j+3]<220)continue;
          for(let c=0;c<3;c++)rgb[c]+=data[j+c];
          squares+=(.2126*data[j]+.7152*data[j+1]+.0722*data[j+2])**2;
          n++;
        }
      if(!n)throw Error("Sem amostra de "+name+" em "+i);
      const [r,g,b]=rgb.map(v=>v/n);
      const l=.2126*r+.7152*g+.0722*b;
      return {rgb:[r,g,b].map(round),light:round(l),contrast:round(Math.sqrt(Math.max(0,squares/n-l*l))),rg:round(r-g),gb:round(g-b)};
    });
    const light=span(samples.map(s=>s.light)),chroma=Math.max(...["rg","gb"].map(k=>span(samples.map(s=>s[k]))));
    const jumps=samples.map((s,i)=>round(s.light-samples.at(i-1).light));
    report[name]={light,chroma,jumps,review:light>4||chroma>4,samples};
  }
  return report;
}
module.exports={measure};
