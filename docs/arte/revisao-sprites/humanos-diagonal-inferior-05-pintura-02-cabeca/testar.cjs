const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const {createCanvas,loadImage}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
(async()=>{
const modes=['blacksmith','blacksmith-arma','accumulator','accumulator-arma'],bank={};
for(const name of modes)bank[name+'.png']=await loadImage(path.join(__dirname,name+'.png'));
const c=[0,1].map(()=>Object.assign(createCanvas(640,576),{style:{}}));
const e={},button=()=>({classList:{toggle(){}}}),buttons=Array.from({length:4},button);
for(const id of ['mode','speed','play','flip','zoom'])e[id]=button();
e.mode.options=modes.map(value=>({value}));e.mode.value='blacksmith';
let next;
const ctx=vm.createContext({requestAnimationFrame:f=>next=f,document:{getElementById:id=>e[id],querySelectorAll:s=>s==='canvas'?c:buttons},Image:class{set src(n){this.ref=bank[n];this.naturalWidth=this.ref.width}}});
for(const canvas of c){let g=canvas.getContext('2d'),d=g.drawImage.bind(g);g.drawImage=(im,...args)=>d(im.ref,...args)}
vm.runInContext(fs.readFileSync(path.join(__dirname,'comparar.html'),'utf8').split('<script>')[1].split('</script>')[0],ctx);
let t=1;next(t);
for(const mode of modes)for(let side=0;side<2;side++){
 e.flip.onclick();e.mode.value=mode;e.mode.onchange();e.zoom.onclick();
 for(const b of buttons){b.onclick();assert(!vm.runInContext('run',ctx))}
 for(const speed of [1,.5,.25]){
 buttons[0].onclick();e.play.onclick();e.speed.value=speed;
 for(let u=0;u<500/speed;u+=25)next(t+=25);
 assert.equal(vm.runInContext('i',ctx),0);
 }
}
console.log('OK 24 ciclos do visor simulado')
})().catch(e=>{console.error(e);process.exitCode=1})
