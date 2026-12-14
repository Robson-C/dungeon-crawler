"use strict";
// Real assets/fonts and declared CSS geometry. Supplementary composition, not a browser screenshot.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]})),root=path.resolve(__dirname,'..'),out=path.join(root,'docs/criacao/sorteio-geral-20261212');
const {lettering}=require('../carved-lettering.js');
const {creationFinish,creationResolution}=require('../screen-headers.js');
raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/lora-variable.ttf'),'Lora');
for(let i=0;i<4;i++)raster.GlobalFonts.registerFromPath(path.join(root,'assets/creation-localized/noto-serif-sc-'+i+'.ttf'),'Creation Noto Serif SC');
raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/header-eb-garamond.ttf'),'CarvedTitleLatin');
const scope={globalThis:{},gameLanguage:{get:()=>scope.locale}},context=vm.createContext(scope);
for(const file of ['ranking-content-locales.js','creation-locales.js','character-rules.js','titles.js','creation-translation.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
const run=s=>vm.runInContext(s,context),measure=raster.createCanvas(10,10).getContext('2d');
function font(ctx,size,weight=500,locale=scope.locale){ctx.font=`${weight} ${size}px ${locale==='zh-CN'?'"Creation Noto Serif SC",Lora':'Lora,"Creation Noto Serif SC"'}`;}
function lines(text,width,size,weight=500){font(measure,size,weight);const chunks=[];for(const part of new Intl.Segmenter(scope.locale,{granularity:'word'}).segment(text)){if(/^[.,;:!?%。，；：！？、»）]/u.test(part.segment)&&chunks.length)chunks[chunks.length-1]+=part.segment;else chunks.push(part.segment);}const result=[];let line='';
 for(const chunk of chunks){const next=line+chunk;if(line&&measure.measureText(next.trimEnd()).width>width){result.push(line.trimEnd());line=chunk.trimStart();}else line=next;}if(line)result.push(line.trimEnd());return result;}
function block(text,width,size,weight=500){const ls=lines(text,width,size,weight);font(measure,size,weight);return {lines:ls.length,width:Math.max(0,...ls.map(l=>measure.measureText(l).width)),height:ls.length*size*1.18};}
function nine(ctx,img,box,sx,sy,edgeX,edgeY,fill=true,bottom=edgeY){const X=[0,sx,img.width-sx,img.width],Y=[0,sy,img.height-sy,img.height],xx=[box.x,box.x+edgeX,box.x+box.w-edgeX,box.x+box.w],yy=[box.y,box.y+edgeY,box.y+box.h-bottom,box.y+box.h];for(let y=0;y<3;y++)for(let x=0;x<3;x++)if((fill||x!==1||y!==1)&&X[x+1]>X[x]&&Y[y+1]>Y[y]&&xx[x+1]>xx[x]&&yy[y+1]>yy[y])ctx.drawImage(img,X[x],Y[y],X[x+1]-X[x],Y[y+1]-Y[y],xx[x],yy[y],xx[x+1]-xx[x],yy[y+1]-yy[y]);}
function bg(ctx,img,box,sx,sy,px,py){ctx.save();ctx.beginPath();ctx.rect(box.x,box.y,box.w,box.h);ctx.clip();const w=box.w*sx,h=box.h*sy;ctx.drawImage(img,box.x+(box.w-w)*px,box.y+(box.h-h)*py,w,h);ctx.restore();}
function drawStone(ctx,panel,rim,x,y,w,h){
 ctx.save();ctx.beginPath();
 for(const [i,[a,b]]of [[.011,0],[.989,0],[1,.31],[1,.69],[.989,1],[.011,1],[0,.69],[0,.31]].entries())ctx[i?'lineTo':'moveTo'](x+w*a,y+h*b);
 ctx.closePath();ctx.clip();
 bg(ctx,panel,{x,y,w,h},1.2449,1.2449*w*panel.height/(h*panel.width),.5,.076);
 ctx.drawImage(rim,x,y,w,h);
 ctx.restore();
}
function drawControl(ctx,img,x,y,size,flip=false){
 ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);
 ctx.shadowColor='#060300';ctx.shadowOffsetY=1;ctx.shadowBlur=1;
 ctx.drawImage(img,-size/2,-size/2,size,size);
 ctx.restore();
}
const {entryArt,titleTop}=require('./criacao-nitidez-dourado.cjs');
function actionArt(ctx,img,b,u,gold){
 if(gold)return entryArt(ctx,gold,b,u);
 const points=[[0,.49],[7.2*u,.31],[14.4*u,.20],[21.6*u,.01],[b.w/2,0],[b.w-21.6*u,.01],[b.w-14.4*u,.21],[b.w-7.2*u,.28],[b.w,.49],[b.w-7.2*u,.64],[b.w-14.4*u,.74],[b.w-21.6*u,.98],[b.w/2,1],[21.6*u,.98],[14.4*u,.77],[7.2*u,.69]];
 ctx.save();ctx.beginPath();points.forEach(([x,y],i)=>ctx[i?'lineTo':'moveTo'](b.x+x,b.y+y*b.h));ctx.closePath();ctx.clip();nine(ctx,img,b,48,0,38*u,0);ctx.restore();
}

const {titleGeometry}=require('./criacao-alinhamento.cjs');
function selectorBoxes(group,id,W) {
 const u=W/1659,index=group.findIndex(o=>o.id===id),width=W*.9264*.68;
 const longNames=scope.locale==="ru"&&group[0].kind==="class",base=longNames?22:23;
 const row=[-2,-1,0,1,2].map(offset=>{
  const o=group[(index+offset+group.length)%group.length],size=(offset?base:base*1.08)*u,weight=offset?500:700;
  font(measure,size,weight);
  return {name:o.name,size,weight,min:measure.measureText(o.name).width+20*u};
 });
 const center=Math.max((longNames?170:209)*u,row[2].min),side=(width-center)/2;
 row[2].w=center;
 for(const i of [0,3]){
  row[i].w=Math.max(row[i].min,Math.min(side/2,side-row[i+1].min));
  row[i+1].w=side-row[i].w;
 }
 let left=(W-width)/2;
 for(const r of row){r.x=left+r.w/2;left+=r.w;}
 return row;
}
const fits=['regular','inline','compact','dense'];
function traitBox(item,u,fit){
 const inline=fit!=='regular'||!item.kind,sz=({dense:18,compact:19}[fit]||20)*u;
 const width=(1659*.35-44-(item.skill?66:0))*u-1;
 const hs=sz*(inline?1.06:1.17),heading=item.name+(inline?' · ':'');
 font(measure,hs,700);
 const prefix=measure.measureText(heading).width;
 const body=lines(item.description,width,sz,500);
 if(inline){
  const first=lines(item.description,Math.max(1,width-prefix),sz,500)[0];
  const rest=item.description.slice(first.length).trimStart();
  body.splice(0,body.length,first,...lines(rest,width,sz,500));
 }
 const lh=sz*(fit==='dense'?1.12:1.15),firstH=inline?Math.max(lh,hs*1.12):hs*1.12+2*u+lh;
 const height=firstH+(body.length-1)*lh;
 font(measure,sz);
 const used=Math.max(prefix,...body.map((t,i)=>measure.measureText(t).width+(inline&&!i?prefix:0)));
 return {item,inline,body,sz,hs,heading,prefix,lh,firstH,height,used,width,h:Math.max(height,item.skill?54*u:0)};
}
const samples={
 'pt-BR':['snowman','healer'],en:['human','alchemist'],es:['draconic','alchemist'],
 ru:['human','guardian'],'zh-CN':['ghost','monk'],de:['vampire','guardian'],fr:['snowman','elementalist']
};
async function main(){
 fs.mkdirSync(out,{recursive:true});
 const h=await require('./catalogo-idiomas.cjs').setup();
 h.inventory.close();
 h.run('stopGameClock();characterLoading.stop();showMenu()');
 h.elements.get('play').dispatch('click');h.backgroundClock.flushFrame(h.backgroundClock.now()+1500);
 h.run('for(const score of [0,501,1001,3001])for(let i=0;i<10;i++)titleProgress.completeRun(Object.freeze({total:score}));titleProgress.selectTitle("quebra-ossos");updateCharacter()');
 const rim=await raster.loadImage(path.join(root,'assets/creation-localized/selector-rim.svg'));
 const [die,arrow]=await Promise.all(['die','point'].map(id=>raster.loadImage(path.join(root,'assets/creation-localized/selector-'+id+'.svg'))));
 const css=fs.readFileSync(path.join(root,'creation.css'),'utf8');
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 assert(!fs.readFileSync(path.join(root,'style.css'),'utf8').includes('creation-selector-plaque.png'));
 assert(!html.includes('selector-stone')&&!css.includes('.selector-option::before'));
 assert.equal((html.match(/class="selector-(?:arrow|dice)"[^>]*><\/button>/g)||[]).length,6);
 assert(css.includes('50% 7.6% / 124.49% auto no-repeat'));
 assert(css.includes('selector-rim.svg')&&css.includes('justify-content:flex-start;text-align:left;'));
 assert(css.includes('.selector-arrow:first-of-type::before { transform:scaleX(-1)'));
 for(const img of [die,arrow])assert.equal(img.width,img.height);
 const checks=[],compositions=[],limits=[];
 for(const locale of ['pt-BR','en','es','ru','zh-CN','de','fr']){scope.locale=locale;const copy=run('globalThis.creationText'),titles=run('titleCatalog.map(t=>({id:t.id,...globalThis.creationText.title(t)}))');
  const origins=run('Object.entries(raceDefinitions).map(([id,d])=>({kind:"race",id,skill:d.fixedAbility,...globalThis.creationText.origin("race",id,d)})).concat(Object.entries(classDefinitions).map(([id,d])=>({kind:"class",id,skill:d.fixedAbility,...globalThis.creationText.origin("class",id,d)})))');
  const [raceId,classId]=samples[locale];
  h.races.forEach(r=>r.checked=r.value===raceId);
  h.classes.forEach(c=>c.checked=c.value===classId);
  const origin=(kind,id)=>origins.find(o=>o.kind===kind&&o.id===id);
  const order={race:h.races.map(r=>origin('race',r.value)),class:h.classes.map(c=>origin('class',c.value))};
  const race=origin('race',raceId),job=origin('class',classId),title=locale==='es'?null:locale==='en'?titles.find(t=>t.id==='reforcado'):titles[0];
  h.run('titleProgress.selectTitle('+JSON.stringify(title?.id??null)+')');
  for(const W of [908,925,1160,1672]){const H=(W-12)*4/7+12,u=W/1659;
   const bandHeight=H*43/948*(1+2*.1279),bandWidth=W*.9264;
   checks.push({locale,W,field:'stone',passed:bandHeight<59*H/948&&Math.abs(bandWidth/bandHeight/(rim.width/rim.height)-1)<.02});
   checks.push({locale,W,field:'icons',passed:35*u<=43/948*H&&29*u<.04*.9264*W});
   const dieX=.5885*W,dieY=.152*H;
   checks.push({locale,W,field:'hero-die',passed:dieX-27*u>W*.494+H*.24*5/9&&dieX+27*u<.6065*W&&dieY-27*u>H*.087&&dieY+27*u<H*.38});
   const groups=[order.race,order.class,titles].map(g=>g.map(o=>traitBox(o,u,'dense')));
   const available=H*.2616-22*u;
   const worst=groups.map(g=>g.reduce((a,b)=>a.h>b.h?a:b));
   const used=worst.reduce((sum,t)=>sum+t.h,28*u);
   limits.push({locale,W,used,available,worst:worst.map(t=>t.item.id)});
   checks.push({locale,W,field:'traits',used,available,passed:used<=available});
   for(const t of groups.flat()){
    checks.push({locale,W,field:'traits-width',id:t.item.id,passed:t.used<=t.width+.5});
   }
   for(const group of Object.values(order))for(const o of group){
    const slots=selectorBoxes(group,o.id,W),room=43/948*H-.005*W;
    const slack=Math.min(...slots.map(s=>s.w-s.min));
    checks.push({locale,W,field:'selector',id:o.id,slack,passed:slack>=-.01&&slots.every(s=>s.size*1.1<=room)});
   }
   const [cell]=titleGeometry(W-2,H-2),slotW=cell.w-.009*W,slotH=cell.h;
   for(const t of [...titles,{id:'vacant',name:copy.text('vacantTitle')}]){const b=block(t.name,slotW,20*u,600);checks.push({locale,W,field:'title-slot',id:t.id,used:b.height,available:slotH,passed:b.height<=slotH+1&&b.width<=slotW+1});}
   for(const key of ['health','energy','armor','strength','stamina','willpower','power','fireResistance','iceResistance','poisonResistance','lightningResistance']){font(measure,21*u,600);const used=measure.measureText(copy.stat(key)).width+measure.measureText(key.endsWith('Resistance')?'-25':'120').width+.004*W,room=(key.endsWith('Resistance')?213:236)*u;checks.push({locale,W,field:'stat',id:key,used,available:room,passed:used<=room});}
   for(const [key,width,height,fsz]of [['back',.154*W,.07*H,26],['start',.354*W,.07*H,26],['test',.147*W,.08*H,16.5],['attributes',.16*W,.04*H,locale==='ru'?24:26],['resistanceHeading',.16*W,.04*H,locale==='ru'?24:26],['titles',.60*W,.05*H,35],['race',.11*W,.05*H,25],['class',.11*W,.05*H,25]]){const b=block(copy.text(key),width,fsz*u,700);checks.push({locale,W,field:'control',id:key,used:b.height,available:height,passed:b.height<=height+1&&b.width<=width+1});}
  }
  h.run('gameLanguage.set('+JSON.stringify(locale)+');updateCharacter()');
  const W=1659,H=948,fac=locale==='pt-BR'?1:1160/W;
  const cv=raster.createCanvas(Math.round(W*fac),Math.round(H*fac)),ctx=cv.getContext('2d');
  ctx.scale(fac,fac);ctx.imageSmoothingQuality='high';
  const pics=await Promise.all(['creation-localized/background-v2.webp','creation-title-panel.png','creation-title-slot.png','characters/runtime-50/'+raceId+'-'+classId+'-static.webp','menu/play-blank.png','menu/help-blank.png','catalog/skills/divider.png'].map(url=>raster.loadImage(path.join(root,'assets',url))));
  const [scene,panel,slot,hero,gold,back,divider]=pics;
  function text(s,x,y,size=22,align='center',weight=600,fill='#f7e8c9',max=1500){
   ctx.save();font(ctx,size,weight);ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillStyle=fill;
   const m=ctx.measureText('H');ctx.shadowColor='#090704';ctx.shadowBlur=3;ctx.shadowOffsetY=2;
   ctx.fillText(''+s,x,Math.round(y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2),max);ctx.restore();
  }
  function rule(x,y,w,col='#aa8458'){const a=ctx.createLinearGradient(x,y,x+w,y);a.addColorStop(0,'#a6783d00');a.addColorStop(.2,col);a.addColorStop(.8,col);a.addColorStop(1,'#a6783d00');ctx.fillStyle=a;ctx.fillRect(x,y,w,1)}
  function frame(x,y,w,h,header,edge=32){
   ctx.save();ctx.shadowColor='#080a09cc';ctx.shadowOffsetY=4;ctx.shadowBlur=12;ctx.fillStyle='#171715';ctx.fillRect(x+14,y+13,w-28,h-27);ctx.restore();
   nine(ctx,panel,{x,y,w,h},136,148,edge,header);
  }
  ctx.drawImage(scene,0,0);
  const pixels=creationResolution({width:W*.42,height:H*.071},1);
  const letters=lettering((w,h)=>raster.createCanvas(Math.round(w),Math.round(h)),copy.text('title'),{family:locale==='zh-CN'?'Creation Noto Serif SC':'CarvedTitleLatin',fontSize:locale==='zh-CN'?86:90,...creationFinish,scale:pixels.scale}).canvas;
  ctx.drawImage(letters,Math.round((W-letters.width)/2),Math.round(H*(titleTop+.0355)-letters.height/2));
  ctx.drawImage(hero,0,0,hero.width/2,hero.height,W*.494-H*.24*5/9,H*.11,H*.24*10/9,H*.24);
  const halo=ctx.createRadialGradient(.5885*W,.152*H,9,.5885*W,.152*H,27);
  halo.addColorStop(0,'#110d0acf');halo.addColorStop(1,'#14100e00');ctx.fillStyle=halo;ctx.fillRect(.5885*W-27,.152*H-27,54,54);
  drawControl(ctx,die,W*.5885,H*.152,42);
  const shade=ctx.createLinearGradient(107,0,537,0);shade.addColorStop(0,'#161b1a00');shade.addColorStop(.1,'#131c1cff');shade.addColorStop(.9,'#091819ff');shade.addColorStop(1,'#0e252500');ctx.fillStyle=shade;ctx.fillRect(107,322,430,244);
  frame(58,94,592,271,46,30);
  const headSize=locale==='ru'?24:26; text(copy.text('attributes'),206,120,headSize,'center',700);text(copy.text('resistanceHeading'),502,120,headSize,'center',700);
  ctx.fillStyle='#99713d99';ctx.fillRect(354,109,1,229);
  const keys=['health','energy','armor','strength','stamina','willpower','power','fireResistance','iceResistance','poisonResistance','lightningResistance'];
  const values=keys.map(key=>h.elements.get('creation-'+key).textContent);
  for(let i=0;i<7;i++){
   const y=155+i*29;
   if(i<6)rule(82,y+15,261,'#786850');
   text(copy.stat(keys[i]),93,y,21,'left');text(values[i],329,y,21,'right',700);
  }
  for(let j=0;j<4;j++){
   const sy=[598,640,682,726][j],y=149+j*49;
   ctx.drawImage(scene,176,sy,294,37,371,y,249,40);
   text(copy.stat(keys[j+7]),389,y+19,21,'left');text(values[j+7],599,y+19,21,'right',700);
  }
  nine(ctx,panel,{x:1006,y:94,w:592,h:271},136,148,30,18,true,36);
  const items=[race,title,job].filter(Boolean);
  let rows,free;
  for(const fit of fits){
   rows=items.map(item=>traitBox(item,1,fit));
   free=226-14*(rows.length-1)-rows.reduce((n,r)=>n+r.h,0);
   if(free>=0)break;
  }
  assert(free>=0);
  let yy=116;
  for(const r of rows){
   const {item,sz,hs,heading,inline,body,lh,firstH,prefix}=r;
   const rowH=r.h+free*(item.kind?1:.42)/(title?2.42:2),mid=yy+rowH/2;
   if(r!==rows[0]){ctx.save();ctx.globalAlpha=.76;ctx.drawImage(divider,1047,yy-13,510,12);ctx.restore();}
   if(item.skill){
    const icon=await raster.loadImage(path.join(root,'assets/abilities',item.skill+'.webp'));
    ctx.save();ctx.beginPath();ctx.roundRect(1035,mid-26,52,52,7);ctx.clip();ctx.drawImage(icon,1035,mid-26,52,52);ctx.restore();
    ctx.strokeStyle='#b88442';ctx.lineWidth=2;ctx.stroke();
   }
   const x=item.skill?1100:1034,top=mid-r.height/2;
   if(!inline)text(heading,x,top+hs*.56,hs,'left',700,'#ffd383');
   for(const [i,line]of body.entries()){
    const y=top+firstH-lh/2+i*lh;
    const head=inline&&!i?prefix:0;
    font(measure,sz);
    const left=x;
    if(head)text(heading,left,y,hs,'left',700,'#ffd383');
    text(line,left+head,y,sz,'left',500);
   }
   yy+=rowH+14;
  }
  for(const [k,id,idx] of [['race',raceId,0],['class',classId,1]]){
   const x=61,y=361.5+idx*59,w=1537,h=54;
   drawStone(ctx,panel,rim,x,y,w,h);
   text(copy.text(k),x+w*.06,y+27,25,'center',700);
   drawControl(ctx,arrow,x+w*.14,y+27,29,true);drawControl(ctx,arrow,x+w*.86,y+27,29);
   selectorBoxes(order[k],id,W).forEach((r,i)=>{
    text(r.name,r.x,y+27,r.size,'center',r.weight,i===2?'#ffe4a2':'#c6b89c');
   });
   drawControl(ctx,die,x+w*.93,y+27,35);
  }
  frame(56,470,1547,391,69,53);
  text(copy.text('titles'),829.5,510,33,'center',700);
  const cells=titleGeometry(W,H);
  for(const [i,button]of Array.from(h.elements.get('title-slots').children).entries()){
   const active=button.getAttribute('aria-pressed')==='true';
   assert.equal(active,Boolean(title&&button.dataset.titleId===title.id));
   const b=cells[i],{x,y,w:sw,h:sh}=b;
   ctx.save();if(active)ctx.filter='brightness(1.45)';bg(ctx,slot,b,1.010703,2.167665,.521739,.497436);ctx.restore();
   if(active){ctx.strokeStyle='#f3b456';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+8,y+1);for(const p of [[sw-8,1],[sw-1,10],[sw-1,sh-10],[sw-8,sh-1],[8,sh-1],[1,sh-10],[1,10]])ctx.lineTo(x+p[0],y+p[1]);ctx.closePath();ctx.stroke()}

   const ls=lines(button.textContent,sw-15,20,600);
   ls.forEach((line,n)=>text(line,x+sw/2,y+sh/2+(n-(ls.length-1)/2)*22,20,'center',600,button.disabled?'#baad94':!active?'#f4e5c9':'#ffe3a4'));
  }
  for(const [key,left,width]of [['back',.135,.19],['start',.37,.39]]){
   const b={x:W*left,y:H*.91,w:W*width,h:H*.07};actionArt(ctx,back,b,1,key==='start'?gold:undefined);
   text(copy.text(key),b.x+b.w/2,b.y+b.h/2,26,'center',700);
  }
  ctx.fillStyle='#111b19bb';ctx.fillRect(1304,864,286,40);ctx.strokeStyle='#efd09b';ctx.lineWidth=1.5;ctx.strokeRect(1315,876,15,15);text(copy.text('test'),1341,883,16.5,'left',500);

  if(locale==='pt-BR'){
   const detail=raster.createCanvas(1560,128);
   detail.getContext('2d').drawImage(cv,50,351,1560,128,0,0,1560,128);
   fs.writeFileSync(path.join(out,'seletores.png'),detail.toBuffer('image/png'));
  }
  const file='creation-'+locale+'.jpg';
  fs.writeFileSync(path.join(out,file),cv.toBuffer('image/jpeg',94));compositions.push({locale,file});
 }
 const failures=checks.filter(c=>!c.passed);fs.writeFileSync(path.join(out,'layout.json'),JSON.stringify({checks:checks.length,failures,traitHeights:limits,compositions,nativeBrowser:false,limits:'Measured font metrics and Canvas reconstruction of CSS regions; not native CSS rendering.'},null,2)+'\n');console.log(JSON.stringify({checks:checks.length,failures:failures.length,samples:failures.slice(0,8),compositions:compositions.length}));assert.equal(failures.length,0,'See layout.json');
}
main().catch(e=>{console.error(e);process.exitCode=1});
