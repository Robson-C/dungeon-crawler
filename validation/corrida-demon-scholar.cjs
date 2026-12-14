"use strict";
const assert=require("node:assert/strict"), fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,"../docs/arte/revisao-sprites/corrida-01/demon-scholar");
const input=f=>fs.readFileSync(path.resolve(root,f),"utf8");
const before=JSON.parse(input("../../empunhadura-01/demon-scholar/medidas.json"));
const after=JSON.parse(input("medidas.json"));
const changed=new Set(["5:4","5:5","5:6","5:7","4:3","4:4","3:2","3:3"]);
assert.deepEqual(before.sequences,after.sequences);
for(const v of after.frames){
  if(!changed.has(v.pose))assert.deepEqual(v,before.frames[v.index]);
  assert(v.contact>0);
}
assert.equal(after.alerts.length,0);
for(const dir of ["L","NE","SE","O","NO","SO"]){
  const deltas=[before,after].map(d=>{
    const frames=d.sequences[dir].corrida.map(([i])=>d.frames[i]);
    return Math.max(...frames.map((p,i)=>Math.hypot(...p.grip.map((n,j)=>n-frames.at(i-1).grip[j]))));
  });
  assert(deltas[0]>=70 && deltas[1]<22);
  console.log(dir,...deltas.map(v=>v.toFixed(1)));
}
async function main(){
  const nodes={}, buttons=[5,4,3].map(pose=>({dataset:{pose},setAttribute(){}}));
  for(const id of ["flip","play","prev","next","speed","status"])nodes[id]={};
  nodes.speed.value="1";
  const cvs=[0,1].map(()=>raster.createCanvas(272,224)),sheets={};
  for(const file of ["espada.png","../../empunhadura-01/demon-scholar/espada.png"]){
    const im=await raster.loadImage(path.resolve(root,file));
    im.decode=()=>Promise.resolve();sheets[file]=im;
  }
  let tick,keydown;const queue=Object.values(sheets).reverse();
  const ctx=vm.createContext({
    document:{getElementById:id=>nodes[id],querySelectorAll:s=>s==="canvas"?cvs:buttons,
      addEventListener:(name,fn)=>{keydown=fn;}},
    Image:class {constructor(){const im=queue.shift();Object.defineProperty(im,"src",{set(file){assert.equal(sheets[file],im);}});return im;}},
    matchMedia:()=>({matches:false}),performance:{now:()=>0},requestAnimationFrame:f=>{tick=f;}
  });
  const code=input("comparar.html").split("<script>")[1].split("</script>")[0];
  await vm.runInContext(code,ctx);
  for(const [i,button] of buttons.entries()){
    button.onclick();
    const count=i===0?8:4;
    for(let k=0;k<count;k++){
      const pose=[5,4,3][i]+":"+(i===0?k:k+1);
      assert(nodes.status.textContent.endsWith(pose));
      const pixels=cvs.map(cv=>cv.getContext("2d").getImageData(0,0,272,224).data);
      assert.equal(Buffer.from(pixels[0]).equals(Buffer.from(pixels[1])),!changed.has(pose),pose);
      nodes.next.onclick();
    }
    assert(nodes.status.textContent.includes("1 / "));
    nodes.prev.onclick();assert(nodes.status.textContent.includes(count+" / "));
    keydown({target:{},key:"ArrowRight",preventDefault(){}});assert(nodes.status.textContent.includes("1 / "));
    nodes.flip.checked=true;nodes.flip.onchange();nodes.flip.checked=false;nodes.flip.onchange();
    nodes.play.onclick();tick(500/count);assert(nodes.status.textContent.includes("2 / "));nodes.play.onclick();
    nodes.speed.value=".25";nodes.play.onclick();tick(500/count);assert(nodes.status.textContent.includes("2 / "));nodes.play.onclick();nodes.speed.value="1";
  }
  console.log("Comparação de 16 poses, 8 delas novas, ciclos, pausa, espelho e passos OK.");
}
main().catch(err=>{console.error(err);process.exitCode=1;});
