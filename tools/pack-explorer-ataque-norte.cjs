"use strict";
// Humano/Aventureiro. Corte à frente do peito, visto de costas.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const hash=b=>require("node:crypto").createHash("sha256").update(b).digest("hex");
const read=f=>fs.readFileSync(path.resolve(__dirname,"..",f));
const base="assets/characters/explorer/",source="ataque-norte-02/golpe.png";
const spec="assets/characters/runtime-50/manifest.json",js="character-resolution-data.js";
const updates=new Map();
function json(file,obj){
  const eol=read(file).includes("\r\n")?"\r\n":"\n";
  updates.set(file,(JSON.stringify(obj,null,2)+"\n").replaceAll("\n",eol));
}
// Limites, eixo dos apoios, altura e centro do cabo no quadrante.
// Em 6 e 7 o antebraço está no lado distante do peito. A posição é projetada.
const poses=[
  [153,16,401,558,346,228,531,235],
  [141,17,271,575,296,232,329,262],
  [148,13,341,572,342,228,301,251],
  [141,16,311,567,303,231,429,266]
];
async function pack(){
  const manifest=JSON.parse(read(spec)),src=manifest.characters["human-adventurer"].main;
  const record=manifest.sources[src],old=read(src),registry=read(js).toString();
  assert.equal(hash(old),record.sourceHash);
  assert.deepEqual(JSON.parse(registry.slice(registry.indexOf("{"),registry.lastIndexOf("}")+1)),manifest);
  const placement=JSON.parse(read(base+"placements.json"));
  const sheet=read(base+"sources/"+source);
  const receipt=JSON.parse(read(base+"sources/"+source.replace(/\.png$/, ".json")));
  assert.equal(hash(sheet),receipt.sha256);
  const {width:w,height:h,channels}=await sharp(sheet).metadata();
  assert.deepEqual([w,h,channels],[1254,1254,4]);
  const {data,info}=await sharp(old).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  assert.deepEqual([info.width,info.height,info.channels],[2880,1440,4]);
  for(const [i,[x,y,bw,bh,axis,height,hx,hy]] of poses.entries()){
    const col=5+i,baseline=264,top=baseline-height,scale=height/bh;
    const sourceCell={file:source,left:i%2*627,top:Math.floor(i/2)*627,width:627,height:627};
    const bounds={left:x,top:y,width:bw,height:bh};
    const left=Math.round(160-(axis-x)*scale);
    const figure=await sharp(sheet).extract({...bounds,left:sourceCell.left+x,top:sourceCell.top+y})
      .resize({height,kernel:"lanczos3"}).raw().toBuffer({resolveWithObject:true});
    const width=figure.info.width;
    assert(left>0&&left+width<320&&top>0);
    const grip=[left+Math.round((hx-x)*scale),top+Math.round((hy-y)*scale)];
    assert(figure.data[((grip[1]-top)*width+grip[0]-left)*4+3]>200);
    console.log("2:" + col,grip);
    Object.assign(placement.placements.find(p=>p.row===2&&p.pose===col),
      {sourceCell,bounds,scale,left,top,width,height,baseline,gripReference:i===1||i===2?"projected":"visible"});
    for(let j=0;j<288;j++){
      const at=((576+j)*info.width+col*320)*4;
      data.fill(0,at,at+320*4);
      if(j>=top&&j<baseline)figure.data.copy(data,at+left*4,(j-top)*width*4,(j-top+1)*width*4);
    }
  }
  const full=await sharp(data,{raw:{width:2880,height:1440,channels:4}}).webp({lossless:true,effort:6}).toBuffer();
  const half=await sharp(full).resize(1440,720,{kernel:"lanczos3"}).webp({lossless:true,effort:6}).toBuffer();
  updates.set(src,full);updates.set(record.file,half);
  Object.assign(record,{sourceHash:hash(full),bytes:half.length,originalBytes:full.length});
  json(base+"placements.json",placement);json(spec,manifest);
  updates.set(js,registry.slice(0,registry.indexOf("{"))+JSON.stringify(manifest)+registry.slice(registry.lastIndexOf("}")+1));
  for(const [name,value] of updates)if(!read(name).equals(Buffer.from(value))){
    assert.equal(process.argv[2],"--apply","Divergência em "+name);
    fs.writeFileSync(path.resolve(__dirname,"..",name),value);
  }
  console.log(hash(half));
}
pack().catch(e=>{console.error(e);process.exitCode=1;});
