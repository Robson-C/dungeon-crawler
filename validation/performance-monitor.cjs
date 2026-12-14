"use strict";
// Deterministic measurement correctness, not a performance benchmark.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict'),crypto=require('crypto');
const root=path.resolve(__dirname,'..'),source=fs.readFileSync(path.join(root,'performance-monitor.js'),'utf8');
class Element {
 constructor(tag){this.tagName=tag;this.children=[];this.hidden=false;this.open=false;this.listeners={};this.textContent='';}
 append(...children){for(const e of children){e.parent=this;this.children.push(e);}}
 setAttribute(k,v){this[k]=v;}
 addEventListener(name,fn){(this.listeners[name]??=[]).push(fn);}
 closest(selector){return selector==='#performance-monitor'&&(this.id==='performance-monitor'||this.parent?.closest(selector));}
 dispatch(name,extra={}){const e={target:this,preventDefault(){this.prevented=true;},stopPropagation(){this.stopped=true;},...extra};for(const fn of this.listeners[name]||[])fn(e);return e;}
 click(){this.clicked=true;this.dispatch('click');}
 remove(){this.removed=true;}
}
function environment({memory=true,longTasks=true}={}){
 let now=100,serial=0,focused=true;const timers=new Map(),ids=new Map(),body=new Element('body'),document=new Element('document');
 for(const name of ['menu','game','character-create','instructions','game-catalog','inventory','level-up','room']){const e=new Element('div');e.id=name;e.hidden=name!=='menu';ids.set(name,e);}
 ids.get('room').width=1792;ids.get('room').height=1024;document.body=body;document.hidden=false;document.hasFocus=()=>focused;document.createElement=t=>new Element(t);document.getElementById=id=>ids.get(id)||null;
 const observers=[],blobs=[],revoked=[],window=new Element('window');class Observer{static supportedEntryTypes=longTasks?['longtask']:[];constructor(fn){this.fn=fn;observers.push(this);}observe(){this.connected=true;}disconnect(){this.connected=false;}emit(entries){if(this.connected)this.fn({getEntries:()=>entries});}}
 const performance={now:()=>now,getEntriesByType:type=>type==='resource'?[{initiatorType:'img',encodedBodySize:100,transferSize:0}]:[{domContentLoadedEventEnd:20,loadEventEnd:40}]};if(memory)performance.memory={usedJSHeapSize:10485760};
 const box={console,performance,document,navigator:{userAgent:'controlled-test'},location:{protocol:'file:'},innerWidth:1280,innerHeight:800,devicePixelRatio:1,PerformanceObserver:Observer,Uint32Array,Blob:class{constructor(parts,options){this.parts=parts;this.type=options.type;blobs.push(this);}},URL:{createObjectURL(){return'blob:test';},revokeObjectURL(u){revoked.push(u);}},setTimeout(fn,ms){const id=++serial;timers.set(id,{fn,ms});return id;},clearTimeout(id){timers.delete(id);},addEventListener:(...args)=>window.addEventListener(...args),cost(ms){now+=ms;}};
 const ctx=vm.createContext(box),run=s=>vm.runInContext(s,ctx);run(`let player=null,floor=null,depth=1,runSeed=42;const state={calls:0};const abilities={tick(){cost(1);},draw(){cost(1);},drawGround(){cost(.5);},inspect(){return{effects:[],missiles:[]};}};function drawRoom(){cost(2);}function drawMinimap(){cost(1);}function showHealth(){cost(.5);}function drawHudPortrait(){cost(.25);}function drawTarget(){cost(.25);}function drawPlayer(){cost(.25);}function drawInventoryFigure(){cost(.25);}function updateSimulation(){state.calls++;cost(2);abilities.tick();}function generateFloor(){cost(8);return 37;}function enterFloor(){depth++;return generateFloor();}function startRun(){player={race:'goblin',characterClass:'guardian',level:1,finished:false};floor={enemies:[{health:2}],drops:[]};}function updateCharacter(){cost(1);}function finishRun(){player.finished=true;}function frame(t){updateSimulation();showHealth();drawMinimap();drawRoom();abilities.drawGround();drawPlayer();abilities.draw();return 123;}`);
 const original=run('frame'),simulation=run('updateSimulation');run(source);
 return {box,run,ids,document,body,observers,blobs,revoked,timers,original,simulation,now:()=>now,setNow:t=>{now=t;},focus:f=>{focused=f;window.dispatch(f?'focus':'blur');},tickPoll(){const t=[...timers].find(([,v])=>v.ms===1000);assert(t);timers.delete(t[0]);t[1].fn();},game(){ids.get('menu').hidden=true;ids.get('game').hidden=false;run('startRun()');},frame(t){now=t;return run(`frame(${t})`);}};
}
const h=environment();assert.equal(h.run('chaosPerformance.active'),false);assert.equal(h.run('frame'),h.original);assert.equal(h.timers.size,0);assert.equal(h.body.children.length,0);assert.equal(h.run('chaosPerformance.snapshot()'),null);
h.game();const before=h.run('JSON.stringify({player,floor,depth,runSeed})');assert(h.run('chaosPerformance.start("antes")'));assert.equal(h.run('chaosPerformance.start("duplicate")'),false);assert.notEqual(h.run('frame'),h.original);assert.equal(h.run('JSON.stringify({player,floor,depth,runSeed})'),before);
assert.equal(h.frame(110),123);h.frame(130);h.frame(150);let report=h.run('chaosPerformance.snapshot()');assert.equal(report.frames.samples,2);assert.equal(report.frames.meanDeliveredFps,50);assert.equal(report.gameJsWork.meanMs,8.25);assert.equal(report.flows.partida.phases.minimapa.meanMs,1);assert.equal(report.flows.partida.phases.simulacao.meanMs,3);assert.equal(report.flows.partida.phases['habilidades-logica'].meanMs,1);assert.equal(report.gpu.available,false);assert.equal(report.cpu.systemPercentAvailable,false);assert.equal(report.memory.firstBytes,10485760);assert(report.resources.limits.includes('não são memória'));
h.frame(250);report=h.run('chaosPerformance.snapshot()');assert.equal(report.frames.over50ms,1);assert.equal(report.frames.maxMs,100);
const count=report.frames.samples;h.ids.get('level-up').open=true;h.frame(270);h.ids.get('level-up').open=false;h.frame(300);assert.equal(h.run('chaosPerformance.snapshot().frames.samples'),count);h.frame(320);assert.equal(h.run('chaosPerformance.snapshot().frames.samples'),count+1);
h.document.hidden=true;h.document.dispatch('visibilitychange');h.frame(340);h.setNow(10000);h.document.hidden=false;h.document.dispatch('visibilitychange');h.frame(10020);assert.equal(h.run('chaosPerformance.snapshot().frames.maxMs'),100);h.focus(false);h.frame(10040);h.focus(true);h.frame(10060);assert.equal(h.run('chaosPerformance.snapshot().frames.maxMs'),100);
h.ids.get('inventory').open=true;h.frame(10080);h.frame(10100);assert.equal(h.run('chaosPerformance.snapshot().flows.inventario.frameIntervals.samples'),1);h.ids.get('inventory').open=false;
h.tickPoll();const now=h.now();h.document.dispatch('pointerdown',{target:h.ids.get('room'),timeStamp:now-1});h.frame(now+20);assert.equal(h.run('chaosPerformance.snapshot().inputToNextSubmittedFrame.samples'),1);
h.observers[0].emit([{startTime:50,duration:100},{startTime:10120,duration:70}]);assert.equal(h.run('chaosPerformance.snapshot().longTasks.samples'),1);
assert.equal(h.run('enterFloor()'),37);assert(h.run('chaosPerformance.snapshot().events.some(e=>e.kind==="andar"&&e.durationMs===8)'));
for(let i=0;i<300;i++)h.run('chaosPerformance.mark("trecho")');assert.equal(h.run('chaosPerformance.snapshot().events.length'),240);assert(h.run('chaosPerformance.snapshot().eventsDiscarded')>0);
h.run('chaosPerformance.toggle()');const panel=h.body.children.find(e=>e.id==='performance-monitor');assert(panel&&!panel.hidden);assert(panel.dispatch('keydown',{code:'KeyW'}).stopped);const key=h.document.dispatch('keydown',{code:'F8',repeat:false});assert(!key.prevented&&!key.stopped&&!panel.hidden);h.run('chaosPerformance.toggle()');assert(panel.hidden);assert(h.run('chaosPerformance.active'));assert(h.run('chaosPerformance.download()'));assert.equal(JSON.parse(h.blobs[0].parts.join('')).schema,'chaos-crawl-performance');
h.run('chaosPerformance.stop()');assert.equal(h.run('frame'),h.original);assert.equal(h.run('updateSimulation'),h.simulation);assert(!h.observers[0].connected);assert.equal(h.run('chaosPerformance.stop()'),false);assert.equal(h.run('chaosPerformance.snapshot().active'),false);const stoppedCount=h.run('chaosPerformance.snapshot().frames.samples');h.frame(h.now()+20);assert.equal(h.run('chaosPerformance.snapshot().frames.samples'),stoppedCount);
const fallback=environment({memory:false,longTasks:false});fallback.game();fallback.run('chaosPerformance.start()');fallback.frame(110);fallback.frame(130);assert.equal(fallback.run('chaosPerformance.snapshot().memory.available'),false);assert.equal(fallback.run('chaosPerformance.snapshot().gpu.available'),false);fallback.run('chaosPerformance.stop()');assert.equal(fallback.run('frame'),fallback.original);
// Wrappers preserve receiver, return value and exceptions, including restart.
h.run('chaosPerformance.start();globalThis.expectedError=new Error("original");drawTarget=function(){throw expectedError;};chaosPerformance.stop();');
h.run('chaosPerformance.start()');assert.throws(()=>h.run('drawTarget()'),e=>e===h.run('expectedError'));h.run('chaosPerformance.stop()');
// Preserve the source baseline; this one-way import has its own reviewed receipt.
function verifyHistoricalSnapshot(){
const receiptPath=path.join(root,'docs/integracoes/goblin-monitor-20261206/receipt.json');
const receipt=fs.existsSync(receiptPath)?JSON.parse(fs.readFileSync(receiptPath)):null;
const base=JSON.parse(fs.readFileSync(path.join(root,'docs/desempenho/base-medidores.json'))),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
for(const [f,hash]of Object.entries(receipt?receipt.monitorProtectedHashes:base.hashes)){
 let b=fs.readFileSync(path.join(root,f));
 if(!receipt&&f==='index.html')b=Buffer.from(b.toString().replace('  <link rel="stylesheet" href="performance-monitor.css">\n','').replace('  <script src="performance-monitor.js" defer></script>\n',''));
 assert.equal(sha(b),hash,f+' matches the reviewed integration or original isolated monitor baseline');
}

}
const functionalOnly=process.argv.includes("--functional");
if(!functionalOnly)verifyHistoricalSnapshot();
const result={passed:true,historicalSnapshotChecked:!functionalOnly,kind:'deterministic correctness; not benchmark',coverage:['off by default/no timer','exact elapsed/FPS/stalls/phases','inclusive timers','background/focus/pause exclusions','inventory scene','input-to-frame proxy','optional APIs','bounded buffers','manual export','panel key isolation/no F8','returns/exceptions/restoration/restart'],nativeBrowser:false};console.log(JSON.stringify(result));
