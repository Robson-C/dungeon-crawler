"use strict";
const assert=require("node:assert/strict"), fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,"../docs/arte/revisao-sprites/norte-01/human-adventurer");
const previous="../../sul-02/human-adventurer/";
const input=f=>fs.readFileSync(path.join(root,f),"utf8");
async function compare(){
  const before=JSON.parse(input(previous+"medidas.json")),after=JSON.parse(input("medidas.json"));
  assert.deepEqual(before.sequences,after.sequences);
  for(const f of after.frames){
    if(f.dir!=="N"||!/^2:[1-4]$/.test(f.pose)) assert.deepEqual(f,before.frames[f.index]);
    else assert(f.contact>40&&f.visible>70&&f.behind);
  }
  assert.deepEqual(after.alerts,before.alerts.filter(a=>a.dir!=="N"));
  const n=after.motion.directions.N;
  assert.deepEqual(n.stride.order,["2:1","2:2","2:3","2:4"]);
  assert.equal(n.stride.status,"direta");
  assert.equal(after.motion.directions.S.stride.status,"direta");
  assert(n.grips.every(d=>d<18)&&n.rotation<=10);
  assert.deepEqual(n.poses.map(p=>Math.sign(p.footX-p.headX)),[-1,1,1,-1]);
  assert(n.poses.every(p=>!p.edge));
  for(const [scale,file] of [[1,"explorer/human-adventurer.webp"],[2,"runtime-50/human-adventurer-main.webp"]]){
    const atlas=path.resolve(__dirname,"../assets/characters",file);
    const raw=f=>sharp(f).ensureAlpha().raw().toBuffer();
    // A base de diagonal-03 preserva o resultado exato de norte-01. Verificar
    // o delta histórico completo e a linha norte que continua em produção.
    const base=await raw(path.resolve(root,"../base",path.basename(file)));
    const current=await raw(path.resolve(root,"../../diagonal-03/base",path.basename(file)));
    const active=await raw(atlas);
    assert.equal(active.length,current.length);
    const changes=new Set(),w=2880/scale;
    assert.equal(base.length,current.length);
    // O WebP reutiliza RGB de pixels vizinhos sob alfa zero. Comparar todo
    // o alfa, e os três canais inclusive na borda com alfa parcial.
    let hidden=0;
    for(let i=0;i<base.length;i+=4)if(current.readUInt32LE(i)!==base.readUInt32LE(i)){
      if(!current[i+3]&&!base[i+3]){hidden++;continue;}
      const p=i>>2;
      changes.add(Math.floor(p/w/(288/scale))+":"+Math.floor((p%w)/(320/scale)));
    }
    console.log(file,"RGB sob alfa zero no atlas:",hidden);
    assert.deepEqual(changes,new Set(n.stride.order));
    for(let i=4*w*576/scale;i<4*w*864/scale;i+=4){
      // A revisão do golpe alterou apenas 2:5–8, conferidas em ataque-norte.cjs.
      if((i/4)%w>=1600/scale)continue;
      if(active[i+3]||current[i+3])assert.equal(active.readUInt32LE(i),current.readUInt32LE(i));
    }
  }
  const nodes={},buttons=[{dataset:{pose:2},setAttribute(){}}];
  for(const id of ["zoom","armed","play","prev","next","speed","status"])nodes[id]={};
  nodes.speed.value="1";
  const cvs=[0,1].map(()=>raster.createCanvas(272,224)),sheets={};
  for(const file of [previous+"espada.png","espada.png",previous+"marcadores.png","marcadores.png"]){
    const im=await raster.loadImage(path.resolve(root,file));
    im.decode=()=>Promise.resolve();sheets[file]=im;
  }
  let tick,keydown;const queue=Object.values(sheets);
  const ctx=vm.createContext({
    document:{getElementById:id=>nodes[id],querySelectorAll:s=>s==="canvas"?cvs:buttons,
      addEventListener:(name,fn)=>{keydown=fn;}},
    Image:class {constructor(){const im=queue.shift();Object.defineProperty(im,"src",{set(file){assert.equal(sheets[file],im);}});return im;}},
    matchMedia:()=>({matches:false}),performance:{now:()=>0},requestAnimationFrame:f=>{tick=f;}
  });
  const code=input("comparar.html").split("<script>")[1].split("</script>")[0];
  await vm.runInContext(code,ctx);
  for(const armed of [false,true])for(const zoom of [false,true]){
    buttons[0].onclick();
    nodes.armed.checked=armed;nodes.zoom.checked=zoom;nodes.zoom.onchange();
    for(let k=1;k<=4;k++){
      assert(nodes.status.textContent.endsWith("2:"+k));
      const pixels=cvs.map(cv=>Buffer.from(cv.getContext("2d").getImageData(0,0,272,224).data));
      assert(!pixels[0].equals(pixels[1]));
      assert(pixels.every(p=>p.some((v,i)=>i%4===3&&v>100)));
      nodes.next.onclick();
    }
    assert(nodes.status.textContent.endsWith("2:1"));
  }
  console.log("Norte OK. Duas resoluções, quatro poses, apoios, punhos, volta, zoom e marcadores.");
}
compare().catch(error=>{console.error(error);process.exitCode=1;});
