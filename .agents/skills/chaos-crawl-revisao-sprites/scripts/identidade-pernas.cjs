"use strict";
// A identificação vem do desenho ou das camadas renderizadas. Não usar phase,
// support ou marcos previstos como fonte da identificação independente.
const valid=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite);
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function inspect(report,evidence){
  const issues=[],missing=[];
  if(!report.views||!report.hash||report.hash!==evidence?.sha256||
    !["leitura-cega","camadas"].includes(evidence?.method))
    return {status:"inconclusivo",issues,missing:["evidência independente da folha"]};
  for(const [dir,view] of Object.entries(report.views)){
    const frames=view.rows.map(({pose,marks})=>{
      const obs=evidence.poses[pose], result={pose,obs};
      if(!obs?.source){missing.push(dir+" "+pose+" sem identificação");return result}
      for(const side of ["near","far"]){
        const other=side==="near"?"far":"near",leg=obs[side];
        if(!valid(leg?.knee)||!valid(leg?.boot)){missing.push(dir+" "+pose+" "+side);continue}
        for(const [key,value,opp] of [[side,leg.boot,other],["knee"+(side==="near"?"Near":"Far"),leg.knee,side==="near"?"kneeFar":"kneeNear"]]){
          if(!valid(marks[key])){missing.push(dir+" "+pose+" "+key);continue}
          const d=distance(value,marks[key]);
          if(valid(marks[opp])&&distance(value,marks[opp])+6<d)
            issues.push({dir,pose,key,code:"identidade",source:obs.source});
          else if(d>18)issues.push({dir,pose,key,code:"fora-da-peca"});
        }
      }
      return result;
    });
    // Partir do contato observado, procurando ANTES o avanço do mesmo
    // joelho e da bota. O centro do pé de apoio recua naturalmente no atlas.
    for(const side of ["near","far"]){
      let landings=0;
      for(const [i,{obs,pose}] of frames.entries()){
        const previous=frames.at(i-1),leg=obs?.[side],last=previous.obs?.[side];
        if(leg?.loaded!==true||last?.loaded!==false)continue;
        landings++;
        const arc=[3,2,1].map(n=>frames.at(i-n).obs);
        if(!arc.every(o=>valid(o?.[side]?.boot)&&valid(o?.[side]?.knee)&&valid(o.hip))||!valid(leg.boot)||!valid(obs.hip)){
          missing.push(dir+" "+pose+" recuperação "+side);continue;
        }
        const ahead=arc.some(o=>o[side].knee[0]>o.hip[0]+12&&o[side].boot[0]>o.hip[0]+10&&o[side].loaded===false);
        if(!ahead||leg.boot[0]<obs.hip[0]-10)
          issues.push({dir,pose,from:previous.pose,side,code:"sem-avanco"});
      }
      if(!landings)missing.push(dir+" aterrissagem "+side);
      if(landings>1)issues.push({dir,side,code:"apoio-repetido"});
    }
  }
  return {status:issues.length?"rever":missing.length?"inconclusivo":"sem alerta",issues,missing};
}
module.exports={inspect};
