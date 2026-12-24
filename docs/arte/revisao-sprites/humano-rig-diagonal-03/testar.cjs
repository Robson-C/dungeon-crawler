'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{loadImage,createCanvas}=dep('@napi-rs/canvas');
const file=n=>path.join(__dirname,n),save=(n,b)=>fs.writeFileSync(file(n),b);
const poses=require('./movimento.json'),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
function verify(frames){
 assert.equal(frames.length,4);
 for(const [i,legs] of frames.entries()){
  assert.equal(legs.length,2);
  for(const [j,p] of legs.entries()){
   assert.equal(p.phase,(i+(j?0:2))%4);
   for(const [a,b,d] of [['hip','knee',58],['knee','ankle',59],['heel','toe',37],['ankle','toe',Math.hypot(26,13)]]){
    assert(Math.abs(dist(p[a],p[b])-d)<1e-6,a+' '+b);
   }
   if(p.phase===1)assert(p.toe[2]===0&&p.heel[2]===0);
   else assert(Math.min(p.heel[2],p.toe[2])>0);
  }
 }
}
async function main(){
 verify(poses);
 assert.deepEqual(poses,require('../humano-rig-diagonal-01/movimento.json'));
 const arms=require('./bracos.json');
 assert.deepEqual(arms,require('../humano-rig-diagonal-02/bracos.json'));
 assert.deepEqual(require('./pernas.json'),require('../humano-rig-diagonal-02/pernas.json'));
 assert.equal(require('./camadas-bracos.json').length,16);
 for(const seq of require('./capa.json')){
  assert.equal(seq.length,4);
  assert(seq.every(v=>dist(v.anchor,seq[0].anchor)===0));
  assert(new Set(seq.map(v=>v.hem.join(','))).size===4);
 }
 for(const n of ['figuras','armados']){
  const pixels=async f=>sharp(file(f)).ensureAlpha().raw().toBuffer();
  const a=await pixels(n+'.png'),b=await pixels('../humano-rig-diagonal-02/'+n+'.png');
  for(let i=0;i<a.length;i+=4){
   const x=i/4%320,y=Math.floor(i/4/1280)%288;
   // A capa antiga alcança y=192 à esquerda. Comparar fora da união dos recortes.
   if(y<70||x>202||y>=196||(y>=181&&x>120))assert.equal(a.readUInt32LE(i),b.readUInt32LE(i),n+' '+x+','+y)
  }
 }
 function validate(limbs){
  assert.equal(limbs.length,4);
  for(const pair of limbs){
   assert.deepEqual(pair.map(a=>a.s),[1,-1]);
   for(const a of pair){
    assert(Math.abs(dist(a.shoulder,a.elbow)-36)<1e-6);
    assert(Math.abs(dist(a.elbow,a.palm)-40)<1e-6);
   }
  }
 }
 validate(arms);
 for(const key of ['elbow','palm']){
  const bad=JSON.parse(JSON.stringify(arms));bad[2][1][key][1]+=9;assert.throws(()=>validate(bad));
 }
 const visibility=require('./visibilidade.json');assert.equal(visibility.length,32);assert(visibility.every(v=>v.visible>180));console.log('Mínimo de pixels visíveis',Math.min(...visibility.map(v=>v.visible)));
 assert.equal(require('./pernas.json').length,8);
 for(const key of ['knee','ankle','toe']){
  const bad=JSON.parse(JSON.stringify(poses));bad[1][0][key][0]+=7;assert.throws(()=>verify(bad));
 }
 const report={sources:0,hashes:{},cycles:0};
 for(const [n,h] of Object.entries(require('./base.json'))){assert.equal(hash(fs.readFileSync(path.resolve(__dirname,'../../../..',n))),h);report.sources++}
 const panel=createCanvas(1024,576),p=panel.getContext('2d');
 p.fillStyle='#132930';p.fillRect(0,0,1024,576);
 for(const [ix,name] of ['figuras','armados','guia'].entries()){
  const full=fs.readFileSync(file(name+'.png'));
  const half=await sharp(full).resize(640).png().toBuffer();
  save(name+'-50.png',half);report.hashes[name]=[hash(full),hash(half)];
  for(const [j,image] of [full,half].entries()){
   const im=await loadImage(image),w=320>>j,h=288>>j;
   for(let i=0;i<4;i++)for(let k=0;k<2;k++)for(const mirror of [false,true]){
    const test=createCanvas(w,h),g=test.getContext('2d');if(mirror){g.translate(w,0);g.scale(-1,1)}
    g.drawImage(im,i*w,k*h,w,h,0,0,w,h);
    const a=g.getImageData(0,0,w,h).data;
    let n=0;for(let b=3;b<a.length;b+=4)if(a[b]>100){const x=(b>>2)%w,y=Math.floor((b>>2)/w);assert(x>0&&x<w-1&&y>0&&y<h-1);n++}
    assert(n>2000);report.cycles++;
    if(ix<2&&j===1){
     p.drawImage(test,i*128+512*ix-16,144*k+288*Number(mirror));
    }
   }
  }
 }
 save('escala.png',panel.toBuffer('image/png'));
 const im=await loadImage(file('armados.png'));
 const W=560,H=284,strip=createCanvas(W,H*4),g=strip.getContext('2d');
 for(let i=0;i<4;i++){
  g.fillStyle='#10242a';g.fillRect(0,i*H,W,H);
  for(let k=0;k<2;k++){
   const x=140+k*280,y=H*i;
   g.fillStyle='#091a1c';g.beginPath();g.ellipse(x,y+259,72,7,0,0,Math.PI*2);g.fill();
   g.drawImage(im,i*320,k*288,320,288,x-160,y,320,288);
   g.font='bold 17px Georgia';g.fillStyle='#f7d7a0';g.textAlign='center';g.fillText(k?'Guardião':'Aventureiro',x,y+22)
  }
 }
 for(const [name,delay] of [['corrida',[120,130,120,130]],['lento',[500,500,500,500]]]){
  const bytes=await sharp(Buffer.from(g.getImageData(0,0,W,H*4).data),{raw:{width:W,height:4*H,channels:4,pageHeight:H}}).gif({delay,loop:0,dither:.1}).toBuffer();
  const meta=await sharp(bytes,{animated:true}).metadata();assert.equal(meta.pages,4);assert.deepEqual(meta.delay,delay);save(name+'.gif',bytes);
 }
 save('validacao.json',JSON.stringify(report,null,2));console.log(report.sources,report.cycles);
}
main().catch(e=>{console.error(e);process.exitCode=1})
