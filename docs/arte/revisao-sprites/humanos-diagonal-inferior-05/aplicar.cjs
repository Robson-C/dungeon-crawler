'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{loadImage,createCanvas}=dep('@napi-rs/canvas');
const file=n=>path.join(__dirname,n),save=(n,b)=>fs.writeFileSync(file(n),b);
const root=path.resolve(__dirname,'../../../..'),read=n=>fs.readFileSync(path.join(root,n)),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const m='assets/characters/runtime-50/manifest.json',data='character-resolution-data.js',art='gameplay-art.js';
const manifest=JSON.parse(read(m)),pending=new Map(),proof={},old=new Map();
function put(f,b){pending.set(f,Buffer.from(b));old.set(f,hash(read(f)))}
function json(f,v){put(f,(JSON.stringify(v,null,2)+'\n').replaceAll('\n',read(f).includes('\r\n')?'\r\n':'\n'))}
const q='docs/arte/revisao-sprites/humano-rig-diagonal-05',z=q+'-sete/figuras.png',two='docs/arte/revisao-sprites/humanos-diagonal-inferior-05/corrigidos.png';
const rows={adventurer:[q+'/figuras.png',0],guardian:[q+'/figuras.png',1],alchemist:[q+'-alquimista/figuras.png',1],elementalist:[z,0],berserker:[z,1],healer:[z,2],blacksmith:[two,0],scholar:[z,4],monk:[z,5],accumulator:[two,1]};
const hands=require('../humano-rig-diagonal-05/bracos.json').map(([{palm:[x,y,z],angle}])=>[Math.round(157+.755*x-.656*y),Math.round(260-.98*z+.199*(.656*x+.755*y)),angle]);
const decode=b=>sharp(b).ensureAlpha().raw().toBuffer({resolveWithObject:true});
async function pack(f,b,scale){
 const {data,info}=await decode(read(f)),w=320*scale,h=288*scale;
 assert.deepEqual([info.width,info.height],[w*9,h*5]);
 for(let y=0;y<h;y++)b.copy(data,((3*h+y)*info.width+w)*4,y*w*16,(y+1)*w*16);
 const bytes=await sharp(data,{raw:info}).webp({lossless:true,effort:4}).toBuffer();
 const actual=(await decode(bytes)).data;
 for(let i=3;i<data.length;i+=4)if(data[i]||actual[i])assert.equal(data.readUInt32LE(i-3),actual.readUInt32LE(i-3),f);
 put(f,bytes);return bytes
}
async function main(){
 const registry=read(data).toString();assert.deepEqual(JSON.parse(registry.slice(registry.indexOf('{'),registry.lastIndexOf('}')+1)),manifest);
 for(const [job,[source,row]] of Object.entries(rows)){
 const id='human-'+job,src=manifest.characters[id].main,rec=manifest.sources[src],dir=path.posix.dirname(src),pl=dir+'/placements.json',placements=JSON.parse(read(pl));
 assert.equal(hash(read(src)),rec.sourceHash,id);
 const strip=await sharp(read(source)).extract({left:0,top:row*288,width:1280,height:288}).ensureAlpha().raw().toBuffer();
 const reduced=await sharp(strip,{raw:{width:1280,height:288,channels:4}}).resize(640,144,{kernel:'lanczos3'}).raw().toBuffer();
 const full=await pack(src,strip,1),half=await pack(rec.file,reduced,.5);
 Object.assign(rec,{bytes:half.length,originalBytes:full.length,sourceHash:hash(full)});
 for(const [i,[x,y]] of hands.entries()){
 assert(strip[((y*1280+320*i+x)*4)+3]>200);
 const entry=placements.placements.find(p=>p.row===3&&p.pose===i+1);
 Object.assign(entry,{sourceCell:{file:path.posix.relative(dir,source),left:i*320,top:288*row,width:320,height:288},bounds:{left:0,top:0,width:320,height:288},scale:1,left:0,top:0,width:320,height:288,baseline:264,gripReference:{source:[x,y],cell:[x,y]}});
 }
 json(pl,placements);
 const f=job==='adventurer'?art:dir+'/registration.js',s=read(f).toString();
 if(f===art){
 const frames=JSON.parse(s.match(/const explorerFrames = (\[[^]*?\n  \])\.map/)[1]),from=JSON.stringify(frames[3]);frames[3].splice(1,4,...hands);
 assert.equal(s.split(from).length,2);put(f,s.replace(from,JSON.stringify(frames[3])));
 }else{
 const a=s.indexOf('{'),b=s.lastIndexOf('}')+1,obj=JSON.parse(s.slice(a,b));obj.frames[3].splice(1,4,...hands);
 put(f,s.slice(0,a)+JSON.stringify(obj,null,2).replaceAll('\n',s.includes('\r\n')?'\r\n':'\n')+s.slice(b));
 }
 proof[id]={source,row,hash:hash(read(source)),main:hash(full),runtime:hash(half)};console.log(id);
 }
 json(m,manifest);put(data,registry.slice(0,registry.indexOf('{'))+JSON.stringify(manifest)+registry.slice(registry.lastIndexOf('}')+1));
 for(const [f,h] of old)assert.equal(hash(read(f)),h);
 if(process.argv.includes('--apply')){
 const backup=process.argv[process.argv.indexOf('--apply')+1];
 for(const [f,h] of old)assert.equal(hash(fs.readFileSync(path.join(backup,f))),h,'Backup '+f);
 for(const [f,b] of pending)fs.writeFileSync(path.join(root,f),b);
 save('aplicacao.json',JSON.stringify({hands,proof,old:Object.fromEntries(old)},null,2))
 }else for(const [f,b] of pending)assert(read(f).equals(b),f)
}
main().catch(e=>{console.error(e);process.exitCode=1})
