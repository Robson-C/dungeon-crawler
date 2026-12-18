"use strict";
// Rebuild only Human/Adventurer 3:5–8 from intact generated drawings.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),crypto=require("node:crypto");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),read=f=>fs.readFileSync(path.join(root,f));
const digest=b=>crypto.createHash("sha256").update(b).digest("hex");
const revision="ataque-diagonal-inferior-01",base="assets/characters/explorer/";
const source=base+"sources/"+revision+"/golpe.png";
const manifestFile="assets/characters/runtime-50/manifest.json",dataFile="character-resolution-data.js";
// Source-quadrant crop, foot axis, height, independently inspected closed fist, blade angle.
const poses=[
  {bounds:[87,8,422,564],axis:315,height:237,hand:[143,249],angle:160},
  {bounds:[110,11,404,565],axis:315,height:236,hand:[406,290],angle:50},
  {bounds:[95,11,450,600],axis:315,height:236,hand:[487,183],angle:-35},
  {bounds:[114,9,367,596],axis:315,height:240,hand:[239,331],angle:25}
];
async function pack(){
  const manifest=JSON.parse(read(manifestFile)),src=manifest.characters["human-adventurer"].main;
  const record=manifest.sources[src],registry=read(dataFile).toString();
  assert.equal(digest(read(src)),record.sourceHash,"Active source/manifest mismatch");
  assert.deepEqual(JSON.parse(registry.slice(registry.indexOf("{"),registry.lastIndexOf("}")+1)),manifest);
  const receipt=JSON.parse(read(source.replace(/\.png$/,".json"))),sheet=read(source);
  assert.equal(digest(sheet),receipt.sha256);
  const metadata=await sharp(sheet).metadata(),cw=metadata.width/2,ch=metadata.height/2;
  assert.deepEqual([metadata.width,metadata.height,metadata.channels],[1254,1254,4]);
  const old=read(src),placement=JSON.parse(read(base+"placements.json"));
  const {data,info}=await sharp(old).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  assert.deepEqual([info.width,info.height,info.channels],[2880,1440,4]);
  const grips=[];
  for(const [i,spec]of poses.entries()){
    const [x,y,width,height]=spec.bounds,scale=spec.height/height,top=264-spec.height;
    const left=Math.round(160-(spec.axis-x)*scale),col=i+5;
    const sourceCell={file:revision+"/golpe.png",left:i%2*cw,top:Math.floor(i/2)*ch,width:cw,height:ch};
    const bounds={left:x,top:y,width,height};
    const figure=await sharp(sheet).extract({...bounds,left:sourceCell.left+x,top:sourceCell.top+y})
      .resize({height:spec.height,kernel:"lanczos3"}).raw().toBuffer({resolveWithObject:true});
    const w=figure.info.width;
    assert(left>0&&left+w<320&&top>0,"Figure extends outside its cell");
    const grip=[left+Math.round((spec.hand[0]-x)*scale),top+Math.round((spec.hand[1]-y)*scale),spec.angle];
    assert(figure.data[((grip[1]-top)*w+grip[0]-left)*4+3]>200,"Grip outside inspected fist");
    grips.push(grip);
    Object.assign(placement.placements.find(p=>p.row===3&&p.pose===col),
      {sourceCell,bounds,scale,left,top,width:w,height:spec.height,baseline:264,gripReference:{source:spec.hand,cell:grip.slice(0,2)}});
    for(let j=0;j<288;j++){
      const at=((864+j)*2880+col*320)*4;data.fill(0,at,at+320*4);
      if(j>=top&&j<264)figure.data.copy(data,at+left*4,(j-top)*w*4,(j-top+1)*w*4);
    }
  }
  const full=await sharp(data,{raw:info}).webp({lossless:true,effort:6}).toBuffer();
  const half=await sharp(full).resize(1440,720,{kernel:"lanczos3"}).webp({lossless:true,effort:6}).toBuffer();
  Object.assign(record,{sourceHash:digest(full),bytes:half.length,originalBytes:full.length});
  const artFile="gameplay-art.js",art=read(artFile).toString();
  const before="[147,173,25],[147,155,-38],[153,165,-42],[155,155,-38],[157,164,-34],[117,89,-125],[238,99,-5],[222,156,45],[147,173,25]";
  const after="[147,173,25],[147,155,-38],[153,165,-42],[155,155,-38],[157,164,-34],"+grips.map(g=>JSON.stringify(g)).join(",");
  assert(art.includes(before)||art.includes(after),"Unexpected diagonal registration; do not overwrite later work");
  const patched=art.replace(before,after);
  const format=(file,obj)=>{const original=read(file).toString();return (JSON.stringify(obj,null,2)+"\n").replaceAll("\n",original.includes("\r\n")?"\r\n":"\n");};
  const updates=new Map([[src,full],[record.file,half],[base+"placements.json",format(base+"placements.json",placement)],
    [manifestFile,format(manifestFile,manifest)],[dataFile,registry.slice(0,registry.indexOf("{"))+JSON.stringify(manifest)+registry.slice(registry.lastIndexOf("}")+1)],[artFile,patched]]);
  for(const[file,value]of updates)if(!read(file).equals(Buffer.from(value))){
    assert(process.argv.includes("--apply"),"Divergence in "+file+" (use --apply for approved changes)");fs.writeFileSync(path.join(root,file),value);
  }
  console.log(JSON.stringify({grips,sourceHash:digest(full),runtimeHash:digest(half),files:updates.size}));
}
pack().catch(e=>{console.error(e);process.exitCode=1;});
