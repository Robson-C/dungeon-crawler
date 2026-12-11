"use strict";
// Real font metrics and artwork composition, not a browser/CSS screenshot.
const fs=require("fs"),path=require("path"),vm=require("vm"),assert=require("assert/strict");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),out=path.join(root,"docs/arte/ranking-placas-20261210");
fs.mkdirSync(out,{recursive:true});
const context=vm.createContext({document:{getElementById:()=>({getAttribute:()=>context.locale})}});
for(const file of ["items.js","abilities.js","ranking-locales.js","ranking-content-locales.js","ranking-translation.js"])vm.runInContext(fs.readFileSync(path.join(root,file),"utf8"),context);
const ui=vm.runInContext("rankingLocales",context),content=vm.runInContext("rankingContentLocales",context),tr=vm.runInContext("createRankingTranslation()",context);
function glyphs(file){
  const b=fs.readFileSync(path.join(root,file));let cmap;
  for(let i=0;i<b.readUInt16BE(4);i++)if(b.toString("ascii",12+16*i,16+16*i)==="cmap")cmap=b.readUInt32BE(20+16*i);
  assert(cmap!==undefined);const maps=[];
  for(let i=0;i<b.readUInt16BE(cmap+2);i++){const at=cmap+b.readUInt32BE(cmap+8+8*i),format=b.readUInt16BE(at);if(format===4||format===12)maps.push({at,format});}
  return cp=>maps.some(({at,format})=>{
    if(format===12){for(let i=0;i<b.readUInt32BE(at+12);i++){const p=at+16+12*i,start=b.readUInt32BE(p),end=b.readUInt32BE(p+4);if(cp>=start&&cp<=end)return b.readUInt32BE(p+8)+cp-start!==0;}return false;}
    if(cp>65535)return false;const n=b.readUInt16BE(at+6)/2,starts=at+16+2*n,deltas=starts+2*n,ranges=deltas+2*n;
    for(let i=0;i<n;i++){const start=b.readUInt16BE(starts+2*i),end=b.readUInt16BE(at+14+2*i);if(cp<start||cp>end)continue;const delta=b.readInt16BE(deltas+2*i),offset=b.readUInt16BE(ranges+2*i);if(!offset)return ((cp+delta)&65535)!==0;const glyph=b.readUInt16BE(ranges+2*i+offset+2*(cp-start));return glyph!==0&&((glyph+delta)&65535)!==0;}return false;
  });
}
const loraHas=glyphs('assets/fonts/lora-variable.ttf'),notoHas=glyphs('assets/fonts/ranking-noto-serif-sc.ttf');
const flatten=value=>typeof value==='string'?[value]:Object.values(value).flatMap(flatten),used=[...new Set([...flatten(ui),...flatten(content)].join(''))];
for(const char of used)assert(loraHas(char.codePointAt(0))||notoHas(char.codePointAt(0)),`Missing glyph: ${char}`);
const embedded=fs.readFileSync(path.join(root,'assets/fonts/ranking-noto-serif-sc.css'),'utf8').match(/base64,([A-Za-z0-9+/=]+)/)[1];assert(Buffer.from(embedded,'base64').equals(fs.readFileSync(path.join(root,'assets/fonts/ranking-noto-serif-sc.ttf'))));
raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/lora-variable.ttf'),'Rank Lora');raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/ranking-noto-serif-sc.ttf'),'Rank Noto');
const measure=raster.createCanvas(10,10).getContext('2d'),checks=[];
const controls=[['title',.192,34],['back',.206-48/1672,24],['score',(.57*1672-32)/3/1672-40/1672,24],['depth',(.57*1672-32)/3/1672-40/1672,24],['history',(.57*1672-32)/3/1672-40/1672,24]];
for(const [locale,values]of Object.entries(ui))for(const width of [320,375,600,900,1160,1672])for(const [key,fraction,size]of controls){measure.font=`600 ${size*width/1672}px "Rank Lora","Rank Noto"`;const textWidth=measure.measureText(values[key]).width,available=fraction*width;assert(textWidth<=available,`${locale}/${key} overflow ${textWidth}>${available}`);checks.push({locale,width,key,textWidth,available});}
async function main(){
 const bg=await raster.loadImage(path.join(root,'assets/ranking/background.webp')),plaque=await raster.loadImage(path.join(root,'assets/creation-selector-plaque.png')),portrait=await raster.loadImage(path.join(root,'assets/characters/runtime-50/goblin-scholar-static.webp'));
 const iconImages=new Map();
 for(const id of ['short-sword','capuz-em-runas','amuleto-dos-quatro-ventos']){context.iconId=id;const src=vm.runInContext('itemCatalog.find(item=>item.id===iconId).icon',context);iconImages.set(id,await raster.loadImage(path.join(root,src)));}
 for(const id of ['heal','double','ice','rage'])iconImages.set(id,await raster.loadImage(path.join(root,`assets/abilities/${id}.webp`)));
 const tabImages=new Map();
 for(const key of ['score','depth','history']){tabImages.set(key,await raster.loadImage(path.join(root,`assets/ranking/${key}.png`)));tabImages.set(key+'-selected',await raster.loadImage(path.join(root,`assets/ranking/${key}-selected.png`)));}
 const backImage=await raster.loadImage(path.join(root,'assets/ranking/back.png'));
 function composition(locale,equipmentView=false){
  context.locale=locale;const t=tr.text,n=content[locale];const c=raster.createCanvas(1672,1019),g=c.getContext('2d');g.drawImage(bg,0,0,1672,941);
  const font=(size,weight=500)=>{g.font=`${weight} ${size}px "Rank Lora","Rank Noto"`;g.textBaseline='top';g.textAlign='left';};
  function wrap(value,x,y,width,size=21,color='#f1e4cb',weight=500){font(size,weight);g.fillStyle=color;const units=Array.from(new Intl.Segmenter(locale,{granularity:'word'}).segment(value),part=>part.segment);let line='',cy=y;for(const unit of units){if(g.measureText(line+unit).width>width&&line){g.fillText(line,x,cy);cy+=size*1.4;line=unit.trimStart();}else line+=unit;}if(line){g.fillText(line,x,cy);cy+=size*1.4;}return cy;}
  function center(value,x,y,w,h,size){font(size,600);g.fillStyle='#ffe4ac';g.textAlign='center';g.textBaseline='middle';g.fillText(value,x+w/2,y+h/2);}
  function button(value,x,y,w,h,size){g.drawImage(plaque,x,y,w,h);center(value,x,y,w,h,size);}
  font(34,600);g.fillStyle='#ffe4ac';g.fillText(t('title'),142,249);g.drawImage(backImage,122,859,344,56);center(t('back'),122,859,344,56,24);
  ['score','depth','history'].forEach((key,i)=>{g.drawImage(tabImages.get(key+(key==='history'?'-selected':'')),565+i*323,242,307,58);center(t(key),565+i*323,242,307,58,24);});


  for(let i=0;i<3;i++){const y=322+i*120;const end=wrap(`${n.race.goblin} · ${n.class.scholar}`,130,y,320,19,'#ffe7af',600);wrap(n.title.equilibrado,130,end+4,320,16,'#b3baa9');wrap(t('floor',{n:String(12-i)}),130,end+30,155,17);font(17,600);g.textAlign='right';g.fillStyle='#edc67f';g.fillText(t('points',{n:String(1317-i*100)}),456,end+30);g.strokeStyle='#9f834c66';g.beginPath();g.moveTo(130,y+105);g.lineTo(456,y+105);g.stroke();}
  const summaryEnd=wrap(t('summary',{points:'1317',depth:'12',count:'1'}),552,315,1008,20,'#e7c480');const detailY=summaryEnd+12;g.save();g.beginPath();g.rect(552,detailY,1008,814-detailY);g.clip();
  if(!equipmentView){
   if(portrait)g.drawImage(portrait,0,0,portrait.width/2,portrait.height,552,detailY+5,100,100);
   let cy=wrap(`${n.race.goblin} · ${n.class.scholar}`,662,detailY,380,27,'#ffe1a1',600);cy=wrap(n.title.equilibrado,662,cy+5,380,21);cy=wrap(t('level',{n:'9'}),662,cy+5,380,18,'#b3baa9');wrap(tr.date('2026-12-10T15:01:02.000Z'),662,cy+5,380,18,'#b3baa9');
   const labels=['score','scoreFloor','scoreEnemies','scoreFloors','scoreKills','scoreSales'],values=['1317','12','19','1100','210','7'];let sy=detailY;labels.forEach((key,i)=>{const size=i?18.5:22;wrap(t(key),1080,sy,350,size,i?'#f1e4cb':'#edc17a');font(size,600);g.textAlign='right';g.fillStyle='#f5ddad';g.fillText(values[i],1370,sy);sy+=28;});
   let y=Math.max(detailY+150,sy)+12;y=wrap(t('combination',{points:'1317',depth:'12'}),552,y,990,18,'#deb674')+12;
   const columns=[['stats',['maxHealth','maxEnergy','armor','strength','stamina','willpower','power'],[200,150,16,23,20,15,50],552],['resists',['fireResistance','iceResistance','poisonResistance','lightningResistance'],[-25,0,30,75],1080]];
   let bottom=y;for(const [heading,keys,values,x]of columns){let rowY=wrap(t(heading),x,y,460,24,'#edc17a',600)+10;keys.forEach((key,i)=>{const end=wrap(n.stat[key],x,rowY,360,21);font(21);g.textAlign='right';g.fillStyle='#f5ddad';g.fillText(String(values[i]),x+(heading==='resists'?220:310),rowY);rowY=end+4;});bottom=Math.max(bottom,rowY);}
   wrap(t('equipment'),552,bottom+18,990,24,'#edc17a',600);
  }else{
   let y=wrap(t('equipment'),552,detailY,584,24,'#edc17a',600)+12;
   const items=[['weapon','short-sword','Dano 10–25','Força +8'],['head','capuz-em-runas','Armadura +3','Resistência a fogo +20'],['necklace','amuleto-dos-quatro-ventos','Vontade +9','Habilidade: Cura']];
   items.forEach(([slot,id,...lines])=>{const x=552;let cy=wrap(n.slot[slot],x+86,y+8,470,17,'#c2ab7e');cy=wrap(n.item[id],x+86,cy+4,470,21,'#f1e4cb',600);cy=wrap(`${t('level',{n:'10'})} · ${n.rarity['Épico']}`,x+86,cy+4,470,18,'#b3baa9');for(const line of lines)cy=wrap(tr.detail(line),x+86,cy+4,470,21);g.fillStyle='#121d1e';g.fillRect(x+12,y+8,61,61);const image=iconImages.get(id),scale=Math.min(61/image.width,61/image.height);g.drawImage(image,x+12+(61-image.width*scale)/2,y+8+(61-image.height*scale)/2,image.width*scale,image.height*scale);g.strokeStyle='#81673d66';g.strokeRect(x+12,y+8,61,61);g.strokeStyle='#846d45';g.beginPath();g.moveTo(x,y);g.lineTo(x,cy+8);g.stroke();y=cy+22;});
   let sy=wrap(t('skills'),1162,detailY,398,24,'#edc17a',600)+12;
   ['heal','double',null,'ice','rage',null].forEach((id,i)=>{font(18);g.fillStyle='#c2ab7e';g.fillText(String(i+1),1162,sy+15);g.fillStyle='#121d1e';g.fillRect(1188,sy,50,50);g.strokeStyle='#81673d66';g.strokeRect(1188,sy,50,50);if(id)g.drawImage(iconImages.get(id),1188,sy,50,50);const bottom=wrap(id?n.skill[id]:t('emptySlot'),1250,sy+10,304,21);sy=Math.max(sy+50,bottom)+14;});
  }
  g.restore();g.fillStyle='#17201e';g.fillRect(0,953,1672,66);g.strokeStyle='#685639';g.strokeRect(0,953,1672,66);font(19,600);g.fillStyle='#ecd4a7';g.fillText('Idioma · teste',18,974);g.fillStyle='#111b1b';g.fillRect(170,965,255,40);g.strokeStyle='#8d734c';g.strokeRect(170,965,255,40);font(19);g.fillStyle='#f0dfbd';g.fillText(({"pt-BR":"Português (Brasil)",en:"English",es:"Español",ru:"Русский","zh-CN":"中文（简体）",de:"Deutsch",fr:"Français"})[locale],182,975);g.fillStyle='#c8b994';g.fillText('Troca o idioma da tela aberta. Tradução ativa: menu e ranking.',445,975);return c;
 }
 for(const locale of Object.keys(ui)){const c=composition(locale);fs.writeFileSync(path.join(out,`ranking-${locale}-composition.png`),await c.encode('png'));}
 fs.writeFileSync(path.join(out,'equipment-pt-BR-composition.png'),await composition('pt-BR',true).encode('png'));
 const report={nativeBrowser:false,limitation:'Font metrics and manually composed reference, not native CSS rendering/scroll/focus.',controlChecks:checks.length,localGlyphCoverage:true,uniqueCharacters:used.length,embeddedFontExact:true,checks};fs.writeFileSync(path.join(out,'visual.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({passed:true,controlChecks:checks.length,localGlyphCoverage:true,uniqueCharacters:used.length,compositions:8,nativeBrowser:false}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
