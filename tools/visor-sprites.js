"use strict";

// Página de revisão independente. Usa scripts clássicos também ao abrir via file://.
(() => {
  const el = id => document.getElementById(id);
  const race = el("race"), job = el("job"), controls = el("panel");
  const dirs = [
    ["→","Direita"], ["↘","Diagonal inferior direita"], ["↓","Baixo"],
    ["↙","Diagonal inferior esquerda"], ["←","Esquerda"], ["↖","Diagonal superior esquerda"],
    ["↑","Cima"], ["↗","Diagonal superior direita"]
  ];
  const profiles = new Map(), scripts = new Map();
  const sword = gameItems.shortSword;
  characterResolution.enableLazyLoading();
  const base = createGameplayArt();
  profiles.set("human-adventurer",base);
  const W=544, H=448, zoom=16, X=W/2, Y=400;
  // Durações do golpe básico nos limiares de bladePose, verificadas contra game.js.
  const attacks = [
    ["Preparação",102], ["Contato",70], ["Saída",77], ["Retorno",51]
  ];
  const cycleMs=36/72*1000;
  let selected, direction=0, mode="run", pos=0, source=0, sequence=[];
  let playing=false, elapsed=0, last=0, raf=0, version=0;
  let serial=Promise.resolve();
  const directionButtons=[];
  // O ciclo mais longo tem oito poses. Reusar as superfícies ao trocar de origem.
  const surfaces=[], thumbnails=[];
  let frameSlot=0;
  let resumePair=false;

  function surface(pool,i,w,h) {
    if(!pool[i]){
      const canvas=document.createElement("canvas");
      canvas.width=w;canvas.height=h;
      pool[i]=canvas;
    }
    return pool[i];
  }

  function script(file) {
    if (!scripts.has(file)) scripts.set(file,new Promise((resolve,reject)=>{
      const tag=document.createElement("script");
      tag.src=file;
      tag.onload=resolve;
      tag.onerror=()=>{
        scripts.delete(file);
        reject(Error("Não foi possível abrir "+file));
      };
      document.head.append(tag);
    }));
    return scripts.get(file);
  }

  async function renderer(id) {
    if (!profiles.has(id)) {
      const folder=characterResolutionData.characters[id].main.split("/").slice(0,-1).join("/");
      await script(folder+"/registration.js");
      await script(folder+"/renderer.js");
      const stem=folder.split("/").pop().replace("draconic-personalizado","draconic-personalized");
      const factory="create"+stem.split("-").map(s=>s[0].toUpperCase()+s.slice(1)).join("")+"Art";
      if(typeof globalThis[factory]!=="function") throw Error("Módulo ausente para "+id);
      profiles.set(id,globalThis[factory](base));
    }
    return profiles.get(id);
  }

  function clearViewer() {
    play(false);
    resumePair=false;
    el("inspection").textContent="";
    sequence=[];
    el("strip").replaceChildren();
    for(const id of ["previous","current"])el(id).getContext("2d").clearRect(0,0,W,H);
    for(const id of ["prev-label","now-label","prev-info","now-info","position","hint"])el(id).textContent="";
    controls.disabled=true;
  }

  function fail(error) {
    clearViewer();
    el("loading").textContent="Falha ao abrir a animação. "+error.message+" Escolha outra combinação ou recarregue a página.";
  }

  function selectHero() {
    const token=++version, r=race.value, j=job.value, id=r+"-"+j;
    clearViewer();
    el("hero").textContent=raceDefinitions[r].name+" / "+classDefinitions[j].name;
    el("loading").textContent="Carregando personagem…";
    // activate troca o atlas ativo. Serializar evita que uma troca antiga vença a atual.
    serial=serial.then(async()=>{
      if(token!==version)return;
      const art=await renderer(id);
      if(token!==version)return;
      await characterResolution.activate(id,url=>url,()=>token===version);
      if(token!==version)return;
      const scratch=document.createElement("canvas").getContext("2d");
      for(let i=0;!base.equippedWeapon(scratch,sword,0,0,0);i++){
        if(i>=150)throw Error("Espada inicial indisponível.");
        await new Promise(resolve=>setTimeout(resolve,50));
        if(token!==version)return;
      }
      selected={art,r,j};
      controls.disabled=false;
      el("loading").textContent="";
      mode="run";pos=source=0;
      build();
      play(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    }).catch(error=>{if(token===version)fail(error);});
    return serial;
  }

  function capture(name,ms,stride,blade=null) {
    const {art,r,j}=selected, angle=direction*Math.PI/4;
    const {facing}=base.characterView(angle);
    const moving=stride!==null, canvas=surface(surfaces,frameSlot++,W,H);
    const ctx=canvas.getContext("2d"), draw=ctx.drawImage;
    ctx.clearRect(0,0,W,H);
    ctx.save();
    let marker, pose, degrees;
    // Observar só este Canvas. O transform da espada fornece a posição real do cabo.
    ctx.drawImage=(image,...args)=>{
      if(args.length===4) {
        const t=ctx.getTransform();
        marker=[t.e,t.f];
        degrees=Math.round(Math.atan2(t.b,facing*t.a)*180/Math.PI);
        if(!el("armed").checked)return;
      }else if(args[2]===160 && args[3]===144) {
        const lateral=image.naturalHeight===144;
        pose=(lateral?5:args[1]/144)+":"+args[0]/160;
      }else if(!el("armed").checked && marker)return; // cobertura dos dedos
      draw.call(ctx,image,...args);
    };
    ctx.translate(X,Y);ctx.scale(zoom,zoom);
    try {
      if(!art.character(ctx,0,0,r,j,angle,moving,stride??0,false,blade,sword)||!pose||!marker)
        throw Error("Pose ou encaixe indisponível para "+r+" / "+j+".");
    } finally { ctx.drawImage=draw;ctx.restore(); }
    const scale=zoom*21/236;
    const grip=[Math.round(160+facing*(marker[0]-X)/scale),Math.round(264+(marker[1]-Y)/scale)];
    return {name,ms,canvas,marker,pose,grip,degrees};
  }

  const steps=()=>direction%4===0?8:4;
  const running=i=>capture("Corrida",cycleMs/steps(),i*36/steps());
  const idle=()=>capture("Repouso",0,null);
  function hitFrames() {
    // -1 indica que o jogador escolheu atacar em repouso.
    const origin=source<0?idle():running(source);
    const stride=source<0?null:source*36/steps();
    let start=0;
    const frames=attacks.map(([name,ms])=>{
      const phase=(start+ms/2)/300;
      start+=ms;
      const cut=Math.min(1,Math.max(0,(phase-.15)/.62));
      return capture(name,ms,stride,{phase,sweep:cut*cut*(3-2*cut)});
    });
    return [origin,...frames];
  }

  function paint(canvas,frame,mark,ghost=null,lines=false) {
    const ctx=canvas.getContext("2d");
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if(ghost){
      // A cor fica só na cópia de comparação e não altera a superfície capturada.
      ctx.save();
      ctx.drawImage(ghost.canvas,0,0);
      ctx.globalCompositeOperation="source-in";
      ctx.fillStyle="rgba(255,145,92,.72)";
      ctx.fillRect(0,0,W,H);
      ctx.restore();
    }
    ctx.drawImage(frame.canvas,0,0,canvas.width,canvas.height);
    if(lines){
      ctx.save();
      ctx.strokeStyle="rgba(157,228,238,.82)";ctx.lineWidth=2;ctx.setLineDash([7,6]);
      ctx.beginPath();ctx.moveTo(X,0);ctx.lineTo(X,H);ctx.moveTo(0,Y);ctx.lineTo(W,Y);ctx.stroke();
      ctx.restore();
    }
    if(!mark)return;
    const [x,y]=frame.marker;
    ctx.beginPath();ctx.arc(x,y,13,0,Math.PI*2);
    ctx.moveTo(x-22,y);ctx.lineTo(x+22,y);ctx.moveTo(x,y-22);ctx.lineTo(x,y+22);
    ctx.strokeStyle="#021916";ctx.lineWidth=7;ctx.stroke();
    ctx.strokeStyle="#57ffd2";ctx.lineWidth=3;ctx.stroke();
  }

  function show() {
    const opposite=mode==="run"&&el("opposite").checked;
    const previous=resumePair?sequence.length-1:opposite?(pos+sequence.length/2)%sequence.length:
      pos>0?pos-1:mode==="run"?sequence.length-1:0;
    el("opposite").disabled=mode!=="run";
    el("resumePair").disabled=mode!=="attack";
    el("resumePair").setAttribute("aria-pressed",String(resumePair));
    el("comparison").textContent=resumePair?"Fim do golpe":opposite?"Meio ciclo":"Anterior";
    el("focus").textContent=resumePair?"Retomada":"Atual";
    const overlay=el("overlay").checked&&previous!==pos;
    const a=sequence[previous], b=sequence[pos];
    const delta=Math.hypot(a.grip[0]-b.grip[0],a.grip[1]-b.grip[1]);
    const turn=Math.abs((a.degrees-b.degrees+540)%360-180);
    el("inspection").textContent=[
      previous!==pos?"Deslocamento da mão entre as poses: "+delta.toFixed(1).replace(".",",")+" px no atlas · Giro: "+turn+"°":"",
      opposite?"Confira se as pernas trocaram de função.":"",
      overlay?"Laranja mostra a silhueta da esquerda por trás da atual.":"",
      resumePair?"Comparação com a pose de origem do ataque.":""
    ].filter(Boolean).join("  ");
    for(const [id,slot,i] of [["previous","prev",previous],["current","now",pos]]){
      const f=sequence[i];
      paint(el(id),f,el("marker").checked,id==="current"&&overlay?a:null,el("guides").checked);
      el(slot+"-label").textContent=f.name+" · "+f.pose;
      el(slot+"-info").textContent="Mão ("+f.grip.join(", ")+")  ·  Ângulo "+f.degrees+"°";
    }
    [...el("strip").children].forEach((btn,i)=>btn.setAttribute("aria-pressed",String(i===pos)));
    el("position").textContent=dirs[direction][1]+" · "+(pos+1)+" / "+sequence.length;
    el("back").disabled=mode==="idle" || (mode==="attack" && pos===0);
    el("forward").disabled=mode==="idle" || (mode==="attack" && pos===sequence.length-1);
    el("play").disabled=mode==="idle";
  }

  function build() {
    frameSlot=0;
    try {
      sequence=mode==="idle"?[idle()]:mode==="attack"?hitFrames():
        Array.from({length:steps()},(_,i)=>running(i));
    } catch(error){fail(error);return;}
    directionButtons.forEach((btn,i)=>btn.setAttribute("aria-pressed",String(direction===i)));
    for(const id of ["idle","run","attack"])el(id).setAttribute("aria-pressed",String(mode===id));
    const strip=el("strip");
    strip.style.setProperty("--count",sequence.length);
    strip.replaceChildren();
    sequence.forEach((f,i)=>{
      const btn=document.createElement("button"), cv=surface(thumbnails,i,W/2,H/2);
      paint(cv,f,false);
      btn.append(cv,f.pose);
      btn.title=f.name+" · "+f.pose;
      btn.setAttribute("aria-label",btn.title);
      btn.onclick=()=>jump(i);
      strip.append(btn);
    });
    el("hint").textContent=mode==="attack"?
      "Origem do golpe · "+sequence[0].name+" "+sequence[0].pose+". Volte ao primeiro quadro para rever a transição ou clique em Correr para retomar.":
      "Clique em uma pose para pausar. Atacar parte do quadro atual e mantém a direção.";
    show();
  }

  function play(on) {
    cancelAnimationFrame(raf);
    playing=on && !controls.disabled && mode!=="idle";
    el("play").textContent=playing?"Pausar":"Reproduzir";
    if(playing){
      if(resumePair){resumePair=false;show();}
      if(mode==="attack" && pos===sequence.length-1){pos=0;show();}
      last=performance.now();
      raf=requestAnimationFrame(tick);
    }
  }

  function tick(now) {
    if(!playing)return;
    elapsed+=Math.max(0,Math.min(250,now-last))*Number(el("speed").value);
    last=now;
    let moved=false;
    while(elapsed>=sequence[pos].ms){
      elapsed-=sequence[pos].ms;
      if(mode==="attack" && pos===sequence.length-1){
        elapsed=0;play(false);break;
      }
      pos=(pos+1)%sequence.length;moved=true;
    }
    if(moved)show();
    if(playing)raf=requestAnimationFrame(tick);
  }

  function jump(i) {
    play(false);elapsed=0;resumePair=false;
    const n=sequence.length;
    pos=mode==="run"?(i+n)%n:Math.min(n-1,Math.max(0,i));
    show();
  }

  function choose(action) {
    resumePair=false;
    const auto=playing || mode==="idle";
    if(action==="attack" && mode!=="attack")source=mode==="run"?pos:-1;
    if(action==="run")pos=mode==="run"?pos:Math.max(0,source);
    else pos=action==="attack"?1:0;
    mode=action;elapsed=0;
    build();
    play(action==="run"||auto);
  }

  for(const [node,entries] of [[race,raceDefinitions],[job,classDefinitions]]){
    for(const [value,entry] of Object.entries(entries))node.append(new Option(entry.name,value));
    node.onchange=selectHero;
  }
  race.value="human";job.value="adventurer";
  for(const i of [4,5,6,7,0,1,2,3]){
    const [arrow,name]=dirs[i], btn=document.createElement("button");
    btn.textContent=arrow;btn.title=name;btn.setAttribute("aria-label",name);
    btn.onclick=()=>{
      const old=steps();direction=i;
      if(mode==="run")pos=Math.floor(pos*steps()/old);
      if(source>=0)source=Math.floor(source*steps()/old);
      elapsed=0;build();
    };
    directionButtons[i]=btn;
    el("directions").append(btn);
  }
  for(const action of ["idle","run","attack"])el(action).onclick=()=>choose(action);
  el("play").onclick=()=>play(!playing);
  el("forward").onclick=()=>jump(pos+1);
  el("back").onclick=()=>jump(pos-1);
  el("speed").onchange=()=>{last=performance.now();};
  el("armed").onchange=build;el("marker").onchange=show;
  for(const id of ["opposite","overlay","guides"])el(id).onchange=show;
  el("resumePair").onclick=()=>{
    if(mode!=="attack")return;
    play(false);elapsed=0;resumePair=!resumePair;
    pos=resumePair?0:sequence.length-1;
    show();
  };
  document.addEventListener("keydown",e=>{
    if(controls.disabled||e.altKey||e.ctrlKey||e.metaKey||["SELECT","INPUT"].includes(e.target.tagName))return;
    if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
      e.preventDefault();jump(pos+(e.key==="ArrowLeft"?-1:1));
    }
    if(e.code==="Space"||e.code==="KeyA"){
      e.preventDefault();
      if(!e.repeat){
        if(e.code==="Space")play(!playing);
        else choose("attack");
      }
    }
  });
  selectHero();
})();
