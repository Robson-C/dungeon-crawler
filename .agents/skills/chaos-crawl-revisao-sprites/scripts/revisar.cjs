"use strict";
// Executar com o Node do projeto. Nenhum arquivo de produção recebe escrita.
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const assert = require("node:assert/strict"), {createHash} = require("node:crypto");
const root = path.resolve(__dirname, "../../../..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const manifest = JSON.parse(read("assets/characters/runtime-50/manifest.json"));
const ids = Object.keys(manifest.characters).sort();
const [id, label, ...extra] = process.argv.slice(2);
if (id === "--listar") { console.log(ids.join("\n")); process.exit(0); }
if (!ids.includes(id) || !/^[a-z0-9][a-z0-9-]{0,47}$/.test(label || "") || extra.length) {
  throw Error("Informe um ID de --listar e um nome novo de revisão. Exemplo: demon-scholar piloto-01");
}
const out = path.join(root, "docs/arte/revisao-sprites", label, id);
assert(!fs.existsSync(out), "Revisão já existente. Escolha outro nome para preservar o histórico.");
const raster = require(require.resolve("@napi-rs/canvas", {paths:[path.dirname(process.execPath), root]}));
const spec = manifest.characters[id], [race, job] = id.split("-");
const names = vm.runInNewContext(read("character-rules.js")+"\n;[raceDefinitions,classDefinitions]");
const title = names[0][race].name + " / " + names[1][job].name;
const main = manifest.sources[spec.main].file, lateral = manifest.sources[spec.lateral].file;
const dirs = ["L","SE","S","SO","O","NO","N","NE"];
const headings = ["L","S","N","SE","NE","L"];
const scripts = ["items.js","character-resolution-data.js","character-resolution.js"];
const shared = id === "human-adventurer";
if (!shared) {
  const dir = path.posix.dirname(spec.main);
  scripts.push(dir+"/registration.js", dir+"/renderer.js");
}
scripts.push("gameplay-art.js");
const html = read("index.html"), game = read("game.js"), artSource = read("gameplay-art.js");
for (const f of scripts) assert(html.includes('src="'+f+'"'), "Módulo ausente da entrada: "+f);
const W=272,H=224,Z=8,X=W/2,Y=200, scale=21/236;
const surface = (w=W,h=H) => raster.createCanvas(w,h);
const cache = new Map();
class Image {
  set src(p) {
    this.path=p; this.image=cache.get(p);
    this.complete=!!this.image; this.naturalWidth=this.image?.width || 0;
    this.naturalHeight=this.image?.height || 0;
  }
}
const sandbox=vm.createContext({Image,console});
const run=s=>vm.runInContext(s,sandbox);
for(const f of scripts) vm.runInContext(read(f),sandbox,{filename:f});
const weapon=run("gameItems.shortSword");
const sword=weapon.weaponSprite;
const step = Number(game.match(/const speed = ([\d.]+);/)[1]);
const duration = Number(game.match(/const swingDuration = (\d+);/)[1]);
const bladeCode=game.match(/function bladePose\([^]*?\n\}/)[0];
const blade=run("(function(){const swing={direction:0},swingDuration="+duration+";"+bladeCode+";return bladePose;})()");
const round=n=>Math.round(n*10)/10;
const bodyColor="#112128", ink="#ffdfa2";
const cells=[], sequences={}, alerts=[];
let art, reg;

// Medir a arma pelo desenho efetivo. A máscara perde alfa onde o corpo ou a
// cobertura dos dedos são pintados por cima. Não classifica a anatomia.
function render(dir,row,col,move,bladeState,archive=false){
  const sign=art.characterView(dir*Math.PI/4).facing;
  const side=row===5;
  let swordTransform;
  const full=surface(), bare=surface(), mask=surface(), cover=surface().getContext("2d");
  const a=full.getContext("2d"), b=bare.getContext("2d"), m=mask.getContext("2d");
  const original=a.drawImage.bind(a);
  let seen=false, body=false, behind=false;
  // Replicar a máscara do punho também na medição da área visível da arma.
  const arc=a.arc.bind(a);
  let roundGrip=null;
  a.arc=(...args)=>{
    if(body&&seen&&!behind)roundGrip=args;
    arc(...args);
  };
  a.drawImage=(im,...p)=>{
    assert(im.image, "Imagem inesperada: "+im.path);
    const t=a.getTransform();
    const args=[t.a,t.b,t.c,t.d,t.e,t.f];
    if(im.path===sword){
      assert(!seen); seen=true; behind=!body;
      swordTransform=t;
      m.setTransform(...args); m.globalAlpha=a.globalAlpha; m.drawImage(im.image,...p);
    }else{
      assert.equal(im.path,side?lateral:main);
      if(!body){
        // A ordem das colunas pode divergir da sequência temporal.
        if(move!==null&&!bladeState&&!archive){
          col=p[0]/160;
          assert(Number.isInteger(col)&&(side?col>=0&&col<8:col>=1&&col<=4),"Coluna de corrida inválida");
        }
        assert.deepEqual(p.slice(0,4),[col*160,side?0:row*144,160,144],"Quadro inesperado no renderer");
        b.setTransform(...args); b.globalAlpha=a.globalAlpha; b.drawImage(im.image,...p);body=true;
      }
      if(seen){
        cover.setTransform(...args);cover.globalAlpha=a.globalAlpha;
        if(roundGrip){cover.beginPath();cover.arc(...roundGrip);cover.clip();}
        cover.drawImage(im.image,...p);
      }
    }
    original(im.image,...p);
  };
  a.translate(X,Y); a.scale(Z,Z);
  if(archive){
    // Quatro desenhos antigos têm referência de mão, mas o jogo os substitui.
    // Reprodução isolada para a prancha, nunca usada na análise temporal.
    const im=new Image();im.src=main;
    const [gx,gy,deg=-35]=reg.frames[row][col];
    a.drawImage(im,col*160,0,160,144,-160*scale,-264*scale,320*scale,288*scale);
    art.equippedWeapon(a,weapon,(gx-160)*scale,(gy-264)*scale,deg*Math.PI/180,false,1);
    a.drawImage(im,col*160+(gx-9)/2,(gy-9)/2,9,9,(gx-169)*scale,(gy-273)*scale,18*scale,18*scale);
  }else{
    assert(art.character(a,0,0,race,job,dir*Math.PI/4,move!==null,move??0,false,bladeState,weapon));
  }
  assert(seen&&body);
  const [gx,gy,deg=-35]=side?reg.lateralHands[col]:reg.frames[row][col];
  const x=X+sign*(gx-160)*scale*Z, y=Y+(gy-264)*scale*Z;
  assert(Math.hypot(x-swordTransform.e,y-swordTransform.f)<.03,"Registro diverge do desenho "+id+" "+row+":"+col);
  const actual=Math.atan2(swordTransform.b,sign*swordTransform.a)*180/Math.PI;
  assert(Math.abs(actual-deg)<.02,"Rotação divergente");
  const weaponPixels=m.getImageData(0,0,W,H).data, occluder=cover.getImageData(0,0,W,H).data;
  let initial=0, remaining=0;
  for(let i=3;i<weaponPixels.length;i+=4){
    initial+=weaponPixels[i];
    remaining+=weaponPixels[i]*(1-occluder[i]/255);
  }
  assert(initial>0);
  const pixels=b.getImageData(0,0,W,H).data;
  let top=H,foot=0,contact=0;
  for(let i=3;i<pixels.length;i+=4)if(pixels[i]>55){
    const v=Math.floor(i/4/W),u=(i>>2)%W;
    top=Math.min(top,v);foot=Math.max(foot,v);
    if(Math.hypot(u-x,v-y)<4)contact++;
  }
  assert(top<foot);
  const index=cells.length;
  cells.push({full,bare,meta:{index,dir:dirs[dir],pose:row+":"+col,archive,
    grip:[gx,gy],marker:[round(x),round(y)],angle:deg,behind,
    visible:round(remaining/initial*100),contact,top,foot}});
  return index;
}
function sample(){
  // Duração do ataque básico pela curva real de bladePose, em milissegundos.
  const times=[0,0,0,0];
  for(let ms=0;ms<duration;ms++){
    const {phase,sweep}=blade(0,0,ms);
    times[phase>=.83?3:sweep<.22?0:sweep<.76?1:2]++;
  }
  assert(times.every(t=>t>0));
  for(const [d,dir] of dirs.entries()){
    const {row}=art.characterView(d*Math.PI/4), n=row===0?8:4;
    const idle=render(d,row,0,null,null);
    const runFrames=Array.from({length:n},(_,i)=>{
      const stride=36/n;
      return [render(d,row===0?5:row,row===0?i:i+1,i*stride,null),1000*stride/step];
    });
    assert.equal(new Set(runFrames.map(([i])=>cells[i].meta.pose)).size,n,"Passada repetida em "+dir);
    let start=0;
    const attacks=times.map((t,i)=>{
      const state=blade(0,0,start+t/2);start+=t;
      return [render(d,row,i+5,null,state),t];
    });
    const attack=[[idle,400],...attacks];
    sequences[dir]={corrida:runFrames,ataque:attack};
  }
  for(let c=1;c<=4;c++)render(0,0,c,null,null,true);
  assert.equal(cells.length,84);
  assert.equal(new Set(cells.filter(c=>!c.meta.archive).map(c=>c.meta.pose)).size,49);
}
function marker(ctx,x,y){
  ctx.strokeStyle="#002620";ctx.lineWidth=4;
  ctx.beginPath();ctx.arc(x,y,6,0,Math.PI*2);ctx.moveTo(x-10,y);ctx.lineTo(x+10,y);
  ctx.moveTo(x,y-10);ctx.lineTo(x,y+10);ctx.stroke();ctx.strokeStyle="#45ffca";ctx.lineWidth=2;ctx.stroke();
}
function sheet(armed){
  const canvas=surface(W*9,(H+28)*6),p=canvas.getContext("2d");
  p.fillStyle=bodyColor;p.fillRect(0,0,canvas.width,canvas.height);
  for(let r=0;r<6;r++)for(let c=0;c<(r===5?8:9);c++){
    const {meta,full,bare}=cells.find(v=>v.meta.pose===r+":"+c&&v.meta.dir===headings[r]);
    p.save();p.translate(c*W,r*(H+28));
    p.fillStyle=meta.archive?"#252832":c%2?"#162931":bodyColor;p.fillRect(0,0,W,H+28);
    p.drawImage(armed?full:bare,0,0);
    if(!armed)marker(p,...meta.marker);
    p.font="bold 15px Arial";p.fillStyle=meta.archive?"#bbbbbb":ink;
    p.fillText(meta.pose+"  "+meta.dir+"  "+(meta.archive?"fora do ciclo":r===5?"lateral":c===0?"repouso":c<5?"corrida":c===8?"retorno":"ataque"),10,H+12);
    p.textAlign="right";p.fillText(armed?meta.visible+"%":meta.grip.join(", "),W-10,H+12);p.restore();
  }
  return canvas.toBuffer("image/png");
}
function film(key){
  const canvas=surface(W*12,H*7),p=canvas.getContext("2d");
  cells.forEach((c,i)=>p.drawImage(c[key],(i%12)*W,Math.floor(i/12)*H));
  return canvas.toDataURL("image/webp",.96);
}
async function mainReview(){
  for(const f of [main,lateral,sword])cache.set(f,await raster.loadImage(path.join(root,f)));
  art=run("createGameplayArt()");
  if(shared){
    const source=artSource.match(/const explorerFrames = (\[[^]*?\n  \])\.map/)[1];
    const side=artSource.match(/const lateralRunHands = \{\s*adventurer: (\[.*\]),/)[1];
    reg={frames:JSON.parse(source),lateralHands:JSON.parse(side)};
  }else{
    const name=read(scripts[3]).match(/const (\w+Registration)\s*=/)[1];
    reg=run(name);
  }
  sample();
  const hashes={};
  for(const f of [...scripts,"game.js",main,lateral,sword])
    hashes[f]=createHash("sha256").update(fs.readFileSync(path.join(root,f))).digest("hex");
  const data={id,title,weapon:weapon.id,W,H,speed:step,duration,sequences,alerts,frames:cells.map(c=>c.meta),hashes};
  const {analyze,appendWarnings}=require("./movimento.cjs");
  data.motion=analyze(data,i=>cells[i].bare.getContext("2d").getImageData(0,0,W,H));
  data.arcos=require("./arco.cjs").review(data);
  data.ombroSul=require("./ombro.cjs").inspectSouth(data);
  data.ombroNorte=require("./ombro.cjs").inspectNorth(data);
  if(data.ombroNorte)console.log("Ataque dorsal",data.ombroNorte);
  if(data.ombroSul)console.log("Ataque sul a partir do ombro",data.ombroSul);
  console.log("Arcos para revisão visual",data.arcos);
  let lateralReview;
  if(shared){
    const file="assets/characters/lateral-run-eight/registration.json";
    const marks=JSON.parse(read(file)).jobs.adventurer;
    hashes[file]=createHash("sha256").update(fs.readFileSync(path.join(root,file))).digest("hex");
    data.anatomy=require("./lateral.cjs").anatomy(marks);
    const areas=marks.review||"assets/characters/lateral-run-eight/materials-adventurer.json";
    if(marks.review)lateralReview=JSON.parse(read(areas));
    const sprite=cache.get(lateral);
    const ink=surface(sprite.width,sprite.height).getContext("2d");
    ink.drawImage(sprite,0,0);
    hashes[areas]=createHash("sha256").update(read(areas)).digest("hex");
    data.materials=require("./materiais.cjs").measure(ink.getImageData(0,0,sprite.width,sprite.height),lateralReview?.regions||JSON.parse(read(areas)));
    console.log("Materiais a conferir",Object.keys(data.materials).filter(k=>data.materials[k].review));
    console.log("Inspeção lateral manual",data.anatomy);
  }
  if(id==="human-guardian"){
    const file="assets/characters/human-guardian/lateral-placements.json";
    const [marks]=JSON.parse(read(file));
    const {anatomy,alternancia}=require("./lateral.cjs");
    hashes[file]=createHash("sha256").update(fs.readFileSync(path.join(root,file))).digest("hex");
    data.anatomy={...anatomy(marks),opposite:alternancia(marks.feet)};
  }
  const profile=cache.get(lateral);
  if(profile.width===1280&&profile.height===144){
    const ctx=surface(profile.width,profile.height).getContext("2d");
    ctx.drawImage(profile,0,0);
    data.silhueta=require("./silhueta.cjs").inspect(ctx.getImageData(0,0,profile.width,profile.height));
    console.log("Silhueta final · rever a figura completa",data.silhueta.flags);
  }
  appendWarnings(data);
  const bio=require("./biomecanica.cjs").attach(data,lateralReview);
  console.log("Biomecânica lateral",bio.status,bio.reason||"· inspeção visual obrigatória");
  const viewer=fs.readFileSync(path.join(__dirname,"visor.html"),"utf8")
    .replace("</header>",(data.silhueta?.flags.length?"<p>Rever silhueta · "+data.silhueta.flags.join(" · ")+"</p>":"")+"</header>")
    .replace("</header>",bio.views
      ? '</header><p><a style="color:#ffd587" href="biomecanica.html">Examinar a corrida lateral com articulações e rastros →</a></p>'
      : '</header><p>Biomecânica lateral inconclusiva. Conferir marcos nesta versão da arte.</p>')
    .replace("__DATA__",()=>JSON.stringify(data)).replace("__FULL__",()=>film("full")).replace("__BARE__",()=>film("bare"));
  const files={"revisao.html":viewer,"medidas.json":JSON.stringify(data,null,2)+"\n",
    "espada.png":sheet(true),"marcadores.png":sheet(false)};
  fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.mkdirSync(out);
  for(const [name,content] of Object.entries(files))fs.writeFileSync(path.join(out,name),content,{flag:"wx"});
  console.log(id,data.alerts.length,"transições sinalizadas. Revisão visual necessária.",out);
  if(bio.views){
    const panel=require("./painel-biomecanica.cjs");
    fs.writeFileSync(path.join(out,"biomecanica.html"),panel.page([await panel.archive(out,undefined,lateralReview)]),{flag:"wx"});
  }
}
mainReview().catch(err=>{console.error(err);process.exitCode=1;});
