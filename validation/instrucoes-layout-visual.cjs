"use strict";
// Approximate composition with actual fonts/assets; NOT a native CSS screenshot.
const fs=require("fs"),path=require("path"),assert=require("assert/strict"),raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),out=path.join(root,"docs/interface/cabecalhos-ranking-20261211/instrucoes"),states=JSON.parse(fs.readFileSync(path.join(out,"states.json"))),css=fs.readFileSync(path.join(root,"instructions.css"),"utf8");
const W=1672,H=(W-12)*4/7+12,innerW=W-2,innerH=H-2;
const rule=sel=>{const start=css.indexOf(sel+" {");assert(start>=0,sel);return css.slice(start,css.indexOf("}",start));};
const contentGap=Number(rule("#instructions-content").match(/gap:calc\(([\d.]+)/)[1]);
const size=sel=>Number(rule(sel).match(/font-size:calc\(([\d.]+) \* var\(--iu\)\)/)[1]);
async function main(){
 raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"GuideLora");raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/instructions-noto-serif-sc.ttf"),"GuideChinese");
 const bg=await raster.loadImage(path.join(root,"assets/instructions/background-v2.webp")),plaque=await raster.loadImage(path.join(root,"assets/menu/help-blank.png")),divider=await raster.loadImage(path.join(root,"assets/catalog/skills/divider.png"));
 const titleArt=await raster.loadImage(path.join(root,"assets/instructions/title-basalt-v2.webp")),pagerArrow=await raster.loadImage(path.join(root,"assets/catalog/items/filter.png")),pagerCount=await raster.loadImage(path.join(root,"assets/catalog/items/badge.png"));
 const canvas=raster.createCanvas(W,Math.ceil(H)),g=canvas.getContext("2d"),metrics=[],textMetrics=[];let locale;
 function wrap(text,width,font,weight=400){g.font=`${weight} ${font}px GuideLora, GuideChinese`;let line="",lines=[];const words=String(text).match(/[\u3000-\u9fff]|[^\s\u3000-\u9fff]+\s*/gu)||[""];
 for(let word of words){if(line&&g.measureText(line+word).width>width){lines.push(line.trimEnd());line="";}while(g.measureText(word).width>width){let cut=1;while(cut<word.length&&g.measureText(word.slice(0,cut+1)).width<=width)cut++;if(line){lines.push(line.trimEnd());line="";}lines.push(word.slice(0,cut));word=word.slice(cut);}line+=word;}lines.push(line.trimEnd());return lines;}
 function para(text,x,y,w,font,lh,color="#f1e4cb",weight=400,paint=true){const lines=wrap(text,w,font,weight);if(paint){g.font=`${weight} ${font}px GuideLora, GuideChinese`;g.fillStyle=color;g.textAlign="left";g.textBaseline="top";lines.forEach((line,i)=>g.fillText(line,x,y+i*font*lh));}return lines.length*font*lh;}
 function line(x,y,w){g.strokeStyle="#a1844e88";g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.stroke();}
 function block(b,x,y,w,paint){let used=para(b.title,x,y,w,size(".instructions-block h4"),1.2,"#e8be73",600,paint)+9;const lh=locale==="zh-CN"?1.5:1.32;
 if(b.text)used+=para(b.text,x,y+used,w,size(".instructions-block p"),lh,undefined,400,paint);
 if(b.rows){const term=(w-12)*.8/2.6;for(const [i,[dt,dd]]of b.rows.entries()){const a=para(dt,x,y+used,term,size(".instructions-block dt"),1.2,"#e8cc97",600,paint),v=para(dd,x+term+12,y+used,w-term-12,size(".instructions-block dd"),locale==="zh-CN"?1.5:1.25,undefined,400,paint);used+=Math.max(a,v)+(i===b.rows.length-1?0:10);}}return used;}
 fs.mkdirSync(path.join(out,"composicoes"),{recursive:true});
 for(const state of states){locale=state.locale;const {page,topic,labels}=state;g.drawImage(bg,0,0,W,H);g.drawImage(plaque,innerW*.049,innerH*.021,284,52.5462555066);g.font=`600 ${locale==="ru"?22:25}px GuideLora, GuideChinese`;g.fillStyle="#efdab3";g.textAlign="center";g.textBaseline="middle";g.fillText(labels.back,innerW*.049+142,innerH*.021+26.2731);textMetrics.push({locale,control:"back",width:g.measureText(labels.back).width,max:246});
 const hx=innerW*.32,hy=innerH*.012,hw=innerW*.5,hh=innerH*.10;g.font="600 70px GuideLora, GuideChinese";g.fillStyle="#ffe4b6";g.textAlign="center";g.textBaseline="middle";const titleW=g.measureText(labels.title).width,orn=(hw-titleW-48)/2;g.drawImage(divider,hx,hy+hh/2-8,orn,16);g.drawImage(divider,hx+hw-orn,hy+hh/2-8,orn,16);g.fillText(labels.title,hx+hw/2,hy+hh/2);

 const topics=states.filter(s=>s.locale===locale).filter((s,i,a)=>a.findIndex(v=>v.topic.id===s.topic.id)===i).map(s=>s.topic),tx=innerW*.088,tw=innerW*.189,th=innerH*.482,rowH=(th-48)/7,font=["ru","de"].includes(locale)?21:22;
 for(const [i,t]of topics.entries()){const y=innerH*.26+i*(rowH+8);if(t.id===topic.id){g.fillStyle="#ba91352b";g.fillRect(tx,y,tw,rowH);}line(tx,y+rowH,tw);para(String(i+1).padStart(2,"0"),tx+12,y+(rowH-20.4)/2,22,17,1.2,"#a58d5f");const textH=para(t.label,0,0,tw-58,font,1.2,undefined,500,false);const h=para(t.label,tx+46,y+(rowH-textH)/2,tw-58,font,1.2,t.id===topic.id?"#ffe3a2":"#d7c6a5",500);textMetrics.push({locale,topic:t.id,height:h,max:rowH-16});}
 const refH=para(labels.reference,innerW*.095,innerH*.774,innerW*.173,18,1.35,"#c9b998");textMetrics.push({locale,control:"reference",height:refH,max:innerH*.081});
 const x=innerW*.33,w=innerW*.578,top=innerH*.254,bottom=top+innerH*.581;let y=top;
 y+=para(`${String(topics.findIndex(t=>t.id===topic.id)+1).padStart(2,"0")} / 07 · ${topic.label}`,x,y,w,17,1.2,"#bfa46e");y+=7;y+=para(page.title,x,y,w,36,1.2,"#ffe3a2",600);y+=10;g.drawImage(divider,x,y,w,13);y+=13+contentGap;
 y+=para(page.lead,x,y,w,26,1.3);y+=contentGap;
 if(page.flow){const fw=(w-24)/3,hs=page.flow.map(s=>para(s.label,0,0,fw-28,22,1.2,undefined,600,false)+5+para(s.text,0,0,fw-28,20,1.25,undefined,400,false)+20),fh=Math.max(...hs);page.flow.forEach((s,i)=>{const fx=x+i*(fw+12);g.fillStyle="#d5b66d12";g.fillRect(fx,y,fw,fh);g.fillStyle="#c9974c";g.fillRect(fx,y,2,fh);const h=para(s.label,fx+14,y+10,fw-28,22,1.2,"#efc77c",600);para(s.text,fx+14,y+15+h,fw-28,20,1.25,"#dacdb2");});y+=fh+contentGap;}
 const bw=(w-32)/2,bh=Math.max(...page.blocks.map(b=>block(b,0,0,bw,false)));page.blocks.forEach((b,i)=>block(b,x+i*(bw+32),y,bw,true));y+=bh+contentGap;
 const nh=para(page.note,0,0,w,21,1.3,undefined,400,false)+14,clearance=bottom-nh-y,ny=Math.max(y,bottom-nh);line(x,ny,w);para(page.note,x,ny+14,w,21,1.3,"#e5c998");
 const pageIndex=topic.pages.findIndex(p=>p.id===page.id)+1,px=innerW*.619-396/2,py=innerH*.91;
 for(const [i,label]of [labels.previous,labels.next].entries()){
   const bx=px+(i?308:0),disabled=!i&&pageIndex===1||i&&pageIndex===topic.pages.length;
   g.save();g.filter=disabled?"brightness(.55) saturate(.5)":"none";g.drawImage(pagerArrow,bx,py,88,56);
   const ax=bx+44,ay=py+28;const gold=g.createLinearGradient(ax-12,ay-14,ax+12,ay+14);gold.addColorStop(0,"#fff0b6");gold.addColorStop(.52,"#e7ad46");gold.addColorStop(1,"#9d6220");g.fillStyle=gold;g.beginPath();g.moveTo(ax+(i?11.5:-11.5),ay);g.lineTo(ax+(i?-11.5:11.5),ay-14);g.lineTo(ax+(i?-11.5:11.5),ay+14);g.closePath();g.fill();g.restore();
 }
 g.drawImage(pagerCount,px+110,py,176,56);g.font="600 32px GuideLora, GuideChinese";g.fillStyle="#ffe5b0";g.textBaseline="middle";g.textAlign="center";g.fillText(String(pageIndex),px+110+50.5,py+28);g.fillText(String(topic.pages.length),px+110+125.5,py+28);g.save();g.translate(px+110+88,py+28);g.rotate(25*Math.PI/180);g.fillRect(-1.5,-14,3,28);g.restore();
 metrics.push({locale,page:page.id,clearance});
 if(["hud","forge","profile"].includes(page.id)||locale==="pt-BR"&&page.id==="clicks") {
 const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));await sharp(canvas.toBuffer("image/png")).webp({quality:85}).toFile(path.join(out,"composicoes",`${locale}-${page.id}.webp`));
 }
 }
 const failed=[...metrics.filter(m=>m.clearance<0),...textMetrics.filter(m=>(m.width??m.height)>m.max)];fs.writeFileSync(path.join(out,"layout.json"),JSON.stringify({pages:metrics,textMetrics,failed,nativeBrowser:false},null,2));console.log(JSON.stringify({compositions:metrics.length,minClearance:Math.min(...metrics.map(m=>m.clearance)),failed:failed.slice(0,16),failureCount:failed.length}));if(failed.length)process.exitCode=1;
}
main().catch(e=>{console.error(e);process.exitCode=1});
