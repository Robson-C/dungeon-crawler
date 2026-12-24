'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]}));
const sharp=dep('sharp'),{loadImage,createCanvas}=dep('@napi-rs/canvas');
const file=n=>path.join(__dirname,n),save=(n,b)=>fs.writeFileSync(file(n),b);
const root=path.resolve(__dirname,'../../../..'),backup=process.argv[2],read=(f,b=false)=>fs.readFileSync(path.join(b?backup:root,f)),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const {proof,hands,old}=require('./aplicacao.json'),m='assets/characters/runtime-50/manifest.json',manifest=JSON.parse(read(m)),prev=JSON.parse(read(m,true));
(async()=>{
const stats={unchanged:0,changed:0};
for(const [f,h] of Object.entries(old))assert.equal(hash(read(f,true)),h);
for(const [id,{source,row,main,runtime,hash:h}] of Object.entries(proof)){
 const src=manifest.characters[id].main,rec=manifest.sources[src],dir=path.dirname(src);
 assert.equal(hash(read(source)),h);assert.equal(hash(read(src)),main);assert.equal(rec.sourceHash,main);assert.equal(hash(read(rec.file)),runtime);
 Object.assign(prev.sources[src],{sourceHash:main,bytes:read(rec.file).length,originalBytes:read(src).length});
 const strip=await sharp(read(source)).extract({left:0,top:row*288,width:1280,height:288}).raw().toBuffer();
 for(const [s,f] of [[1,src],[.5,rec.file]]){
 const get=b=>sharp(read(f,b)).ensureAlpha().raw().toBuffer(),a=await get(true),b=await get(false),w=320*s,d=288*s;
 const expected=s===1?strip:await sharp(strip,{raw:{width:1280,height:288,channels:4}}).resize(640,144).raw().toBuffer();
 for(let r=0;r<5;r++)for(let c=0;c<9;c++){
 const edit=r===3&&c>=1&&c<=4;let changed=false;
 for(let y=0;y<d;y++)for(let x=0;x<w;x++){
 const j=((r*d+y)*w*9+c*w+x)*4;if(b[j+3]||a[j+3])changed ||= b.readUInt32LE(j)!==a.readUInt32LE(j);
 if(edit && s===1 && y>=123 && (a[j+3]||b[j+3]))assert.equal(a.readUInt32LE(j),b.readUInt32LE(j)); if(edit){const e=(y*w*4+(c-1)*w+x)*4;if(b[j+3]||expected[e+3])assert.equal(b.readUInt32LE(j),expected.readUInt32LE(e),id)}
 }
 assert.equal(changed,edit,id+' '+r+':'+c);stats[edit?'changed':'unchanged']++;
 }}
 const pl=dir+'/placements.json',a=JSON.parse(read(pl,true)),b=JSON.parse(read(pl));
 for(let i=28;i<=31;i++){assert.equal(b.placements[i].row,3);assert.equal(b.placements[i].pose,i-27);a.placements[i]=b.placements[i]}
 assert.deepEqual(a,b);
 const adv=id==='human-adventurer',reg=adv?'gameplay-art.js':dir+'/registration.js';
 function obj(before){const str=read(reg,before).toString();return JSON.parse(adv?str.match(/const explorerFrames = (\[[^]*?\n  \])\.map/)[1]:str.slice(str.indexOf('{'),str.lastIndexOf('}')+1))}
 const v=obj(true),u=obj(false);(adv?v:v.frames)[3].splice(1,4,...hands);assert.deepEqual(v,u);
 if(adv)assert.equal(read(reg,true).toString().replace(JSON.stringify(obj(true)[3]),JSON.stringify(u[3])),read(reg).toString())
}
assert.deepEqual(prev,manifest);
const data=read('character-resolution-data.js').toString();assert.deepEqual(JSON.parse(data.slice(data.indexOf('{'),data.lastIndexOf('}')+1)),manifest);
assert.equal(stats.changed,16);assert.equal(stats.unchanged,164);console.log(stats);save('verificacao.json',JSON.stringify(stats))
})().catch(e=>{console.error(e);process.exitCode=1})
