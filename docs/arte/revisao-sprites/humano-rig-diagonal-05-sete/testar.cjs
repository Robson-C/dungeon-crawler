'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{loadImage,createCanvas}=dep('@napi-rs/canvas');
const file=n=>path.join(__dirname,n),save=(n,b)=>fs.writeFileSync(file(n),b);
const vm=require('vm');
(async()=>{
const bank={};for(const n of ['figuras','armados'])bank[n+'-visor.png']=await loadImage(file(n+'-visor.png'));
const e={},make=()=>({classList:{toggle(){}},append(){}}),buttons=Array.from({length:4},make);
let next,draws=0;
const ctx=vm.createContext({requestAnimationFrame:f=>next=f,document:{getElementById:id=>e[id]??=make(),querySelectorAll:()=>buttons,querySelector:make,createElement(tag){if(tag!=='canvas')return make();const c=createCanvas(640,576),g=c.getContext('2d'),draw=g.drawImage.bind(g);g.drawImage=(im,...args)=>{draws++;draw(im.ref,...args)};return c}},Image:class{set src(n){this.ref=bank[n];this.naturalWidth=this.ref.width}}});
const run=s=>vm.runInContext(s,ctx);
run(fs.readFileSync(file('comparar.html'),'utf8').split('<script>')[1].split('</script>')[0]);
e.speed=make();let t=1;next(t);assert.equal(run('canvases.length'),8);
for(let a=0;a<2;a++){e.weapon.onclick();for(let m=0;m<2;m++){e.flip.onclick();for(const size of ['','mini','large']){
e.size.value=size;e.size.onchange();assert.equal(run('grid.className'),size);
buttons.forEach((b,i)=>{b.onclick();assert.equal(run('i'),i);assert(!run('run'))});
for(const s of [1,.5,.25]){buttons[0].onclick();e.play.onclick();e.speed.value=s;for(let u=0;u<500/s;u+=25)next(t+=25);assert.equal(run('i'),0)}
}}}
assert(draws>1000);console.log('36 ciclos',draws);
const read=n=>sharp(file(n+'.png')).raw().toBuffer();
const a=await read('figuras'),b=await read('armados'),s=await read('../humano-rig-diagonal-05/espadas');
for(const {i,k,grip:[x,y]} of require('./validacao.json').frames){
 let n=0;
 for(let v=0;v<288;v++)for(let u=0;u<320;u++){
 const p=4*(v*1280+320*i+u),q=p+k*288*1280*4;
 if(Math.hypot(x-u,y-v)<7)assert.equal(s[p+3],0);
 if(s[p+3]<200)continue;n++;
 const sa=s[p+3]/255,ba=a[q+3]/255*(1-sa);
 for(let j=0;j<3;j++)assert(Math.abs(b[q+j]-(s[p+j]*sa+a[q+j]*ba)/(sa+ba))<2);
 }assert(n>500)
}
console.log('28 armas verificadas')
})().catch(e=>{console.error(e);process.exitCode=1})
