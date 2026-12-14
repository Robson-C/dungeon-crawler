"use strict";
// DOM mínimo para carregar a página local, usando os PNG/WebP e renderizadores do jogo.
const fs=require("node:fs"), vm=require("node:vm"), path=require("node:path");
const assert=require("node:assert/strict");
const root=path.resolve(__dirname,"..");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath),root]}));
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
const manifest=JSON.parse(read("assets/characters/runtime-50/manifest.json"));
const html=read("visor-sprites.html"), entry=read("index.html"),game=read("game.js");
const duration=Number(game.match(/const swingDuration = (\d+);/)[1]);
const speed=Number(game.match(/const speed = (\d+);/)[1]);
const blade=vm.runInNewContext("("+game.match(/function bladePose\([^]*?\n\}/)[0]+")",
  {swing:{direction:0},swingDuration:duration});
const times=[0,0,0,0];
for(let t=0;t<duration;t++){
  const {phase,sweep}=blade(0,0,t);
  times[phase>=.83?3:sweep<.22?0:sweep<.76?1:2]++;
}
const nodes={}, activeDraws=new Set(), loaded=new Set();
let tick, keydown, stamp=0, expected, scriptCount=0;
function create(tag) {
  if(tag==="canvas"){
    const cv=raster.createCanvas(544,448),g=cv.getContext("2d"),draw=g.drawImage.bind(g);
    g.drawImage=(im,...args)=>{
      if(im instanceof raster.Image && args[2]===160 && args[3]===144){
        const src=im.src.toString().replaceAll("\\","/");
        assert(src.endsWith(expected.main)||src.endsWith(expected.lateral),src);
        activeDraws.add(src);
      }
      return draw(im,...args);
    };
    return cv;
  }
  return {tagName:tag.toUpperCase(),children:[],style:{setProperty(){}},
    append(...v){this.children.push(...v);},replaceChildren(){this.children=[];},
    setAttribute(k,v){this[k]=v;}};
}
for(const [,tag,id] of html.matchAll(/<(\w+)[^>]*? id="([^"]+)"/g))nodes[id]=create(tag);
nodes.speed.value="1";nodes.armed.checked=true;
function load(file){
  assert(!loaded.has(file),file);
  if(!file.startsWith("tools/"))assert(entry.includes('src="'+file+'"'),file);
  loaded.add(file);
  return vm.runInContext(read(file),env,{filename:file});
}
const document={createElement:create,getElementById:k=>nodes[k],
  addEventListener(type,fn){if(type==="keydown")keydown=fn;},
  head:{append(tag){scriptCount++;load(tag.src);tag.onload();}}};
const env=vm.createContext({document,Image:raster.Image,console,setTimeout,clearTimeout,
  Option:class{constructor(name,value){this.name=name;this.value=value;}},
  matchMedia:()=>({matches:false}),performance:{now:()=>stamp},
  requestAnimationFrame(fn){tick=fn;return 1;},cancelAnimationFrame(){tick=null;}});
const label=()=>nodes["now-label"].textContent.split(" · ")[1];
const click=id=>nodes[id].onclick();
const key=code=>keydown({key:code,code,target:{tagName:"BODY"},preventDefault(){}});
const pixels=id=>Buffer.from(nodes[id].getContext("2d").getImageData(0,0,544,448).data.buffer);
const jump=ms=>{stamp+=ms;tick(stamp);};
function want(id){
  const s=manifest.characters[id];activeDraws.clear();
  expected={main:manifest.sources[s.main].file,lateral:manifest.sources[s.lateral].file};
}
async function pick(id){
  want(id);
  [nodes.race.value,nodes.job.value]=id.split("-");
  await nodes.job.onchange();
  assert.equal(nodes.loading.textContent,"",id+" "+nodes.loading.textContent);
  assert(!nodes.panel.disabled);
}
async function main(){
  process.chdir(root);
  want("human-adventurer");
  for(const [,file] of html.matchAll(/<script src="([^"]+)"/g))load(file);
  for(let i=0;nodes.panel.disabled&&i<300;i++)await new Promise(resolve=>setTimeout(resolve,20));
  assert(!nodes.panel.disabled,nodes.loading.textContent);
  assert.equal(nodes.hero.textContent,"Humano / Aventureiro");
  assert.equal(nodes.race.children.length,10);assert.equal(nodes.job.children.length,10);
  assert.equal(nodes.directions.children.length,8);
  assert.equal(label(),"5:0");
  for(const [index,n] of [[5,4],[7,4],[4,8]]){
    nodes.directions.children[index].onclick();
    nodes.strip.children[1].onclick();
    const original=pixels("current");
    nodes.opposite.checked=true;nodes.opposite.onchange();
    const partner=1+n/2;
    assert(nodes["prev-label"].textContent.endsWith(nodes.strip.children[partner].children[1]));
    const opposite=pixels("previous");
    nodes.strip.children[partner].onclick();
    assert(opposite.equals(pixels("current")) && original.equals(pixels("previous")));
    nodes.strip.children[1].onclick();
    for(const id of ["overlay","guides"]){
      nodes[id].checked=true;nodes[id].onchange();
      assert(!original.equals(pixels("current")));
      nodes[id].checked=false;nodes[id].onchange();
      assert(original.equals(pixels("current")));
    }
    click("attack");assert(nodes.opposite.disabled);
    nodes.strip.children[4].onclick();const end=pixels("current");
    click("resumePair");assert(end.equals(pixels("previous"))&&original.equals(pixels("current")));
    click("resumePair");assert(end.equals(pixels("current")));
    click("run");nodes.opposite.checked=false;nodes.opposite.onchange();
  }
  nodes.strip.children[0].onclick();
  for(const rate of [1,.5,.25]){
    nodes.speed.value=String(rate);nodes.speed.onchange();
    click("run");nodes.strip.children[0].onclick();click("play");
    jump(36000/speed/8/rate-.25);assert.equal(label(),"5:0");
    jump(.25);assert.equal(label(),"5:1");
    click("attack");
    assert.equal(nodes["prev-label"].textContent,"Corrida · 5:1");
    for(let j=0;j<4;j++){
      const ms=times[j]/rate;
      for(let k=0;k<ms-1;k+=100)jump(Math.min(ms-1-k,100));
      assert.equal(label(),"0:"+(j+5));jump(1);
    }
    assert.equal(tick,null);
    key("Space");assert.equal(label(),"5:1");key("Space");assert.equal(tick,null);
  }
  nodes.speed.value="1";click("run");nodes.strip.children[6].onclick();
  const armed=pixels("current");nodes.armed.checked=false;nodes.armed.onchange();
  const bare=pixels("current");assert(!Buffer.from(armed).equals(bare));
  nodes.marker.checked=true;nodes.marker.onchange();assert(!Buffer.from(bare).equals(pixels("current")));
  assert.equal(label(),"5:6");key("KeyA");assert.equal(label(),"0:5");
  key("ArrowLeft");assert.equal(label(),"5:6");key("ArrowRight");assert.equal(label(),"0:5");
  nodes.armed.checked=true;nodes.armed.onchange();nodes.marker.checked=false;nodes.marker.onchange();
  click("run");assert.equal(label(),"5:6");click("play");
  const forward=[1,2,3,4];
  for(const [dir,row,cycle] of [[6,1,[4,3,2,1]],[2,2,forward],[5,3,forward],[7,3,forward],[3,4,forward],[1,4,forward]]){
    nodes.directions.children[dir].onclick();
    for(const rate of [1,.5,.25]){
      nodes.speed.value=String(rate);nodes.speed.onchange();
      click("run");nodes.strip.children[0].onclick();click("play");
      for(const col of [...cycle,...cycle]){
        assert.equal(label(),row+":"+col);
        const ms=36000/speed/4/rate;
        for(let t=0;t<ms;t+=100)jump(Math.min(ms-t,100));
      }
      assert.equal(label(),row+":"+cycle[0]);click("play");
    }
  }
  nodes.speed.value="1";nodes.speed.onchange();
  const rows=[0,4,2,4,0,3,1,3];
  let combos=0,transitions=0;
  const ids=Object.keys(manifest.characters);
  for(const id of ["human-adventurer",...ids.filter(v=>v!=="human-adventurer")]){
    await pick(id);
    for(const [i,btn] of nodes.directions.children.entries()){
      btn.onclick();click("run");
      const r=rows[i],count=r===0?8:4;
      assert.equal(nodes.strip.children.length,count);
      const n=id==="human-adventurer"?count:1;
      for(let k=0;k<n;k++){
        const p=n>1?k:(i+combos)%count;
        const from=r===0?"5:"+p:r+":"+(id==="human-adventurer" && r===1 ? [4,3,2,1][p] : p+1);
        nodes.strip.children[p].onclick();assert.equal(label(),from);
        const last=pixels("current");
        click("attack");assert.equal(tick,null);
        assert.equal(nodes["prev-label"].textContent,"Corrida · "+from);
        assert(last.equals(pixels("previous")),id+" "+from);
        assert.equal(label(),r+":5");click("back");assert.equal(label(),from);
        for(let c=5;c<=8;c++){click("forward");assert.equal(label(),r+":"+c);}
        click("run");assert.equal(label(),from);transitions++;
      }
      click("idle");assert.equal(label(),r+":0");click("attack");
      assert.equal(nodes["prev-label"].textContent,"Repouso · "+r+":0");
      assert.equal(label(),r+":5");
    }
    assert.equal(activeDraws.size,2,id);
    combos++;
    if(combos%10===0)console.log("Origens conferidas:",combos);
    if(global.gc)global.gc();
  }
  assert.equal(combos,100);assert.equal(scriptCount,198);
  const old=pickStale("demon","guardian");
  const next=pickStale("anomaly","healer");
  await pick("human-adventurer");await Promise.all([old,next]);
  assert.equal(nodes.hero.textContent,"Humano / Aventureiro");
  console.log(combos,"origens, 8 direções,",transitions,"transições de corrida e 800 de repouso. Quadros, ataques, marcadores, velocidades e troca rápida OK.");
}
function pickStale(r,j){nodes.race.value=r;nodes.job.value=j;return nodes.race.onchange();}
main().catch(e=>{console.error(e);process.exitCode=1;});
