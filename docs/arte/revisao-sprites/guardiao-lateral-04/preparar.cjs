"use strict";
// Uma escala por figura inteira. Nenhuma transformação de membros.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,"../../../.."),local=f=>path.join(__dirname,f);
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath),root]}));
const {createCanvas,loadImage}=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath),root]}));
const hash=b=>require("node:crypto").createHash("sha256").update(b).digest("hex");
const read=f=>fs.readFileSync(local(f)),json=f=>JSON.parse(read(f)),write=(f,b)=>fs.writeFileSync(local(f),b);
const save=(f,obj)=>write(f,JSON.stringify(obj,null,2)+"\n");
function check(){
 for(const {file,sha256} of json("base/producao.json"))assert.equal(hash(fs.readFileSync(path.join(root,file))),sha256.toLowerCase(),file);
}
// Fonte, centro do crânio, destino x, última linha opaca, escala.
const framing=[
 [249,173,253,.632],[712,178,263,.624],[1146,173,263,.628],[1634,173,263,.626],
 [245,173,251,.635],[718,178,263,.621],[1158,173,263,.623],[1641,173,263,.620]
];
async function prepare(){
 check();
 const placements=[],atlas=[],sheets={};
 for(const name of ["folha","passos","gesto","avanco-final","recuo-final","perfil","ritmo","guardiao"]){
   const b=read("fontes/"+name+".png");assert.equal(hash(b),json("fontes/"+name+".json").sha256.toLowerCase());
   const meta=await sharp(b).metadata();assert(meta.hasAlpha);
   sheets[name]={b,width:meta.width,height:meta.height};
 }
 for(const [i,[cx,dest,bottom,factor]] of framing.entries()){
   const name="guardiao",{b,width,height}=sheets[name],left=Math.round((i%4)*width/4),top=(i>>2)*height/2;
   const w=Math.round((1+i%4)*width/4)-left,h=height/2;
   const {data,info}=await sharp(b).extract({left,top,width:w,height:h}).resize(Math.round(w*factor)).raw().toBuffer({resolveWithObject:true});
   let x0=999,y0=999,x1=0,y1=0,last=0;
   for(let p=3;p<data.length;p+=4){
      const x=(p>>2)%info.width,y=Math.floor((p>>2)/info.width);
      if(data[p]>=128)last=y;
      if(data[p]<12)continue;
      x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
   }
   const dx=dest-Math.round((cx-left)*info.width/w),dy=bottom-last;
   const box=[dx+x0,dy+y0,dx+x1,dy+y1];
   assert(box[0]>0&&box[1]>0&&box[2]<319&&box[3]<287,JSON.stringify(box));
   const input=await sharp(data,{raw:info}).extract({left:x0,top:y0,width:x1-x0+1,height:y1-y0+1}).png().toBuffer();
   atlas.push({input,left:320*i+box[0],top:box[1]});
   placements.push({name,left,top,dx,dy,sx:info.width/w,sy:info.height/h,box});
 }
 const packed=await sharp({create:{width:2560,height:288,channels:4,background:"#00000000"}}).composite(atlas).webp({lossless:true}).toBuffer();
 const half=await sharp(packed).resize(1280,144).webp({lossless:true}).toBuffer();
 write("previa.webp",packed);write("previa-50.webp",half);
 save("enquadramento.json",{placements,sha256:hash(half)});
 const board=createCanvas(1280,576),g=board.getContext("2d"),im=await loadImage(packed);
 g.fillStyle="#10232b";g.fillRect(0,0,1280,576);
 for(let i=0;i<2;i++)g.drawImage(im,1280*i,0,1280,288,0,288*i,1280,288);
 write("anatomia.png",board.toBuffer("image/png"));
 check();
}
if(require.main===module)prepare().catch(e=>{console.error(e);process.exitCode=1});
module.exports={check,hash,local,root,read,json,write,sharp};

module.exports.save=save;
