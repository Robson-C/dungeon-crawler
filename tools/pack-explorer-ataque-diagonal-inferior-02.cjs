"use strict";
// Approved orientation preview, whole figures only. Human/Adventurer 3:0,5–8.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),crypto=require("node:crypto");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),read=f=>fs.readFileSync(path.join(root,f));
const hash=b=>crypto.createHash("sha256").update(b).digest("hex");
const revision="ataque-diagonal-inferior-02",base="assets/characters/explorer/",source=base+"sources/"+revision+"/";
const manifestFile="assets/characters/runtime-50/manifest.json",dataFile="character-resolution-data.js";
// Bounds and fingers inspected in the accepted front-three-quarter drawings.
const poses=[
  {col:0,file:"repouso.png",quadrant:0,bounds:[209,46,632,1290],hand:[445,837],angle:25},
  {col:5,file:"golpe.png",quadrant:0,bounds:[132,5,354,599],hand:[165,239],angle:160},
  {col:6,file:"golpe.png",quadrant:1,bounds:[123,4,357,606],hand:[374,274],angle:50},
  {col:7,file:"golpe.png",quadrant:2,bounds:[133,7,360,606],hand:[471,170],angle:-35},
  {col:8,file:"golpe.png",quadrant:3,bounds:[124,7,346,605],hand:[250,347],angle:25}
];
async function pack(){
  const manifest=JSON.parse(read(manifestFile)),src=manifest.characters["human-adventurer"].main,record=manifest.sources[src];
  const registry=read(dataFile).toString();assert.equal(hash(read(src)),record.sourceHash);
  assert.deepEqual(JSON.parse(registry.slice(registry.indexOf("{"),registry.lastIndexOf("}")+1)),manifest);
  const sheets=new Map();
  for(const file of ["repouso.png","golpe.png"]){
    const bytes=read(source+file),receipt=JSON.parse(read(source+file.replace(".png",".json"))),meta=await sharp(bytes).metadata();
    assert.equal(hash(bytes),receipt.sha256,"Approved source changed");
    assert.deepEqual([meta.width,meta.height,meta.channels],[receipt.width,receipt.height,4]);sheets.set(file,{bytes,meta});
  }
  const {data,info}=await sharp(read(src)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const placements=JSON.parse(read(base+"placements.json")),grips=[];
  assert.deepEqual([info.width,info.height,info.channels],[2880,1440,4]);
  for(const spec of poses){
    const {bytes,meta}=sheets.get(spec.file),[x,y,w,h]=spec.bounds,height=236,top=28,scale=height/h;
    const single=spec.file==="repouso.png",cw=single?meta.width:meta.width/2,ch=single?meta.height:meta.height/2;
    const sourceCell={file:revision+"/"+spec.file,left:spec.quadrant%2*cw,top:Math.floor(spec.quadrant/2)*ch,width:cw,height:ch};
    const bounds={left:x,top:y,width:w,height:h};
    const figure=await sharp(bytes).extract({...bounds,left:sourceCell.left+x,top:sourceCell.top+y}).resize({height,kernel:"lanczos3"}).raw().toBuffer({resolveWithObject:true});
    const width=figure.info.width,left=Math.round(160-width/2);
    const grip=[left+Math.round((spec.hand[0]-x)*scale),top+Math.round((spec.hand[1]-y)*scale),spec.angle];
    assert(left>0&&left+width<320);assert(figure.data[((grip[1]-top)*width+grip[0]-left)*4+3]>200,"Hand outside figure");
    grips.push({col:spec.col,grip});
    Object.assign(placements.placements.find(p=>p.row===3&&p.pose===spec.col),
      {sourceCell,bounds,scale,left,top,width,height,baseline:264,gripReference:{source:spec.hand,cell:grip.slice(0,2)}});
    for(let j=0;j<288;j++){const at=((864+j)*2880+spec.col*320)*4;data.fill(0,at,at+320*4);
      if(j>=top&&j<264)figure.data.copy(data,at+left*4,(j-top)*width*4,(j-top+1)*width*4);}
  }
  const full=await sharp(data,{raw:info}).webp({lossless:true,effort:6}).toBuffer(),half=await sharp(full).resize(1440,720,{kernel:"lanczos3"}).webp({lossless:true,effort:6}).toBuffer();
  Object.assign(record,{sourceHash:hash(full),bytes:half.length,originalBytes:full.length});
  const artFile="gameplay-art.js",art=read(artFile).toString(),frameText=art.match(/const explorerFrames = (\[[^]*?\n  \])\.map/)[1],frames=JSON.parse(frameText);
  const old=[[147,173,25],[147,155,-38],[153,165,-42],[155,155,-38],[157,164,-34],[88,128,160],[198,145,50],[227,96,-35],[129,154,25]];
  const row=old.map(p=>[...p]);for(const {col,grip}of grips)row[col]=grip;
  assert([JSON.stringify(old),JSON.stringify(row)].includes(JSON.stringify(frames[3])),"Unknown registration; preserve later work");
  const oldRow="    "+JSON.stringify(frames[3]),newRow="    "+JSON.stringify(row);
  assert(art.includes(oldRow));const patched=art.replace(oldRow,newRow);
  const json=(file,obj)=>(JSON.stringify(obj,null,2)+"\n").replaceAll("\n",read(file).includes("\r\n")?"\r\n":"\n");
  const updates=new Map([[src,full],[record.file,half],[base+"placements.json",json(base+"placements.json",placements)],
    [manifestFile,json(manifestFile,manifest)],[dataFile,registry.slice(0,registry.indexOf("{"))+JSON.stringify(manifest)+registry.slice(registry.lastIndexOf("}")+1)],[artFile,patched]]);
  for(const[file,value]of updates)if(!read(file).equals(Buffer.from(value))){assert(process.argv.includes("--apply"),"Divergence in "+file);fs.writeFileSync(path.join(root,file),value);}
  console.log(JSON.stringify({grips,fullHash:hash(full),runtimeHash:hash(half),files:updates.size}));
}
pack().catch(e=>{console.error(e);process.exitCode=1;});
