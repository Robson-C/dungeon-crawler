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

// Sheet, cell, head axis, height, baseline and palm (pixels in the source cell).
const steps=[
  ["norte",0,0,627,328,234,263,441,306],
  ["norte",627,0,627,308,226,263,412,303],
  ["terceira-ajustada",0,0,1254,664,234,263,861,563],
  ["norte",627,627,627,310,227,263,432,303]
];
async function place(data,info,col){
  const [name,x,y,size,axis,height,baseline,handX,handY]=steps[col-1];
  const file="north-01/"+name+".png", input=read(dir+"sources/"+file);
  assert.equal(hash(input),JSON.parse(read(dir+"sources/north-01/"+name+".json")).sha256);
  const sourceCell={file,left:x,top:y,width:size,height:size};
  const {data:rgba,info:{channels}}=await sharp(input).extract({left:x,top:y,width:size,height:size}).raw().toBuffer({resolveWithObject:true});
  assert.equal(channels,4);
  let x1=size,x2=0,y1=size,y2=0;
  for(let v=0;v<size;v++)for(let u=0;u<size;u++)if(rgba[(v*size+u)*4+3]>30){
    x1=Math.min(x1,u);x2=Math.max(x2,u);y1=Math.min(y1,v);y2=Math.max(y2,v);
  }
  assert(x1>4&&y1>4&&x2<size-5&&y2<size-5);
  const bounds={left:x1,top:y1,width:x2-x1+1,height:y2-y1+1};
  const scale=height/bounds.height, width=Math.round(bounds.width*scale);
  const left=Math.round(169-(axis-x1)*scale),top=baseline-height;
  const figure=await sharp(input).extract({...bounds,left:x+x1,top:y+y1}).resize({height,kernel:"lanczos3"}).raw().toBuffer();
  assert.equal(figure.length,width*height*4);
  assert(left>0&&left+width<320&&top>0&&baseline<288);
  // The corrected sheet has warmer paint. Calibrate its RGB to the other three
  // frames once at pack time, with smooth hue weighting for the clay-red cloak.
  if(col===3)for(let i=0;i<figure.length;i+=4){
    const r=figure[i],g=figure[i+1],b=figure[i+2];
    const red=Math.max(0,Math.min(1,(.62*r-g)/16));
    const hair=Math.max(0,Math.min(1,(.22-i/figure.length)/.06));
    figure[i]=Math.round(r*(.865+.055*hair+.025*red));
    figure[i+1]=Math.round(g*(.886+.055*hair+.106*red));
    figure[i+2]=Math.round(b*(.886+.084*hair+.076*red));
  }
  const grip=[left+Math.round((handX-x1)*scale),top+Math.round((handY-y1)*scale)];
  assert(figure[((grip[1]-top)*width+grip[0]-left)*4+3]>200,"Punho fora da figura");
  const pose=placement.placements.find(p=>p.row===2&&p.pose===col);
  Object.assign(pose,{sourceCell,bounds,scale,left,top,width,height,baseline});
  for(let j=0;j<288;j++){
    const at=((2*288+j)*info.width+col*320)*4;
    data.fill(0,at,at+320*4);
    if(j>=top&&j<baseline)figure.copy(data,at+left*4,(j-top)*width*4,(j-top+1)*width*4);
  }
  console.log("2:"+col,left,top,width,height,grip);
}
async function pack(){
  const src=hero.main, record=manifest.sources[src], original=read(src);
  assert.equal(hash(original),record.sourceHash);
  const {data,info}=await sharp(original).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  assert.deepEqual([info.width,info.height,info.channels],[2880,1440,4]);
  for(let col=1;col<=4;col++)await place(data,info,col);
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
