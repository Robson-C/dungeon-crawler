"use strict";
// Triagem pela silhueta sem arma. Não identifica ossos nem atribui o pé esquerdo.
const round=x=>Math.round(x*10)/10;
const gap=(a,b)=>round(Math.hypot(a.grip[0]-b.grip[0],a.grip[1]-b.grip[1]));
const angle=(a,b)=>Math.abs((a.angle-b.angle+540)%360-180);

function measure({data,width,height}){
  let top=height,bottom=-1,edge=false;
  const counts=new Uint32Array(height),sums=new Float64Array(height);
  for(let i=3;i<data.length;i+=4){
    if(data[i]<96)continue;
    const p=i>>2,x=p%width,y=Math.floor(p/width);
    if(!x||x===width-1||!y||y===height-1)edge=true;
    counts[y]++;sums[y]+=x;
    top=Math.min(y,top);bottom=Math.max(y,bottom);
  }
  if(bottom<=top)return null;
  const h=bottom-top+1;
  const center=(a,b)=>{
    let n=0,s=0;
    for(let y=top+Math.floor(h*a);y<top+Math.ceil(h*b);y++){
      n+=counts[y];s+=sums[y];
    }
    return n?round(s/n):null;
  };
  return {top,bottom,height:h,edge,headX:center(0,.18),bodyX:center(.29,.52),footX:center(.955,1)};
}

function unilateral(poses){
  if(poses.length!==4||poses.some(p=>p?.headX==null||p.footX==null))return false;
  const offsets=poses.map(p=>(p.footX-p.headX)/p.height);
  return offsets.every(x=>x<-.02)||offsets.every(x=>x>.02);
}

function analyze(data,readBare){
  const directions={},warnings=[],links=[];
  for(const [dir,seq] of Object.entries(data.sequences)){
    const frames=seq.corrida.map(([i])=>data.frames[i]);
    const poses=frames.map(f=>measure(readBare(f.index)));
    const warn=(at,reason)=>warnings.push({dir,at,reason});
    const grips=frames.map((f,i)=>gap(f,frames.at(i-1)));
    const spread=Math.max(...frames.flatMap(f=>frames.map(g=>gap(f,g))));
    const rotation=Math.max(...frames.flatMap(f=>frames.map(g=>angle(f,g))));
    const report=directions[dir]={poses,grips,spread,rotation,opposite:[]};
    if(["SE","SO","NE","NO"].includes(dir))report.diagonal=require("./diagonal.cjs").diagonal(data.id,dir,frames,poses,readBare,warn);
    if(dir==="N"&&unilateral(poses))warn(0,"base unilateral no ciclo de costas · verificar alternância");
    report.stride=require("./passadas.cjs").strideOrder(data,dir,frames);
    if(report.stride.status==="invertida")warn(0,"ordem da passada invertida");
    if(report.stride.status==="irregular")warn(0,"ordem da passada irregular");
    if(dir==="L"||dir==="O")report.side=require("./lateral.cjs").lateral(frames,poses,readBare,rotation,warn);
    if(spread<16 && rotation<=5)warn(0,"pouca variação da mão e do ângulo no ciclo");
    const half=frames.length/2;
    for(const [i,f] of frames.entries()){
      const p=poses[i],q=poses.at(i-1);
      if(!p){warn(i,"silhueta não mensurável");continue;}
      if(p.edge)warn(i,"silhueta toca a borda");
      if(q){
        const size=(p.height+q.height)/2;
        if(Math.abs(p.height-q.height)>.12*size)warn(i,"conferir escala ou agachamento");
        for(const [k,label] of [["headX","cabeça"],["bodyX","tronco"]]){
          if(p[k]!=null&&q[k]!=null&&Math.abs(p[k]-q[k])>.085*size)
            warn(i,"deslocamento lateral de "+label);
        }
      }
      if(i>=half || p.footX==null || poses[i+half]?.footX==null)continue;
      const b=poses[i+half];
      const dx=round(Math.abs(p.footX-b.footX));
      report.opposite.push({pair:[f.pose,frames[i+half].pose],dx,relative:dx/((p.height+b.height)/2)});
    }
    // Em perfil as botas se projetam sobre a mesma linha mesmo com pernas alternadas.
    if(dir!=="L"&&dir!=="O"&&report.opposite.length===half &&
       report.opposite.every(pair=>pair.relative<.15)){
      warn(half+1,"apoios semelhantes nas duas metades · conferir pernas");
    }
    const intro=data.frames[seq.ataque[1][0]],end=data.frames[seq.ataque.at(-1)[0]];
    for(const f of [data.frames[seq.ataque[0][0]],...frames]){
      const link=(a,b)=>({from:a.pose,to:b.pose,delta:gap(a,b),turn:angle(a,b),
        layer:a.behind!==b.behind,visibility:round(Math.abs(a.visible-b.visible))});
      const start=link(f,intro);
      links.push({dir,start,return:link(end,f)});
      const at=frames.indexOf(f);
      if(at>=0&&start.layer&&(start.delta>=60||start.turn>=45))
        warn(at,"camada e salto ao iniciar ataque em "+start.from+" → "+start.to);
    }
  }
  return {version:2,directions,warnings,links};
}

function inspect(data,dir,kind,seq){
  const items=seq.map(([i])=>data.frames[i]);
  for(let i=0;i<items.length;i++){
    const prev=items.at(i-1),cur=items[i], flags=[];
    const delta=gap(cur,prev);
    const turn=angle(cur,prev);
    const cross=(cur.grip[0]-160)*(prev.grip[0]-160)<0;
    const running=kind==="corrida";
    if(running&&prev.behind!==cur.behind)flags.push("troca de camada na corrida");
    // O arco do golpe atravessa o tronco por desenho. Priorize a preparação
    // e a corrida, sem marcar toda passagem pelo centro como suspeita.
    if((running||i===1)&&cross&&Math.abs(cur.grip[0]-prev.grip[0])>=60)flags.push("cruza o tronco");
    if(running && delta>=70)flags.push("salto do encaixe");
    if(running && turn>=60)flags.push("giro brusco");
    if(running && dir==="N" && delta>=35 && turn>=22)flags.push("salto combinado de posição e ângulo");
    if(cur.visible<25 || (running && Math.abs(cur.visible-prev.visible)>=40))flags.push("oclusão");
    if(!cur.contact)flags.push("sem contato aparente");
    if(running && (Math.abs(cur.foot-prev.foot)>16 || Math.abs(cur.top-prev.top)>18))flags.push("altura/apoio");
    if(flags.length)data.alerts.push({dir,kind,from:prev.pose,to:cur.pose,at:i,delta,turn,flags});
  }
}

function appendWarnings(data){
  data.alerts=[];
  const grip=require("./pegada.cjs").southGrip(data);
  if(grip){
    data.motion.southGrip=grip;
    for(const [at,mark] of grip.entries()){
      const flag=reason=>{
        if(!data.motion.warnings.some(w=>w.dir==="S"&&w.at===at&&w.reason===reason))
          data.motion.warnings.push({dir:"S",at,reason});
      };
      if(mark.offCenter)flag("cabo fora do centro marcado da mão");
      if(mark.longArc)flag("salto da ponta da espada");
    }
  }
  const arm=data.anatomy?.arm;
  if(arm?.review){
    for(const dir of ["L","O"]){
      const mark=(at,reason)=>{
        const list=data.motion.warnings;
        if(!list.some(w=>w.dir===dir&&w.at===at&&w.reason===reason))list.push({dir,at,reason});
      };
      if(arm.reason||arm.still)mark(0,arm.reason||"braço livre quase imóvel");
      for(const i of arm.reach||[])mark(i,"braço livre muito afastado do quadril");
      for(const i of arm.jumps||[])mark(i,"salto do braço livre");
    }
  }
  for(const [dir,cycles] of Object.entries(data.sequences)){
    for(const [kind,seq] of Object.entries(cycles))inspect(data,dir,kind,seq);
  }
  for(const {dir,at,reason} of data.motion.warnings){
    const seq=data.sequences[dir].corrida;
    let item=data.alerts.find(a=>a.dir===dir&&a.kind==="corrida"&&a.at===at);
    if(!item){
      const a=data.frames[seq.at(at-1)[0]], b=data.frames[seq[at][0]];
      item={dir,kind:"corrida",from:a.pose,to:b.pose,at,delta:gap(a,b),turn:angle(a,b),flags:[]};
      data.alerts.push(item);
    }
    if(!item.flags.includes(reason))item.flags.push(reason);
  }
}
module.exports={analyze,appendWarnings,measure,unilateral};
