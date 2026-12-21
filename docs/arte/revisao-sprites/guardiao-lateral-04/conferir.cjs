"use strict";
const {check,json,read,root,hash,sharp}=require("./preparar.cjs");
const path=require("node:path"),assert=require("node:assert/strict"),vm=require("node:vm");
const r=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath),root]}));
const sk=path.join(root,".agents/skills/chaos-crawl-revisao-sprites/scripts");
const bio=require(path.join(sk,"biomecanica.cjs"));
async function test(){
  check();
  const m=json("medidas.json"),marks=json("marcos.json");
  assert.equal(hash(read("previa-50.webp")),marks.sha256);
  assert.deepEqual(JSON.parse(JSON.stringify(bio.review(m,marks))),m.report);
  assert(!bio.review(m,{...marks,sha256:"outra"}).views);
  for(const view of Object.values(m.report.views)){
    assert(view.rows.every(row=>row.flags.length===0));
    assert(view.rows.some(row=>row.missing.length));
    const rev=bio.analyze([...view.rows].reverse(),m.speed);
    assert(rev.rows.some(row=>row.flags.some(f=>f.code==="inversao")));
  }
  assert(m.pairs.every(p=>p.status==="alterna"));assert(!m.body.arm.review);
  assert(m.frames.every(f=>f.visible>=80&&f.contact>0));
  assert(m.profiles.candidate.every((w,i)=>w&&Math.abs(w-m.profiles.original[i])<=2));
  const {inspect}=require(path.join(sk,"identidade-pernas.cjs"));
  const obs=json("observacoes.json");
  assert.equal(obs.sha256,marks.sha256);
  assert.equal(obs.method,'leitura-cega');
  const pixelTest=require(path.join(sk,"figura-final.cjs"));
  for(const f of ['previa.webp','previa-50.webp']){
    const res=await pixelTest.inspect(path.join(__dirname,f));
    assert(res.passage.every(o=>!o.review));
    assert.equal(hash(read(f)),res.sha256);
  }
  assert.equal(inspect(m.report,obs).status,"sem alerta");
  for(const i of [0,1,2,3,4,5,6,7]){
    const swap=structuredClone(m.report);
    const p=swap.views.L.rows[i].marks;
    [p.near,p.far]=[p.far,p.near];
    [p.kneeNear,p.kneeFar]=[p.kneeFar,p.kneeNear];
    assert(inspect(swap,obs).issues.some(e=>e.code==="identidade"&&e.pose==="5:"+i));
  }
  for(const side of ["near","far"]){
    const contact=Object.values(obs.poses).map(p=>p[side].loaded);
    // Em 3 e 7 ainda há impulso na ponta. Não confundir com uma sola plana.
    assert.deepEqual(contact,side==="near"?[false,true,true,true,false,false,false,false]:[false,false,false,false,false,true,true,true]);
    assert.equal(marks.poses[side==="near"?"5:3":"5:7"].sole,null);
  }
  for(const f of ["normal","lento","passada"]){
    const md=await sharp(read(f+".webp"),{animated:true}).metadata();
    assert.equal(md.pages,8);assert.equal(md.delay.reduce((a,b)=>a+b),f==="normal"?500:2000);
  }
  const img={},els={},events={};
  for(const file of ["original-com","original-sem","previa-com","previa-sem","destaque","../guardiao-lateral-03/previa-com","../guardiao-lateral-03/previa-sem"]){
    const im=await r.loadImage(read(file+".png"));assert.equal(im.width,2176);assert.equal(im.height,448);img[file+".png"]=im;
  }
  const html=read("comparar.html").toString(), body=html.match(/<script>([^]*?)<\/script>/)[1];
  const button=()=>({children:[],append(...x){this.children.push(...x)},setAttribute(k,v){this[k]=v}});
  const createElement=t=>t==="canvas"?r.createCanvas(272,224):button();
  for(const [,tag,id] of html.matchAll(/<(\w+)[^>]*? id="([^"]+)"/g))els[id]=createElement(tag);
  for(const k of ["left","right"]){els[k].width=816;els[k].height=672;}
  let tick;
  class Image{set src(url){assert(img[url]);this.onload.call(this)}}
  for(const k of ["left","right"]){
    const c=els[k].getContext("2d"),draw=c.drawImage.bind(c);
    c.drawImage=(im,...args)=>draw(im.obj,...args);
  }
  class Sheet extends Image{set src(url){this.obj=img[url];super.src=url}}
  const doc={getElementById:id=>els[id],createElement(t){
    const el=createElement(t);
    if(t==="canvas"){
      // O visor define largura e altura depois de criar o elemento.
      const c=el.getContext("2d"),draw=c.drawImage.bind(c);
      c.drawImage=(im,...args)=>draw(im.obj,...args);
    }
    return el;
  },addEventListener:(k,fn)=>events[k]=fn};
  els.mode.value="previous";els.zoom.value="all";els.rate.value="1";els.armed.checked=false;els.mirror.checked=false;
  const ctx=vm.createContext({Image:Sheet,document:doc,matchMedia:()=>({matches:false}),requestAnimationFrame:fn=>(tick=fn,1),cancelAnimationFrame:()=>{}});
  vm.runInContext(body,ctx);
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(els.loading.hidden,true,els.loading.textContent);
  assert.equal(els.curr.textContent,"5:2");assert.equal(els.prev.textContent,"5:1");
  for(const legs of [false,true])for(const mirror of [false,true])for(const armed of [false,true]){
    els.legs.checked=legs;els.legs.onchange();
    els.mirror.checked=mirror;els.armed.checked=armed;els.armed.onchange();
    for(const mode of ["original","old","opposite","previous","first"]){
      els.mode.value=mode;els.mode.onchange();
      for(const z of ["all","head","chest","legs","small"]){
        els.zoom.value=z;els.zoom.onchange();
        for(let i=0;i<8;i++){
          els.strip.children[i].onclick();
          assert.equal(els.curr.textContent,"5:"+i);
          assert.equal(els.prev.textContent,"5:"+({original:i,old:i,previous:(i+7)%8,opposite:(i+4)%8,first:0})[mode]);
        }
      }
    }
    els.zoom.value="all";els.zoom.onchange();
    for(const v of [1,.5,.25]){
      els.rate.value=String(v);els.strip.children[7].onclick();els.play.onclick();tick(0);
      for(let i=0;i<=8;i++){tick((i+1)*62.5/v);assert.equal(els.curr.textContent,"5:"+(i%8))}
      els.play.onclick();
    }
    els.back.onclick();assert.equal(els.curr.textContent,"5:7");
    events.keydown({target:{tagName:"BODY"},key:"ArrowRight",preventDefault(){}});
    assert.equal(els.curr.textContent,"5:0");
    const bytes=els.right.getContext("2d").getImageData(0,0,816,672).data;
    assert(bytes.filter((v,i)=>i%4===3&&v>128).length>25000);
  }
  check();console.log("OK · 10 hashes, 8 poses, inversão detectada, 3 animações, 1.600 comparações, 24 ciclos e oito trocas de perna rejeitadas. DOM simulado e Canvas.");
}
test().catch(err=>{console.error(err);process.exitCode=1});
