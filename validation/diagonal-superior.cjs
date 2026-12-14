"use strict";
const assert=require("node:assert/strict"), fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,"../docs/arte/revisao-sprites/diagonal-superior-01/human-adventurer");
const previous="../../diagonal-03/human-adventurer/";
const input=f=>fs.readFileSync(path.join(root,f),"utf8");
async function compare(){
  const before=JSON.parse(input(previous+"medidas.json")),after=JSON.parse(input("medidas.json"));
  const changed=new Set(["4:1","4:2","4:3","4:4"]);
  assert.deepEqual(before.sequences,after.sequences);
  for(const f of after.frames){
    const old=before.frames[f.index];
    if(!changed.has(f.pose))assert.deepEqual(f,old);
    else {

      assert(f.behind && f.visible>70 && f.contact>40 && f.grip[0]>160);
    }
  }
  for(const dir of ["NE","NO"]){
    const d=after.motion.directions[dir],sgn=dir==="NE"?1:-1;
    assert.equal(d.stride.status,"direta");
    assert(d.poses.every(p=>!p.edge));
    assert(d.grips.every(delta=>delta>2&&delta<18));
    assert(d.rotation>=6&&d.rotation<16);
    const [a,b,c,e]=d.poses;
    assert((b.footX-e.footX)*sgn>12);
    assert(Math.abs(a.top-c.top)<=5&&Math.abs(b.top-e.top)<=5);
    const hems=d.diagonal.map(p=>p.hem);
    assert(hems.every(Number.isFinite)&&Math.max(...hems)-Math.min(...hems)<.08);
    const links=after.motion.links.filter(l=>l.dir===dir && l.start.from!=="4:0");
    assert.equal(links.length,4);
    for(const l of links){
      assert(!l.start.layer&&!l.return.layer);
      assert(l.start.delta<40&&l.start.turn<35);
    }
    assert(before.motion.links.some(l=>l.dir===dir&&l.start.layer&&l.start.delta>70));
  }
  for(const [scale,file] of [[1,"explorer/human-adventurer.webp"],[2,"runtime-50/human-adventurer-main.webp"]]){
    const raw=f=>sharp(f).ensureAlpha().raw().toBuffer();
    const base=await raw(path.resolve(root,"../base",path.basename(file)));
    // A revisão seguinte altera o ataque sul. Validar o delta histórico e a linha NE ativa.
    const current=await raw(path.resolve(root,"../../ataque-sul-01/base",path.basename(file)));
    const active=await raw(path.resolve(__dirname,"../assets/characters",file));
    assert.equal(current.length,active.length);
    for(let i=4*(2880/scale)*(1152/scale);i<current.length;i+=4){
      if(current[i+3]||active[i+3])assert.equal(active.readUInt32LE(i),current.readUInt32LE(i));
    }
    const cells=new Set(),w=2880/scale;
    assert.equal(base.length,current.length);
    for(let i=0;i<base.length;i+=4){
      if(!current[i+3]&&!base[i+3])continue;
      if(current.readUInt32LE(i)===base.readUInt32LE(i))continue;
      const p=i>>2;
      cells.add(Math.floor(p/w/(288/scale))+":"+Math.floor((p%w)/(320/scale)));
    }
    assert.deepEqual(cells,changed);
  }
  const nodes={}, buttons=[4].map(pose=>({dataset:{pose},setAttribute(){}}));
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
      const pose="4:"+(k+1);
      assert(nodes.status.textContent.endsWith(pose));
      const pixels=cvs.map(cv=>cv.getContext("2d").getImageData(0,0,272,224).data);
      if(armed)assert.equal(Buffer.from(pixels[0]).equals(Buffer.from(pixels[1])),!changed.has(pose),pose);
      else {
        // Dois apoios alternados. Medir a posição da sola na faixa inferior da figura.
        const sole=[];
        for(let y=192;y<210;y++)for(let x=0;x<272;x++)
          if(pixels[1][(y*272+x)*4+3]>160)sole.push(x);
        assert(sole.length>25,pose);
        if(k===1)assert(Math.max(...sole)<177&&Math.min(...sole)>113,"Apoio no quadro 2");
        if(k===3)assert(Math.max(...sole)<146,"Apoio no quadro 4");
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
  console.log("Diagonal superior OK. Duas resoluções, duas direções, 4 poses, comparativo e demais ações preservadas.");
}
compare().catch(e=>{console.error(e);process.exitCode=1;});
