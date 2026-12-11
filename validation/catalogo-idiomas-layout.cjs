'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),out=path.join(root,process.env.CATALOG_EVIDENCE_DIR||'docs/catalogo/idiomas-20261211');
raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/lora-variable.ttf'),'Lora');
raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/catalog-noto-serif-sc.ttf'),'Catalog Noto Serif SC');
const ctx=raster.createCanvas(1672,941).getContext('2d'),scope={};
vm.createContext(scope);vm.runInContext(fs.readFileSync(path.join(root,'catalog-typography.js'),'utf8'),scope);
const entries=JSON.parse(fs.readFileSync(path.join(out,'entries.json'))),reports=[];
function lines(text,size,width,weight){ctx.font=`${weight} ${size}px Lora, "Catalog Noto Serif SC"`;return scope.catalogWrappedLines(text,width,s=>ctx.measureText(s).width);}
function check(entry,id,width,height,weight,lineHeight){
  const size=Number(entry.sizes[id]?.match(/calc\((\d+)/)?.[1]);assert(size,`Missing size ${id}`);
  const list=lines(entry.nodes[id],size,width,weight),used=list.length*size*lineHeight;
  const report={locale:entry.locale,id:entry.id,field:id,size,lines:list.length,used,available:height};reports.push(report);
  assert(used<=height+.1,JSON.stringify(report));return list.length*size*lineHeight;
}
for(const e of entries){
  if(e.kind==='item'){
    check(e,'catalog-item-name',480,48,600,1.05);check(e,'catalog-item-base',470,47,600,1.05);check(e,'catalog-item-extras',470,82,600,1.08);
  }else if(e.kind==='enemy'){
    check(e,'catalog-enemy-name',440,52,600,1.05);check(e,'catalog-enemy-growth',470,54,400,1.2);
  }else {
    check(e,'catalog-skill-name',250,74,700,1.15);check(e,'catalog-skill-element',250,40,600,1.2);
    const used=check(e,'catalog-skill-summary',384,174,400,1.15)+check(e,'catalog-skill-description',384,174,400,1.15)+8;
    assert(used<=174+.1,JSON.stringify({locale:e.locale,id:e.id,field:'normal-combined',used}));
    check(e,'catalog-skill-evolution',384,112,700,1.25);
  }
}
const controls=JSON.parse(fs.readFileSync(path.join(out,'controls.json')));
for(const c of controls){
  let width=300,height=30,lineHeight=1;
  if(c.id==='catalog-back'){width=242;height=48;}
  else if(c.id.startsWith('catalog-tab-')){width=c.id.endsWith('enemies')?314:294;height=48;}
  else if(c.id.startsWith('catalog-item-filters-')){width=(1672*.513-6*8-7*20)/7.26*(c.id.endsWith('-3')?1.26:1)-4;height=40;}
  else if(c.id.startsWith('catalog-skill-filters-')){width=(1672*.489-3*18-4*24)/4-4;height=36;}
  else if(c.id.startsWith('catalog-enemy-list-')){width=135;height=66;lineHeight=1.05;}
  else if(c.id==='catalog-item-category'){width=130;height=30;}
  else if(c.id==='catalog-item-reference'){width=460;height=38;lineHeight=1.16;}
  else if(c.id==='catalog-item-ability'){width=470;height=51;lineHeight=1.16;}
  else if(c.id==='catalog-enemy-kind'){width=430;height=44;lineHeight=1.16;}
  else if(c.id==='catalog-enemy-level-label'){width=160;height=34;lineHeight=1.16;}
  else if(c.id==='catalog-enemy-resistance-title'){width=400;height=42;lineHeight=1.16;}
  const wrapped=lines(c.text,c.size,width,600),used=wrapped.length*c.size*lineHeight;
  assert(used<=height+.1,JSON.stringify({...c,used,height}));
  if(c.id==='catalog-back'||c.id.startsWith('catalog-tab-')||c.id.startsWith('catalog-item-filters-')||c.id.startsWith('catalog-skill-filters-'))assert.equal(wrapped.length,1,'No wrapping on stone header buttons');
}
fs.writeFileSync(path.join(out,'layout.json'),JSON.stringify({nativeBrowser:false,measurements:reports.length,controls:controls.length,report:reports},null,2));
console.log(JSON.stringify({entries:entries.length,measurements:reports.length,controls:controls.length,overflow:0,nativeBrowser:false}));
