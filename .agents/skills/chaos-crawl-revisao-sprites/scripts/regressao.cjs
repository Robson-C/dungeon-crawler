"use strict";
// Reavalia capturas do jogo sem executar os HTML nem substituir históricos.
const fs=require("node:fs"), path=require("node:path"), assert=require("node:assert/strict");
const r=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath),__dirname]}));
const {analyze,appendWarnings}=require("./movimento.cjs");
const root=path.resolve(__dirname,"../../../../docs/arte/revisao-sprites");
async function inspect(label,id){
  const dir=path.join(root,label,id);
  const read=name=>fs.readFileSync(path.join(dir,name),"utf8");
  const m=JSON.parse(read("medidas.json"));
  const film=read("revisao.html").match(/images\[1\]\.src="data:image\/webp;base64,([^"]+)"/);
  assert(film,"Falta a folha sem arma de "+label);
  const im=await r.loadImage(Buffer.from(film[1],"base64"));
  assert.equal(im.width,m.W*12);assert.equal(im.height,m.H*7);
  const g=r.createCanvas(m.W,m.H).getContext("2d");
  m.motion=analyze(m,i=>{
    g.clearRect(0,0,m.W,m.H);
    g.drawImage(im,-(i%12)*m.W,-Math.floor(i/12)*m.H);
    return g.getImageData(0,0,m.W,m.H);
  });
  appendWarnings(m);
  assert.equal(m.motion.links.length,48);
  assert.equal(m.id,id);
  const has=(dir,reason,from,to)=>m.alerts.some(a=>a.dir===dir&&
    (!from||a.from===from)&&(!to||a.to===to)&&a.flags.some(f=>f.includes(reason)));
  const {SE,SO}=m.motion.directions;
  for(const [i,v] of SE.opposite.entries())assert(Math.abs(v.dx-SO.opposite[i].dx)<1);
  console.log(label,id,"SE, base oposta em px",SE.opposite.map(p=>p.dx),"alertas",m.alerts.length);
  return {m,has};
}
async function main(){
  await require("./teste-figura-final.cjs")();
  require("./teste-identidade.cjs")();
  // Mesma região da coxa anterior. Na lateral 01 uma placa apareceu sobre a malha.
  const {patch,compare,travel,profile}=require("./continuidade.cjs");
  const capture=async file=>{
    const canvas=r.createCanvas(2560,288),ctx=canvas.getContext("2d");
    ctx.drawImage(await r.loadImage(path.join(root,file)),0,0);
    return ctx.getImageData(0,0,2560,288);
  };
  const originalGuard=await capture("guardiao-lateral-01/base/guardian.webp");
  const rejectedGuard=await capture("guardiao-lateral-02/base/guardian.webp");
  const profileBox=[100,20,220,73];
  assert(profile(rejectedGuard,3,profileBox)-profile(originalGuard,3,profileBox)>=4);
  assert.equal(profile(originalGuard,3,[100,20,154,73]),null);
  assert.equal(profile(originalGuard,3,null),null);
  // A dobra escura não é comparável ao topo iluminado do losango.
  const fold=[174,188,2];
  const previewGuard=await capture("guardiao-lateral-02/previa.webp");
  assert.equal(compare(patch(originalGuard,0,fold),patch(previewGuard,0,fold)).status,"sem alerta");
  assert.equal(compare(patch(originalGuard,0,[180,184,2]),patch(previewGuard,0,fold)).status,"rever");
  const cloth=patch(originalGuard,0,[180,184,2]);
  assert.equal(compare(cloth,patch(originalGuard,0,[185,184,2])).status,"sem alerta");
  assert.equal(compare(cloth,patch(rejectedGuard,0,[195,184,2])).status,"rever");
  assert.equal(compare(cloth,patch(rejectedGuard,0,[3,3,2])).status,"inconclusivo");
  const [prior]=JSON.parse(fs.readFileSync(path.join(root,"guardiao-lateral-02/base/lateral-placements.json"),"utf8"));
  assert(travel(prior.feet)[6].near>95 && travel(prior.feet)[2].far>92);
  const {alternancia}=require("./lateral.cjs");
  const feet=JSON.parse(fs.readFileSync(path.resolve(root,"../../../assets/characters/lateral-run-eight/registration.json"),"utf8")).jobs.adventurer.feet;
  assert(alternancia(feet).every(p=>p.status==="alterna"));
  assert(alternancia([...feet.slice(0,4),...feet.slice(0,4)]).every(p=>p.status==="rever apoio"));
  assert.equal(alternancia(feet.slice(0,7))[3].status,"inconclusivo");
  const {arc,review}=require("./arco.cjs");
  const oldArc=review(JSON.parse(fs.readFileSync(path.join(root,"diagonal-superior-01/human-adventurer/medidas.json"),"utf8")));
  assert(oldArc.S.flags.includes("contato fora da direção"));
  const fixedArc=review(JSON.parse(fs.readFileSync(path.join(root,"ataque-sul-01/human-adventurer/medidas.json"),"utf8")));
  assert.equal(fixedArc.S.hand,"direita");
  assert.deepEqual(fixedArc.S.flags,[]);
  const {shoulderSouth,inspectSouth}=require("./ombro.cjs");
  const south01=JSON.parse(fs.readFileSync(path.join(root,"ataque-sul-01/human-adventurer/medidas.json"),"utf8"));
  const wrist=inspectSouth(south01);
  assert.equal(wrist.flags.length,3);
  const south02=JSON.parse(fs.readFileSync(path.join(root,"ataque-sul-02/human-adventurer/medidas.json"),"utf8"));
  assert.deepEqual(inspectSouth(south02).flags,[]);
  assert.deepEqual(review(south02).S.flags,[]);
  const {inspectNorth,shoulderNorth}=require("./ombro.cjs");
  const dorsalBefore=inspectNorth(south02);
  assert(dorsalBefore.flags.includes("ponta não cruza a vertical do ombro"));
  assert(dorsalBefore.flags.includes("corte concentrado em uma transição"));
  assert(dorsalBefore.links.slice(1).every(l=>l.resume>110));
  const dorsalAfter=JSON.parse(fs.readFileSync(path.join(root,"ataque-norte-01/human-adventurer/medidas.json"),"utf8"));
  assert.deepEqual(inspectNorth(dorsalAfter).flags,["conferir golpe sobre a cabeça"]);
  assert.deepEqual(review(dorsalAfter).N.flags,[]);
  assert(inspectNorth(dorsalAfter).links.slice(1).every(l=>l.resume<35));
  const dorsalChest=JSON.parse(fs.readFileSync(path.join(root,"ataque-norte-02/human-adventurer/medidas.json"),"utf8"));
  assert.deepEqual(inspectNorth(dorsalChest).flags,[]);
  assert.deepEqual(review(dorsalChest).N.flags,[]);
  assert(inspectNorth(dorsalChest).poses.every(p=>p.relative[1]>=0));
  const dorsalCase=structuredClone(south02);
  const samples=[[249,114,-27],[197,121,-89],[154,125,-147],[225,133,-10]];
  dorsalCase.sequences.N.ataque.slice(1).forEach(([id],i)=>{
    const [x,y,angle]=samples[i];Object.assign(dorsalCase.frames[id],{grip:[x,y],angle});
  });
  dorsalCase.frames[dorsalCase.sequences.N.ataque[2][0]].visible=15;
  const shouldersN=[[194,103],[203,100],[188,95],[194,101]];
  assert.deepEqual(shoulderNorth(dorsalCase,shouldersN,"direita").flags,[]);
  dorsalCase.frames[dorsalCase.sequences.N.ataque[3][0]].behind=false;
  assert(shoulderNorth(dorsalCase,shouldersN,"direita").flags.includes("conferir camada dorsal"));
  // Controle deslocado em relação ao cinto, mas alinhado com o ombro.
  const shoulderCase=structuredClone(south01);
  const grips=[[90,110],[125,170],[187,141],[135,165]];
  shoulderCase.sequences.S.ataque.slice(1).forEach(([idx],i)=>{shoulderCase.frames[idx].grip=grips[i];});
  assert.deepEqual(shoulderSouth(shoulderCase,[[120,102],[125,111],[149,109],[129,106]]).flags,[]);
  assert.deepEqual(arc("S",[135,90,45],"direita").flags,[]);
  assert.deepEqual(arc("SO",[90,45,0],"esquerda").flags,[]);
  assert.deepEqual(arc("SO",[0,45,90],"direita").flags,[]);
  assert(arc("SO",[90,45,0],"direita").flags.includes("rever lado da mão"));
  assert(arc("S",[135,90,105],"direita").flags.includes("rever inversão ou parada"));
  const hero="human-adventurer", demon="demon-scholar";
  const old=await inspect("movimento-01",hero);
  for(const dir of ["L","O"]){
    assert(old.has(dir,"ritmo desigual","5:7","5:0"));
    assert(old.has(dir,"iluminação muda","5:3","5:4"));
    assert(old.has(dir,"ângulo constante"));
  }
  const {freeArm}=require("./lateral.cjs");
  // Punho livre e quadril vistos em perfil na plancheta de movimento-01.
  const points=[[109,157,151,162],[112,155,151,162],[119,154,150,162],[112,155,148,158],
    [111,164,149,161],[107,161,150,162],[115,162,146,161],[106,152,146,158]];
  assert(freeArm(points).review);
  const previousArm=[[125,152,158,171],[124,158,159,173],[106,155,151,169],[73,154,150,170],
    [75,153,156,170],[106,156,153,170],[125,152,154,171],[124,150,151,169]];
  const {anatomy}=require("./lateral.cjs");
  const checks=anatomy({freeArm:previousArm,feet:[190,82,19,104,196,77,22,103].map(x=>({near:[x,0],far:[0,0]}))});
  assert.deepEqual(checks.arm.reach,[3,4]);
  assert.deepEqual(checks.arm.jumps,[3,5]);
  assert.deepEqual(checks.passages,[2,6]);
  assert([6,7,0].every(i=>checks.wrists.includes(i)));
  assert(freeArm(previousArm.slice(3).concat(previousArm.slice(0,3))).jumps.includes(0));
  assert(!freeArm(points.map(([x,...p],i)=>[x+24*Math.sin(i*Math.PI/4),...p])).review);
  const pilotSide=await inspect("lateral-01",hero);
  const newSide=await inspect("lateral-02",hero);
  newSide.m.anatomy=checks;
  appendWarnings(newSide.m);
  const revised=await inspect("lateral-03",hero);
  const tint=await inspect("lateral-04",hero);
  assert(tint.has("S","giro brusco","1:2","1:3"));
  assert(tint.has("S","salto da ponta","1:2","1:3"));
  assert.deepEqual(tint.m.motion.southGrip.map(p=>p.offCenter),[true,false,true,true]);
  assert(tint.m.sequences.S.corrida.every(([i])=>tint.m.frames[i].contact>40));
  const south=await inspect("sul-01",hero);
  const {classify}=require("./passadas.cjs");
  const previousOrder=south.m.motion.directions.S.stride.order;
  assert(south.has("S","ordem da passada invertida"));
  assert.equal(south.m.motion.directions.N.stride.status,"conferir");
  const forward=[...previousOrder].reverse();
  assert.equal(classify(forward,forward),"direta");
  assert.equal(classify(["1:2","1:1","1:4","1:3"],forward),"direta");
  assert.equal(classify(["1:2","1:3","1:4","1:1"],forward),"invertida");
  assert.equal(classify(["1:4","1:4","1:2","1:1"],forward),"irregular");
  assert.equal(classify(["1:4","1:2","1:3","1:1"],forward),"irregular");
  const fixed=await inspect("sul-02",hero);
  assert(fixed.has("N","base unilateral"));
  assert(fixed.has("N","salto combinado","2:4","2:1"));
  assert(fixed.has("N","salto combinado","2:1","2:2"));
  const {unilateral}=require("./movimento.cjs");
  const boots=xs=>xs.map(footX=>({footX,headX:148,height:165}));
  assert(!unilateral(boots([138,139,158,157])));
  assert(unilateral(boots([158,157,157,160])));
  assert.deepEqual(fixed.m.motion.directions.S.stride,{order:forward,status:"direta"});
  assert.deepEqual(fixed.m.sequences,south.m.sequences); // índices temporais e durações
  assert(fixed.m.motion.southGrip.every(p=>!p.offCenter&&!p.longArc));
  for(const frame of fixed.m.frames){
    const oldFrame=south.m.frames.find(f=>f.pose===frame.pose&&f.dir===frame.dir);
    assert.deepEqual(frame,{...oldFrame,index:frame.index});
    if(frame.dir!=="S"||!forward.includes(frame.pose))assert.equal(frame.index,oldFrame.index);
  }
  assert(!south.has("S","giro brusco"));
  assert(south.m.motion.southGrip.every(p=>!p.offCenter&&!p.longArc));
  assert.deepEqual(south.m.sequences,tint.m.sequences);
  for(const f of south.m.frames){
    const base=tint.m.frames[f.index];
    if(f.dir==="S"&&/^1:[1-4]$/.test(f.pose)){
      assert(f.contact>40&&f.visible>80&&f.visible<95);
      assert.equal(f.top,base.top);assert.equal(f.foot,base.foot);
    }else assert.deepEqual(f,base);
  }
  const baseline=JSON.parse(fs.readFileSync(path.join(root,"lateral-04/baseline.json"),"utf8"));
  assert(baseline.shadow.cut);
  assert.deepEqual(tint.m.frames,revised.m.frames);
  for(const [key,oldColor] of Object.entries(baseline.game)){
    const next=tint.m.materials[key];
    assert(oldColor.review&&!next.review&&next.light<oldColor.light&&next.chroma<oldColor.chroma,key);
  }
  for(const dir of ["L","O"]){
    assert(newSide.has(dir,"salto do braço livre","5:2","5:3"));
    assert(newSide.has(dir,"muito afastado","5:3","5:4"));
    assert(newSide.has(dir,"salto do braço livre","5:4","5:5"));
    assert(!revised.m.alerts.some(a=>a.dir===dir));
    assert(pilotSide.has(dir,"pouca variação"));
    assert(!newSide.has(dir,"ritmo desigual")&&!newSide.has(dir,"iluminação muda"));
    assert(!newSide.has(dir,"pouca variação")&&!newSide.has(dir,"ângulo constante"));
  }
  const original=await inspect("diagonal-antes",hero);
  const arm=await inspect("diagonal-01",hero);
  const stride=await inspect("diagonal-02",hero);
  const unified=await inspect("diagonal-03",hero);
  const upper=await inspect("diagonal-superior-01",hero);
  for(const dir of ["NE","NO"]){
    assert(unified.has(dir,"troca de camada","4:2","4:3"));
    assert(unified.has(dir,"troca de camada","4:3","4:4"));
    assert(unified.has(dir,"iniciar ataque em 4:3"));
    assert(unified.has(dir,"barra da capa","4:4","4:1"));
    assert(!unified.has(dir,"barra da capa","4:2","4:3"));
    assert(!unified.has(dir,"iniciar ataque em 4:2"));
    for(const reason of ["troca de camada","salto do encaixe","iniciar ataque","barra da capa"])
      assert(!upper.has(dir,reason),dir+" "+reason);
    assert(upper.m.motion.directions[dir].diagonal.every(s=>Number.isFinite(s.hem)));
    assert.equal(upper.m.motion.directions[dir].stride.status,"direta");
  }
  const control=[.16,.04,.18,-.06].map((lead,i)=>({lead,passing:i%2===1,tint:78+i}));
  require("./diagonal.cjs").inspect(control,()=>assert.fail("Extensão legítima ou tom estável sinalizado"));
  for(const dir of ["SE","SO"]){
    assert(stride.has(dir,"conferir identidade","3:4","3:1"));
    assert(stride.has(dir,"conferir aterrissagem","3:1","3:2"));
    assert(!stride.has(dir,"conferir aterrissagem","3:2","3:3"));
    assert(!unified.has(dir,"conferir identidade"));
    assert(!unified.has(dir,"conferir aterrissagem"));
    assert.equal(unified.m.motion.directions[dir].stride.status,"direta");
    assert(original.has(dir,"salto do encaixe","3:3","3:4"));
    assert(!arm.has(dir,"salto do encaixe"));
    assert(arm.has(dir,"apoios semelhantes"));
    assert(!stride.has(dir,"apoios semelhantes"));
    assert.deepEqual(arm.m.motion.directions[dir].grips,stride.m.motion.directions[dir].grips);
  }
  const pilot=await inspect("piloto-01",demon);
  assert(pilot.has("N","oclusão","2:4","2:1"));
  assert(pilot.has("NE","cruza o tronco","4:0","4:5"));
  const hands=await inspect("empunhadura-01",demon);
  assert(hands.has("L","salto do encaixe","5:3","5:4"));
  assert(hands.has("N","pouca variação"));
  const run=await inspect("corrida-01",demon);
  assert(!run.has("L","salto do encaixe"));
  assert(run.has("L","pouca variação")&&run.has("O","pouca variação"));
  const clean=await inspect("piloto-01","human-berserker");
  assert(!clean.has("L","apoios semelhantes"));
  console.log("16 capturas históricas verificadas. Não equivale à aprovação visual.");
}
main().catch(e=>{console.error(e);process.exitCode=1;});
