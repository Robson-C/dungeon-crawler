"use strict";
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const deps=name=>require(require.resolve(name,{paths:[path.dirname(process.execPath)]})),sharp=deps('sharp');
const {createCanvas,loadImage}=deps('@napi-rs/canvas'),file=f=>path.join(__dirname,f);
const read=f=>fs.readFileSync(file(f),'utf8'),html=read('comparar.html');
const nodes={},btn=()=>({appendChild(o){nodes[o.id]=o},click(){this.onclick()}});
const get=x=>nodes[x]??=btn(), cache=new Map();
let cb;
const env=vm.createContext({document:{getElementById:get,createElement:btn},window:{addEventListener(){}},requestAnimationFrame:f=>cb=f,Image:class{
 set src(url){this.im=cache.get(url)} async decode(){assert(this.im)}
}});
async function verify(){
 const atlas=JSON.parse(html.match(/source=(\[\[.*?\]\]), marks=/)[1]);
 for(const line of atlas)for(const url of line)cache.set(url,await loadImage(url));
 for(const id of ['before','after']){
  const canvas=nodes[id]=createCanvas(544,448);canvas.clientWidth=448;
  const c=canvas.getContext('2d'),draw=c.drawImage.bind(c);
  c.drawImage=(im,...p)=>draw(im.im,...p);
 }
 get('speed').value='1';get('direction').value='0';get('armed').checked=true;
 vm.runInContext(html.split('<script>')[1].split('</script>')[0],env);
 await new Promise(r=>setImmediate(r));assert(cb);
 let tests=0;
 for(let old of [true,false])for(let overlay of [true,false])for(let dir of ['0','1'])for(let armed of [true,false])for(let legs of [false,true])for(let scale of [false,true]){
   get("old").checked=old;get("overlay").checked=overlay;
   Object.assign(get('direction'),{value:dir});get('armed').checked=armed;get('scale').checked=scale;get('legs').checked=legs;
   for(let i=0;i<8;i++){get('p'+i).click();assert(get('phase').textContent.startsWith('5:'+i));tests++}
   get('next').click();assert.equal(get('p0').className,'on');get('prev').click();assert.equal(get('p7').className,'on');
   for(const speed of [1,.5,.25]){
    get('p0').click();get('speed').value=speed;get('toggle').click();cb(0);cb(62.5/speed);assert.equal(get('p1').className,'on');cb(500/speed);assert.equal(get('p0').className,'on')
   }
 }
 assert.equal(atlas.length,5);assert.equal(cache.get(atlas[4][0]).width,4352);
 const samples=JSON.parse(read('silhueta.json'));assert.equal(samples.length,2);
 for(const s of samples){assert.equal(s.flags.length,0);assert.equal(s.pairs.length,4);assert(s.pairs.every(p=>p.legs<.98));}
 const left=createCanvas(4*272,2*224),lc=left.getContext('2d');
 lc.fillStyle='#11262e';lc.fillRect(0,0,left.width,left.height);
 get('direction').value=1;get('armed').checked=true;get('scale').checked=false;get('legs').checked=false;
 for(let i=0;i<8;i++){get('p'+i).click();lc.drawImage(get('after'),(i%4)*272,(i>>2)*224,272,224)}
 fs.writeFileSync(file("esquerda.png"),left.toBuffer('image/png'));
function proof(){
 const sheet=createCanvas(1088,920),sc=sheet.getContext('2d');
 for(const s of [0,1,2])for(let i=0;i<8;i++){
  get('direction').value=s===2?1:0;get('armed').checked=s!==0;get('scale').checked=s>0;get('overlay').checked=s===0;get('p'+i).click();
  if(s===0)sc.drawImage(get('after'),(i%4)*272, (i>>2)*224,272,224);
  else sc.drawImage(get('after'),0,120,544,230,(i%4)*272,448+(i>>2)*115+(s-1)*230,272,115);
 }
 fs.writeFileSync(file('sobreposicao.png'),sheet.toBuffer('image/png'));
}
 proof();
 const m=JSON.parse(read('medidas.json'));for(let side of ['L','O']){
  const rows=m[1].report.views[side].rows;
  assert.equal(rows.length,8);assert.equal(JSON.parse(read('identidade.json')).status,'sem alerta');
 }
 // Altura da sola em relação ao piso. Deriva avaliada no painel de biomecânica.
 for(const [name,k] of [['previa.webp',1],['previa-50.webp',.5]]){
  const {data,info:{width:w,height:h}}=await sharp(file(name)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  assert.equal(w,2560*k);assert.equal(h,288*k);
  let bottoms=[];
  for(let i=0;i<8;i++){
   let low=0,left=320*k,right=0;
   const at=(x,y)=>data[(y*w+i*320*k+x)*4+3];
   for(let y=0;y<h;y++)for(let x=0;x<320*k;x++)if(at(x,y)>100){
    assert(x>1&&x<320*k-2&&y>1&&y<h-2);
    if(y>low){low=y;left=x;right=x}
    left=Math.min(left,x);right=Math.max(right,x);
   }
   const [x,y]=JSON.parse(read('marcos.json')).grips[i];assert(at(Math.round(x*k),Math.round(y*k))>190);
   bottoms.push([low,left,right]);assert(i%4===0?low<262*k:Math.abs(low-263*k)<=1);
  }
  console.log(name,JSON.stringify(bottoms));
 }
 console.log('OK',tests,'pares exibidos + 192 ciclos temporizados. DOM simulado.');
 for(const [suffix,armed,delay] of [['previa',true,[60,60,70,60,60,60,70,60]],['lento',false,Array(8).fill(250)]]){
  const width=672,pageHeight=320,film=createCanvas(width,pageHeight*8),c=film.getContext('2d');
  get('direction').value=0;get('armed').checked=armed;get('scale').checked=false;get('legs').checked=false;
  for(let i=0;i<8;i++){get('p'+i).click();let y=i*pageHeight;
   c.fillStyle='#09161b';c.fillRect(0,y,width,pageHeight);
   for(let j=0;j<2;j++){
    let x=6+j*334;c.fillStyle=j?'#3d3021':'#223a40';c.fillRect(x,y+5,326,38);c.fillStyle=j?'#ffda96':'#e1e7e8';c.font='bold 19px Georgia';c.fillText(j?'Aventureiro · 09':'Esqueleto aprovado',x+14,y+31);
    c.font='bold 14px Arial';c.fillText('5:'+i,x+280,y+29);c.drawImage(get(j?'after':'before'),x,y+43,326,269);
   }
  }
  const buf=Buffer.from(c.getImageData(0,0,width,pageHeight*8).data);
  const result=await sharp(buf,{raw:{width,height:pageHeight*8,channels:4,pageHeight}}).gif({loop:0,delay,dither:0.2,effort:5}).toBuffer();
  const meta=await sharp(result,{animated:true}).metadata();assert.equal(meta.pages,8);assert.deepEqual(meta.delay,delay);
  fs.writeFileSync(file(suffix+'.gif'),result);
 }
}
verify().catch(e=>{console.error(e.stack.slice(0,500));process.exitCode=1});