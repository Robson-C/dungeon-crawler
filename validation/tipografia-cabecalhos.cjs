'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm'),crypto=require('node:crypto'),cp=require('node:child_process');
const raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),out=path.join(root,'docs/interface/tipografia-cabecalhos-a-20261211');
const read=n=>fs.readFileSync(path.join(root,n),'utf8'),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const renderer=require('../carved-lettering.js'),{createScreenHeaders}=require('../screen-headers.js');
const c=vm.createContext({});for(const f of ['menu-locales.js','ranking-locales.js','instructions-content.js','instructions-locales.js'])vm.runInContext(read(f),c);
const rows=JSON.parse(vm.runInContext('JSON.stringify(Object.keys(menuLocales).map(locale=>({locale,words:[menuLocales[locale]["menu.catalog"],rankingLocales[locale].title,locale==="pt-BR"?instructionLabels.title:instructionTranslations[locale].labels.title]})))',c));
raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/header-eb-garamond.ttf'),'CarvedTitleLatin');
raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/header-noto-serif-sc.ttf'),'CarvedTitleSC');
raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/lora-variable.ttf'),'HeaderBack');
raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/ranking-noto-serif-sc.ttf'),'HeaderBackSC');
let mutations=()=>{},draws=0;
class Heading{
  constructor(){this.children=[];this.attrs={};this._text='';this.values=new Set();this.classList={add:v=>this.values.add(v),remove:v=>this.values.delete(v)};this.style={setProperty:(k,v)=>this.style[k]=v};}
  get textContent(){return this._text;}
  set textContent(v){for(const child of this.children)child.parentNode=null;this.children=[];this._text=v;mutations();}
  append(child){this.children.push(child);child.parentNode=this;mutations();}
  setAttribute(k,v){this.attrs[k]=v;}getAttribute(k){return this.attrs[k];}
}
const nodes=Object.fromEntries(['game-catalog-title','ranking-title','help-title'].map(id=>[id,new Heading()]));
const doc={getElementById:id=>nodes[id],createElement:tag=>{
  assert.equal(tag,'canvas');const cv=raster.createCanvas(1,1);cv.attrs={};cv.setAttribute=(k,v)=>cv.attrs[k]=v;
  cv.remove=()=>{const p=cv.parentNode;if(p)p.children=p.children.filter(x=>x!==cv);cv.parentNode=null;mutations();};return cv;
}};
let locale='pt-BR',listener,resolveFonts;const jobs=[];
doc.fonts={load:()=>new Promise(resolve=>{(resolveFonts??=[]).push(resolve);})};
const api={document:doc,renderer:{lettering(...args){draws++;return renderer.lettering(...args)}},language:{get:()=>locale,subscribe:f=>{listener=f;return()=>{listener=null;};}},labels:l=>rows.find(r=>r.locale===l).words,schedule:f=>jobs.push(f),observe:f=>{mutations=f;return {observe(){},disconnect(){mutations=()=>{};}};}};
function flush(){let n=0;while(jobs.length){assert(++n<20,'Observer loop');jobs.shift()();}}
function bounds(cv){const g=cv.getContext('2d'),{data}=g.getImageData(0,0,cv.width,cv.height);let minX=cv.width,minY=cv.height,maxX=0,maxY=0,count=0;
  for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(data[(y*cv.width+x)*4+3]>40){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);count++;}
  return {minX,minY,maxX,maxY,count};}
async function main(){
  const headers=createScreenHeaders(api);flush();assert.equal(draws,0,'Wait for fonts before shading');
  resolveFonts.forEach(f=>f([]));assert(await headers.ready);flush();
  const checks=[];
  for(const row of rows){locale=row.locale;listener();flush();let index=0;
    for(const [id,node]of Object.entries(nodes)){
      assert.equal(node.textContent,row.words[index++]);assert.equal(node.getAttribute('lang'),locale);assert.equal(node.children.length,1);assert(node.values.has('carved-heading-ready'));
      const cv=node.children[0],b=bounds(cv);assert.equal(cv.attrs['aria-hidden'],'true');assert(b.count>1000);assert(b.minY>0&&b.maxY<cv.height-1,`${locale}/${id} vertical clipping`);
      assert(b.minX>80&&b.maxX<cv.width-80,`${locale}/${id} ornament clearance`);
      checks.push({locale,id,text:node.textContent,fontSize:node.style['--carved-title-size'],bounds:b,sha256:sha(cv.toBuffer('image/png'))});
    }
    const before=draws;headers.refresh();flush();assert.equal(draws,before,'No repaint when unchanged');
  }
  // Existing ranking/help refreshes may replace textContent and remove the child canvas.
  nodes['ranking-title'].textContent=nodes['ranking-title'].textContent;flush();assert.equal(nodes['ranking-title'].children.length,1);
  const before=draws;for(let i=0;i<40;i++)mutations();flush();assert.equal(draws,before,'No mutation feedback redraw');
  headers.destroy();
  // Failure path preserves readable, accessible live text.
  const fallbackNodes=Object.fromEntries(Object.keys(nodes).map(id=>[id,new Heading()]));
  const fallback=createScreenHeaders({...api,document:{...doc,getElementById:id=>fallbackNodes[id],fonts:{load:async()=>[]}},renderer:{lettering(){throw Error('Canvas denied')}}});
  assert(await fallback.ready);flush();for(const n of Object.values(fallbackNodes)){assert(n.textContent);assert.equal(n.children.length,0);assert(!n.values.has('carved-heading-ready'));}fallback.destroy();
  const noFonts=createScreenHeaders({...api,document:{...doc,fonts:undefined},observe:undefined});
  assert.equal(await noFonts.ready,false,'Missing FontFaceSet is a safe fallback');flush();noFonts.destroy();
  const privateGit=cp.execFileSync('git',['rev-parse','--absolute-git-dir'],{cwd:root,encoding:'utf8'}).trim(),backup=path.join(privateGit,'codex-backups/tipografia-cabecalhos-a-20261211'),base=JSON.parse(fs.readFileSync(path.join(backup,'base.json')));
  for(const [file,hash]of Object.entries(base.protected))assert.equal(sha(fs.readFileSync(path.join(root,file))),hash,file);
  for(const file of base.files)assert.equal(sha(fs.readFileSync(path.join(backup,file.path))),file.sha256);
  const replacePaths=s=>s.replaceAll('assets/catalog/skills/items-background.png','assets/catalog/skills/items-background-textless.webp').replaceAll('assets/catalog/skills/background.png','assets/catalog/skills/background-textless.webp').replaceAll('assets/catalog/enemies/background.png','assets/catalog/enemies/background-textless.webp').replace('${view==="items"?"items-background":"background"}.png','${view==="items"?"items-background":"background"}-textless.webp');
  for(const name of ['catalog.js','catalog.css'])assert.equal(read(name),replacePaths(fs.readFileSync(path.join(backup,name),'utf8')));
  const oldHeader=fs.readFileSync(path.join(backup,'screen-header.css'),'utf8');assert.equal(read('screen-header.css').slice(read('screen-header.css').indexOf('#personal-ranking .ranking-header')),oldHeader.slice(oldHeader.indexOf('#personal-ranking .ranking-header')),'Return buttons unchanged');
  const html=read('index.html');for(const f of ['carved-lettering.js','screen-headers.js','assets/fonts/carved-titles.css'])assert(html.includes(f));
  const expectedHTML=replacePaths(fs.readFileSync(path.join(backup,'index.html'),'utf8'))
    .replace('  <link rel="stylesheet" href="screen-header.css">','  <link rel="stylesheet" href="screen-header.css">\n  <link rel="stylesheet" href="assets/fonts/carved-titles.css">')
    .replace('  <script src="instructions.js" defer></script>','  <script src="instructions.js" defer></script>\n  <script src="carved-lettering.js" defer></script>\n  <script src="screen-headers.js" defer></script>');
  assert.equal(html.replace(/\r\n/g,'\n'),expectedHTML.replace(/\r\n/g,'\n'),'Only the approved imports and catalog backdrop path change in HTML');
  assert(!read('assets/fonts/carved-titles.css').includes('https://'));assert.equal((read('assets/fonts/carved-titles.css').match(/data:font\/ttf;base64,/g)||[]).length,2);
  const report={passed:true,titles:checks.length,locales:7,checks,dynamicLanguage:true,canvasRecoveryAfterLiveTextReset:true,unchangedTextNotRepainted:true,canvasFailureFallback:true,protectedFiles:Object.keys(base.protected).length,backupFiles:base.files.length,catalogOnlyAssetPathsChanged:true,returnButtonsUnchanged:true,nativeBrowser:false};
  fs.writeFileSync(path.join(out,'functional.json'),JSON.stringify(report,null,2));
  // Same runtime renderer, at the real 1160px screen scale. These are compositions, not screenshots.
  const divider=await raster.loadImage(path.join(root,'assets/catalog/skills/divider.png')),back=await raster.loadImage(path.join(root,'assets/menu/help-blank.png'));
  const scenes=[['catalog','assets/catalog/skills/items-background-textless.webp'],['ranking','assets/ranking/table-background-v2.webp'],['help','assets/instructions/background-v2.webp']];
  for(const row of rows){
    const sheet=raster.createCanvas(1160,424),g=sheet.getContext('2d');g.fillStyle='#10191a';g.fillRect(0,0,1160,424);
    for(let i=0;i<scenes.length;i++){
      const [name,file]=scenes[i],image=await raster.loadImage(path.join(root,file)),top=16+i*136,u=1160/1672;
      g.save();g.beginPath();g.rect(0,top,1160,116);g.clip();g.drawImage(image,0,top,1160,941*u);
      if(i){g.drawImage(back,82*u,top+19.76*u,284*u,52.546*u);g.font=`600 ${(row.locale==='ru'?22:25)*u}px ${row.locale==='zh-CN'?'HeaderBackSC':'HeaderBack'}`;g.fillStyle='#ffe4b6';g.textAlign='center';g.textBaseline='middle';g.fillText(JSON.parse(vm.runInContext(`JSON.stringify(rankingLocales[${JSON.stringify(row.locale)}].back)`,c)),224*u,top+46*u);}
      const result=renderer.lettering(raster.createCanvas,row.words[i],{family:row.locale==='zh-CN'?'CarvedTitleSC':'CarvedTitleLatin',fontSize:row.locale==='zh-CN'?86:90});
      if(i){const gap=24,part=(836-result.metrics.advance-2*gap)/2;g.drawImage(divider,418*u,top+42*u,part*u,16*u);g.save();g.translate((418+836)*u,top+42*u);g.scale(-1,1);g.drawImage(divider,0,0,part*u,16*u);g.restore();}
      g.drawImage(result.canvas,418*u,top,836*u,100*u);g.restore();
    }
    fs.writeFileSync(path.join(out,`headers-${row.locale}.png`),sheet.toBuffer('image/png'));
  }
  console.log(JSON.stringify({...report,checks:checks.length,compositions:7}));
}
main().catch(error=>{console.error(error);process.exitCode=1});
