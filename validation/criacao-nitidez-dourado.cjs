"use strict";
// Canvas view of the two controls at the size of the player's screenshots.
// criacao-resolucao.cjs additionally exercises the live heading component and DPR.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),out=path.join(root,'docs/criacao/encaixe-20261212');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const css=read('creation.css'),titleTop=Number(css.match(/#character-create #character-title \{[^}]*top:([\d.]+)%/)[1])/100;
const rule=css.match(/#start::before \{([^}]+)\}/)[1];
const tip=Number(rule.match(/--tip:calc\(([\d.]+)/)[1]);
const slice=Number(rule.match(/0 (\d+) fill stretch/)[1]);
const cap=Number(rule.match(/border-image-width:0 calc\(([\d.]+)/)[1]);

function entryArt(ctx,img,b,u){
 // Snap adjoining slices to the same device pixels so Canvas does not
 // antialias the inner cuts independently against the scenery.
 const x=Math.round(b.x),y=Math.round(b.y),w=Math.round(b.x+b.w)-x,h=Math.round(b.y+b.h)-y;
 const edge=Math.round(cap*u),p=tip*u;
 ctx.save();ctx.translate(x,y);
 ctx.beginPath();ctx.moveTo(0,h*.49);ctx.lineTo(p,0);ctx.lineTo(w-p,0);
 ctx.lineTo(w,h*.49);ctx.lineTo(w-p,h);ctx.lineTo(p,h);ctx.closePath();ctx.clip();
 ctx.drawImage(img,0,0,slice,img.height,0,0,edge,h);
 ctx.drawImage(img,slice,0,img.width-2*slice,img.height,edge,0,w-2*edge,h);
 ctx.drawImage(img,img.width-slice,0,slice,img.height,w-edge,0,edge,h);
 ctx.restore();
}
module.exports={entryArt,titleTop};

async function main(){
 const raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
 const {lettering}=require('../carved-lettering.js'),{creationFinish,creationResolution}=require('../screen-headers.js');
 for(const [file,name] of [['fonts/header-eb-garamond.ttf','CarvedTitleLatin'],['fonts/lora-variable.ttf','Lora'],
  ...[0,1,2,3].map(i=>['creation-localized/noto-serif-sc-'+i+'.ttf','Creation Noto Serif SC'])]){
  raster.GlobalFonts.registerFromPath(path.join(root,'assets',file),name);
 }
 const state={gameLanguage:{get:()=>state.locale}},context=vm.createContext(state);
 for(const file of ['ranking-content-locales.js','creation-locales.js','creation-translation.js'])vm.runInContext(read(file),context);
 const image=f=>raster.loadImage(path.join(root,f));
 const bg=await image(read('index.html').match(/<img class="creation-art" src="([^"]+)"/)[1]);
 const play=await image(rule.match(/url\("([^"]+)"\)/)[1]);
 const oldHeader=await raster.loadImage(path.join(out,'reported-heading.png')),oldEntry=await raster.loadImage(path.join(out,'reported-entry.png'));
 assert(rule.includes('assets/menu/play-blank.png')&&rule.includes('clip-path:polygon'));
 assert(!css.includes('#start::after')&&!css.includes(':is(#back-character,#start)::before'));
 for(const state of ['focus-visible','hover'])assert(css.includes(':is(#back-character,#start):'+state+'::before'));
 assert(css.includes('image-rendering:auto'));
 const checks=[],locales=['pt-BR','en','es','ru','zh-CN','de','fr'];
 const sheet=raster.createCanvas(795,locales.length*72),compare=raster.createCanvas(794,131);
 for(const [row,locale] of locales.entries()){
  state.locale=locale;
  const {text}=state.creationText;
  for(const w of [908,925,1160,1672]){
   const h=(w-12)*4/7+12,u=w/1659,b={x:w*.37,y:h*.91,w:w*.39,h:h*.07};
   const aspect=(cap*u/b.h)/(slice/play.height);
   assert(Math.abs(aspect-1)<.02,'Ends retain original proportions');
   const plate=raster.createCanvas(w,Math.round(h)),g=plate.getContext('2d');
   g.imageSmoothingQuality='high';g.drawImage(bg,0,0,w,h);
   const cn=locale==='zh-CN',pixels=creationResolution({width:w*.42,height:h*.071});
   const {canvas}=lettering((x,y)=>raster.createCanvas(Math.round(x),Math.round(y)),text('title'),
    {family:cn?'Creation Noto Serif SC':'CarvedTitleLatin',fontSize:cn?86:90,...creationFinish,scale:pixels.scale});
   g.drawImage(canvas,Math.round((w-canvas.width)/2),Math.round((titleTop+.0355)*h-canvas.height/2));
   entryArt(g,play,b,u);
   g.font='700 '+26*u+'px '+(cn?'"Creation Noto Serif SC"':'Lora');
   g.textBaseline='alphabetic';g.textAlign='center';g.fillStyle='#f1dfb9';
   const m=g.measureText('Mg'),label=text('start');
   const padding=(b.w-g.measureText(label).width)/2;
   assert(padding>cap*u);
   g.shadowColor='#090b0a';g.shadowOffsetY=1;g.shadowBlur=2;
   g.fillText(label,b.x+b.w/2,b.y+b.h/2+(m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2);
   checks.push({locale,w,padding,aspect});
   if(w!==908)continue;
   for(const [old,x,y] of [[oldHeader,0,4],[oldEntry,414,9]]){
    const offsetX=Math.round((old===oldHeader?w/2:b.x+b.w/2)-old.width/2);
    const offsetY=old===oldHeader?-4:Math.round(b.y+b.h/2-old.height/2);
    const crop=raster.createCanvas(old.width,old.height),c=crop.getContext('2d');
    c.fillStyle='#111b1d';c.fillRect(0,0,crop.width,crop.height);c.drawImage(plate,-offsetX,-offsetY);
    sheet.getContext('2d').drawImage(crop,x,row*72+y);
    if(!row){
     compare.getContext('2d').drawImage(old,0,y+(x?67:0));
     compare.getContext('2d').drawImage(crop,398,y+(x?67:0));
    }
   }
  }
 }
 for(const [file,c] of [['comparison',compare],['languages',sheet]])fs.writeFileSync(path.join(out,file+'.png'),c.toBuffer('image/png'));
 fs.writeFileSync(path.join(out,'entry.json'),JSON.stringify({nativeBrowser:false,checks},null,2)+'\n');
 console.log('Canvas: '+checks.length+' combinations');
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1;});
