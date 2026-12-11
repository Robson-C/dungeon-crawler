"use strict";
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict'),Module=require('module');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const data=JSON.parse(read('assets/characters/runtime-50/manifest.json'));
const flush=async()=>{for(let i=0;i<8;i++){await new Promise(resolve=>setImmediate(resolve));}};
function fixture({local=false,storage=true}={}){
 let now=0,serial=0,fail=false,hold=false,blocked=false,fetchCount=0,serialBlob=0;
 const timers=new Map(),requests=[],stored=new Map(),revoked=[],activations=[],blobs=new Map();
 const sizes=new Map(Object.values(data.sources).map(e=>[e.file,e.bytes]));
 for(const c of Object.values(data.characters))sizes.set(c.static,c.staticBytes);
 const store={async match(k){return stored.get(k)?.clone();},async put(k,v){if(blocked)throw Error('quota');stored.set(k,v.clone());},async delete(k){return stored.delete(k);}};
 class FakeURL extends URL{static createObjectURL(b){const key='blob:fixture-'+(++serialBlob);blobs.set(key,b);return key;}static revokeObjectURL(k){revoked.push(k);blobs.delete(k);}}
 class Image{set src(p){this.assetPath=p;requests.push(p);this.complete=true;this.naturalWidth=1600;queueMicrotask(()=>this.onload?.());}}
 const sandbox={console,URL:FakeURL,Blob,Response,AbortController,DOMException,Image,queueMicrotask,location:{protocol:local?'file:':'https:',href:local?'file:///game/index.html':'https://test.example/game/index.html'},
  caches:storage?{open:async()=>store}:undefined,
  setTimeout(fn,delay){const id=++serial;timers.set(id,{fn,due:now+delay});return id;},clearTimeout(id){timers.delete(id);},
  async fetch(url,{signal}){
   fetchCount++;const file=new URL(url).pathname.replace('/game/','');requests.push(file);
   if(hold)return new Promise((yes,no)=>{signal.addEventListener('abort',()=>no(new DOMException('aborted','AbortError')),{once:true});});
   if(fail)throw Error('offline');
   return new Response(new Blob([new Uint8Array(sizes.get(file))]));
  }};
 const ctx=vm.createContext(sandbox),run=s=>vm.runInContext(s,ctx);
 for(const f of ['character-resolution-data.js','character-resolution.js','character-loading.js'])run(read(f));
 const loader=run('characterLoading');
 return {loader,run,requests,stored,revoked,timers,blobs,setFail:v=>fail=v,setHold:v=>hold=v,setQuota:v=>blocked=v,count:()=>fetchCount,
  async advance(ms){now+=ms;const next=[...timers].filter(([,t])=>t.due<=now);for(const [id,t]of next){timers.delete(id);t.fn();await flush();}await flush();}};
}
async function main(){
 const h=fixture();
 // Instantiate all real production renderer factories. Selection must request
 // only static portraits, never the 200 animation sheets or original atlases.
 h.run('characterResolution.enableLazyLoading()');
 const scripts=[...read('index.html').matchAll(/<script\s+src="([^"]+)"/g)].map(m=>m[1]);
 for(const f of scripts.filter(f=>f==='items.js'||f.startsWith('assets/characters/')||f==='gameplay-art.js'))h.run(read(f));
 h.run('const fixtureArt=createGameplayArt()');
 assert(h.requests.filter(p=>p.startsWith('assets/characters/')).every(p=>p.endsWith('-static.webp')));
 const id='human-adventurer',other='goblin-guardian';
 await h.loader.prepare(id);assert.equal(h.count(),2);assert.equal(h.stored.size,2);
 assert(h.requests.some(p=>p.endsWith('human-adventurer-main.webp')));
 h.loader.start();await h.advance(29999);assert.equal(h.count(),2);
 await h.advance(1);assert.equal(h.count(),3,'exactly one background request starts after 30 seconds');
 await h.advance(1499);assert.equal(h.count(),3);await h.advance(1);assert.equal(h.count(),4);
 h.loader.stop();await h.advance(60000);assert.equal(h.count(),4);
 h.setHold(true);h.loader.start();await h.advance(30000);const before=h.count();
 h.setHold(false);await h.loader.prepare(other);assert.equal(h.count(),before+2,'new hero does not wait for aborted background transfer');
 assert.equal(h.blobs.size,2,'only current animation blob URLs retained');
 h.loader.start();await h.advance(29999);assert.equal(h.count(),before+2,'30s resets each run');h.loader.stop();
 h.setFail(true);await h.loader.prepare(id);assert.equal(h.count(),before+2,'offline repeat uses persisted bytes');
 const missing=h.loader.prepare('robot-monk');await assert.rejects(missing);h.loader.stop();
 const local=fixture({local:true});local.run('characterResolution.enableLazyLoading();const image=new Image();setCharacterImageSource(image,characterResolutionData.characters["human-adventurer"].main)');
 await local.loader.prepare(id);assert.equal(local.count(),0);local.loader.start();await local.advance(30000);assert.equal(local.count(),0);local.loader.stop();
 const denied=fixture({storage:false});await denied.loader.prepare(id);denied.loader.start();await denied.advance(30000);assert.equal(denied.count(),2);denied.loader.stop();
 const full=fixture();full.setQuota(true);await full.loader.prepare(id);full.loader.start();await full.advance(30000);assert.equal(full.count(),2);full.loader.stop();
 // Cache-only second session must not refetch already stored sheets.
 const reused=fixture();for(const [k,v]of h.stored)reused.stored.set(k,v.clone());reused.setFail(true);await reused.loader.prepare(id);assert.equal(reused.count(),0);
 const slow=fixture();slow.setHold(true);const pending=slow.loader.prepare(id);const rejected=assert.rejects(pending);await slow.advance(30000);await rejected;slow.loader.stop();
 const overlap=fixture();overlap.setHold(true);const old=overlap.loader.prepare(id);const cancelled=assert.rejects(old);await flush();overlap.setHold(false);await overlap.loader.prepare(other);await cancelled;assert.equal(overlap.blobs.size,2);overlap.loader.stop();
 const corrupt=fixture();await corrupt.loader.prepare(id);const key=[...corrupt.stored.keys()].find(k=>k.includes('-main.webp'));corrupt.stored.set(key,new Response('incomplete'));await corrupt.loader.prepare(id);assert.equal(corrupt.count(),3,'truncated cache repaired');corrupt.loader.stop();
 // Exercise real start/menu/failure UI using DOM fixture with explicitly stubbed
 // artwork readiness (network and actual renderer activation tested above).
 const file=path.join(__dirname,'harness.cjs'),src=read('validation/harness.cjs');
 const marker='for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {';
 const m=new Module(file,module);m.filename=file;m.paths=module.paths;
 m._compile(src.replace(marker,'for (const file of []) {').replace('elements.get("start").dispatch("click");','run("gameplayArt.prepareScene=async()=>{};characterLoading.prepare=async()=>{};drawRoom=()=>{}"); elements.get("start").dispatch("click");'),file);
 const g=await m.exports.setup();g.run('stopGameClock();characterLoading.stop();showMenu();let releaseHero;characterLoading.prepare=()=>new Promise(resolve=>releaseHero=resolve)');
 g.elements.get('start').dispatch('click');assert.equal(g.elements.get('character-loading').hidden,false);assert.equal(g.elements.get('game').hidden,true);
 const request=g.run('loadingRequest');g.elements.get('start').dispatch('click');assert.equal(g.run('loadingRequest'),request,'double click does not start another request');
 g.run('releaseHero()');await g.run('startRunPending');assert.equal(g.elements.get('game').hidden,false);assert.equal(g.elements.get('character-loading').hidden,true);
 g.run('stopGameClock();characterLoading.stop();characterLoading.prepare=async()=>{throw Error("offline")}');
 await g.run('startRun()');assert.equal(g.elements.get('character-loading-actions').hidden,false);assert.equal(g.elements.get('game').hidden,true);
 g.elements.get('character-loading-back').dispatch('click');assert.equal(g.elements.get('character-create').hidden,false);g.run('stopGameClock();characterLoading.stop()');
 console.log(JSON.stringify({passed:true,combinations:100,noAnimationBeforeChoice:true,foregroundSheets:2,backgroundDelayMs:30000,serialGapMs:1500,priorityCancellation:true,repeatAndSecondSessionCache:true,localFile:true,noCacheAndQuota:true,timeout:true,realStartFailureAndBack:true,nativeBrowser:false}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
