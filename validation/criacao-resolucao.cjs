"use strict";
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),out=path.join(root,'docs/criacao/encaixe-20261212'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]})),sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]})),renderer=require('../carved-lettering.js'),{createScreenHeaders,creationResolution}=require('../screen-headers.js');
for(const [file,name]of [['assets/fonts/header-eb-garamond.ttf','CarvedTitleLatin'],['assets/fonts/header-noto-serif-sc.ttf','CarvedTitleSC'],['assets/creation-localized/noto-serif-sc-3.ttf','Creation Noto Serif SC']])raster.GlobalFonts.registerFromPath(path.join(root,file),name);
const state={locale:'pt-BR',gameLanguage:{get:()=>state.locale}},context=vm.createContext(state),run=s=>vm.runInContext(s,context);
for(const file of ['menu-locales.js','ranking-locales.js','instructions-content.js','instructions-locales.js','ranking-content-locales.js','creation-locales.js','creation-translation.js'])run(read(file));
class Heading{
 constructor(id){this.id=id;this.children=[];this.attrs={};this._text='';this.classList={add(){},remove(){}};this.style={setProperty(){}};}
 get textContent(){return this._text;}set textContent(v){for(const ch of this.children)ch.parentNode=null;this.children=[];this._text=v;}
 setAttribute(k,v){this.attrs[k]=v;}getAttribute(k){return this.attrs[k];}append(ch){this.children.push(ch);ch.parentNode=this;}
}
const {titleTop}=require('./criacao-nitidez-dourado.cjs');
async function main(){
 fs.mkdirSync(out,{recursive:true});const ids=['game-catalog-title','ranking-title','help-title','character-title'],nodes=Object.fromEntries(ids.map(id=>[id,new Heading(id)])),jobs=[];let translate,onSize,onViewport,box={width:0,height:0},density=1,disconnected=false,unsubscribed=false,draws=0;
 const flush=()=>{let n=0;while(jobs.length){assert(n++<30,'Observer loop');jobs.shift()();}};
 const doc={getElementById:id=>nodes[id],fonts:{load:async()=>[]},createElement:()=>{const cv=raster.createCanvas(1,1);cv.style={setProperty(k,v){this[k]=v;}};cv.setAttribute=()=>{};cv.remove=()=>{if(cv.parentNode)cv.parentNode.children=[];cv.parentNode=null;};return cv;}};
 const headers=createScreenHeaders({document:doc,ids,renderer:{lettering(...args){draws++;return renderer.lettering(...args);}},language:{get:()=>state.locale,subscribe:f=>{translate=f;return()=>{};}},
 labels:()=>run('[menuLocales[gameLanguage.get()]["menu.catalog"],rankingLocales[gameLanguage.get()].title,gameLanguage.get()==="pt-BR"?instructionLabels.title:instructionTranslations[gameLanguage.get()].labels.title,creationText.text("title")]'),family:(id,l)=>l==='zh-CN'?(id==='character-title'?'Creation Noto Serif SC':'CarvedTitleSC'):'CarvedTitleLatin',schedule:f=>jobs.push(f),measure:()=>box,pixelRatio:()=>density,
 observeSize:callback=>{onSize=callback;return{observe:n=>assert.equal(n.id,'character-title'),disconnect:()=>{disconnected=true;}};},onViewportChange:callback=>{onViewport=callback;return()=>{unsubscribed=true;};}});
 assert(await headers.ready);flush();assert.equal(nodes['character-title'].children[0].height,200,'Hidden heading retains a safe provisional raster');
 const meta=JSON.parse(read('assets/creation-localized/header-no-ornament.json'));assert(read('index.html').includes('src="'+meta.target+'"'));
 assert.equal(sha(fs.readFileSync(path.join(root,meta.source))),meta.hashes.source);assert.equal(sha(fs.readFileSync(path.join(root,meta.target))),meta.hashes.target);
 const [a,b]=await Promise.all([sharp(path.join(root,meta.source)).ensureAlpha().raw().toBuffer(),sharp(path.join(root,meta.target)).ensureAlpha().raw().toBuffer()]);let protectedPixels=0;
 for(let y=0;y<meta.height;y++){const row=y*meta.width*4,end=row+meta.width*4;if(y<meta.region.top||y>=meta.region.top+meta.region.height){assert(a.subarray(row,end).equals(b.subarray(row,end)));protectedPixels+=meta.width;}else{const left=row+meta.region.left*4,right=left+meta.region.width*4;assert(a.subarray(row,left).equals(b.subarray(row,left)));assert(a.subarray(right,end).equals(b.subarray(right,end)));protectedPixels+=meta.width-meta.region.width;}}
 assert.equal(protectedPixels,meta.protectedPixels);const image=await raster.loadImage(path.join(root,meta.target)),baseline=JSON.parse(read('docs/criacao/nitidez-dourado-20261212/unaffected-headers-before.json')),checks=[],compositions=[];
 for(const locale of ['pt-BR','en','es','ru','zh-CN','de','fr']){
  state.locale=locale;translate();flush();
  for(const id of ids.slice(0,3)){const old=baseline.checks.find(r=>r.locale===locale&&r.id===id);assert.equal(sha(nodes[id].children[0].toBuffer('image/png')),old.sha256,'Unrelated heading retained');}
  for(const width of [925,1160,1672])for(const ratio of [1,1.25,2]){
   const height=(width-12)*4/7+12;box={width:width*.42,height:height*.071};density=ratio;onSize();onViewport();flush();
   const cv=nodes['character-title'].children[0],physicalH=Math.round(Math.min(box.width/8.36,box.height)*ratio);
   assert.equal(cv.height,physicalH);assert.equal(cv.width,Math.round(8.36*physicalH));assert.equal(nodes['character-title'].textContent,run('creationText.text("title")'));
   const data=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let left=cv.width,right=0,top=cv.height,bottom=0;for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(data[(y*cv.width+x)*4+3]>40){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}assert(left>0&&right<cv.width-1&&top>0&&bottom<cv.height-1,locale+' lettering not clipped');
   const count=draws;onSize();onViewport();headers.refresh();flush();assert.equal(draws,count,'No redraw for unchanged physical size/copy');

   assert.equal(parseFloat(cv.style['--ink-width']),cv.width/ratio);
   assert.equal(parseFloat(cv.style['--ink-height']),cv.height/ratio);
   // Exclude the dark cast shadow. Measure from the lit face to the stone's inner rims.
   let first=cv.height,last=-1;
   for(let i=0;i<data.length;i+=4)if(data[i]>145&&data[i+3]>=100){
    const y=Math.floor(i/(4*cv.width));first=Math.min(first,y);last=Math.max(last,y);
   }
   const y0=Math.round(height*(titleTop+.071/2)*ratio-cv.height/2);
   const above=(y0+first)/ratio-height*10/948,below=height*83/948-(y0+last+1)/ratio;
   assert(Math.min(above,below)>1 && Math.abs(above-below)<3,JSON.stringify({locale,width,ratio,above,below}));
   checks.push({locale,width,density:ratio,pixelWidth:cv.width,pixelHeight:cv.height,above,below});
   if(width!==1160||ratio!==1)continue;
   const plate=raster.createCanvas(width,Math.round(height)),ctx=plate.getContext('2d');ctx.drawImage(image,0,0,width,height);ctx.drawImage(cv,Math.round((width-cv.width)/2),y0);
   const crop=raster.createCanvas(Math.round(width*.46),Math.round(height*.11));crop.getContext('2d').drawImage(plate,width*.27,0,crop.width,crop.height,0,0,crop.width,crop.height);const file='header-'+locale+'.png';fs.writeFileSync(path.join(out,file),crop.toBuffer('image/png'));compositions.push({locale,file});
  }
 }
 box={width:0,height:0};onSize();flush();assert.equal(nodes['character-title'].children[0].height,200,'Hide safely returns to provisional raster');box={width:487,height:47};density=2;onSize();flush();assert.equal(nodes['character-title'].children[0].height,94,'Showing screen remeasures');
 density=1.5;onViewport();flush();assert.equal(nodes['character-title'].children[0].height,71,'Density-only change repaints');headers.destroy();assert(disconnected&&unsubscribed);
 for(const value of [null,{width:0,height:40},{width:400,height:0},{width:NaN,height:40}])assert.equal(creationResolution(value),null);
 const report={passed:true,worstGapPx:Math.max(...checks.map(c=>Math.abs(c.above-c.below))),margins:checks,checks:checks.length,locales:7,widths:[925,1160,1672],densities:[1,1.25,2],physicalSizing:true,hiddenShowResize:true,densityChange:true,unchangedSizeCached:true,observersDisposed:true,preservedOtherHeaders:21,protectedPixels,compositions,nativeBrowser:false,limitation:'Injected viewport/density with real Canvas/font rendering; native CSS measurement and visual acceptance remain pending.'};
 fs.writeFileSync(path.join(out,'resolution.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({...report,margins:undefined}));
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1});
