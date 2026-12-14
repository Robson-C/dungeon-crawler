"use strict";
// Piloto Demônio/Estudioso. Empacota apenas figuras inteiras geradas pelo imagegen.
const fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict");
const sharp = require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const hash = data => require("node:crypto").createHash("sha256").update(data).digest("hex");
const root = path.resolve(__dirname,".."), dir = "assets/characters/demon-scholar/";
const read = file => fs.readFileSync(path.join(root,file));
const spec = "assets/characters/runtime-50/manifest.json";
const manifest = JSON.parse(read(spec));
const hero = manifest.characters["demon-scholar"];
const outputs = new Map();
const json = (file,v) => outputs.set(file, (JSON.stringify(v,null,2)+"\n").replaceAll("\n",read(file).includes("\r\n")?"\r\n":"\n"));
const placement = JSON.parse(read(dir+"placements.json"));
const side = JSON.parse(read(dir+"lateral-placements.json"));
// Pose, arquivo, região da folha, origem X, altura, punho na folha, inclinação.
// A linha 5 é a folha lateral. Linha 4 usa a mesma camada traseira em toda a corrida.
const cells = [
  [5,4,"lateral",[0,0,656,585],57,236,445,257],
  [5,5,"lateral",[656,0,656,585],70,232,1103,258],
  [5,6,"lateral",[0,585,656,614],95,234,445,837],
  [5,7,"lateral",[656,585,656,614],50,238,1102,837],
  [4,3,"stride",[0,0,768,1024],102,231,618,302,-35],
  [4,4,"diagonals",[630,0,631,630],100,233,1086,192,-45],
  [3,2,"passing",[0,0,1206,1304],72,235,302,705,-40],
  [3,3,"stride",[768,0,768,1024],90,234,907,515,-35]
];
async function build(kind,reg) {
  const src=hero[kind], record=manifest.sources[src], original=read(src);
  assert.equal(hash(original),record.sourceHash,"Source changed outside manifest");
  const {data,info:{width,height,channels}}=await sharp(original).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  assert.equal(channels,4);
  for (const [row,col,name,[left,top,w,h],x,H,px,py,angle] of cells) {
    if ((row===5)!==(kind==="lateral")) continue;
    const file="sources/run-v2/"+name+".png", input=read(dir+file);
    assert.equal(hash(input),JSON.parse(read(dir+file.replace(".png",".json"))).sha256);
    const grid={left,top,width:w,height:h};
    const rgba=await sharp(input).extract(grid).ensureAlpha().raw().toBuffer();
    let x1=w,x2=0,y1=h,y2=0;
    for(let v=0;v<h;v++)for(let u=0;u<w;u++)if(rgba[(v*w+u)*4+3]>30){
      x1=Math.min(x1,u);x2=Math.max(x2,u);y1=Math.min(y1,v);y2=Math.max(y2,v);
    }
    assert(x1>0 && x2<w-1 && y1>0 && y2<h-1,"Cell clipped "+file);
    const bounds={left:x1,top:y1,width:x2-x1+1,height:y2-y1+1};
    const scale=H/bounds.height, W=Math.round(scale*bounds.width), y=264-H;
    assert(x>0 && x+W<320 && y>0);
    const point=[Math.round(x+(px-left-x1)*scale), Math.round(y+(py-top-y1)*scale)];
    const entry={sourceCell:{file,...grid},bounds,scale,left:x,top:y,width:W,height:H,baseline:264};
    if(row===5){
      side[0].records[col]={frame:col,file,...entry};
      reg.lateralHands[col]=point;
    }else{
      const prev=placement.placements.find(e=>e.row===row && e.pose===col);
      Object.assign(prev,entry);
      reg.frames[row][col]=[...point,angle];
    }
    const figure=await sharp(input).extract({left:left+x1,top:top+y1,width:bounds.width,height:bounds.height})
      .resize({height:H,kernel:"lanczos3"}).ensureAlpha().raw().toBuffer();
    assert.equal(figure.length,W*H*4);
    assert(figure[((point[1]-y)*W+point[0]-x)*4+3]>128,"Grip off sprite");
    const base=((row===5?0:row)*288*width+col*320)*4;
    for(let j=0;j<288;j++){
      const at=base+j*width*4;
      data.fill(0,at,at+320*4);
      if(j>=y&&j<264)figure.copy(data,at+x*4,(j-y)*W*4,(j-y+1)*W*4);
    }
    console.log(row+":"+col,point);
  }
  const packed=await sharp(data,{raw:{width,height,channels}}).webp({lossless:true,effort:6}).toBuffer();
  const half=await sharp(packed).resize(width/2,height/2,{kernel:"lanczos3"}).webp({lossless:true,effort:6}).toBuffer();
  outputs.set(src,packed); outputs.set(record.file,half);
  Object.assign(record,{sourceHash:hash(packed),bytes:half.length,originalBytes:packed.length});
}
(async()=>{
  const regPath=dir+"registration.js", current=read(regPath).toString();
  const reg=JSON.parse(current.slice(current.indexOf("{"),current.lastIndexOf("}")+1));
  await build("main",reg);await build("lateral",reg);
  outputs.set(regPath,current.slice(0,current.indexOf("{"))+JSON.stringify(reg,null,2)+current.slice(current.lastIndexOf("}")+1));
  json(dir+"placements.json",placement);json(dir+"lateral-placements.json",side);
  json(spec,manifest);
  const js="character-resolution-data.js", prev=read(js).toString();
  assert.deepEqual(JSON.parse(prev.slice(prev.indexOf("{"),prev.lastIndexOf("}")+1)),JSON.parse(read(spec)));
  outputs.set(js,prev.slice(0,prev.indexOf("{"))+JSON.stringify(manifest)+prev.slice(prev.lastIndexOf("}")+1));
  for(const [file,value] of outputs)if(!read(file).equals(Buffer.from(value))) {
    if(process.argv[2]==="--apply")fs.writeFileSync(path.join(root,file),value);
    else throw Error("Run --apply to rebuild "+file);
  }
})().catch(e=>{console.error(e);process.exitCode=1;});
