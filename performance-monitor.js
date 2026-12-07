"use strict";
// Opt-in diagnostic only. No networking/storage, image decoding, rule changes,
// artificial loads or independent animation loop. All hooks restore on stop.
(function(g) {
  const p=g.performance, doc=g.document;
  if(!p?.now||!doc||g.chaosPerformance)return;
  const VERSION="1.0", CAP=360, HIST=2001, STEP=.5, EVENT_CAP=240;
  const clock=()=>p.now(), rounded=n=>Number.isFinite(n)?Math.round(n*1000)/1000:null;
  function distribution(){return {n:0,sum:0,max:0,over50:0,bins:new Uint32Array(HIST)};}
  function add(d,value){if(!Number.isFinite(value)||value<0)return;d.n++;d.sum+=value;d.max=Math.max(d.max,value);if(value>50)d.over50++;d.bins[Math.min(HIST-1,Math.floor(value/STEP))]++;}
  function percentile(d,q){if(!d.n)return null;const goal=Math.ceil(d.n*q);let n=0;for(let i=0;i<HIST;i++){n+=d.bins[i];if(n>=goal)return i===HIST-1?null:rounded((i+.5)*STEP);}return null;}
  function summary(d){return {samples:d.n,meanMs:d.n?rounded(d.sum/d.n):null,p95Ms:percentile(d,.95),p99Ms:percentile(d,.99),maxMs:d.n?rounded(d.max):null,over50ms:d.over50,percentileResolutionMs:STEP,overflowAtMs:(HIST-1)*STEP};}
  function validNumber(n){return typeof n==="number"&&Number.isFinite(n);}
  function visible(id){const el=doc.getElementById(id);return !!el&&!el.hidden;}
  function sceneName(){if(visible("game-catalog"))return "catalogo";if(visible("instructions"))return "instrucoes";if(visible("character-create"))return "criacao";if(visible("game")){if(typeof player!=="undefined"&&player?.finished)return "fim";if(doc.getElementById("level-up")?.open)return "nivel";return doc.getElementById("inventory")?.open?"inventario":"partida";}return "menu";}
  function context(){
    let scene="menu",hero=null,depthValue=null,enemies=null,drops=null,effectCount=null,missileCount=null,paused=false,finished=false;
    try {
      if(visible("game-catalog"))scene="catalogo";
      else if(visible("instructions"))scene="instrucoes";
      else if(visible("character-create"))scene="criacao";
      else if(visible("game")){
        paused=!!doc.getElementById("level-up")?.open;
        finished=typeof player!=="undefined"&&!!player?.finished;
        scene=finished?"fim":paused?"nivel":doc.getElementById("inventory")?.open?"inventario":"partida";
      }
      if(typeof player!=="undefined"&&player){hero={race:player.race,class:player.characterClass,level:player.level};}
      if(typeof depth!=="undefined")depthValue=depth;
      if(typeof floor!=="undefined"&&floor){enemies=floor.enemies?.filter(e=>e.health>0).length??null;drops=floor.drops?.length??null;}
      if(typeof abilities!=="undefined"&&abilities.inspect){const a=abilities.inspect();effectCount=a.effects?.length??null;missileCount=a.missiles?.length??null;}
    }catch(_){/* Menus can precede the first run. Diagnostics never block it. */}
    return {scene,hero,seed:typeof runSeed!=="undefined"?runSeed:null,depth:depthValue,enemies,drops,effects:effectCount,missiles:missileCount,paused,finished,visible:!doc.hidden,focused:doc.hasFocus?doc.hasFocus():true};
  }
  let active=false,session=null,panel=null,fields={},timer=null,observer=null,lastFrame=null,pendingInput=null;
  const hooks=[],recent=[],visibility=[];
  function bucket(scene){if(!session.flows[scene])session.flows[scene]={frames:distribution(),work:distribution(),phases:{},longTasks:distribution()};return session.flows[scene];}
  function event(kind,detail={}){if(!session)return;if(session.events.length===EVENT_CAP){session.events.shift();session.eventsDiscarded++;}session.events.push({atMs:rounded(clock()-session.start),kind,...detail});}
  function phase(label,ms,scene){if(!active)return;const b=bucket(scene),d=b.phases[label]||(b.phases[label]=distribution());add(d,ms);}
  function measure(label,original,isFrame=false){return function(...args){
    if(!active)return Reflect.apply(original,this,args);
    const t=clock();const scene=sceneName();
    try{return Reflect.apply(original,this,args);}finally{
      const end=clock(),duration=Math.max(0,end-t);phase(label,duration,scene);
      if(isFrame){frameDone(t,end,duration,args[0]);}
      else if(["andar","geracao","inicio","selecao","fim"].includes(label))event(label,{durationMs:rounded(duration),context:context()});
    }
  };}
  function install(object,key,label,isFrame=false){
    if(!object||typeof object[key]!=="function")return;
    const original=object[key],wrapped=measure(label,original,isFrame);
    try{object[key]=wrapped;if(object[key]===wrapped)hooks.push({object,key,original,wrapped,label});}catch(_){}
  }
  function restore(){for(const h of hooks.splice(0).reverse())if(h.object[h.key]===h.wrapped)h.object[h.key]=h.original;}
  function eligible(c){return c.visible&&c.focused&&!c.paused&&!c.finished&&["partida","inventario"].includes(c.scene);}
  function frameDone(start,end,work,timestamp){
    if(!active)return;
    // Read actual scene after transitions; expensive scene counts are polled at1Hz.
    const c={...session.current,scene:sceneName(),visible:!doc.hidden,focused:doc.hasFocus?doc.hasFocus():true,paused:!!doc.getElementById("level-up")?.open};
    if(typeof player!=="undefined"&&player)c.finished=!!player.finished;
    if(!eligible(c)){lastFrame=null;pendingInput=null;return;}
    const b=bucket(c.scene);add(b.work,work);add(session.work,work);
    const stamp=validNumber(timestamp)?timestamp:start;
    if(lastFrame&&lastFrame.scene===c.scene){const delta=stamp-lastFrame.stamp;if(delta>0){add(session.frames,delta);add(b.frames,delta);recent.push({delta,at:end});if(recent.length>CAP)recent.shift();}}
    lastFrame={stamp,scene:c.scene};
    if(pendingInput!==null){add(session.inputToFrame,end-pendingInput);pendingInput=null;}
    session.gameFrames++;
  }
  function sampleMemory(){
    let m;try{m=p.memory;}catch(_){return;}
    if(!m||!validNumber(m.usedJSHeapSize))return;
    const used=m.usedJSHeapSize;session.memory.available=true;session.memory.lastBytes=used;session.memory.peakSampledBytes=Math.max(session.memory.peakSampledBytes||0,used);session.memory.firstBytes??=used;session.memory.samples++;
    if(session.memory.points.length===120)session.memory.points.shift();session.memory.points.push({atMs:rounded(clock()-session.start),usedJSHeapBytes:used});
  }
  function poll(){
    if(!active)return;
    const begin=clock(),next=context();if(next.scene!==session.current.scene){event("fluxo",{from:session.current.scene,to:next.scene});lastFrame=null;pendingInput=null;}
    session.current=next;sampleMemory();render();session.panelWorkMs+=Math.max(0,clock()-begin);
    timer=g.setTimeout(poll,1000);
  }
  function start(label){
    if(active)return false;
    const t=clock();session={start:t,ended:null,label:typeof label==="string"?label.slice(0,80):"Antes de otimizar",current:context(),frames:distribution(),work:distribution(),inputToFrame:distribution(),flows:{},events:[],eventsDiscarded:0,longTasks:distribution(),longTasksAvailable:false,memory:{available:false,samples:0,firstBytes:null,lastBytes:null,peakSampledBytes:null,points:[]},gameFrames:0,panelWorkMs:0,initializationMs:null};
    active=true;lastFrame=null;pendingInput=null;recent.length=0;visibility.length=0;
    for(const[key,label]of [["frame","quadro"],["updateSimulation","simulacao"],["drawRoom","terreno"],["drawMinimap","minimapa"],["showHealth","HUD-recursos"],["drawHudPortrait","HUD-retrato"],["drawTarget","inimigo-desenho"],["drawPlayer","heroi-desenho"],["drawInventoryFigure","inventario-retrato"],["generateFloor","geracao"],["enterFloor","andar"],["startRun","inicio"],["updateCharacter","selecao"],["finishRun","fim"]])install(g,key,label,key==="frame");
    try{if(typeof abilities!=="undefined")for(const[key,label]of [["tick","habilidades-logica"],["draw","habilidades-desenho"],["drawGround","habilidades-chao"]])install(abilities,key,label);}catch(_){}
    try{if(g.PerformanceObserver?.supportedEntryTypes?.includes("longtask")){
      observer=new g.PerformanceObserver(list=>{if(!active)return;for(const e of list.getEntries())if(e.startTime>=session.start){add(session.longTasks,e.duration);add(bucket(session.current.scene).longTasks,e.duration);}});observer.observe({type:"longtask"});session.longTasksAvailable=true;
    }}catch(_){observer=null;}
    session.initializationMs=rounded(clock()-t);event("inicio-coleta",{context:session.current,hooks:hooks.map(h=>h.label)});poll();return true;
  }
  function stop(){if(!active)return false;session.ended=clock();event("fim-coleta");active=false;lastFrame=null;pendingInput=null;if(timer!==null)g.clearTimeout(timer);timer=null;observer?.disconnect();observer=null;restore();render();return true;}
  function mark(label){if(!active)return false;event("marca",{label:String(label||"Trecho").slice(0,80),context:context()});return true;}
  function resourceSummary(){try{const es=p.getEntriesByType("resource"),byType={};let encoded=0,transfer=0;for(const e of es){const k=e.initiatorType||"other";byType[k]=(byType[k]||0)+1;encoded+=e.encodedBodySize||0;transfer+=e.transferSize||0;}const n=p.getEntriesByType("navigation")[0];return {availableEntries:es.length,byType,reportedEncodedBodyBytes:encoded,reportedTransferBytes:transfer,navigation:n?{domContentLoadedMs:rounded(n.domContentLoadedEventEnd),loadMs:rounded(n.loadEventEnd)}:null,limits:"Entradas disponíveis no buffer, possivelmente incompleto. Zeros podem ser cache/restrição/file:. Bytes de resposta não são memória de imagens decodificadas. Navegação inclui tempo anterior à coleta; não mede quando todas as artes ficaram prontas."};}catch(_){return null;}}
  function snapshot(){
    if(!session)return null;
    const flows={};for(const[k,b]of Object.entries(session.flows)){const phases={};for(const[name,d]of Object.entries(b.phases))phases[name]=summary(d);flows[k]={frameIntervals:summary(b.frames),gameJsWork:summary(b.work),phases,longTasks:summary(b.longTasks)};}
    const total=summary(session.frames);return {schema:"chaos-crawl-performance",version:VERSION,exportedAt:new Date().toISOString(),runLabel:session.label,build:"F2-medidores-20261206; conferir versão integrada ao comparar",active,durationMs:rounded((session.ended??clock())-session.start),context:context(),environment:{userAgent:g.navigator?.userAgent||null,protocol:g.location?.protocol||null,viewport:{width:g.innerWidth??null,height:g.innerHeight??null,dpr:g.devicePixelRatio??null},gameCanvas:(()=>{const c=doc.getElementById("room");return c?{width:c.width,height:c.height}:null;})()},frames:{...total,meanDeliveredFps:total.meanMs?rounded(1000/total.meanMs):null,submittedGameFrames:session.gameFrames,scope:"Intervalos de chamadas do jogo em primeiro plano, sem pausa de nível. Não são confirmação de apresentação pelaGPU."},gameJsWork:summary(session.work),inputToNextSubmittedFrame:summary(session.inputToFrame),longTasks:{available:session.longTasksAvailable,...summary(session.longTasks)},memory:{...session.memory,points:session.memory.points.map(point=>({...point})),scope:"Somente heapJavaScript aproximado (performance.memory legado/opcional). Não é RAMtotal, texturas ouVRAM."},gpu:{available:false,reason:"GPU/VRAM/tempoGPU não expostos por este Canvas2D; conferir ferramentas do navegador."},cpu:{systemPercentAvailable:false,reason:"TemposJS medidos no fluxo principal; não equivalem à porcentagemCPU do computador nem incluem rasterizaçãoGPU/composição assíncrona."},flows,events:[...session.events],eventsDiscarded:session.eventsDiscarded,visibility:[...visibility],resources:resourceSummary(),instrumentation:{enabledHooks:hooks.map(h=>h.label),initializationMs:session.initializationMs,panelUpdatesTotalMs:rounded(session.panelWorkMs),limits:"Medição adiciona custo. Comparar com o mesmo monitor/visibilidade. Fases inclusivas e aninhadas: não somar. Quantis em histogramas de0,5ms; null por overflow acima1000ms, máximo exato. Buffers de eventos/memória/janela limitados; histogramas acumulam. Entradas até próximo quadro não são latência física do monitor. Contagem de tarefas longas é do contexto, não atribuída só ao jogo."}};
  }
  function download(){const report=snapshot();if(!report)return false;const blob=new g.Blob([JSON.stringify(report,null,2)],{type:"application/json"}),url=g.URL.createObjectURL(blob),a=doc.createElement("a");a.href=url;a.download="chaos-crawl-desempenho-"+new Date().toISOString().replace(/[:.]/g,"-")+".json";doc.body.append(a);a.click();a.remove();g.setTimeout(()=>g.URL.revokeObjectURL(url),1000);return true;}
  function node(tag,text){const e=doc.createElement(tag);if(text)e.textContent=text;return e;}
  function button(text,fn){const b=node("button",text);b.type="button";b.addEventListener("click",fn);return b;}
  function ensurePanel(){if(panel)return;panel=node("aside");panel.id="performance-monitor";panel.hidden=true;panel.setAttribute("aria-label","Medidores de desempenho");for(const name of ["keydown","keyup","pointerdown","pointerup","mousedown","mouseup","click"])panel.addEventListener(name,e=>e.stopPropagation());const head=node("header");head.append(node("h2","Desempenho · F8"),button("Ocultar",()=>{panel.hidden=true;}));panel.append(head,node("p","Coleta local. Ocultar mantém a coleta; Parar desliga os medidores."));const dl=node("dl");for(const[key,label]of [["state","Coleta"],["flow","Tela"],["fps","FPS recentes"],["frame","Quadro lento · P99"],["cpu","JS do jogo · média"],["memory","MemóriaJS · parcial"],["tasks","Tarefas acima50ms"]]){const row=node("div"),dd=node("dd","—");row.append(node("dt",label),dd);fields[key]=dd;dl.append(row);}panel.append(dl);const label=node("label","Nome do teste"),input=node("input");input.value=session?.label||"Antes de otimizar";input.maxLength=80;input.addEventListener("input",()=>{if(session)session.label=input.value.slice(0,80);});fields.label=input;label.append(input);panel.append(label);const markLabel=node("label","Trecho (opcional)"),markInput=node("input");markInput.value="Exploração";markInput.maxLength=80;markLabel.append(markInput);panel.append(markLabel);const actions=node("div");actions.className="performance-actions";fields.start=button("Iniciar",()=>{start(input.value);render();});fields.stop=button("Parar",stop);fields.export=button("ExportarJSON",download);actions.append(fields.start,fields.stop,button("Marcar trecho",()=>mark(markInput.value)),fields.export);panel.append(actions);const reset=button("Nova coleta",()=>{stop();start(input.value);});panel.append(node("p","Exporte antes de iniciar uma nova coleta."),reset,node("small","Memória total e GPU: indisponíveis neste painel. JS é uma medição parcial, não o consumo total do jogo. P99 destaca os quadros lentos; fases do relatório não devem ser somadas."));doc.body.append(panel);render();}
  function render(){if(!panel||panel.hidden||!session)return;const n=clock(),samples=recent.filter(e=>n-e.at<=5000),avg=samples.reduce((s,e)=>s+e.delta,0)/samples.length,ms=v=>validNumber(v)?v.toFixed(1)+" ms":"—";fields.state.textContent=active?"Gravando":"Parada";fields.flow.textContent=session.current.scene;fields.fps.textContent=eligible(session.current)&&samples.length?Math.round(1000/avg)+" FPS":"—";fields.frame.textContent=ms(percentile(session.frames,.99));fields.cpu.textContent=ms(session.work.n?session.work.sum/session.work.n:null);fields.memory.textContent=session.memory.available?(session.memory.lastBytes/1048576).toFixed(1)+" MiB":"Indisponível";fields.tasks.textContent=session.longTasksAvailable?String(session.longTasks.n):"Indisponível";fields.start.disabled=active;fields.stop.disabled=!active;fields.export.disabled=!session;}
  function toggle(){ensurePanel();panel.hidden=!panel.hidden;if(!panel.hidden){if(!session)start(fields.label.value);render();}}
  doc.addEventListener("keydown",e=>{if(e.code==="F8"&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();e.stopPropagation();toggle();}},true);
  function input(e){if(!active||e.repeat||e.code==="F8"||e.target?.closest?.("#performance-monitor")||!eligible(session.current))return;const t=clock(),stamp=e.timeStamp;pendingInput=validNumber(stamp)&&stamp>=session.start&&stamp<=t?stamp:t;}
  doc.addEventListener("pointerdown",input,true);doc.addEventListener("keydown",input,true);
  function visibilityChanged(){lastFrame=null;pendingInput=null;if(active){if(visibility.length===60)visibility.shift();visibility.push({atMs:rounded(clock()-session.start),hidden:doc.hidden,focused:doc.hasFocus?doc.hasFocus():true});event("visibilidade");}}
  doc.addEventListener("visibilitychange",visibilityChanged);const windowEvents=typeof g.addEventListener==="function"?g:g.window;windowEvents?.addEventListener("blur",visibilityChanged);windowEvents?.addEventListener("focus",visibilityChanged);
  g.chaosPerformance=Object.freeze({start,stop,mark,snapshot,download,toggle,get active(){return active;}});
})(globalThis);
