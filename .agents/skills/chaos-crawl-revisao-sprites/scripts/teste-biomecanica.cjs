"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const assert=require("node:assert/strict");
const {analyze,review,attach,scale}=require("./biomecanica.cjs");
const reference=require("../references/marcos-laterais.json");
const root=path.resolve(__dirname,"../../../..");
const docs=path.join(root,"docs/arte/revisao-sprites");
const baseline=require(path.join(docs,"lateral-04/human-adventurer/medidas.json"));
const has=(view,code)=>view.rows.some(r=>r.flags.some(f=>f.code===code));
const permute=(rows,order)=>order.map(i=>rows[i]);
const reverse=[7,6,5,4,3,2,1,0],swap=[0,2,1,3,4,6,5,7];
const phaseReset=rs=>rs.map((r,i)=>({...r,marks:{...r.marks,phase:i}}));
const test=rows=>analyze(rows,72);
function regression(){
  const data=structuredClone(baseline);
  const original=data.alerts.length;
  const audit=attach(data);
  assert.equal(data.alerts.length,original+8);
  assert.equal(audit.visual,"pendente");
  assert.equal(Object.keys(audit.golpes.direcoes).length,8);
  const armed=structuredClone(baseline);
  armed.arcos={S:{flags:["contato fora da direção"]}};
  assert.equal(attach(armed).golpes.direcoes.S.status,"rever");
  assert(armed.alerts.some(a=>a.kind==="ataque"&&a.dir==="S"&&a.to==="1:6"&&a.flags.includes("contato fora da direção")));
  for(const dir of ["L","O"]){
    const view=audit.views[dir];
    assert.equal(view.rows[5].dx.far,-77);
    assert.equal(view.rows[5].from,"5:4");
    assert.equal(view.rows[0].from,"5:7");
    assert.equal(view.rows[5].drift.far,undefined);
    assert.equal(view.rows[6].drift.far,1.56);
    assert(view.rows[5].flags.some(f=>f.code==="aterrissagem"));
    assert(has(view,"deslizamento"));
    assert(!has(view,"inversao")&&!has(view,"ordem"));
    assert.equal(view.pending,true);
    const altered=structuredClone(data);
    altered.hashes[audit.atlas]="nova arte";
    assert.equal(review(altered).status,"inconclusivo");
    const missing=structuredClone(reference[data.id]);
    delete missing.poses["5:7"];
    assert(review(data,missing).pending);
  }
  // Animação de controle com avanço de 4,5 e sola estável ao apoiar.
  const leg=[[225,227],[205,251],[155,251],[105,251],[95,227],[110,185],[150,185],[200,190]];
  const good=leg.map((p,i)=>{
    const other=leg[(i+4)%8],k=i%4,sole=k?[200-(k-1)*4.5/scale,263]:null;
    return {ms:62.5,pose:"5:"+i,marks:{phase:i,near:p,far:other,sole,
      support:!k?"flight":i<4?"near":"far",hip:[155,k===1?175:165],
      hand:[180,144],free:[110,149],shoulder:[145,110],elbow:[140,130],
      kneeNear:[p[0]*.45+85,200],kneeFar:[other[0]*.45+85,200]}};
  });
  assert.equal(test(good).status,"sem alerta");
  assert.equal(test([...good.slice(3),...good.slice(0,3)]).status,"sem alerta");
  assert(has(test(permute(good,reverse)),"inversao"));
  assert(has(test(permute(good,swap)),"ordem"));
  assert(has(test(phaseReset(permute(good,swap))),"sentido"));
  const repeat=structuredClone(good);repeat[7]=repeat[0];
  assert(has(test(repeat),"repeticao")&&has(test(repeat),"imovel"));
  const slip=structuredClone(good);slip[2].marks.sole=[185,263];
  assert(has(test(slip),"deslizamento"));
  const jump=structuredClone(good);jump[7].marks.elbow=[240,122];
  assert(test(jump).rows[0].flags.some(f=>f.code==="articulacao"));
  const weight=structuredClone(good);weight[1].marks.hip=[155,148];
  assert(has(test(weight),"peso"));
  const missing=structuredClone(good);delete missing[2].marks.elbow;
  assert.equal(test(missing).status,"inconclusivo");
  assert.throws(()=>test(good.slice(1)));
}
async function viewer(){
  const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath),__dirname]}));
  const html=fs.readFileSync(path.join(docs,"biomecanica-01/comparar.html"),"utf8");
  const src=html.match(/<script>([^]*?)<\/script>/)[1];
  const cases=JSON.parse(src.match(/const \{cases,scale\}=(.*);/)[1]).cases;
  assert.equal(cases.length,2);
  const nodes={},cache=new Map();
  for(const c of cases){
    const rows=c.report.views.L.rows;
    assert.equal(test(rows).status,"rever");
    assert(has(test(rows),"aterrissagem"));
    assert(has(test(phaseReset(permute(rows,reverse))),"inversao"));
    assert(has(test(permute(rows,swap)),"ordem"));
    assert(has(test(phaseReset(permute(rows,swap))),"sentido"));
    assert.deepEqual(c.report.views.L,c.report.views.O);
    for(const url of c.films){
      const img=await raster.loadImage(Buffer.from(url.split(",")[1],"base64"));
      assert.equal(img.width,2176);assert.equal(img.height,448);cache.set(url,img);
    }
  }
  function element(){return {children:[],append(c){this.children.push(c);},
    set textContent(v){this.text=v;this.children=[];},get textContent(){return this.text;},
    setAttribute(k,v){this[k]=v;}};}
  const get=id=>nodes[id]??=element();
  const scenes=Array.from({length:3},()=>{
    const canvas=raster.createCanvas(816,672),g=canvas.getContext("2d"),draw=g.drawImage.bind(g),caption=element();
    g.drawImage=(im,...args)=>draw(im.obj,...args);
    return {canvas,querySelector:k=>k==="canvas"?canvas:caption};
  });
  class Image{set src(url){this.obj=cache.get(url);this.complete=true;this.naturalWidth=this.obj.width;}}
  for(const id of ["world","bones","traces"])get(id).checked=true;
  get("direction").value="L";let tick;
  const ctx=vm.createContext({document:{getElementById:get,createElement:element,querySelectorAll:()=>scenes},
    Image,requestAnimationFrame:f=>{tick=f;return 1;},cancelAnimationFrame:()=>{tick=null;}});
  vm.runInContext(src,ctx);
  assert.match(get("notes").textContent,/77 px/);
  for(const btn of get("tabs").children){
    btn.onclick();
    for(const dir of ["L","O"]){
      get("direction").value=dir;get("direction").onchange();
      for(const id of ["armed","world","bones","traces"]){
        get(id).checked=!get(id).checked;get(id).onchange();
      }
      get("steps").children[0].onclick();
      assert.match(get("pair").textContent,/5:7 → 5:0/);
      get("prev").onclick();assert.match(get("pair").textContent,/5:6 → 5:7/);
      get("next").onclick();
      for(const speed of [1,.5,.25]){
        get("steps").children[0].onclick();get("speed").value=speed;
        get("play").onclick();tick(0);tick(62.5/speed);
        assert.match(get("pair").textContent,/5:0 → 5:1/);get("play").onclick();
      }
    }
  }
  get("tabs").children[0].onclick();get("direction").value="L";get("steps").children[5].onclick();
  assert(scenes.every(s=>s.canvas.getContext("2d").getImageData(0,0,816,672).data.filter((v,i)=>i%4===3&&v>128).length>30000));
  if(process.env.CHAOS_VALIDATION_OUT){
    const board=raster.createCanvas(1224,336);
    scenes.forEach(({canvas},i)=>board.getContext("2d").drawImage(canvas,i*408,0,408,336));
    fs.writeFileSync(path.join(process.env.CHAOS_VALIDATION_OUT,"quadro-5.png"),board.toBuffer("image/png"),{flag:"wx"});
  }
  console.log("OK · 2 casos, 2 espelhos, 3 velocidades, 4 controles, ciclo, testes negativos e controle estável. Canvas e DOM simulado.");
}
regression();
viewer().catch(err=>{console.error(err);process.exitCode=1;});
