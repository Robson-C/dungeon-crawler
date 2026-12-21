"use strict";
// Coordenadas na célula original, antes do espelho. A ordem vem do renderer.
const assert = require("node:assert/strict");
const library = require("../references/marcos-laterais.json");
const scale = 21/236;
const round = n => Math.round(n*100)/100;
const feet = ["near","far"];
const jointNames={hip:"quadril",shoulder:"ombro",elbow:"cotovelo",hand:"punho armado",
  free:"mão livre",kneeNear:"joelho próximo",kneeFar:"joelho distante",near:"bota próxima",far:"bota distante"};
const joints=Object.keys(jointNames);
const sides = {near:"próxima",far:"distante"};
const point = p => Array.isArray(p) && p.length===2 && p.every(Number.isFinite);
const phases = ["alcance","apoio","passagem","impulso","alcance","apoio","passagem","impulso"];
// Triagem para 8 poses. Tolerâncias relativas ao avanço do herói por quadro.
function analyze(frames, speed){
  assert(frames.length===8 && speed>0 && Number.isFinite(speed));
  const rows = frames.map(({pose,ms,marks})=>{
    assert(ms>0 && Number.isFinite(ms));
    return {pose,ms,advance:ms*speed/1000,marks:marks||{},flags:[],missing:[],dx:{},travel:{},drift:{}};
  });
  const issue=(r,code,detail)=>r.flags.push({code,detail});
  const visited=new Set();
  for(const [i,r] of rows.entries()){
    const prev=rows.at(i-1), a=prev.marks,b=r.marks;
    if(visited.has(r.pose))issue(r,"repeticao","Célula repetida no ciclo");
    visited.add(r.pose);
    r.from=prev.pose;
    r.missing=joints.filter(k=>!point(b[k]));
    if(!Number.isInteger(b.phase)||b.phase<0||b.phase>7)r.missing.push("phase");
    else {
      r.phase=phases[b.phase];
      if(Number.isInteger(a.phase)&&(a.phase+1)%8!==b.phase)
        issue(r,"ordem","A sequência diverge das fases observadas");
    }
    if(!["near","far","flight","reach"].includes(b.support))r.missing.push("support");
    else if(b.support==="reach")r.missing.push("voo ou contato");
    else if(feet.includes(b.support)&&!point(b.sole))r.missing.push("sole");
    for(const key of joints){
      if(!point(a[key])||!point(b[key]))continue;
      const dx=b[key][0]-a[key][0],dy=b[key][1]-a[key][1];
      r.dx[key]=round(dx);
      r.travel[key]=round(Math.hypot(dx,dy)*scale);
      if(!feet.includes(key)&&r.travel[key]>prev.advance*1.35)
        issue(r,"articulacao","Deslocamento brusco · "+jointNames[key]);
    }
    for(const foot of feet){
      if(!point(a[foot])||!point(b[foot]))continue;
      const label="Bota "+sides[foot], dx=r.dx[foot]*scale;
      if(r.travel[foot]>prev.advance*1.75)
        issue(r,"recuperacao",label+" percorre quase dois passos de quadro ou mais");
      // Distância da bota na troca de apoio. Não pressupõe sola plantada.
      if(b.support===foot && a.support!==foot && dx < -1.25*prev.advance)
        issue(r,"aterrissagem",label+" recua "+Math.abs(r.dx[foot])+" px ao receber peso");
      if(a.support===foot && b.support===foot){
        if(dx>prev.advance*.1)issue(r,"sentido",label+" avança em pleno apoio");
        if(point(a.sole)&&point(b.sole)){
          const drift=prev.advance+(b.sole[0]-a.sole[0])*scale;
          r.drift[foot]=round(drift);
          if(Math.abs(drift)>prev.advance*.32)
            issue(r,"deslizamento",label+" desloca o apoio em "+round(drift)+" un.");
        }
      }
    }
    if(["flight","reach"].includes(a.support)&&feet.includes(b.support)&&point(a.hip)&&point(b.hip)&&b.hip[1]<a.hip[1]-4)
      issue(r,"peso","Quadril sobe ao receber peso");
    if(point(a.hip)&&point(b.hip))r.hipY=round(b.hip[1]-a.hip[1]);
    if(point(b.near)&&point(b.far)&&feet.includes(b.support)){
      const other=b.support==="near"?"far":"near";
      if(b[b.support][1]+12<b[other][1])issue(r,"apoio","Bota marcada como apoio acima da outra");
    }
    if(joints.every(k=>point(a[k])&&point(b[k])&&r.travel[k]===0))
      issue(r,"imovel","Marcos repetidos entre duas fases");
  }
  for(const k of feet){
    // No atlas voltado para a direita, a bota recua embaixo e avança no ar.
    // A integral do contorno não depende do primeiro quadro nem da fase anotada.
    if(rows.every(r=>point(r.marks[k]))){
      let area=0,perimeter=0;
      for(const [i,r] of rows.entries()){
        const [x,y]=rows.at(i-1).marks[k], [u,v]=r.marks[k];
        area+=x*v-y*u;
        perimeter+=Math.hypot(u-x,v-y);
      }
      if(area<0)issue(rows[0],"inversao","Trajetória invertida da bota "+sides[k]);
      else if(area<.02*perimeter**2 || !perimeter)
        issue(rows[0],"trajetoria","Trajetória achatada da bota "+sides[k]);
    }
    if(rows.every(r=>!r.missing.includes("support")&&r.marks.support!=="reach") && !rows.some(r=>r.marks.support===k))
      issue(rows[0],"sem-apoio","Sem apoio da perna "+sides[k]);
  }
  const pending=rows.some(r=>r.missing.length);
  return {status:rows.some(r=>r.flags.length)?"rever":pending?"inconclusivo":"sem alerta",
    pending,visual:"pendente",rows};
}
function review(data, custom){
  const atlas="assets/characters/runtime-50/"+data.id+"-lateral.webp";
  const hash=data.hashes[atlas], asset=custom||library[data.id];
  if(!hash||!asset||asset.sha256!==hash||asset.id!==data.id)
    return {status:"inconclusivo",visual:"pendente",pending:true,reason:"Marcos ausentes ou de outra versão",atlas,hash};
  const result={atlas,hash,views:{},visual:"pendente"};
  for(const dir of ["L","O"]){
    const frames=data.sequences[dir].corrida.map(([i,ms])=>{
      const f=data.frames[i];
      assert(f.dir===dir && /^5:[0-7]$/.test(f.pose) && !f.archive);
      const m=asset.poses[f.pose];
      return {pose:f.pose,ms,marks:m?{...m,hand:f.grip}:null};
    });
    result.views[dir]=analyze(frames,data.speed);
  }
  const [l,o]=Object.values(result.views);
  result.pending=l.pending||o.pending;
  result.status=[l,o].some(v=>v.status==="rever")?"rever":result.pending?"inconclusivo":"sem alerta";
  return result;
}
function attach(data,custom){
  const report=data.biomecanica=review(data,custom);
  // Ângulos da arma e mudanças de camada são sinais para inspeção.
  // A silhueta sem arma ainda requer conferência do ombro ao punho.
  report.golpes={visual:"pendente",direcoes:{}};
  for(const [dir,cycles] of Object.entries(data.sequences)){
    const arc=data.arcos?.[dir],links=(data.motion?.links||[]).filter(l=>l.dir===dir);
    const at=2,from=data.frames[cycles.ataque[at-1][0]],to=data.frames[cycles.ataque[at][0]];
    const flags=arc?.flags||[];
    report.golpes.direcoes[dir]={status:flags.length?"rever":arc?"sem alerta de arco":"inconclusivo",
      contato:to.pose,flags,transicoes:links.length,
      camadas:links.flatMap(l=>[l.start,l.return]).filter(edge=>edge.layer).map(({from,to})=>[from,to])};
    if(flags.length){
      let a=data.alerts.find(a=>a.dir===dir&&a.kind==="ataque"&&a.at===at);
      if(!a){a={dir,kind:"ataque",at,from:from.pose,to:to.pose,flags:[]};data.alerts.push(a);}
      for(const note of flags)if(!a.flags.includes(note))a.flags.push(note);
    }
  }
  for(const [dir,view] of Object.entries(report.views||{})){
    for(const [at,r] of view.rows.entries()){
      if(!r.flags.length)continue;
      let a=data.alerts.find(a=>a.dir===dir&&a.kind==="corrida"&&a.at===at);
      if(!a){
        a={dir,kind:"corrida",at,from:r.from,to:r.pose,flags:[]};
        data.alerts.push(a);
      }
      for(const flag of r.flags)if(!a.flags.includes(flag.detail))a.flags.push(flag.detail);
    }
  }
  return report;
}
module.exports={analyze,review,attach,scale};
