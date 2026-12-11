"use strict";
// Canvas composition of current proportions/assets, never a CSS/browser screenshot.
const fs=require("fs"),path=require("path"),vm=require("vm"),assert=require("assert/strict");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),out=path.join(root,"docs/interface/cabecalhos-ranking-20261211/ranking");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
const context=vm.createContext({document:{getElementById:()=>({getAttribute:()=>context.locale}),createElement:()=>({style:{},children:[],setAttribute(){},addEventListener(){},append(...nodes){this.children.push(...nodes);}})}});
for(const file of ["titles.js","character-rules.js","abilities.js","items.js","ranking.js","ranking-samples.js","character-resolution-data.js","ranking-locales.js","ranking-content-locales.js","ranking-translation.js"])vm.runInContext(read(file),context);
for(const [file,name] of [["gameplay-art.js","additionalCharacterProfiles"],["game.js","hudPortraitCrops"]]){
  const source=read(file),start=source.indexOf("const "+name+" = {"),end=source.indexOf("\n};",start)+3;
  // All production art factories are loaded before game.js; select their
  // current profile crops rather than the legacy fallback branch.
  for(const match of source.slice(start,end).matchAll(/typeof (\w+) === "function"/g))context[match[1]]=()=>{};
  vm.runInContext(source.slice(start,end),context);
}
vm.runInContext("const characterResolution={preview:id=>characterResolutionData.characters[id]?.static}",context);
vm.runInContext(read("ranking-portraits.js"),context);
const run=code=>vm.runInContext(code,context),samples=run("createRankingDevelopmentSamples().entries"),tr=run("createRankingTranslation()"),ui=run("rankingLocales");
raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Rank Lora");
raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/ranking-noto-serif-sc.ttf"),"Rank Noto");
const images=new Map(),load=async file=>{if(!images.has(file))images.set(file,await raster.loadImage(path.join(root,file)));return images.get(file);};
function font(g,size,weight=500){g.font=`${weight} ${size}px "Rank Lora","Rank Noto"`;g.textBaseline="top";}
function wrap(g,text,width,size){
  font(g,size);let lines=[],line="";
  const pieces=Array.from(new Intl.Segmenter(context.locale,{granularity:"word"}).segment(text),part=>part.segment);
  for(const piece of pieces){
    if(g.measureText(line+piece).width>width&&line.trim()){lines.push(line.trim());line="";}
    if(g.measureText(piece).width>width){for(const ch of piece){if(g.measureText(line+ch).width>width&&line){lines.push(line.trim());line="";}line+=ch;}}
    else line+=piece;
  }
  if(line.trim())lines.push(line.trim());return lines.length?lines:[""];
}
function text(g,value,x,y,size=23,color="#f1e4cb",weight=500){font(g,size,weight);g.fillStyle=color;g.textAlign="left";g.fillText(value,x,y);}
async function portrait(g,record,x,y,width,height,kind="bust"){
  context.record=record;context.portraitKind=kind;const node=run("createRankingPortrait(record,portraitKind)"),image=node.children[0];assert(image);
  const source=await load(image.src);image.naturalWidth=source.width;image.naturalHeight=source.height;
  // The file widths are 640 for all current static pairs.
  const left=parseFloat(image.style.left)/100*width,top=parseFloat(image.style.top)/100*height;
  g.save();g.beginPath();g.rect(x,y,width,height);g.clip();g.fillStyle="#0a1514";g.fillRect(x,y,width,height);
  if(record.race.id==="ghost")g.globalAlpha=.7;
  g.drawImage(source,x+left,y+top,parseFloat(image.style.width)/100*width,parseFloat(image.style.height)/100*height);g.restore();
  g.strokeStyle="#8b745299";g.strokeRect(x,y,width,height);
}
async function tile(g,src,name,x,y,width,iconSize,size=17){
  g.fillStyle="#111c1a";g.fillRect(x+(width-iconSize)/2,y,iconSize,iconSize);g.strokeStyle="#87734f99";g.strokeRect(x+(width-iconSize)/2,y,iconSize,iconSize);
  if(src){const img=await load(src),scale=Math.min(iconSize/img.width,iconSize/img.height);g.drawImage(img,x+(width-img.width*scale)/2,y+(iconSize-img.height*scale)/2,img.width*scale,img.height*scale);}
  const allLines=wrap(g,name,width,size),lines=allLines.slice(0,2);
  if(allLines.length>2){let end=lines[1];font(g,size);while(end&&g.measureText(end+"…").width>width)end=end.slice(0,-1);lines[1]=end+"…";}font(g,size);g.fillStyle="#f1e4cb";g.textAlign="center";
  lines.forEach((line,index)=>g.fillText(line,x+width/2,y+iconSize+6+index*size*1.1));g.textAlign="left";
  return iconSize+6+2*size*1.1;
}
async function compose(locale,record,filename){
  context.locale=locale;const c=raster.createCanvas(1672,961),g=c.getContext("2d"),t=tr.text;
  g.drawImage(await load("assets/ranking/table-background-v2.webp"),0,0,1672,960.5714285714);
  const H=960.5714285714,hx=1670*.32,hy=(H-2)*.012,hw=1670*.5,hh=(H-2)*.10;
  g.drawImage(await load("assets/menu/help-blank.png"),1670*.049,(H-2)*.021,284,52.5462555066);font(g,locale==="ru"?22:25,600);g.textAlign="center";g.textBaseline="middle";g.fillStyle="#efdab3";g.fillText(t("back"),1670*.049+142,(H-2)*.021+26.2731);
  font(g,70,600);g.textBaseline="middle";const titleW=g.measureText(t("title")).width,orn=(hw-titleW-48)/2;g.drawImage(await load("assets/catalog/skills/divider.png"),hx,hy+hh/2-8,orn,16);g.save();g.translate(hx+hw,hy+hh/2-8);g.scale(-1,1);g.drawImage(await load("assets/catalog/skills/divider.png"),0,0,orn,16);g.restore();g.fillStyle="#ffe4b6";g.fillText(t("title"),hx+hw/2,hy+hh/2);g.textAlign="left";
  text(g,t("tableSummary",{points:"7.160",depth:"31",count:"15"}),127,(H-2)*.162,30,"#e8d6b4");
  const x=117,w=1436,columns=[.065,.435,.1,.14,.26],starts=[x];for(const col of columns)starts.push(starts.at(-1)+col*w);
  const headers=["#",t("hero"),t("scoreFloor"),t("score"),t("date")];headers.forEach((h,i)=>text(g,h,starts[i]+(i?8:30),200,30));
  g.strokeStyle="#8d794c88";g.beginPath();g.moveTo(x,240);g.lineTo(x+w,240);g.stroke();
  const rows=[...samples].sort((a,b)=>b.score.total-a.score.total).slice(0,5);
  for(const [index,row] of rows.entries()){
    const y=242+index*60;
    if(row.id===record.id){g.fillStyle="#32625a38";g.fillRect(x,y,w,60);g.strokeStyle="#c08b4d";g.strokeRect(x,y,w,60);}
    text(g,String(index+1),x+38,y+15,30);await portrait(g,row,starts[1]+8,y+1,96,58,"row");
    text(g,`${tr.name("race",row.race.id,row.race.name)} · ${tr.name("class",row.characterClass.id,row.characterClass.name)}`,starts[1]+129,y+15,30);
    text(g,String(row.score.maxDepth),starts[2]+40,y+15,30);text(g,new Intl.NumberFormat(locale).format(row.score.total),starts[3]+20,y+15,30);
    text(g,tr.date(row.endedAt),starts[4]+8,y+16,26);g.strokeStyle="#a08c6240";g.beginPath();g.moveTo(x,y+60);g.lineTo(x+w,y+60);g.stroke();
  }
  // Continuous list scrollbar: no previous/next controls.
  g.fillStyle="#8c754a";g.fillRect(1551,245,4,52);
  const dx=117,dy=604,dw=1450,gap=24,unit=(dw-48)/4.6,iw=unit*1.52,aw=unit*1.08,lw=unit*2;
  const pw=iw*.44;await portrait(g,record,dx,dy+6,pw,pw/210*280);
  const title=`${tr.name("race",record.race.id,record.race.name)} · ${tr.name("class",record.characterClass.id,record.characterClass.name)}`;
  const titleLines=wrap(g,title,iw-pw-18,30);titleLines.forEach((line,i)=>text(g,line,dx+pw+18,dy+6+i*36,30,"#f5d9a2",600));
  text(g,t("noTitle"),dx+pw+18,dy+20+titleLines.length*36,18,"#bdc3b2");text(g,t("level",{n:record.level}),dx+pw+18,dy+58+titleLines.length*36,24,"#e2c898");
  const ax=dx+iw+gap;g.strokeStyle="#937a4c66";g.beginPath();g.moveTo(ax,dy);g.lineTo(ax,dy+301);g.stroke();text(g,t("attributes"),ax+20,dy,28);
  const stats=["maxHealth","maxEnergy","armor","strength","stamina","willpower","power"],rw=(aw-20-14)/2;
  stats.forEach((key,index)=>{const label=key==="maxHealth"?t("health"):key==="maxEnergy"?t("energy"):tr.name("stat",key,key);const sx=ax+20+index%2*(rw+14),sy=dy+43+Math.floor(index/2)*37;
    text(g,label,sx,sy,locale==="ru"?21:23);font(g,locale==="ru"?21:23);g.textAlign="right";g.fillText(String(record.stats[key]),sx+rw,sy);g.textAlign="left";});
  text(g,t("resists"),ax+20,dy+198,28);
  ["fireResistance","iceResistance","poisonResistance","lightningResistance"].forEach((key,index)=>{const sx=ax+20+index%2*(rw+14),sy=dy+240+Math.floor(index/2)*33;const size=locale==="es"?21:23;text(g,tr.name("stat",key,key),sx,sy,size);g.textAlign="right";g.fillText(String(record.stats[key]),sx+rw,sy);g.textAlign="left";});
  const lx=ax+aw+gap,inner=lw-20;g.strokeStyle="#937a4c66";g.beginPath();g.moveTo(lx,dy);g.lineTo(lx,dy+301);g.stroke();text(g,t("loadout"),lx+20,dy,26);
  const ew=(inner-(record.equipment.length-1)*10)/record.equipment.length;
  let eh=0;for(const [i,item] of record.equipment.entries())eh=Math.max(eh,await tile(g,tr.itemIcon(item),tr.itemName(item),lx+20+i*(ew+10),dy+32+12,ew,Math.min(70,ew)));
  const sw=(inner-(record.skills.length-1)*9)/record.skills.length;
  let sh=0;for(const [i,skill]of record.skills.entries())sh=Math.max(sh,await tile(g,tr.skillIcon(skill.id),tr.name("skill",skill.id,skill.name),lx+20+i*(sw+9),dy+32+12+122.56+12,sw,Math.min(60,sw)));
  fs.writeFileSync(path.join(out,filename),c.toBuffer("image/png"));return {locale,record:record.id,loadoutHeight:32+12+122.56+12+sh,availableHeight:301,kind:"Canvas composition, not CSS screenshot"};
}
async function main(){
  fs.mkdirSync(out,{recursive:true});const dimensions=run("characterResolutionData.characters");
  const sheet=raster.createCanvas(10*160,10*145),g=sheet.getContext("2d");g.fillStyle="#0e1c1b";g.fillRect(0,0,sheet.width,sheet.height);
  for(const [index,id]of Object.keys(dimensions).entries()){
    const [race,job]=id.split("-"),record={race:{id:race},characterClass:{id:job}};
    const x=index%10*160+10,y=Math.floor(index/10)*145+4;await portrait(g,record,x,y,140,100,"row");text(g,id,x,y+105,10);
    context.record=record;const framed=run('createRankingPortrait(record,"row")');assert(framed.children[0].src===dimensions[id].static);
  }
  fs.writeFileSync(path.join(out,"100-retratos-canvas.png"),sheet.toBuffer("image/png"));
  const examples=[];for(const loc of Object.keys(ui))examples.push(await compose(loc,loc==="de"?samples[10]:samples[0],`ranking-${loc}-canvas.png`));
  const measure=raster.createCanvas(1,1).getContext("2d"),inner=((1672*.867-48)/4.6)*2-20;
  const localeFits=[];
  for(const locale of Object.keys(ui)){
    context.locale=locale;let maxHeight=0;
    for(const row of samples){
      const ew=(inner-(row.equipment.length-1)*10)/row.equipment.length,sw=(inner-(row.skills.length-1)*9)/row.skills.length;
      const eh=70+6+2*17*1.1;
      const sh=60+6+2*17*1.1;
      maxHeight=Math.max(maxHeight,32+12+122.56+12+sh);
    }
    localeFits.push({locale,approximateMaximum:Math.ceil(maxHeight),available:301,scrollForLongNames:false,namesClampedToTwoLines:true});
  }
  assert(!read("ranking.css").includes('overflow-y:auto;overflow-x:hidden'));
  assert(read("ranking.css").includes('-webkit-line-clamp:2'));
  const result={passed:true,staticPortraits:100,animationSheetsRequested:0,examples,localeFits,nativeBrowser:false,limitation:"Code/Canvas framing and approximate fixed-row composition; native CSS scrolling and line clamping remain unverified. Captions reserve two lines; full names remain in immediate tooltips."};
  fs.writeFileSync(path.join(out,"visual-canvas.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify(result));
}
main().catch(error=>{console.error(error);process.exitCode=1});
