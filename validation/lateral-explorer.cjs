"use strict";
const assert=require("node:assert/strict"), fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
async function compare(version){
  const current=version>=3;
  const root=path.resolve(__dirname,"../docs/arte/revisao-sprites","lateral-0"+version,"human-adventurer");
  const input=f=>fs.readFileSync(path.join(root,f),"utf8"),previous=current?"../../lateral-0"+(version-1)+"/human-adventurer/":"../../movimento-01/human-adventurer/";
  const before=JSON.parse(input(previous+"medidas.json")), after=JSON.parse(input("medidas.json"));
  const old=require("../docs/arte/revisao-sprites/lateral-03/base-02.json").reg;
  const reg=current?require("../assets/characters/lateral-run-eight/registration.json").jobs.adventurer:old;
  const arm=require("../.agents/skills/chaos-crawl-revisao-sprites/scripts/lateral.cjs").freeArm(reg.freeArm);
  if(current){
    assert(!arm.review);
    assert.deepEqual(reg.hands,old.hands);
    assert.deepEqual(reg.angles,old.angles);
    assert.deepEqual(after.anatomy.arm,arm);
    assert.deepEqual(after.anatomy.passages,[2,6]);
    assert(arm.x<=30);
    assert(arm.dx.every((v,i)=>Math.abs(v-arm.dx.at(i-1))<=12));
    for(const i of [2,6]){
      const gap=b=>Math.abs(b.near[0]-b.far[0]);
      assert(gap(reg.feet[i])>gap(old.feet[i]));
    }
  }else{
    assert.deepEqual(arm.reach,[3,4]);
    assert.deepEqual(arm.jumps,[3,5]);
  }
  assert.deepEqual(before.sequences,after.sequences);
  if(version===4)assert.deepEqual(before.frames,after.frames);
  for(const f of after.frames){
    if(!f.pose.startsWith("5:")){assert.deepEqual(f,before.frames[f.index]);continue;}
    const i=Number(f.pose.slice(2));
    assert.deepEqual(f.grip,reg.hands[i]);assert.equal(f.angle,reg.angles[i]);
    assert(f.visible>=75&&f.contact>40);
  }
  for(const dir of ["L","O"]){
    const a=after.motion.directions[dir];
    assert(!after.alerts.some(v=>v.dir===dir));
    assert.equal(a.side.legs.length,8);
    assert(a.grips.every(g=>g<=10));
    assert(a.rotation>5&&a.rotation<12);
    assert(Math.max(...a.side.legs)-Math.min(...a.side.legs)<25);
    assert.equal(after.motion.links.filter(l=>l.dir===dir).length,9);
  }
  const nodes={},buttons=[{dataset:{pose:5},setAttribute(){}}];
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
    const count=8;
    for(let k=0;k<count;k++){
      const pose="5:"+k;
      assert(nodes.status.textContent.endsWith(pose));
      const pixels=cvs.map(cv=>cv.getContext("2d").getImageData(0,0,272,224).data);
      const unchanged=version===3&&[1,5].includes(k);
      // As folhas sem arma foram comprimidas com perdas em cada captura.
      if(armed||!unchanged)assert.equal(Buffer.from(pixels[0]).equals(Buffer.from(pixels[1])),unchanged,pose);
      for(const rgba of pixels)assert(rgba.some((v,j)=>j%4===3&&v>100),pose);
      nodes.next.onclick();
    }
    assert(nodes.status.textContent.includes("1 / "));
    nodes.prev.onclick();assert(nodes.status.textContent.includes(count+" / "));
    keydown({target:{},key:"ArrowRight",preventDefault(){}});assert(nodes.status.textContent.includes("1 / "));
    nodes.flip.checked=true;nodes.flip.onchange();nodes.flip.checked=false;nodes.flip.onchange();
    nodes.play.onclick();tick(500/count);assert(nodes.status.textContent.includes("2 / "));nodes.play.onclick();
    nodes.speed.value=".25";nodes.play.onclick();tick(500/count);assert(nodes.status.textContent.includes("2 / "));nodes.play.onclick();nodes.speed.value="1";
  }
  console.log("Comparação lateral OK. 8 poses, 2 sentidos, 2 versões, espada, repetição, pausa. Braço livre",arm);
}
compare(2).then(()=>compare(3)).then(()=>compare(4)).catch(e=>{console.error(e);process.exitCode=1;});
