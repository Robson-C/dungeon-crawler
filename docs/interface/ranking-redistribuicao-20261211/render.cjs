'use strict';
// Composition only: reuse the prior panel/data raster without resizing it.
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'../../..'),out=__dirname;
const r=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]})),lettering=require(path.join(root,'carved-lettering.js'));
for(const [file,family]of [['header-eb-garamond.ttf','CarvedTitleLatin'],['header-noto-serif-sc.ttf','CarvedTitleSC']])r.GlobalFonts.registerFromPath(path.join(root,'assets/fonts',file),family);
const c=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,'ranking-locales.js'),'utf8'),c);
const labels=JSON.parse(vm.runInContext('JSON.stringify(Object.entries(rankingLocales).map(([locale,data])=>({locale,title:data.title})))',c));
(async()=>{
  const H=960.5714285714,sy=H/941,delta=27*sy,bg=await r.loadImage(path.join(root,'assets/ranking/table-background-v4.webp')),divider=await r.loadImage(path.join(root,'assets/catalog/skills/divider.png'));
  for(const {locale,title}of labels){
    const old=await r.loadImage(path.join(root,`docs/interface/ranking-catalogo-respiro-20261211/ranking/ranking-${locale}.png`));
    const panel=r.createCanvas(1672,961),k=panel.getContext('2d');k.drawImage(old,0,0);
    k.globalCompositeOperation='destination-in';k.beginPath();
    [[110,190],[1565,190],[1618,238],[1618,898],[1571,941],[100,941],[54,898],[54,239]].forEach(([x,y],i)=>i?k.lineTo(x,y*sy):k.moveTo(x,y*sy));k.closePath();k.fill();
    const cv=r.createCanvas(1672,961),g=cv.getContext('2d');g.drawImage(bg,0,0,1672,H);g.drawImage(panel,0,-delta);
    g.drawImage(old,78,15,294,66,78,15,294,66); // Existing return button, same position.
    const result=lettering.lettering(r.createCanvas,title,{family:locale==='zh-CN'?'CarvedTitleSC':'CarvedTitleLatin',fontSize:locale==='zh-CN'?86:90}),top=H*.1031-58-delta/2,part=(836-result.metrics.advance-48)/2;
    g.drawImage(divider,418,top+42,part,16);g.save();g.translate(1254,top+42);g.scale(-1,1);g.drawImage(divider,0,0,part,16);g.restore();
    g.drawImage(result.canvas,418,top,836,100);g.drawImage(divider,647,top+100,378,14);
    fs.writeFileSync(path.join(out,`ranking-${locale}.png`),cv.toBuffer('image/png'));
  }
  console.log(JSON.stringify({compositions:7,dataScale:1,panelShift:delta,nativeBrowser:false}));
})().catch(error=>{console.error(error);process.exitCode=1});
