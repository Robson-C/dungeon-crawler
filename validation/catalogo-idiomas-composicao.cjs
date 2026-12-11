'use strict';
// Review artifacts, not native CSS screenshots. Uses actual strings/font sizes
// collected by catalogo-idiomas and the same wrapping routine as the renderer.
const fs=require('fs'),path=require('path'),vm=require('vm');
const raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),out=path.join(root,'docs/catalogo/idiomas-20261211');
for(const [file,name]of [['lora-variable.ttf','Lora'],['catalog-noto-serif-sc.ttf','Catalog Noto Serif SC'],['header-eb-garamond.ttf','CarvedTitleLatin'],['header-noto-serif-sc.ttf','CarvedTitleSC']])raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts',file),name);
const entries=JSON.parse(fs.readFileSync(path.join(out,'entries.json'))),controls=JSON.parse(fs.readFileSync(path.join(out,'controls.json')));
const scope={};vm.createContext(scope);vm.runInContext(fs.readFileSync(path.join(root,'catalog-typography.js'),'utf8'),scope);
const lettering=require('../carved-lettering.js');
async function main(){
  const bg=await raster.loadImage(path.join(root,'assets/catalog/skills/items-background-localized.webp'));
  const skillBg=await raster.loadImage(path.join(root,'assets/catalog/skills/background-localized.webp'));
  const sheet=raster.createCanvas(1160,7*156),sctx=sheet.getContext('2d');
  for(const [localeIndex,locale]of ['pt-BR','en','es','ru','zh-CN','de','fr'].entries()){
    const canvas=raster.createCanvas(1672,185),ctx=canvas.getContext('2d');ctx.drawImage(bg,0,0);
    for(const c of controls.filter(c=>c.locale===locale&&(c.id==='catalog-back'||c.id.startsWith('catalog-tab-')))){
      const [x,y,w,h]=c.id==='catalog-back'?[82,20,284,58]:c.id.endsWith('items')?[283,108,352,70]:c.id.endsWith('enemies')?[650,108,374,70]:[1039,108,351,70];
      ctx.font=`600 ${c.size}px Lora, "Catalog Noto Serif SC"`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#ffe5b0';ctx.shadowColor='#080a08';ctx.shadowBlur=3;ctx.shadowOffsetY=3;
      ctx.fillText(c.text,x+w/2,y+h/2);ctx.shadowBlur=0;ctx.shadowOffsetY=0;
    }
    const title={ 'pt-BR':'Catálogo',en:'Catalog',es:'Catálogo',ru:'Каталог','zh-CN':'图鉴',de:'Katalog',fr:'Catalogue'}[locale];
    const art=lettering.lettering(raster.createCanvas,title,{family:locale==='zh-CN'?'CarvedTitleSC':'CarvedTitleLatin',fontSize:locale==='zh-CN'?86:90}).canvas;
    ctx.drawImage(art,418,8,836,100);
    sctx.drawImage(canvas,0,localeIndex*156,1160,128.35);sctx.fillStyle='#ffe5b0';sctx.font='14px Lora';sctx.fillText(locale,12,localeIndex*156+147);
    const sample=entries.filter(e=>e.locale===locale&&e.kind==='skill'),detail=raster.createCanvas(5*320,3*480),dc=detail.getContext('2d');
    for(const [i,e]of sample.entries()){
      const cc=raster.createCanvas(460,680),c=cc.getContext('2d');c.drawImage(skillBg,1150,230,460,680,0,0,460,680);
      function text(id,x,y,width,weight=400,color='#f0e3ca',lineHeight=1.15){
        const size=Number(e.sizes[id].match(/calc\((\d+)/)[1]);c.font=`${weight} ${size}px Lora, "Catalog Noto Serif SC"`;c.fillStyle=color;c.textBaseline='top';
        const lines=scope.catalogWrappedLines(e.nodes[id],width,s=>c.measureText(s).width);lines.forEach((line,j)=>c.fillText(line,x,y+j*size*lineHeight));return lines.length*size*lineHeight;
      }
      text('catalog-skill-name',160,22,250,700);text('catalog-skill-element',160,103,250,600,'#c1ae89',1.2);
      let y=171;y+=text('catalog-skill-summary',25,y,384)+8;text('catalog-skill-description',25,y,384);
      // Highlight metrics/evolution boundaries instead of inventing missing data.
      c.strokeStyle='#b8945066';c.beginPath();c.moveTo(25,361);c.lineTo(409,361);c.stroke();
      text('catalog-skill-evolution',25,501,384,700,'#ffad52',1.25);
      dc.drawImage(cc,i%5*320,Math.floor(i/5)*480,320,473);dc.fillStyle='#ffe5b0';dc.font='12px Lora';dc.fillText(e.id,i%5*320+12,Math.floor(i/5)*480+477);
    }
    fs.writeFileSync(path.join(out,`skills-${locale}.png`),detail.toBuffer('image/png'));
  }
  fs.writeFileSync(path.join(out,'headers-seven-languages.png'),sheet.toBuffer('image/png'));
  console.log(JSON.stringify({headers:7,skillCopyPanels:105,nativeBrowser:false}));
}
main().catch(error=>{console.error(error);process.exitCode=1});
