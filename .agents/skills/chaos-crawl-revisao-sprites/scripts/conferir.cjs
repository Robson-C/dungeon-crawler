"use strict";
// Conferir um pacote gravado, sem reescrever resultados ou tocar na partida.
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const assert=require("node:assert/strict");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath),__dirname]}));
const base=path.resolve(__dirname,"../../../../docs/arte/revisao-sprites");
const [id,label]=process.argv.slice(2);
assert([id,label].every(v=>v&&/^[a-z0-9-]+$/.test(v)),"Informe ID e revisão.");
const dir=path.join(base,label,id),read=f=>fs.readFileSync(path.join(dir,f),"utf8");
const d=JSON.parse(read("medidas.json")),html=read("revisao.html");
assert.equal(d.id,id);
assert.equal(new Set(d.frames.map(f=>f.pose)).size,53);
assert.equal(d.frames.filter(f=>f.archive).length,4);
assert.equal(d.frames.filter(f=>!f.archive).length,80);
assert.equal(Object.keys(d.sequences).length,8);
if(d.motion){
  assert.equal(d.motion.links.length,48);
  for(const [dir,seq] of Object.entries(d.sequences)){
    const links=d.motion.links.filter(l=>l.dir===dir);
    assert.deepEqual(links.map(l=>l.start.from),[seq.ataque[0],...seq.corrida].map(([i])=>d.frames[i].pose));
    assert(links.every(l=>l.return.to===l.start.from && l.start.to.endsWith(":5") && l.return.from.endsWith(":8")));
    assert.equal(d.motion.directions[dir].poses.length,seq.corrida.length);
  }
  for(const w of d.motion.warnings)assert(d.alerts.some(a=>a.dir===w.dir&&a.kind==="corrida"&&a.at===w.at&&a.flags.includes(w.reason)));
}
assert(d.frames.every(f=>f.visible>=0&&f.visible<=100&&f.top<f.foot));
for(const [key,cycles] of Object.entries(d.sequences)){
  for(const [kind,seq] of Object.entries(cycles)){
    assert.equal(seq.length,kind==="ataque"?5:["L","O"].includes(key)?8:4);
    assert(seq.every(([i,t])=>!d.frames[i].archive&&d.frames[i].dir===key&&t>0));
    const total=seq.reduce((n,[,t])=>n+t,0);
    assert(Math.abs(total-(kind==="ataque"?400+d.duration:36000/d.speed))<.01);
  }
}
for(const [a,b] of [["L","O"],["NE","NO"],["SE","SO"]]){
  for(const kind of ["corrida","ataque"])d.sequences[a][kind].forEach(([j],i)=>{
    const l=d.frames[j],r=d.frames[d.sequences[b][kind][i][0]];
    assert.equal(l.pose,r.pose);assert.deepEqual(l.grip,r.grip);
    assert(Math.abs(l.marker[0]+r.marker[0]-d.W)<.2);
    assert.equal(l.marker[1],r.marker[1]);assert.equal(l.behind,r.behind);
  });
}
if(label==="piloto-01"&&id==="demon-scholar"){
  for(const [dir,from,to] of [["N","2:1","2:2"],["N","2:4","2:1"],["NE","4:0","4:5"],["L","5:3","5:4"]]){
    assert(d.alerts.some(a=>a.dir===dir&&a.from===from&&a.to===to));
  }
  const north=d.sequences.N.corrida.map(([i])=>d.frames[i].visible);
  assert(north[0]>70&&north.slice(1).every(n=>n<25));
}
if(label==="piloto-01"&&id==="human-berserker"){
  assert(!d.alerts.some(a=>a.kind==="corrida"&&["L","O"].includes(a.dir)));
}
async function testViewer(){
  // DOM mínimo com decodificação e pintura reais no Canvas de teste.
  const nodes={},create=tag=>tag==="canvas"?raster.createCanvas(1,1):{
    children:[],append(...v){this.children.push(...v);},replaceChildren(){this.children=[];},setAttribute(k,v){this[k]=v;}
  };
  for(const [,tag,key] of html.matchAll(/<(\w+)[^>]*? id="([^"]+)"/g))nodes[key]=create(tag);
  nodes.armed.checked=nodes.point.checked=true;
  let tick,stamp=0;
  const document={getElementById:k=>nodes[k],createElement:create,addEventListener(){}};
  const env=vm.createContext({Image:raster.Image,document,performance:{now:()=>stamp},
    requestAnimationFrame(f){tick=f;return 1;},cancelAnimationFrame(){tick=null;}});
  const script=html.match(/<script>([^]*?)<\/script>/)[1];
  await vm.runInContext(script,env);
  assert.equal(nodes.name.textContent,d.title,nodes.hint.textContent);
  assert.equal(vm.runInContext("JSON.stringify(data)",env),JSON.stringify(d));
  assert.equal(nodes.dirs.children.length,8);assert.equal(nodes.cases.children.length,d.alerts.length);
  const pixels=()=>nodes.current.toBuffer("image/png");
  const armed=pixels();nodes.armed.checked=false;nodes.armed.onchange();assert(!pixels().equals(armed));
  const marked=pixels();nodes.point.checked=false;nodes.point.onchange();assert(!pixels().equals(marked));
  nodes.armed.checked=true;nodes.armed.onchange();
  for(const [i,direction] of Object.keys(d.sequences).entries()){
    nodes.dirs.children[i].onclick();
    for(const [kind,seq] of Object.entries(d.sequences[direction])){
      nodes.kind.value=kind;nodes.kind.onchange();
      for(const [j] of seq){assert.equal(nodes.now.textContent,d.frames[j].pose);nodes.forward.onclick();}
      assert.equal(nodes.now.textContent,d.frames[seq[0][0]].pose);
      nodes.back.onclick();assert.equal(nodes.now.textContent,d.frames[seq.at(-1)[0]].pose);
    }
  }
  nodes.dirs.children[0].onclick();nodes.kind.value="corrida";
  for(const speed of [1,.5,.25]){
    nodes.kind.onchange();nodes.speed.value=speed;nodes.play.onclick();
    const t=d.sequences.L.corrida[0][1]/speed;
    stamp+=t-.5;tick(stamp);assert.equal(nodes.now.textContent,"5:0");
    stamp+=1;tick(stamp);assert.equal(nodes.now.textContent,"5:1");
    nodes.play.onclick();assert.equal(tick,null);
  }
  for(const [i,a] of d.alerts.entries()){
    nodes.cases.children[i].onclick();assert.equal(nodes.pair.textContent,a.from+" → "+a.to);
    nodes.nextFlag.onclick();const next=d.alerts[(i+1)%d.alerts.length];
    assert.equal(nodes.pair.textContent,next.from+" → "+next.to);
  }
  for(const f of ["marcadores.png","espada.png"]){
    const im=await raster.loadImage(path.join(dir,f));assert.equal(im.width,d.W*9);assert.equal(im.height,(d.H+28)*6);
  }
  console.log(id,"OK · 53 poses, 80 estados, 8 direções, 3 velocidades e",d.alerts.length,"alertas. DOM simulado.");
}
testViewer().catch(err=>{console.error(err);process.exitCode=1;});
