"use strict";
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),out=path.join(root,'docs/criacao/idiomas-20261212');
const raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const read=f=>fs.readFileSync(path.join(root,f),'utf8'),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function glyphs(file){
 const b=fs.readFileSync(path.join(root,file));let cmap;
 for(let i=0;i<b.readUInt16BE(4);i++)if(b.toString('ascii',12+16*i,16+16*i)==='cmap')cmap=b.readUInt32BE(20+16*i);
 const maps=[];for(let i=0;i<b.readUInt16BE(cmap+2);i++){const at=cmap+b.readUInt32BE(cmap+8+8*i),format=b.readUInt16BE(at);if(format===4||format===12)maps.push({at,format});}
 return cp=>maps.some(({at,format})=>{
  if(format===12){for(let i=0;i<b.readUInt32BE(at+12);i++){const p=at+16+12*i,start=b.readUInt32BE(p),end=b.readUInt32BE(p+4);if(cp>=start&&cp<=end)return b.readUInt32BE(p+8)+cp-start!==0;}return false;}
  if(cp>65535)return false;const n=b.readUInt16BE(at+6)/2,starts=at+16+2*n,deltas=starts+2*n,ranges=deltas+2*n;
  for(let i=0;i<n;i++){const start=b.readUInt16BE(starts+2*i),end=b.readUInt16BE(at+14+2*i);if(cp<start||cp>end)continue;const delta=b.readInt16BE(deltas+2*i),offset=b.readUInt16BE(ranges+2*i);if(!offset)return ((cp+delta)&65535)!==0;const glyph=b.readUInt16BE(ranges+2*i+offset+2*(cp-start));return glyph!==0&&((glyph+delta)&65535)!==0;}return false;
 });
}
async function main(){
 const scope={gameLanguage:{get:()=>scope.locale}},c=vm.createContext(scope),run=s=>vm.runInContext(s,c);
 for(const f of ['ranking-content-locales.js','creation-locales.js','character-rules.js','titles.js','creation-translation.js','menu-locales.js','ranking-locales.js','instructions-content.js','instructions-locales.js'])run(read(f));
 const latin=glyphs('assets/fonts/lora-variable.ttf'),head=glyphs('assets/fonts/header-eb-garamond.ttf');
 const chinese=Array.from({length:4},(_,i)=>glyphs(`assets/creation-localized/noto-serif-sc-${i}.ttf`)),coverage=[];
 raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/header-eb-garamond.ttf'),'CarvedTitleLatin');
 raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/header-noto-serif-sc.ttf'),'CarvedTitleSC');
 raster.GlobalFonts.registerFromPath(path.join(root,'assets/creation-localized/noto-serif-sc-3.ttf'),'Creation Noto Serif SC');
 const {createScreenHeaders}=require('../screen-headers.js'),renderer=require('../carved-lettering.js'),ids=['game-catalog-title','ranking-title','help-title','character-title'];
 class Heading{
  constructor(id){this.id=id;this.children=[];this.attrs={};this._text='';this.classList={add(){},remove(){}};this.style={setProperty(){}};}
  get textContent(){return this._text;}set textContent(v){for(const ch of this.children)ch.parentNode=null;this.children=[];this._text=v;}
  setAttribute(k,v){this.attrs[k]=v;}getAttribute(k){return this.attrs[k];}append(ch){this.children.push(ch);ch.parentNode=this;}
 }
 const nodes=Object.fromEntries(ids.map(id=>[id,new Heading(id)])),jobs=[];let translate;
 const doc={getElementById:id=>nodes[id],fonts:{load:async()=>[]},createElement:()=>{const cv=raster.createCanvas(1,1);cv.setAttribute=()=>{};cv.remove=()=>{if(cv.parentNode)cv.parentNode.children=[];cv.parentNode=null;};return cv;}};
 const api={document:doc,ids,renderer,language:{get:()=>scope.locale,subscribe:f=>{translate=f;return()=>{};}},labels:()=>run('[menuLocales[gameLanguage.get()]["menu.catalog"],rankingLocales[gameLanguage.get()].title,gameLanguage.get()==="pt-BR"?instructionLabels.title:instructionTranslations[gameLanguage.get()].labels.title,creationText.text("title")]'),family:(id,l)=>id==='character-title'&&l==='zh-CN'?'Creation Noto Serif SC':l==='zh-CN'?'CarvedTitleSC':'CarvedTitleLatin',schedule:f=>jobs.push(f)};
 scope.locale='pt-BR';const headers=createScreenHeaders(api);assert(await headers.ready);
 for(const locale of ['pt-BR','en','es','ru','zh-CN','de','fr']){
  scope.locale=locale;
  const strings=run('Object.keys(creationLabelRows).map(k=>creationText.text(k)).concat(Object.entries(raceDefinitions).flatMap(([id,d])=>Object.values(creationText.origin("race",id,d))),Object.entries(classDefinitions).flatMap(([id,d])=>Object.values(creationText.origin("class",id,d))),titleCatalog.flatMap(t=>Object.values(creationText.title(t))),["health","energy","armor","strength","stamina","willpower","power","fireResistance","iceResistance","poisonResistance","lightningResistance"].map(creationText.stat))');
  const chars=[...new Set(strings.join('').replace(/\{\w+\}|[\s]/g,''))];
  for(const ch of chars){const cp=ch.codePointAt(0);assert(latin(cp)||chinese.every(has=>has(cp)),`Missing body glyph ${locale}: ${ch}`);}
  const title=run('creationText.text("title")');for(const ch of title.replace(/\s/g,''))assert((locale==='zh-CN'?chinese[3]:head)(ch.codePointAt(0)),`Missing header glyph ${locale}: ${ch}`);
  translate();while(jobs.length)jobs.shift()();
  for(const [i,id]of ids.entries()){
   const n=nodes[id];assert.equal(n.textContent,api.labels()[i]);assert.equal(n.attrs.lang,locale);assert.equal(n.children.length,1);
   const cv=n.children[0],rgba=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;
   let count=0;for(let p=3;p<rgba.length;p+=4)if(rgba[p]>40)count++;assert(count>1000,`${id} has visible lettering`);
   const old=cv;headers.refresh();while(jobs.length)jobs.shift()();assert.equal(n.children[0],old,'No redraw when text/family unchanged');
  }
  coverage.push({locale,uniqueCharacters:chars.length,headers:4,missing:[]});
 }
 headers.destroy();const fallback=createScreenHeaders({...api,document:{...doc,fonts:undefined}});assert.equal(await fallback.ready,false);fallback.destroy();
 const fontCSS=read('assets/creation-localized/font.css');assert.equal((fontCSS.match(/data:font\/ttf;base64,/g)||[]).length,4);assert(!fontCSS.includes('https://'),'Runtime fonts are local');
 const metadata=JSON.parse(read('assets/creation-localized/source.json'));assert.equal(sha(fs.readFileSync(path.join(root,metadata.source))),metadata.hashes.original);assert.equal(sha(fs.readFileSync(path.join(root,'assets/creation-localized/background.webp'))),metadata.hashes.background);
 const images=await Promise.all([raster.loadImage(path.join(root,metadata.source)),raster.loadImage(path.join(root,'assets/creation-localized/background.webp'))]);
 const pixels=images.map(img=>{const cv=raster.createCanvas(img.width,img.height),ctx=cv.getContext('2d');ctx.drawImage(img,0,0);return ctx.getImageData(0,0,img.width,img.height).data;});
 let protectedPixels=0;for(let y=0;y<metadata.height;y++)for(let x=0;x<metadata.width;x++)if(!metadata.regions.some(r=>x>=r.left&&x<r.left+r.width&&y>=r.top&&y<r.top+r.height)){const p=(y*metadata.width+x)*4;for(let d=0;d<4;d++)assert.equal(pixels[0][p+d],pixels[1][p+d],`Protected pixel ${x}/${y}`);protectedPixels++;}
 assert.equal(protectedPixels,metadata.protectedPixels);
 const result={passed:true,coverage,headersRendered:28,unchangedHeadingsCached:true,fallbackWithoutFonts:true,embeddedLocalFonts:4,protectedPixels,nativeBrowser:false};
 fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'assets.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}
main().catch(e=>{console.error(e);process.exitCode=1});
