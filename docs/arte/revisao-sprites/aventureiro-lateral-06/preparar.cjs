"use strict";
// A arte vem de oito desenhos inteiros. Só há enquadramento e escala uniforme por figura.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const at=f=>path.join(__dirname,f),save=(f,b)=>fs.writeFileSync(at(f),b);
const hash=b=>require("crypto").createHash("sha256").update(b).digest("hex");
const fields=["hip","shoulder","elbow","hand","free","kneeNear","kneeFar","near","far","sole"];
// célula, fator, centro horizontal da cabeça na fonte, x de destino, piso, ângulo, marcos anotados em pixels da fonte
const poses=[
 [0,.398,359,173,249,-31,[306,343],[319,214],[307,261],[397,281],[202,312],[445,404],[208,423],[545,501],[103,537],null],
 [1,.398,980,176,263,-30,[923,352],[940,220],[925,270],[1014,297],[842,312],[1044,412],[937,445],[1039,555],[821,426],[1038,578]],
 [0,.381,357,169,263,-34,[306,351],[308,213],[294,255],[380,283],[210,309],[307,446],[439,406],[309,594],[380,519],[309,615]],
 [1,.386,979,172,263,-38,[924,343],[933,214],[933,259],[1026,271],[810,301],[830,455],[1063,328],[748,570],[1082,478],null],
 [0,.389,358,174,248,-40,[303,343],[320,213],[317,257],[423,276],[180,305],[201,416],[445,395],[102,525],[536,489],null],
 [1,.391,980,176,263,-38,[925,352],[941,216],[941,267],[1040,281],[815,307],[942,437],[1031,411],[815,414],[1035,556],[1036,582]],
 [2,.384,358,169,263,-35,[309,969],[317,843],[319,882],[417,893],[202,940],[436,1006],[317,1061],[382,1123],[307,1218],[307,1237]],
 [3,.390,981,173,263,-32,[922,973],[935,843],[918,880],[1012,897],[845,938],[1071,943],[835,1067],[1090,1087],[742,1190],null]
];
async function main(){
 const v=path.resolve(__dirname,"../../../../.agents/skills/chaos-crawl-revisao-sprites/scripts");
 const covers=[],records=[],files=['fontes/passo-a.png','fontes/passo-b-final.png','fontes/passagem-final.png'].map(f=>fs.readFileSync(at(f)));
 const marks={id:'human-adventurer',poses:{},grips:[],sources:files.map(hash)};
 for(const [i,[cell,scale,cx,x,ground,degrees,...points]] of poses.entries()){
  const src=files[i%4<2?i>>2:2],left=(cell%2)*627,top=(cell>>1)*627;
  const side=Math.round(627*scale),k=side/627;
  const {data,info}=await sharp(src).extract({left,top,width:627,height:627}).resize(side,side).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  let bottom=0;for(let j=0;j<data.length;j+=4)if(data[j+3]>=128)bottom=Math.floor(j/4/side);
  const dx=Math.round(x-(cx-left)*k),dy=ground-bottom;
  const frame=await sharp({create:{width:320,height:288,channels:4,background:'#00000000'}})
    .composite([{input:data,raw:info,left:dx,top:dy}]).png().toBuffer();
  covers.push({input:frame,left:i*320,top:0});records.push({input:frame,left:i%4*320,top:(i>>2)*288});
  const round=x=>Math.round(x*10)/10;
  const m=marks.poses['5:'+i]={phase:i,support:i%4===0?'flight':i<4?'near':'far'};
  for(const [j,key] of fields.entries())m[key]=points[j]?[round(dx+(points[j][0]-left)*k),round(dy+(points[j][1]-top)*k)]:null;
  marks.grips.push([...m.hand,degrees]);
 }
 const whole=await sharp({create:{width:2560,height:288,channels:4,background:'#00000000'}}).composite(covers).webp({lossless:true}).toBuffer();
 const reduced=await sharp(whole).resize(1280,144).webp({quality:93,alphaQuality:100}).toBuffer();
 marks.sha256=hash(reduced);
 save("previa.webp",whole);save("previa-50.webp",reduced);save("marcos.json",JSON.stringify(marks,null,2)+"\n");
 const silhouette=require(path.join(v,'silhueta.cjs')), reports=[];
 for(let im of [whole,reduced]){
  const {data,info}=await sharp(im).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  reports.push(silhouette.inspect({...info,data}));
 }
 save('silhueta.json',JSON.stringify(reports,null,2)+'\n');
 const {createCanvas,loadImage}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
 const c=createCanvas(1280,576),g=c.getContext('2d'); g.fillStyle='#12262d';g.fillRect(0,0,1280,576);
 for(const [i,o] of records.entries()){
  g.drawImage(await loadImage(o.input),o.left,o.top);
  g.fillStyle='#f5c882';g.font='bold 15px Arial';g.fillText('5:'+i,o.left+11,o.top+24);
  g.fillStyle='#557278';g.fillRect(o.left,o.top+264,320,1);
 }
 save('quadros.png',c.toBuffer('image/png'));
 console.log(reports[0].pairs.map(x=>x.legs.toFixed(3)),reports[0].flags);
}
main().catch(e=>{console.error(e.message);process.exitCode=1});