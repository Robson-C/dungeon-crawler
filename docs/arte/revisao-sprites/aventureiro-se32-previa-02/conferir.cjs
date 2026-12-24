'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const {createCanvas,loadImage}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const file=f=>path.join(__dirname,f);
async function main(){
 const src=fs.readFileSync(file('comparar.html'),'utf8').split('<script>')[1].split('</script>')[0];
 const loaded=new Map();
 for(const url of new Set(src.match(/data:image\/png;base64,[A-Za-z0-9+/=]+/g)))loaded.set(url,await loadImage(url));
 const els={};
 for(const k of ['atual','nova'])els[k]=createCanvas(256,256);
 for(const k of ['p0','p1','p2','p3','play','speed','sheet','mirror','armed'])els[k]={setAttribute(k,v){this[k]=v}};
 els.armed.checked=true;els.mirror.checked=false;els.speed.value='0.25';
 let cb;

 for(const im of loaded.values())im.decode=()=>Promise.resolve();
 const urls=src.match(/data:image\/png;base64,[A-Za-z0-9+/=]+/g);
 let n=0;
 const ctx=vm.createContext({document:{getElementById:id=>els[id]},Image:class {constructor(){return loaded.get(urls[n++])}},performance:{now:()=>0},requestAnimationFrame:f=>{cb=f;return 1},cancelAnimationFrame:()=>{cb=null}});
 const code=src.replace('img.src=src;','assertImage(img,src);');ctx.assertImage=(im,url)=>assert.equal(im,loaded.get(url));
 await vm.runInContext(code,ctx);
 const check=index=>{
  assert.equal(els['p'+index]['aria-pressed'],'true');
  const get=k=>Buffer.from(els[k].getContext('2d').getImageData(0,0,256,256).data);
  assert.equal(get('atual').equals(get('nova')),index!==1);
 };
 check(1);
 for(const mirror of [false,true])for(const armed of [true,false]){
   els.mirror.checked=mirror;els.armed.checked=armed;els.armed.onchange();
   assert(fs.existsSync(file(els.sheet.src)));
   for(let j=0;j<4;j++){els['p'+j].onclick();check(j)}
   for(const speed of [1,.5,.25]){
     els.p0.onclick();els.speed.value=String(speed);els.play.onclick();
     for(let i=1;i<=12;i++){cb((125*i-1)/speed);check((i-1)%4);cb(125*i/speed);check(i%4)}
     els.play.onclick();assert(!cb);
   }
 }
 console.log('OK controles do comparador, 36 ciclos em DOM simulado / Canvas');
}
main().catch(e=>{console.error(e.message,e.stack?.slice(-360));process.exitCode=1});
