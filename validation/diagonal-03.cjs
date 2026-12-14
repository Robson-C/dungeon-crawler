"use strict";
const assert=require("node:assert/strict"), fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,"../docs/arte/revisao-sprites/diagonal-03/human-adventurer");
const previous="../../norte-01/human-adventurer/";
const input=f=>fs.readFileSync(path.join(root,f),"utf8");
async function compare(){
  const before=JSON.parse(input(previous+"medidas.json")),after=JSON.parse(input("medidas.json"));
  const changed=new Set(["3:1","3:2","3:3","3:4"]);
  assert.deepEqual(before.sequences,after.sequences);
  for(const f of after.frames){
    const old=before.frames[f.index];
    if(!changed.has(f.pose))assert.deepEqual(f,old);
    else {
      assert.equal(f.angle,old.angle);
      assert(!f.behind&&f.visible>80&&f.contact>40);
    }
  }
  for(const dir of ["SE","SO"]){
    const d=after.motion.directions[dir],sgn=dir==="SE"?1:-1;
    assert.equal(d.stride.status,"direta");
    assert(d.poses.every(p=>!p.edge));
    assert(d.grips.every(delta=>delta>=5&&delta<=18));
    const [a,b,c,e]=d.poses;
    assert((b.footX-e.footX)*sgn>16);
    assert(Math.abs(a.top-c.top)<=4&&Math.abs(b.top-e.top)<=4);
    assert(d.diagonal.filter(p=>p.passing).every(p=>p.lead<.1));
    const tint=d.diagonal.map(p=>p.tint);
    assert(tint.every(Number.isFinite)&&Math.max(...tint)-Math.min(...tint)<5);
  }
  for(const [scale,file] of [[1,"explorer/human-adventurer.webp"],[2,"runtime-50/human-adventurer-main.webp"]]){
    const raw=f=>sharp(f).ensureAlpha().raw().toBuffer();
    const base=await raw(path.resolve(root,"../base",path.basename(file)));
    // A entrada da revisão superior preserva o resultado integral desta etapa.
    const current=await raw(path.resolve(root,"../../diagonal-superior-01/base",path.basename(file)));
    const active=await raw(path.resolve(__dirname,"../assets/characters",file));
    assert.equal(active.length,current.length);
    const cells=new Set(),w=2880/scale;
    assert.equal(base.length,current.length);
    for(let i=0;i<base.length;i+=4){
      if(!current[i+3]&&!base[i+3])continue;
      if(current.readUInt32LE(i)===base.readUInt32LE(i))continue;
      const p=i>>2;
      cells.add(Math.floor(p/w/(288/scale))+":"+Math.floor((p%w)/(320/scale)));
    }
    assert.deepEqual(cells,changed);
    for(let i=4*w*864/scale;i<4*w*1152/scale;i+=4){
      if(active[i+3]||current[i+3])assert.equal(active.readUInt32LE(i),current.readUInt32LE(i));
    }
  }
  const nodes={}, buttons=[3].map(pose=>({dataset:{pose},setAttribute(){}}));
  for(const id of ["flip","armed","play","prev","next","speed","status"])nodes[id]={};
  nodes.speed.value="1";
  const cvs=[0,1].map(()=>raster.createCanvas(272,224)),sheets={};
  for(const file of [previous+"espada.png","espada.png","antes.png","depois.png"]){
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
  for(const armed of [false,true]){
    buttons[0].onclick();
    nodes.armed.checked=armed;
    nodes.armed.onchange();
    const count=4;
    for(let k=0;k<count;k++){
      const pose="3:"+(k+1);
      assert(nodes.status.textContent.endsWith(pose));
      const pixels=cvs.map(cv=>cv.getContext("2d").getImageData(0,0,272,224).data);
      if(armed)assert.equal(Buffer.from(pixels[0]).equals(Buffer.from(pixels[1])),!changed.has(pose),pose);
      else {
        // Dois apoios alternados. Medir a posição da sola na faixa inferior da figura.
        const sole=[];
        for(let y=192;y<210;y++)for(let x=0;x<272;x++)
          if(pixels[1][(y*272+x)*4+3]>160)sole.push(x);
        assert(sole.length>25,pose);
        if(k===1)assert(Math.max(...sole)<158&&Math.min(...sole)>115,"Apoio no quadro 2");
        if(k===3)assert(Math.max(...sole)<138,"Apoio no quadro 4");
      }
      nodes.next.onclick();
    }
    assert(nodes.status.textContent.includes("1 / "));
    nodes.prev.onclick();assert(nodes.status.textContent.includes(count+" / "));
    keydown({target:{},key:"ArrowRight",preventDefault(){}});assert(nodes.status.textContent.includes("1 / "));
    nodes.flip.checked=true;nodes.flip.onchange();nodes.flip.checked=false;nodes.flip.onchange();
    nodes.play.onclick();tick(500/count);assert(nodes.status.textContent.includes("2 / "));nodes.play.onclick();
    nodes.speed.value=".25";nodes.play.onclick();tick(500/count);assert(nodes.status.textContent.includes("2 / "));nodes.play.onclick();nodes.speed.value="1";
  }
  console.log("Diagonal 03 OK. Duas resoluções, duas direções, 4 poses, comparativo e demais ações preservadas.");
}
compare().catch(e=>{console.error(e);process.exitCode=1;});
