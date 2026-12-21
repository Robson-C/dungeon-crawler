"use strict";
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../../../docs/arte/revisao-sprites/humano-esqueleto-01');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const {createCanvas}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const {cycle,dt,floor,step}=require(path.join(root,'rig.js'));
const near=(x,y)=>assert(Math.abs(x-y)<1e-6,[x,y].join(' != '));
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function inspect(rows){
 assert.equal(rows.length,8);
 for(const [i,p] of rows.entries()){
  for(const k of ['near','far']){
   const s=p[k],a=rows.at(i-1)[k],j=(i+(k==='far'?4:0))%8;
   near(dist(s.hip,s.knee),58);near(dist(s.knee,s.ankle),59);
   near(dist(s.elbow,s.shoulder),36);near(dist(s.elbow,s.hand),40);
   near(dist(s.heel,s.toe),37);
   assert(dist(a.knee,s.knee)<step*1.15,'salto do joelho');
   assert(dist(a.ankle,s.ankle)<step*1.75);
   assert((s.knee[0]-s.hip[0])*(s.ankle[1]-s.hip[1])>(s.ankle[0]-s.hip[0])*(s.knee[1]-s.hip[1]),'joelho invertido');
   const angle=(360+s.deg-Math.atan2(s.knee[1]-s.ankle[1],s.knee[0]-s.ankle[0])*180/Math.PI)%360;
   assert(angle>50&&angle<140,'torção do pé');
   if(j===1||j===2)near(s.heel[1],floor);
   if(j===3)assert(s.heel[1]<floor);
   if(j===2||j===3)near(s.toe[0]+step,a.toe[0]);
   if(j>=1&&j<=3)near(s.toe[1],floor);
   else assert(Math.max(s.heel[1],s.toe[1])<floor);
   if(j===6||j===7||j===0)assert(s.ankle[0]>s.hip[0]&&s.knee[0]>s.hip[0]&&s.ankle[0]>a.ankle[0]);
  }
 }
}
inspect(cycle);
assert.deepEqual(JSON.parse(read('poses.json')),{step,floor,dt,cycle});
for(const change of [p=>p.near.deg=0,p=>p.near.knee[1]+=15,p=>[p.near,p.far]=[p.far,p.near]]){
 let bad=structuredClone(cycle);change(bad[5]);assert.throws(()=>inspect(bad));
}
assert.throws(()=>inspect([...cycle].reverse()));
const html=read('comparar.html'),els={},listeners={};let tick;
const element=()=>({children:[],append(...args){this.children.push(...args)},setAttribute(k,v){this[k]=v}});
for(const [,tag,id] of html.matchAll(/<(\w+)[^>]*? id="([^"]+)"/g))els[id]=tag==='canvas'?createCanvas(640,576):element();
els.pair.value='1';els.only.value='both';els.rate.value='.25';
const doc={getElementById:id=>els[id],createElement:t=>t==='canvas'?createCanvas(320,288):element(),addEventListener:(k,f)=>listeners[k]=f};
const ctx=vm.createContext({document:doc,requestAnimationFrame:f=>{tick=f;return 1},cancelAnimationFrame(){}});
vm.runInContext(read('rig.js'),ctx);
vm.runInContext(html.match(/<script>([^]*?)<\/script>/)[1],ctx);
assert.equal(els.strip.children.length,8);let count=0;
for(const mirror of [false,true])for(const fixed of [false,true])for(const only of ['near','far','both'])for(const rate of [.25,.5,1]){
 els.mirror.checked=mirror;els.fixed.checked=fixed;els.only.value=only;els.rate.value=rate;
 els.pair.value=fixed?'4':'1';els.color.checked=rate!==1;els.blade.checked=only==='both';els.guides.checked=fixed;
 els.strip.children[7].onclick();els.play.onclick();tick(0);
 for(let i=0;i<8;i++){
  tick((i+1)*dt/rate);assert(els.curr.textContent.endsWith('5:'+i));
  assert(els.prev.textContent.endsWith('5:'+((i+8-Number(els.pair.value))%8)));
 }
 els.play.onclick();els.next.onclick();assert(els.curr.textContent.endsWith('5:0'));els.back.onclick();count++;
}
console.log('OK · oito poses, apoio, joelhos, tornozelos, extensão, ciclo invertido e 3 mutações. Ciclos simulados',count);
