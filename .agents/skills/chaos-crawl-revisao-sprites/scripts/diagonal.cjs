"use strict";
// Indicadores para inspeção. A cor do topo não identifica o personagem.
function tint({data,width},pose){
  let n=0,sum=0;
  for(let y=pose.top;y<pose.top+pose.height*.16;y++)for(let x=0;x<width;x++){
    const j=4*(y*width+x);
    if(data[j+3]<220)continue;
    n++;
    sum+=data[j]-data[j+2];
  }
  return n?Math.round(10*sum/n)/10:null;
}
function inspect(samples,warn){
  for(const [i,s] of samples.entries()){
    const prev=samples.at(i-1);
    if(s.tint!=null&&prev.tint!=null&&Math.abs(s.tint-prev.tint)>=10)
      warn(i,"tom da cabeça muda · conferir identidade");
    if(s.passing&&s.lead>.10)warn(i,"apoio adiantado · conferir aterrissagem");
    if(s.hem!=null&&prev.hem!=null&&Math.abs(s.hem-prev.hem)>.08)
      warn(i,"salto da barra da capa");
  }
}
// Cor da capa do Aventureiro humano, na metade posterior da vista de costas.
function hem({data,width},p,sign){
  const rows=[];
  for(let y=Math.floor(p.top+.21*p.height);y<p.top+.77*p.height;y++)for(let x=0;x<width;x++){
    const j=4*(y*width+x),red=data[j];
    if((p.headX-x)*sign<.17*p.height||data[j+3]<180)continue;
    if(red>65&&data[j+1]<.585*red&&red-data[j+2]>45)rows.push(y);
  }
  return rows.length<40?null:(rows[Math.floor(rows.length*.94)]-p.top)/p.height;
}
function diagonal(id,dir,frames,poses,readBare,warn){
  const sign=dir==="SE"||dir==="NE"?1:-1;
  const samples=frames.map((f,i)=>{
    const p=poses[i];
    const passing=id==="human-adventurer"&&["3:2","3:4"].includes(f.pose);
    const lead=p?.footX==null||p.headX==null?null:sign*(p.footX-p.headX)/p.height;
    const image=p&&readBare(f.index);
    const cape=id==="human-adventurer"&&dir.startsWith("N")&&p;
    return {pose:f.pose,passing,lead,tint:p?tint(image,p):null,hem:cape?hem(image,p,sign):null};
  });
  inspect(samples,warn);
  return samples;
}
module.exports={diagonal,inspect};
