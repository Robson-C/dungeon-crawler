"use strict";
// Piloto Humano/Aventureiro. Empacota apenas figuras inteiras geradas pelo imagegen.
const fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict");
const sharp = require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const hash = data => require("node:crypto").createHash("sha256").update(data).digest("hex");
const root = path.resolve(__dirname,".."), dir = "assets/characters/explorer/";
const read = file => fs.readFileSync(path.join(root,file));
const spec = "assets/characters/runtime-50/manifest.json";
const manifest = JSON.parse(read(spec));
const hero = manifest.characters["human-adventurer"];
const outputs = new Map();
const json = (file,v) => outputs.set(file, (JSON.stringify(v,null,2)+"\n").replaceAll("\n",read(file).includes("\r\n")?"\r\n":"\n"));
const placement = JSON.parse(read(dir+"placements.json"));

// A primeira passada permanece original. O apoio e a mão seguem o ciclo diagonal-01.
const frames=[
  {col:2,name:"near-stride",start:0,w:887,h:887,left:81,top:30,height:231,grip:[150,154]},
  {col:3,name:"near-stride",start:887,w:887,h:887,left:75,top:37,height:227,grip:[137,158]},
  {col:4,name:"far-knee",start:0,w:1086,h:1448,left:79,top:38,height:227,grip:[127,167]}
];
async function place(data,info,{col,name,start,w,h,left,top,height,grip}){
  const file="run-v3/"+name+".png", input=read(dir+"sources/"+file);
  assert.equal(hash(input),JSON.parse(read(dir+"sources/run-v3/"+name+".json")).sha256);
  const sourceCell={file,left:start,top:0,width:w,height:h};
  const {data:rgba,info:{channels:count}}=await sharp(input).extract({left:start,top:0,width:w,height:h}).raw().toBuffer({resolveWithObject:true});
  assert.equal(count,4);
  let x1=w,x2=0,y1=h,y2=0;
  for(let v=0;v<h;v++)for(let u=0;u<w;u++)if(rgba[(v*w+u)*4+3]>30){
    x1=Math.min(x1,u);x2=Math.max(x2,u);y1=Math.min(y1,v);y2=Math.max(y2,v);
  }
  assert(x1>0&&y1>0&&x2<w-1&&y2<h-1);
  const bounds={left:x1,top:y1,width:x2-x1+1,height:y2-y1+1};
  const scale=height/bounds.height, width=Math.round(bounds.width*scale);
  const figure=await sharp(input).extract({...bounds,left:start+x1}).resize({height,kernel:"lanczos3"}).raw().toBuffer();
  assert.equal(figure.length,width*height*4);
  assert(left+width<320);
  assert(figure[((grip[1]-top)*width+grip[0]-left)*4+3]>128,"Punho fora da figura");
  const pose=placement.placements.find(p=>p.row===3&&p.pose===col);
  Object.assign(pose,{sourceCell,bounds,scale,left,top,width,height,baseline:top+height});
  for(let j=0;j<288;j++){
    const at=((3*288+j)*info.width+col*320)*4;
    data.fill(0,at,at+320*4);
    if(j>=top&&j<top+height)figure.copy(data,at+left*4,(j-top)*width*4,(j-top+1)*width*4);
  }
  console.log("3:"+col,bounds,width,height);
}
async function pack(){
  const src=hero.main, record=manifest.sources[src], original=read(src);
  assert.equal(hash(original),record.sourceHash);
  const {data,info}=await sharp(original).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  assert.deepEqual([info.width,info.height,info.channels],[2880,1440,4]);
  for(const frame of frames)await place(data,info,frame);
  json(dir+"placements.json",placement);
  const packed=await sharp(data,{raw:{width:2880,height:1440,channels:4}}).webp({lossless:true,effort:6}).toBuffer();
  const half=await sharp(packed).resize(1440,720,{kernel:"lanczos3"}).webp({lossless:true,effort:6}).toBuffer();
  outputs.set(src,packed);outputs.set(record.file,half);
  Object.assign(record,{sourceHash:hash(packed),bytes:half.length,originalBytes:packed.length});
  json(spec,manifest);
  const js="character-resolution-data.js", prev=read(js).toString();
  assert.deepEqual(JSON.parse(prev.slice(prev.indexOf("{"),prev.lastIndexOf("}")+1)),JSON.parse(read(spec)));
  outputs.set(js,prev.slice(0,prev.indexOf("{"))+JSON.stringify(manifest)+prev.slice(prev.lastIndexOf("}")+1));
  for(const [file,value] of outputs)if(!read(file).equals(Buffer.from(value))) {
    if(process.argv[2]==="--apply")fs.writeFileSync(path.join(root,file),value);
    else throw Error("Run --apply to rebuild "+file);
  }
}
pack().catch(e=>{console.error(e);process.exitCode=1;});
