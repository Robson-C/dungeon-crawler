"use strict";
const path=require("path"),fs=require("fs"),assert=require("assert").strict,vm=require("vm");
const {createCanvas}=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,"../../../../docs/arte/revisao-sprites/humano-esqueleto-02");
const read=name=>fs.readFileSync(path.join(root,name),"utf8");
const M=require(path.join(root,"mestre.js")),old=require(path.join(root,"../humano-esqueleto-01/rig.js"));
assert.equal(require("crypto").createHash("sha256").update(fs.readFileSync(path.join(root,"../humano-esqueleto-01/rig.js"))).digest("hex"),"3fafb6568ad86e656e91b79ba0daf031661a87e6674e83fbcd035b994a817e9d");
const near=(a,b)=>assert(Math.abs(a-b)<1e-5,a+" vs "+b);
const length=(a,b,n)=>near(Math.hypot(...a.map((v,i)=>v-b[i])),n);
const cells=Object.values(M.bank).flatMap(group=>Object.values(group).flat());
assert.equal(cells.length,49);
assert.deepEqual(JSON.parse(read("poses.json")),JSON.parse(JSON.stringify(M.bank,(k,v)=>typeof v==="number"?+v.toFixed(5):v)));
for(const {body:b} of cells){
 length(b.near.hand,b.tip,95);
 for(const o of [b.near,b.far]){
   length(o.hip,o.knee,58);length(o.knee,o.ankle,59);
   length(o.shoulder,o.elbow,36);length(o.elbow,o.hand,40);
   if(o.contact!=="ar")near(o.toe[2],0);
   if(o.contact==="sola")near(o.heel[2],0);
   if(o.contact==="ar")assert(Math.min(o.heel[2],o.toe[2])>0);
 }
}
for(const {attack,run} of Object.values(M.bank)){
 const [a,b,c,d]=attack.map(f=>f.body);
 for(const key of ["near","far"]){
   for(const v of [b,c,d])assert.deepEqual(v[key].ankle,a[key].ankle);
   assert(run.some(f=>f.body[key].contact==="sola"));
   assert(run.some(f=>f.body[key].contact==="ar"));
 }
 for(const v of [a,b,c,d])assert(v.tip[0]>v.near.hand[0]&&v.near.hand[0]>v.near.shoulder[0]);
 assert(a.tip[1]>a.near.shoulder[1]&&c.tip[1]<c.near.shoulder[1]);
 near(b.tip[1],b.near.shoulder[1]);near(b.tip[2],b.near.hand[2]);
 assert(d.near.hand[0]<b.near.hand[0]);
}
const canvas=createCanvas(420,328),g=canvas.getContext("2d");g.translate(50,8);
for(const f of cells)for(const mirror of [false,true]){
 const options={mirror,blade:true,color:true,guides:true};
 const render=fn=>{g.clearRect(-50,-8,420,328);fn();return g.getImageData(0,0,420,328).data};
 const data=render(()=>M.render(g,f,options));
 assert(data.some(x=>x));
 for(const [x,y,w,h] of [[0,0,420,1],[0,327,420,1],[0,0,1,328],[419,0,1,328]])assert(!g.getImageData(x,y,w,h).data.some(x=>x));
 if(f.dir==="E"&&f.mode==="run")assert.deepEqual(data,render(()=>old.draw(g,old.cycle[f.index],options)));
}
const ids={},element=tag=>tag==="canvas"?createCanvas(100,80):{children:[],style:{setProperty(){}},setAttribute(k,v){this[k]=v},append(el){this.children.push(el);if(el.id)ids[el.id]=el},replaceChildren(){this.children=[]}};
for(const [,tag,id] of read("comparar.html").matchAll(/<(\w+)[^>]*? id="(\w+)"/g))ids[id]=element(tag);
ids.only.value="both";ids.blade.checked=true;ids.speed.value=1;
const env=vm.createContext({document:{getElementById:k=>ids[k],createElement:element,addEventListener(){}},requestAnimationFrame(fn){env.frame=fn}});
for(const file of ["../humano-esqueleto-01/rig.js","mestre.js","visor.js"])vm.runInContext(read(file),env,{filename:file});
let count=0;
for(const dir of ["E","NE","N","NW","W","SW","S","SE"]){
 ids["dir"+dir].onclick();
 for(const mode of ["idle","run"]){
   ids[mode].onclick();
   for(let i=0;i<M.get(dir,mode).length;i++){
     ids.frames.children[i].onclick();const label=ids.nowLabel.textContent;
     ids.attack.onclick();assert.equal(ids.prevLabel.textContent,label);
     for(const phase of ["Preparação","Contato","Saída","Retorno"]){assert.equal(ids.nowLabel.textContent,phase);ids.next.onclick()}
     assert.equal(ids.nowLabel.textContent,label);count++;
   }
 }
}
assert.equal(count,48);
ids.dirW.onclick();ids.run.onclick();env.frame(65);assert.equal(ids.status.textContent,"2 / 8");
ids.attack.onclick();for(let i=1;i<=6;i++)env.frame(65+90*i);
assert.equal(ids.status.textContent,"2 / 8");ids.play.onclick();env.frame(720);assert.equal(ids.status.textContent,"2 / 8");
ids.only.value="far";ids.only.onchange();ids.only.value="both";ids.xray.checked=true;ids.dirN.onclick();ids.attack.onclick();ids.next.onclick();ids.next.onclick();
assert.equal(ids.nowLabel.textContent,"Saída");
console.log("49 poses, 98 enquadramentos, lateral idêntica nos dois sentidos, 48 entradas/retornos no DOM simulado.");
