'use strict';
const path=require('node:path'), fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const {loadImage,createCanvas}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const dir=__dirname,root=path.resolve(dir,'../../../..'),skill=path.join(root,'.agents/skills/chaos-crawl-revisao-sprites/scripts');
const bio=require(path.join(skill,'biomecanica.cjs')),viewer=require(path.join(skill,'painel-biomecanica.cjs'));
const file=f=>path.join(dir,f),read=f=>fs.readFileSync(path.join(root,f),'utf8'),save=(f,b)=>fs.writeFileSync(file(f),b);
const hash=b=>require('node:crypto').createHash('sha256').update(b).digest('hex');
const art=read('gameplay-art.js'),match=/(const lateralRunHands = \{\s*adventurer: )(\[.*\]),/;
const current=JSON.parse(art.match(match)[2]),pilot=JSON.parse(fs.readFileSync(file('marcos.json')));
const key='assets/characters/runtime-50/human-adventurer-lateral.webp',W=272,H=224;
const previous=JSON.parse(fs.readFileSync(file('../lateral-04/registro-aventureiro.json')));
const historic=previous.hands.map((xy,i)=>[...xy,previous.angles[i]]);
const speed=+read('game.js').match(/const speed = ([\d.]+);/)[1];assert.equal(speed,72);
async function render(preview,zoom=false){
 const z=zoom?2:1;
 const bytes=fs.readFileSync(file(preview?'previa-50.webp':'../aventureiro-lateral-05/base/original-50.webp'));
 if(preview){assert(bytes.equals(fs.readFileSync(path.join(root,key))));assert.deepEqual(current,pilot.grips)}
 const grips=preview?pilot.grips:historic;
 const bank=new Map([[key,await loadImage(zoom?file(preview?'previa.webp':'../aventureiro-lateral-05/base/original.webp'):bytes)]]);
 const base=key.replace("lateral","main");bank.set(base,await loadImage(path.join(root,base)));
 class Image { set src(s){this.tag=s;this.image=bank.get(s);this.complete=!!this.image;this.naturalWidth=this.image?.width||0;this.naturalHeight=this.image?.height||0;} }
 const env=vm.createContext({Image,console}),run=str=>vm.runInContext(str,env);
 for(const f of ['items.js','character-resolution-data.js','character-resolution.js'])run(read(f));
 // Substituições só na memória deste processo. Chamada normal de character e drawEquippedPose.
 run(preview?art:art.replace(match,(_,left)=>left+JSON.stringify(grips)+','));
 const weapon=run('gameItems.shortSword');bank.set(weapon.weaponSprite,await loadImage(path.join(root,weapon.weaponSprite)));
 const api=run('createGameplayArt()'),films=[createCanvas(W*8*z,H*2*z),createCanvas(W*8*z,H*2*z)];
 const data={id:'human-adventurer',hashes:{[key]:hash(bytes)},speed,frames:[],sequences:{}};
 for(const [r,dir] of ['L','O'].entries()){
  const seq=data.sequences[dir]={corrida:[]};
  for(let i=0;i<8;i++){
   const [x,y,deg]=grips[i];seq.corrida.push([data.frames.length,4500/speed]);data.frames.push({dir,pose:'5:'+i,grip:[x,y]});
   for(let j=0;j<2;j++){
    const canvas=createCanvas(W*z,H*z),c=canvas.getContext('2d'),draw=c.drawImage.bind(c);
    let n=0,blade=0;
    c.drawImage=(im,...args)=>{
     if(im.tag===weapon.weaponSprite){const t=c.getTransform(),sgn=r?-1:1;
      assert(Math.abs(t.e/z-W/2-sgn*(x-160)*8*21/236)<.03&&Math.abs(t.f/z-200-(y-264)*8*21/236)<.03);
      assert(Math.abs(Math.atan2(t.b,sgn*t.a)*180/Math.PI-deg)<.03);blade++;
     }else{assert.equal(im.tag,key);if(!n++)assert.deepEqual(args.slice(0,4),[160*i,0,160,144])}
     // Ampliação do comparador usa a fonte inteira e o mesmo recorte físico.
     if(zoom&&im.tag===key)for(let h=0;h<4;h++)args[h]*=2;
     draw(im.image,...args);
    };
    c.scale(z,z);c.translate(W/2,200);c.scale(8,8);assert(api.character(c,0,0,'human','adventurer',r*Math.PI,true,i*4.5,false,null,j?null:weapon));
    assert.equal(blade,1-j);assert.equal(n,2-j);
    films[j].getContext('2d').drawImage(canvas,i*W*z,r*H*z);
   }
  }
 }
 const report=bio.review(data,preview?pilot:undefined);assert(report.views,report.reason);
 const title=preview?'Ativa 09':'Anterior 04';
 for(const dir of ['L','O']){
  const rows=report.views[dir].rows;console.log(title,dir,rows.filter(r=>r.flags.length).map(r=>r.pose),rows.map(r=>r.missing.join()).filter(Boolean));
 }
 return {title,report,films:films.map(c=>c.toDataURL('image/png'))};
}
function guideFilms(){
 const rig=require('../humano-esqueleto-01/rig.js'),k=8*21/236;
 assert.equal(rig.dt,4500/speed);
 return [true,false].map(blade=>{
  const sheet=createCanvas(W*8,H*2),c=sheet.getContext('2d');
  for(const r of [0,1])for(const p of rig.cycle){
   assert.equal(pilot.grips[p.i][2],p.angle);
   c.save();c.translate(p.i*W+W/2,r*H+200);c.scale(k,k);c.translate(-160,-rig.floor);
   rig.draw(c,p,{mirror:!!r,blade});c.restore();
  }
  return sheet.toDataURL('image/png');
 });
}
async function inspectPreview(report){
 const identity=require(path.join(skill,'identidade-pernas.cjs')).inspect(report,require('./observacoes.json'));
 console.log(identity);save('identidade.json',JSON.stringify(identity,null,2)+'\n');
 const samples=[];
 for(const name of ['previa.webp','previa-50.webp']){
  const im=await loadImage(file(name)),g=createCanvas(im.width,im.height).getContext('2d');
  g.drawImage(im,0,0);
  samples.push(require(path.join(skill,'silhueta.cjs')).inspect(g.getImageData(0,0,im.width,im.height)));
 }
 save('silhueta.json',JSON.stringify(samples,null,2)+'\n');
}
async function main(){
 const cases=[await render(false),await render(true)];
 for(const j of [0,1]){
  const imgs=await Promise.all(cases.map(o=>loadImage(o.films[j])));
  const frames=imgs.map(im=>{const g=createCanvas(im.width,im.height).getContext('2d');g.drawImage(im,0,0);return g});
  for(const r of [0,1])for(let i=0;i<8;i++){
   const [a,b]=frames.map(g=>Buffer.from(g.getImageData(i*W,r*H,W,H).data));
   assert.equal(a.equals(b),false,'Comparação do quadro '+i);
  }
 }
 await inspectPreview(cases[1].report);
 save('biomecanica.html',viewer.page([cases[1],cases[0]]));
 save('medidas.json',JSON.stringify(cases.map(({title,report})=>({title,report})),null,2)+'\n');
 const large=[await render(false,true),await render(true,true)];
 const show=createCanvas(4*W,4*H),g=show.getContext('2d');
 for(const [j,o] of cases.entries()){
  const im=await loadImage(o.films[0]);for(let i=0;i<8;i++){const x=i%4*W,y=((i>>2)*2+j)*H;g.fillStyle='#12262d';g.fillRect(x,y,W,H);g.drawImage(im,i*W,0,W,H,x,y,W,H);g.fillStyle='#849597';g.fillRect(x,y+200,W,1);g.font='bold 14px Arial';g.fillStyle=j?'#f4ce81':'#c3c9cb';g.fillText((j?'09':'04')+'  /  5:'+i,x+9,y+20)}
 }
 save('comparacao.png',show.toBuffer('image/png'));
 if(fs.existsSync(file('visor.html')))save('comparar.html',fs.readFileSync(file('visor.html'),'utf8').replace('__ATLAS__',()=>JSON.stringify([...cases.map(c=>c.films),guideFilms(),...large.map(c=>c.films)])).replace('__MARKS__',()=>JSON.stringify(cases.map(c=>c.report.views.L.rows.map(r=>r.marks)))));
}
main().catch(err=>{console.error(err);process.exitCode=1});