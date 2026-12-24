'use strict';
// Prévia isolada. Todas as cadeias usam as articulações do guia 01 no espaço original.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dep=name=>require(require.resolve(name,{paths:[path.dirname(process.execPath)]}));
const {loadImage,createCanvas}=dep('@napi-rs/canvas'),sharp=dep('sharp');
const file=f=>path.join(__dirname,f),save=(name,bytes)=>fs.writeFileSync(file(name),bytes);
const hash=b=>require('node:crypto').createHash('sha256').update(b).digest('hex');
const guide='../humano-esqueleto-01/rig.js',paint='../aventureiro-lateral-05/partes.png';
assert.equal(hash(fs.readFileSync(file(guide))),'3fafb6568ad86e656e91b79ba0daf031661a87e6674e83fbcd035b994a817e9d');
const rig=require(guide);
const {layersEvidence}=require('../../../../.agents/skills/chaos-crawl-revisao-sprites/scripts/ler-pernas.cjs');
const rad=Math.PI/180,scale=3,W=320,H=288,make=()=>createCanvas(W*scale,H*scale);
const tiles={body:[30,0,415,720],cape:[490,0,1334,472],arm:[600,445,815,698],hand:[854,530,1200,692],thigh:[1300,182,1548,682],shin:[1595,206,1790,689],boot:[1850,470,2140,690]};
const sprites={};
async function load(){
 const image=await loadImage(file(paint));assert.equal(image.width,2172);
 for(const [id,[x,y,r,b]] of Object.entries(tiles)){
  const c=createCanvas(r-x,b-y),g=c.getContext('2d');g.translate(-x,-y);
  if(id==='cape'){
   g.beginPath();for(const v of [[500,0],[1340,0],[1340,175],[1175,202],[850,434],[606,434],[578,472],[500,472]])g.lineTo(...v);g.closePath();g.clip();
  }
  if(id==='boot'){
   g.beginPath();for(const v of [[1845,584],[1907,538],[1957,540],[2030,568],[2140,560],[2140,690],[1845,690]])g.lineTo(...v);g.closePath();g.clip();
  }
  g.drawImage(image,0,0);
  sprites[id]=[c];
  const shadow=createCanvas(c.width,c.height),s=shadow.getContext('2d');s.drawImage(c,0,0);s.globalCompositeOperation='source-atop';s.fillStyle='rgba(22,11,18,.36)';s.fillRect(0,0,c.width,c.height);sprites[id].push(shadow);
 }
}
function piece(g,id,pos,angle,sx,sy,anchor,far){
 const [x,y]=tiles[id];g.save();g.translate(...pos);g.rotate(angle);g.scale(sx,sy);
 g.drawImage(sprites[id][+!!far],x-anchor[0],y-anchor[1]);g.restore();
}
function segment(g,id,a,b,origin,axis,width,far){
 const x=b[0]-a[0],y=b[1]-a[1],angle=Math.atan2(y,x)-Math.atan2(axis[1],axis[0]);
 const u=Math.hypot(x,y)/Math.hypot(...axis);
 piece(g,id,a,angle,id==='hand'?u:width,id==='hand'?width:u,origin,far);
}
const sheets={near:{},far:{}};
for(const s of Object.values(sheets))for(const k of ['thigh','shin','boot'])s[k]=Buffer.alloc(2560*288*4);
async function leg(g,p,side){
 const l=p[side],far=side==='far';
 for(const k of ['thigh','boot','shin']){
  const layer=make(),c=layer.getContext('2d');c.scale(scale,scale);
  if(k==='thigh')segment(c,k,l.hip,l.knee,[1413,302],[20,293],.157,far);
  if(k==='shin')segment(c,k,l.knee,l.ankle,[1691,294],[0,336],.157,far);
  if(k==='boot'){
   c.save();c.translate(...l.ankle);c.rotate(l.deg*rad);
   // Perfil arredondado da biqueira. A sola flexiona até o ponto de impulso.
   const push=l.contact==='ponta';
   const sole=c.createLinearGradient(0,6,0,13);
   sole.addColorStop(0,far?'#37241f':'#56382b');sole.addColorStop(.35,far?'#77513c':'#966449');
   sole.addColorStop(.56,far?'#392820':'#523b31');sole.addColorStop(1,'#251917');
   c.beginPath();c.moveTo(-10,10);c.lineTo(5,8);c.lineTo(19,6);
   if(push){c.quadraticCurveTo(26,5,26.5,12.7);c.lineTo(25,13);c.lineTo(3,12.5)}
   else{c.lineTo(25,6);c.quadraticCurveTo(26,11,15,13);c.lineTo(1,13)}
   c.lineTo(-10,13);c.closePath();c.fillStyle=sole;c.fill();
   piece(c,k,[0,0],0,.149,.141,[1937,582],far);
   if(push){
    c.beginPath();c.moveTo(14,8);c.quadraticCurveTo(26,5,26.7,1);c.quadraticCurveTo(27,5,25.4,8);c.lineTo(17,10);c.closePath();
    c.fillStyle=far?'#4a2d1f':'#805035';c.fill();
   }
   c.restore();
  }
  g.drawImage(layer,0,0,W,H);
  const b=await sharp(layer.toBuffer('image/png')).resize(W,H).ensureAlpha().raw().toBuffer();
  for(let y=0;y<H;y++)b.copy(sheets[side][k],(y*2560+p.i*W)*4,y*W*4,(y+1)*W*4);
 }
}
function arm(g,l,far){
 segment(g,'arm',l.shoulder,l.elbow,[688,523],[54,104],.172,far);
 segment(g,'hand',l.elbow,l.hand,[918,607],[210,4],.159,far);
}
function cape(g,p){
 // Onda com atraso progressivo da gola até a ponta da capa.
 const [x,y]=p.neck,src=sprites.cape[0];g.save();g.translate(x-10,y+6);
 for(let i=0;i<src.width;i+=2){
  const t=(774-i)/774,phase=p.i*Math.PI/2-3.6*t;
  const lift=t*(6*Math.sin(phase)+3*Math.cos(p.i*Math.PI/4-3*t))-.45*t*(p.hip[1]-143)-11*t;
  g.drawImage(src,i,0,2,src.height,-t*119,-17+lift,.59,83);
 }
 g.restore();
}
async function draw(p){
 const c=make(),g=c.getContext('2d');g.scale(scale,scale);
 cape(g,p);arm(g,p.far,true);
 await leg(g,p,'far');await leg(g,p,'near');
 const pitch=[6,8,7,6][p.i%4]*rad;
 const body=()=>piece(g,'body',p.hip,pitch,.214,.207,[222,615]);
 body();
 arm(g,p.near,false);
 // O fecho e a gola ficam à frente da costura da manga.
 g.save();g.translate(...p.hip);g.rotate(pitch);g.scale(.214,.207);g.translate(-222,-615);
 g.beginPath();g.moveTo(88,239);g.lineTo(385,228);g.lineTo(387,354);g.lineTo(347,365);
 g.lineTo(319,363);g.lineTo(317,354);g.lineTo(289,363);g.bezierCurveTo(253,371,201,331,123,384);g.lineTo(88,365);g.closePath();g.clip();
 g.drawImage(sprites.body[0],30,0);g.restore();
 return c;
}
async function main(){
 await load();
 const full=createCanvas(W*8*scale,H*scale),g=full.getContext('2d');
 for(const p of rig.cycle)g.drawImage(await draw(p),W*p.i*scale,0);
 const atlas=await sharp(full.toBuffer('image/png')).resize(W*8,H).webp({lossless:true}).toBuffer();
 const half=await sharp(atlas).resize(W*4,H/2).webp({lossless:true}).toBuffer();
 for(const [name,bytes] of [['previa.webp',atlas],['previa-50.webp',half]])save(name,bytes);
 const proof=layersEvidence(sheets,hash(half));save('observacoes.json',JSON.stringify(proof,null,2)+'\n');
 const board=createCanvas(1280,576),b=board.getContext('2d'),im=await loadImage(file('previa.webp'));
 b.fillStyle='#13252c';b.fillRect(0,0,1280,576);
 for(let i=0;i<8;i++)b.drawImage(im,W*i,0,W,H,W*(i%4),i<4?0:H,W,H);
 save('quadros.png',board.toBuffer('image/png'));
}
main().catch(e=>{console.error(e);process.exitCode=1});
