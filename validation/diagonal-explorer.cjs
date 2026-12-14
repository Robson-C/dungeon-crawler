"use strict";
const assert=require("node:assert/strict"), fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
async function compare(legs){
  const root=path.resolve(__dirname,"../docs/arte/revisao-sprites",legs?"diagonal-02":"diagonal-01","human-adventurer");
  const input=f=>fs.readFileSync(path.resolve(root,f),"utf8");
  const previous=legs?"../../diagonal-01/human-adventurer/":"../../diagonal-antes/human-adventurer/";
  const before=JSON.parse(input(previous+"medidas.json"));
  const after=JSON.parse(input("medidas.json"));
  const changed=new Set(["3:1","3:2","3:3","3:4"]);
  if(legs)changed.delete("3:1");
  assert.deepEqual(before.sequences,after.sequences);
  for(const v of after.frames){
    if(!changed.has(v.pose))assert.deepEqual(v,before.frames[v.index]);
    if(legs){
      assert.deepEqual(v.grip,before.frames[v.index].grip);
      assert.equal(v.angle,before.frames[v.index].angle);
    }
    assert(v.contact>0);
  }
  assert.deepEqual(after.alerts,before.alerts.filter(a=>!["SE","SO"].includes(a.dir)));
  for(const dir of ["SE","SO"]){
    const deltas=[before,after].map(d=>{
      const frames=d.sequences[dir].corrida.map(([i])=>d.frames[i]);
      if(d===after) for(const [k,f] of frames.entries()){
        assert(Math.abs(f.angle-frames.at(k-1).angle)<=5);
        assert(f.visible>75 && f.contact>40);
        assert(Math.hypot(...f.grip.map((n,j)=>n-frames.at(k-1).grip[j]))>7);
      }
      return Math.max(...frames.map((p,i)=>Math.hypot(...p.grip.map((n,j)=>n-frames.at(i-1).grip[j]))));
    });
    assert((legs?deltas[0]===deltas[1]:deltas[0]>=70) && deltas[1]<22);
    console.log(dir,...deltas.map(v=>v.toFixed(1)));
  }
  const nodes={}, buttons=[3].map(pose=>({dataset:{pose},setAttribute(){}}));
  for(const id of ["flip","armed","play","prev","next","speed","status"])nodes[id]={};
  nodes.speed.value="1";
  const cvs=[0,1].map(()=>raster.createCanvas(272,224)),sheets={};
  for(const file of [previous+"espada.png","espada.png",...(legs?["antes.png","depois.png"]:[])]){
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
  for(const armed of legs?[false,true]:[true]){
    buttons[0].onclick();
    nodes.armed.checked=armed;
    if(legs)nodes.armed.onchange();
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
        if(k===1)assert(Math.min(...sole)>140,"Apoio no quadro 2");
        if(k===3)assert(Math.max(...sole)<150,"Apoio no quadro 4");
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
  console.log(legs?"Passadas com e sem espada OK.":"Balanço da espada OK.");
}
compare(false).then(()=>compare(true)).catch(err=>{console.error(err);process.exitCode=1;});
