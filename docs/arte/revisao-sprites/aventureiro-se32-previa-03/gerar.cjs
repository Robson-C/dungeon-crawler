'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{createCanvas,loadImage}=dep('@napi-rs/canvas');
const root=path.resolve(__dirname,'../../../..'),local=f=>path.join(__dirname,f);
const read=f=>fs.readFileSync(path.join(root,f)),save=(f,b)=>fs.writeFileSync(local(f),b);
const hash=b=>require('crypto').createHash('sha256').update(b).digest('hex');
function check(){for(const [f,h] of Object.entries(require('./base.json')))assert.equal(hash(read(f)),h,f)}
const key='assets/characters/runtime-50/human-adventurer-main.webp',sheet='assets/characters/explorer/human-adventurer.webp';
const spec={"left":197,"top":78,"width":746,"height":1072};
const grip=[[147,155,-38],[153,165,-42],[155,155,-38],[157,164,-34]];
const src=fs.readFileSync(local('final-03.png'));
assert.equal(hash(src),'3b60ff042975dfbf68adb1a0180e3c0cdf9112ca4c438b21ce8152c48ce4b966');
async function prepare(){
 const pic=await sharp(src).extract(spec).resize({height:228,kernel:'lanczos3'}).png().toBuffer();
 const pose=await sharp({create:{width:320,height:288,channels:4,background:'#00000000'}}).composite([{input:pic,left:65,top:37}]).png().toBuffer();
 const rgba=await sharp(pose).raw().toBuffer();
 assert(rgba[(165*320+153)*4+3]>200);
 save('proposta-3-2.png',pose);
 const raw={width:2880,height:1440,channels:4};
 const orig=await sharp(read(sheet)).raw().toBuffer(),next=Buffer.from(orig);
 for(let i=0;i<288;i++)rgba.copy(next,4*((864+i)*raw.width+640),i*1280,(i+1)*1280);
 const full=await sharp(next,{raw}).webp({lossless:true,effort:6}).toBuffer();
 const half=await sharp(full).resize(1440,720,{kernel:'lanczos3'}).webp({lossless:true,effort:6}).toBuffer();
 const a=await sharp(read(key)).raw().toBuffer(),b=await sharp(half).raw().toBuffer();
 let diff=0;
 for(let i=0;i<a.length;i+=4){
   if(!a[i+3]&&!b[i+3])continue;
   if(a.readUInt32LE(i)===b.readUInt32LE(i))continue;
   const x=(i/4)%1440,y=Math.floor(i/4/1440);
   assert(x>=320&&x<480&&y>=432&&y<576,'Diferença fora de 3:2 em '+x+','+y);diff++;
 }
 assert(diff>0);
 console.log('Pixels visíveis diferentes na redução',diff,'restritos a 3:2');
 return half;
}
async function render(bytes){
 const bank=new Map([[key,await loadImage(bytes)]]);
 class Image {set src(s){this.tag=s;this.image=bank.get(s);this.complete=!!this.image;this.naturalWidth=this.image?.width||0;this.naturalHeight=this.image?.height||0;}}
 const env=vm.createContext({Image,console}),run=str=>vm.runInContext(str,env);
 for(const file of ['items.js','character-resolution-data.js','character-resolution.js','gameplay-art.js'])run(read(file).toString());
 const weapon=run('gameItems.shortSword');bank.set(weapon.weaponSprite,await loadImage(path.join(root,weapon.weaponSprite)));
 const api=run('createGameplayArt()'),films=[];
 for(const mirror of [false,true])for(const armed of [false,true]){
  const film=createCanvas(4*256,256),ctx=film.getContext('2d');
  for(let i=0;i<4;i++){
   const c=createCanvas(256,256),g=c.getContext('2d'),draw=g.drawImage.bind(g);
   let n=0,blade=0;
   g.drawImage=(im,...args)=>{
     if(im.tag===weapon.weaponSprite){
       const t=g.getTransform(),sgn=mirror?-1:1,[x,y,deg]=grip[i];
       assert(Math.abs(t.e-128-sgn*(x-160)*10*21/236)<.03&&Math.abs(t.f-230-(y-264)*10*21/236)<.03);
       assert(Math.abs(Math.atan2(t.b,sgn*t.a)*180/Math.PI-deg)<.03);blade++;
     }else{assert.equal(im.tag,key);if(!n++)assert.deepEqual(args.slice(0,4),[160*(i+1),432,160,144])}
     draw(im.image,...args);
   };
   g.translate(128,230);g.scale(10,10);
   assert(api.character(g,0,0,'human','adventurer',mirror?Math.PI*.75:Math.PI*.25,true,i*9,false,null,armed?weapon:null));
   assert.equal(blade,Number(armed));assert(n>0);ctx.drawImage(c,256*i,0);
  }
  films.push(film);
 }
 return films;
}
function label(c,s,x,y,color='#f4dbac',size=18){
 c.fillStyle=color;c.font='bold '+size+'px Georgia';c.textAlign='center';c.fillText(s,x,y);
}
function panel(films,armed){
 const board=createCanvas(1040,560),c=board.getContext('2d');
 c.fillStyle='#0c181d';c.fillRect(0,0,1040,560);
 for(let row=0;row<2;row++){
  let y=row*280;
  for(let k=0;k<4;k++){
   let x=k*256+8;
   c.fillStyle=k===1?'#193139':'#11242a';c.fillRect(x+2,y+6,252,268);
   if(k===1){c.strokeStyle=row?'#ffc56a':'#768688';c.lineWidth=2;c.strokeRect(x+3,y+7,250,266)}
   c.drawImage(films[row][armed],k*256,0,256,256,x,y+5,256,256);
   label(c,(k===1?(row?'Proposta · ':'Atual · '):'')+'3:'+(k+1),x+128,y+258,k===1?'#ffda93':'#a6bec2');
  }
 }
 return board.toBuffer('image/png');
}
async function main(){
 check();
 const half=await prepare(),films=[await render(read(key)),await render(half)];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const [a,b]=films.map(f=>Buffer.from(f[i].getContext('2d').getImageData(j*256,0,256,256).data));
   assert.equal(a.equals(b),j!==1);
 }
 save('sem-espada.png',panel(films,0));save('com-espada.png',panel(films,1));
 save('espelho.png',panel(films,3));save('espelho-sem.png',panel(films,2));
 const film=createCanvas(544,288*4),c=film.getContext('2d');
 for(let i=0;i<4;i++){
  const y=i*288;c.fillStyle='#102228';c.fillRect(0,y,544,288);
  for(let k=0;k<2;k++){
   c.drawImage(films[k][1],256*i,0,256,256,8+272*k,y+24,256,256);
   label(c,k?'Proposta':'Atual',136+k*272,y+28,k?'#ffce7f':'#c3d7d7',20);
  }
  label(c,'3:'+(i+1),272,y+271,i===1?'#ffce7f':'#c3d7d7',16);
 }
 const buf=Buffer.from(c.getImageData(0,0,544,288*4).data);
 const gif=await sharp(buf,{raw:{width:544,height:288*4,channels:4,pageHeight:288}}).gif({loop:0,delay:[500,500,500,500],dither:.15}).toBuffer();
 const meta=await sharp(gif,{animated:true}).metadata();assert.equal(meta.pages,4);assert.deepEqual(meta.delay,[500,500,500,500]);save('lento.gif',gif);
 const data=films.map(set=>set.map(f=>f.toDataURL()));
 save('comparar.html',fs.readFileSync(local('modelo.html'),'utf8').replace('__FILMES__',()=>JSON.stringify(data)));
 check();console.log('OK · 2 sentidos, 2 estados da espada, 4 poses antes/depois, apenas 3:2 mudou. Jogo preservado.');
}
main().catch(e=>{console.error(e);process.exitCode=1});
