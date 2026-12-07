"use strict";
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
async function main(){
 if(process.argv.includes('--verify')){const manifest=JSON.parse(read('assets/characters/runtime-50/manifest.json'));for(const [file,e]of Object.entries(manifest.sources)){if(hash(fs.readFileSync(path.join(root,file)))!==e.sourceHash)throw Error('Source changed: '+file);const m=await sharp(path.join(root,e.file)).metadata();if(m.width!==e.width/2||m.height!==e.height/2)throw Error('Dimensions: '+file);}console.log('Verified 200 sources and derivatives');return;}
 const html=read('index.html'),art=read('gameplay-art.js'),factory=new Map();
 for(const m of html.matchAll(/src="([^"]*characters\/[^\"]*renderer.js)"/g))for(const f of read(m[1]).matchAll(/function (create\w+Art)\(/g))factory.set(f[1],m[1]);
 const entries=[...art.slice(art.indexOf('const additionalArt ='),art.indexOf('const terrainThemes =')).matchAll(/"([a-z-]+)": typeof (create\w+Art)/g)].map(m=>({id:m[1],renderer:factory.get(m[2])}));
 const result={version:1,factor:.5,tool:{sharp:sharp.versions.sharp,filter:'lanczos3',encoding:'webp lossless effort6'},characters:{},sources:{}};
 for(const e of entries){const refs=[...read(e.renderer).matchAll(/(?:sheet|lateral)\.src = ['"]([^'"]+)|setCharacterImageSource\((?:sheet|lateral), ['"]([^'"]+)/g)].map(m=>m[1]||m[2]);e.main=refs[0];e.lateral=refs[1];}
 entries.push({id:'human-adventurer',main:'assets/characters/explorer/human-adventurer.webp',lateral:'assets/characters/lateral-run-eight/adventurer.webp'});
 const out='assets/characters/runtime-50';fs.mkdirSync(path.join(root,out),{recursive:true});
 for(const e of entries){const info={};for(const kind of ['main','lateral']){const source=e[kind],input=fs.readFileSync(path.join(root,source)),meta=await sharp(input).metadata(),file=`${out}/${e.id}-${kind}.webp`;
 const reduced=await sharp(input).resize(meta.width/2,meta.height/2,{kernel:'lanczos3'}).webp({lossless:true,effort:6}).toBuffer();fs.writeFileSync(path.join(root,file),reduced);
 result.sources[source]={file,factor:.5,width:meta.width,height:meta.height,sourceHash:hash(input),bytes:reduced.length,originalBytes:input.length};info[kind]=source;
 }
 const raw=Buffer.alloc(640*288*4), source=fs.readFileSync(path.join(root,e.main));
 for(const [index,col,row]of [[0,0,0],[1,1,3]]){const pixels=await sharp(source).extract({left:col*320,top:row*288,width:320,height:288}).ensureAlpha().raw().toBuffer();for(let y=0;y<288;y++)pixels.copy(raw,(y*640+index*320)*4,y*320*4,(y+1)*320*4);}
 const staticFile=`${out}/${e.id}-static.webp`,stat=await sharp(raw,{raw:{width:640,height:288,channels:4}}).webp({lossless:true,effort:6}).toBuffer();fs.writeFileSync(path.join(root,staticFile),stat);info.static=staticFile;info.staticBytes=stat.length;info.frames={'0,0':0,'1,3':1};result.characters[e.id]=info;
 console.log(e.id);
 }
 fs.writeFileSync(path.join(root,out,'manifest.json'),JSON.stringify(result,null,2)+'\n');
 fs.writeFileSync(path.join(root,'character-resolution-data.js'),'"use strict";\nconst characterResolutionData = '+JSON.stringify(result)+';\n');
 console.log('Complete',Object.keys(result.characters).length);
}
main().catch(e=>{console.error(e);process.exitCode=1;});
