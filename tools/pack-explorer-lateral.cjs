"use strict";
// Piloto Humano/Aventureiro. Empacota apenas figuras inteiras geradas pelo imagegen.
const fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict");
const sharp = require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const hash = data => require("node:crypto").createHash("sha256").update(data).digest("hex");
const root = path.resolve(__dirname,".."), dir = "assets/characters/lateral-run-eight/";
const read = file => fs.readFileSync(path.join(root,file));
const spec = "assets/characters/runtime-50/manifest.json";
const manifest = JSON.parse(read(spec));
const hero = manifest.characters["human-adventurer"];
const outputs = new Map();
const json = (file,v) => outputs.set(file, (JSON.stringify(v,null,2)+"\n").replaceAll("\n",read(file).includes("\r\n")?"\r\n":"\n"));
const placement = JSON.parse(read(dir+"placements.json"));

const registration=JSON.parse(read(dir+"registration.json"));
// Nome da folha, coluna, centro horizontal do cabelo, altura, punho, ângulo,
// mão livre, quadril e duas botas (próxima, distante) em coordenadas da folha.
const poses=[
  ["return-v3",1,1389,235,[1418,443],-35,[1211,503],[1340,531],[1650,809],[1010,818]],
  ["land",1,1395,231,[1422,450],-32,[1221,478],[1350,535],[1406,830],[1110,560]],
  ["passing-v3",0,515,234,[554,432],-34,[277,478],[438,519],[427,819],[564,699]],
  ["rise-v3",0,528,238,[578,430],-38,[263,489],[450,529],[295,815],[656,667]],
  ["matched-v3",0,509,235,[559,435],-39,[269,498],[452,529],[103,820],[795,813]],
  ["reach",1,1340,231,[1382,427],-36,[1107,471],[1272,520],[1076,635],[1350,830]],
  ["passing-v3",1,1389,234,[1421,439],-34,[1162,481],[1304,525],[1435,699],[1280,825]],
  ["return-v3",0,504,238,[528,437],-35,[322,500],[435,527],[655,685],[235,820]]
];
// Bake the four material tints once. Same geometry, coverage and grip in both resolutions.
async function matchPalette(atlas,raw){
 const src=dir+"sources/run-v2/material-key",key=read(src+".png");
 assert.equal(hash(key),JSON.parse(read(src+".json")).sha256);
 const {data,info}=await sharp(key).removeAlpha().raw().toBuffer({resolveWithObject:true});
 const regions=JSON.parse(read(dir+"materials-adventurer.json"));
 const reduced=await sharp(atlas,{raw}).resize(1280,144,{kernel:"lanczos3"}).raw().toBuffer();
 function sample(buffer,factor,i,[x,y,w,h]){
   const sum=[0,0,0];
   let n=0;
   for(let v=Math.round(y*factor);v<Math.round((y+h)*factor);v++)
     for(let u=Math.round(x*factor);u<Math.round((x+w)*factor);u++){
       const j=4*((raw.width*v+320*i)*factor+u);
       if(buffer[j+3]<220)continue;
       n++;
       for(let c=0;c<3;c++)sum[c]+=buffer[j+c];
     }
   assert(n>w*h*factor**2*.7);
   return sum.map(v=>v/n);
 }
 const clip=t=>Math.min(1,Math.max(0,t));
 const names=["cabelo","couro","manga","capa"];
 const colors=names.map((_,i)=>{
   const x=Math.floor(info.width*(i%2 ? .75 : .25)),y=Math.floor(info.height*(i>1 ? .75 : .25));
   return [0,1,2].map(c=>data[(y*info.width+x)*3+c]);
 });
 for(let i=0;i<8;i++){
   const areas=names.map((name,k)=>{
     const rect=regions[name][i],[x,y,w,h]=rect;
     const full=sample(atlas,1,i,rect),game=sample(reduced,.5,i,rect);
     const gain=name==="couro" ? 1.38 : name==="manga" ? 1.2 : 1;
     const delta=full.map((v,c)=>Math.max(-11,Math.min(11,gain*(colors[k][c]-.4*v-.6*game[c]))));
     return {cx:x+w/2,cy:y+h/2,delta};
   });
   for(let y=0;y<175;y++)for(let x=0;x<320;x++){
     const j=4*(raw.width*y+320*i+x);
     if(!atlas[j+3])continue;
     const r=atlas[j],g=atlas[j+1],b=atlas[j+2];
     // Soft spatial falloff + hue discrimination where sleeve, vest and cape meet.
     const [hair,vest,shirt,cape]=areas;
     const green=clip((g-0.68*r-1)/9);
     const red=clip((.64*r-g)/12);
     const skin=clip((r-180)/45)*clip((g-110)/42);
     const weights=[
       clip((hair.cy+37-y)/17)*(1-skin),
       clip((y-vest.cy+27)/19)*clip((vest.cy+45-y)/22)*clip((x-vest.cx+36)/23)*(1-green*.65)*(1-skin),
       clip((30-Math.hypot(x-shirt.cx,y-shirt.cy))/17)*(.18+.82*green),
       clip((y-cape.cy+24)/16)*clip((cape.cx+42-x)/24)*clip((cape.cy+79-y)/25)*red
     ];
     const total=Math.max(1,weights.reduce((a,b)=>a+b,0));
     for(let c=0;c<3;c++){
       const shift=areas.reduce((s,p,k)=>s+weights[k]*p.delta[c],0)/total;
       atlas[j+c]=Math.round(atlas[j+c]+shift*clip(r/40)*clip((255-atlas[j+c])/16));
     }
   }
 }
}
function approved(){
 const folder="docs/arte/revisao-sprites/aventureiro-lateral-09/";
 const jsonFile=f=>JSON.parse(read(folder+f));
 const marks=jsonFile("marcos.json"), packed=read(folder+"previa.webp"),half=read(folder+"previa-50.webp");
 assert.equal(hash(packed),"3f9097e7ffe9732caaab3b65c4d79e01e7f14db24d226d5436973297f19ece2b");
 assert.equal(hash(half),"03516e0f113d63c1e851ffbf797daac24db63b6ea2a307ad545369f31c5c5d55");
 assert.equal(marks.fullHash,hash(packed));assert.equal(marks.sha256,hash(half));
 const records=jsonFile("enquadramento.json").map(({pose:frame,sheet,quadrant,source,k,x,y},i)=>{
   const [left,top,r,b]=source,width=r-left+1,height=b-top+1;
   assert.equal(frame,i);
   const file=path.posix.relative(dir,folder+"fontes/folha-"+sheet+".png");
   assert(fs.existsSync(path.resolve(root,dir,file)),file);
   return {frame,file,quadrant,bounds:{left,top,width,height},scale:k,left:Math.round(x),top:y,
     width:Math.round(width*k),height:Math.round(height*k),baseline:264};
 });
 assert.equal(records.length,8);assert.equal(marks.grips.length,8);
 const poses=records.map(({frame})=>marks.poses["5:"+frame]);
 return {packed,half,hands:marks.grips,records,feet:poses.map(({near,far})=>({near,far})),
   freeArm:poses.map(({free,hip})=>[...free,...hip]),review:folder+"marcos.json"};
}
// A reconstrução anterior atende apenas às comparações históricas da 03 e da 04.
async function build({original=false,historical04=false}={}){
 if(!original&&!historical04)return approved();
 const raw={width:2560,height:288,channels:4}, atlas=Buffer.alloc(raw.width*raw.height*4);
 const hands=[],feet=[],freeArm=[],records=[];
 for(const [frame,[name,col,head,height,fist,angle,off,hip,near,far]] of poses.entries()){
   const file="sources/run-v2/"+name+".png",input=read(dir+file);
   assert.equal(hash(input),JSON.parse(read(dir+file.replace(".png",".json"))).sha256);
   const {data,info}=await sharp(input).raw().toBuffer({resolveWithObject:true});
   assert.equal(info.channels,4);
   const x0=Math.floor(info.width*col/2),xEnd=Math.floor(info.width*(col+1)/2);
   let a=xEnd,b=info.height,c=0,d=0;
   for(let y=0;y<info.height;y++)for(let x=x0;x<xEnd;x++)if(data[(y*info.width+x)*4+3]>30){
     a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y);
   }
   assert(a>x0&&c<xEnd-1&&b>0&&d<info.height-1,name+" clipped");
   const bounds={left:a,top:b,width:c-a+1,height:d-b+1};
   const scale=height/bounds.height;
   const {data:body,info:{width}}=await sharp(input).extract(bounds).resize({height,kernel:"lanczos3"}).raw().toBuffer({resolveWithObject:true});
   const left=Math.round(172-(head-a)*scale),top=264-height;
   assert(left>=4&&left+width<316);
   assert.equal(body.length,width*height*4);
   for(let y=0;y<height;y++)body.copy(atlas,4*((top+y)*raw.width+320*frame+left),4*y*width,4*(y+1)*width);
   const point=([x,y])=>[Math.round(left+(x-a)*scale),Math.round(top+(y-b)*scale)];
   for(const p of [fist,off,near,far]){
     const [x,y]=point(p);
     assert(atlas[((y*2560+320*frame+x)*4)+3]>128,frame+" point "+p);
   }
   hands.push([...point(fist),angle]);feet.push({near:point(near),far:point(far)});
   freeArm.push([...point(off),...point(hip)]);
   records.push({frame,file,bounds,scale,left,top,width,height,baseline:264});
 }
 if(!original)await matchPalette(atlas,raw);
 const packed=await sharp(atlas,{raw}).webp({lossless:true,effort:6}).toBuffer();
 const half=await sharp(packed).resize(1280,144,{kernel:"lanczos3"}).webp({lossless:true,effort:6}).toBuffer();
 return {packed,half,hands,feet,freeArm,records};
}
module.exports=build;
async function pack(){
 const {packed,half,hands,feet,freeArm,records,review}=await build();
 const src=hero.lateral,record=manifest.sources[src];
 const current=registration.jobs.adventurer;
 const previous=current.hands.map((xy,i)=>[...xy,current.angles[i]]);
 assert.equal(src,dir+"adventurer.webp");
 assert.equal(hash(read(src)),record.sourceHash);
 outputs.set(src,packed);outputs.set(record.file,half);
 Object.assign(record,{sourceHash:hash(packed),bytes:half.length,originalBytes:packed.length});
 placement.find(p=>p.job==="adventurer").records=records;
 Object.assign(registration.jobs.adventurer,{hands:hands.map(([x,y])=>[x,y]),angles:hands.map(v=>v[2]),feet,freeArm,review});
 json(dir+"placements.json",placement);
 json(dir+"registration.json",registration);
 const game="gameplay-art.js",original=read(game).toString();
 const pattern=/(const lateralRunHands = \{\s*adventurer: )\[.*\],/;
 assert(pattern.test(original));
 assert.deepEqual(JSON.parse(original.match(pattern)[0].split("adventurer: ")[1].slice(0,-1)),previous,"Registro lateral divergente");
 outputs.set(game,original.replace(pattern,(_,prefix)=>prefix+JSON.stringify(hands)+","));
 const js="character-resolution-data.js",prev=read(js).toString();
 assert.deepEqual(JSON.parse(prev.slice(prev.indexOf("{"),prev.lastIndexOf("}")+1)),JSON.parse(read(spec)));
 json(spec,manifest);
 outputs.set(js,prev.slice(0,prev.indexOf("{"))+JSON.stringify(manifest)+prev.slice(prev.lastIndexOf("}")+1));
 for(const [file,value] of outputs)if(!read(file).equals(Buffer.from(value))){
   if(process.argv[2]==="--apply")fs.writeFileSync(path.join(root,file),value);
   else throw Error("Run --apply to rebuild "+file);
 }
 console.log("Humano/Aventureiro",hands);
}
if(require.main===module)pack().catch(e=>{console.error(e);process.exitCode=1;});
