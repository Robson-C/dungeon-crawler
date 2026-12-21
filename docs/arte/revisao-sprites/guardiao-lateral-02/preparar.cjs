"use strict";
// Produz apenas a comparação local. A escala é uniforme para cada figura inteira.
const fs=require("node:fs"), path=require("node:path"), assert=require("node:assert/strict");
const root=path.resolve(__dirname,"../../../.."), local=f=>path.join(__dirname,f);
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath),root]}));
const hash=b=>require("node:crypto").createHash("sha256").update(b).digest("hex");
const read=f=>fs.readFileSync(local(f)), json=f=>JSON.parse(read(f));
const write=(f,b)=>fs.writeFileSync(local(f),b);
function check(){
  for(const {file,sha256} of json("base/producao.json"))
    assert.equal(hash(fs.readFileSync(path.join(root,file))),sha256.toLowerCase(),file);
}
const keys=["hip","shoulder","elbow","hand","free","kneeNear","kneeFar","near","far","sole","cloth"];
// Folha e célula, centro da cabeça, altura, ângulo, apoio e marcos em pixels da fonte.
const poses=[
 ["primeira",0,357,235,-35,"reach",[317,320],[310,204],[298,258],[397,284],[226,324],[402,393],[244,405],[461,506],[148,510],null,[361,379]],
 ["primeira",1,1058,231,-32,"near",[1018,322],[1018,204],[1003,258],[1098,284],[930,319],[1104,378],[976,404],[1083,506],[874,413],[1083,527],[991,377]],
 ["perfil",1,1028,234,-34,"near",[991,330],[980,206],[970,263],[1067,297],[905,331],[958,426],[1065,376],[938,539],[989,469],[938,554],[947,393]],
 ["primeira",3,1017,238,-38,"near",[972,918],[982,791],[952,849],[1035,889],[891,919],[929,1006],[1094,934],[837,1112],[1128,1032],[845,1135],[939,979]],
 ["braco",0,350,235,-39,"reach",[309,325],[304,204],[288,264],[382,292],[188,326],[249,407],[402,391],[160,506],[480,502],null,[253,376]],
 ["apoio-final",1,1062,231,-36,"far",[1022,329],[1024,210],[998,268],[1094,299],[929,332],[989,420],[1110,395],[906,467],[1107,511],[1107,531],[991,381]],
 ["perfil",2,360,234,-34,"far",[321,914],[317,797],[297,854],[391,879],[241,920],[405,948],[297,1016],[343,1042],[301,1122],[301,1143],[363,940]],
 ["braco",3,1027,238,-35,"far",[986,924],[990,792],[964,858],[1058,884],[911,916],[1082,932],[930,1007],[1081,1033],[848,1111],[859,1127],[1040,936]]
];
async function build(){
  check();
  const raw={width:2560,height:288,channels:4}, atlas=Buffer.alloc(raw.width*raw.height*4);
  const records=[],lateralHands=[],marks={},samples=[],sources={};
  for(const [frame,[file,cell,head,height,angle,support,...landmarks]] of poses.entries()){
    const png="fontes/"+file+".png", receipt=json("fontes/"+file+".json");
    if(!sources[file]){
      const bytes=read(png);
      assert.equal(hash(bytes),receipt.sha256);
      for(const ref of receipt.refs)assert.equal(hash(fs.readFileSync(path.join(root,ref.file))),ref.sha256);
      sources[file]=await sharp(bytes).raw().toBuffer({resolveWithObject:true});
    }
    const {data,info:{width:w,height:h,channels}}=sources[file];assert.equal(channels,4);
    const x0=Math.round(w*(cell%2)/2),x1=Math.round(w*(cell%2+1)/2);
    const y0=Math.round(h*(cell>>1)/2),y1=Math.round(h*((cell>>1)+1)/2);
    let a=x1,b=y1,c=x0,d=y0;
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(data[(y*w+x)*4+3]>30){
      a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y);
    }
    assert(a>x0+2&&b>y0+2&&c<x1-3&&d<y1-3,"Margem insuficiente em "+frame);
    const bounds={left:a,top:b,width:c-a+1,height:d-b+1},scale=height/bounds.height;
    const {data:body,info:{width}}=await sharp(read(png)).extract(bounds).resize({height,kernel:"lanczos3"}).raw().toBuffer({resolveWithObject:true});
    const left=Math.round(172-(head-a)*scale),top=264-height;
    assert(left>=4&&left+width<=316);
    for(let y=0;y<height;y++)body.copy(atlas,4*((top+y)*raw.width+320*frame+left),4*y*width,4*(y+1)*width);
    const point=p=>p&&[Math.round(left+(p[0]-a)*scale),Math.round(top+(p[1]-b)*scale)];
    const m=Object.fromEntries(keys.map((k,j)=>[k,point(landmarks[j])]));
    samples.push(m.cloth);delete m.cloth;
    for(const [k,p] of Object.entries(m))if(p){
      const x=p[0];
      if(k==="sole"){
        let bottom=263;
        while(bottom>252 && atlas[(bottom*2560+320*frame+x)*4+3]<64)bottom--;
        assert(bottom>252,"Conferir sola "+frame);
        p[1]=bottom;
      }
      const y=p[1];
      assert(atlas[((y*2560+320*frame+x)*4)+3]>(k==="sole"?10:128),frame+" "+k+" "+p);
    }
    // A saída em ponta não mantém o mesmo apoio da sola.
    if(frame===3||frame===7)m.sole=null;
    marks["5:"+frame]={phase:frame,support,...m};
    lateralHands.push([...m.hand,angle]);
    records.push({frame,file,cell,bounds,scale,left,top,width,height,baseline:264});
  }
  const packed=await sharp(atlas,{raw}).webp({lossless:true,effort:6}).toBuffer();
  const half=await sharp(packed).resize(1280,144,{kernel:"lanczos3"}).webp({lossless:true,effort:6}).toBuffer();
  write("previa.webp",packed);write("previa-50.webp",half);
  const asset={id:"human-guardian",sha256:hash(half),poses:marks};
  write("marcos.json",JSON.stringify(asset,null,2)+"\n");
  write("recortes.json",JSON.stringify({records,lateralHands,samples},null,2)+"\n");
  console.log(records.map(r=>[r.bounds.top,r.bounds.height,r.width]),lateralHands);
  check();
}
if(require.main===module)build().catch(e=>{console.error(e);process.exitCode=1});
module.exports={check,hash,local,root,read,json,write,sharp};
