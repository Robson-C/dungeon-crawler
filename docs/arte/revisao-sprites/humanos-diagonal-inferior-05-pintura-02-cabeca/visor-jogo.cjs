'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{loadImage,createCanvas}=dep('@napi-rs/canvas');
const file=n=>path.join(__dirname,n),save=(n,b)=>fs.writeFileSync(file(n),b);
const root=path.resolve(__dirname,'../../../..'),src=path.join(root,'validation/visor-sprites.cjs');
const script=fs.readFileSync(src,'utf8').replace('Object.keys(manifest.characters)','Object.keys(manifest.characters).filter(id=>id.startsWith("human-"))').replace('const n=id==="human-adventurer"?count:1;','const n=count;').replace('let combos=0', 'const frames=[];let combos=0').replace('const last=pixels("current");','const last=pixels("current");if(r===3){assert(nodes.armed.checked);nodes.armed.checked=false;nodes.armed.onchange();const bare=pixels("current");assert(!last.equals(bare));nodes.armed.checked=true;nodes.armed.onchange();assert(last.equals(pixels("current")));frames.push({id,i,p,last,bare});}').split('assert.equal(combos,100)')[0]+'assert.equal(combos,10);assert.equal(transitions,400);assert.equal(frames.length,80);await publish(frames.filter(f=>["human-blacksmith","human-accumulator"].includes(f.id)));} main().catch(e=>{console.error(e);process.exitCode=1});';
async function publish(frames){
 const ids=[...new Set(frames.map(f=>f.id))],sheet=createCanvas(4*200,2*190),g=sheet.getContext('2d');
 for(const side of [5,7])for(const kind of ['bare','last']){
 g.fillStyle='#14292e';g.fillRect(0,0,800,1900);
 for(const f of frames.filter(f=>f.i===side)){
 const im=createCanvas(544,448),a=im.getContext('2d'),d=a.createImageData(544,448);d.data.set(f[kind]);a.putImageData(d,0,0);
 g.drawImage(im,52,0,440,448,f.p*200,ids.indexOf(f.id)*190,200,190);
 }
 save(kind+side+'.png',sheet.toBuffer('image/png'));
 }
 const names={adventurer:'Aventureiro',guardian:'Guardião',elementalist:'Elementalista',monk:'Monge',healer:'Curandeiro',accumulator:'Acumulador',alchemist:'Alquimista',blacksmith:'Ferreiro',scholar:'Estudioso',berserker:'Berserker'};
 const w=320,h=175,all=createCanvas(w,h*4),ctx=all.getContext('2d');
 for(let i=0;i<4;i++){
 ctx.fillStyle='#14292e';ctx.fillRect(0,h*i,w,h);
 for(const [k,id] of ids.entries()){
 const x=k%5*160,y=Math.floor(k/5)*175+i*h;
 ctx.drawImage(sheet,i*200,k*190,200,190,x,y,160,152);
 ctx.fillStyle='#fad89b';ctx.font='bold 16px Georgia';ctx.textAlign='center';ctx.fillText(names[id.slice(6)],x+80,y+163);
 }}
 save('jogo.gif',await sharp(Buffer.from(ctx.getImageData(0,0,w,h*4).data),{raw:{width:w,height:h*4,channels:4,pageHeight:h}}).gif({delay:[120,130,120,130],loop:0}).toBuffer());
 console.log(ids,frames.length,'400 transições');
}
new Function('require','__dirname','publish',script)(require,path.dirname(src),publish);
