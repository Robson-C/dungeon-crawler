"use strict";
// Font metrics and reference compositions; deliberately NOT a CSS screenshot.
const fs=require("fs"),path=require("path"),vm=require("vm"),assert=require("assert/strict");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),out=path.join(root,"docs/menu/idiomas-20261210");
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,"menu-locales.js"),"utf8"),ctx);
const locales=vm.runInContext("menuLocales",ctx);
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
const loraHas=glyphs("assets/fonts/lora-variable.ttf"),notoHas=glyphs("assets/fonts/menu-noto-serif-sc.ttf");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8"),options=[...html.matchAll(/<option value="[^"]+" lang="[^"]+">([^<]+)<\/option>/g)].map(m=>m[1]);
const used=[...new Set([...Object.values(locales).flatMap(Object.values),...options].join(""))];
for(const char of used)assert(loraHas(char.codePointAt(0))||notoHas(char.codePointAt(0)),`No local glyph for ${char}`);
const embedded=fs.readFileSync(path.join(root,"assets/fonts/menu-noto-serif-sc.css"),"utf8").match(/base64,([A-Za-z0-9+/=]+)/)[1];
assert(Buffer.from(embedded,"base64").equals(fs.readFileSync(path.join(root,"assets/fonts/menu-noto-serif-sc.ttf"))));
raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Menu Test Lora");
raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/menu-noto-serif-sc.ttf"),"Menu Test Noto");
const spec=[{key:"play",x:36.04581,y:41.4557,w:27.48644,h:9.91561},{key:"help",x:36.10609,y:54.21941,w:27.36588,h:8.86076},{key:"catalog",x:36.10609,y:65.92827,w:27.36588,h:8.86076},{key:"ranking",x:36.10609,y:77.63713,w:27.36588,h:8.86076}];
const measure=raster.createCanvas(10,10).getContext("2d"),checks=[];
for(const [locale,text] of Object.entries(locales))for(const width of [200,320,375,600,900,1160,1659]){
  const size=Math.max(7,Math.min(width*.0315,52));measure.font=`600 ${size}px "Menu Test Lora","Menu Test Noto"`;
  for(const button of spec){
    const m=measure.measureText(text["menu."+button.key]),available=width*button.w/100*.8;
    assert(m.width<=available,`${locale}/${button.key} overflows at ${width}: ${m.width}/${available}`);
    checks.push({locale,key:button.key,width,size,textWidth:m.width,available});
  }
}
async function main(){
  const img=async f=>raster.loadImage(path.join(root,f));
  const bg=await img("assets/menu/background.webp"),gear=await img("assets/menu/settings-gear.svg"),panel=await img("assets/creation-title-panel.png");
  const plaques={};for(const s of spec)plaques[s.key]=await img(`assets/menu/${s.key}-blank.png`);
  function draw(c,locale,x,y,w,settings=false){
    const h=w*948/1659,scale=w/1659,text=locales[locale];c.save();c.translate(x,y);c.drawImage(bg,0,0,w,h);
    for(const b of spec){const bx=w*b.x/100,by=h*b.y/100,bw=w*b.w/100,bh=h*b.h/100;
      c.drawImage(plaques[b.key],bx,by,bw,bh);c.font=`600 ${Math.max(7,Math.min(w*.0315,52))}px "Menu Test Lora","Menu Test Noto"`;c.textAlign="center";c.textBaseline="middle";
      c.shadowColor="#000b";c.shadowOffsetY=2*scale;c.shadowBlur=2*scale;c.fillStyle=b.key==="play"?"#ffe3ae":"#efdab3";c.fillText(text["menu."+b.key],bx+bw/2,by+bh/2);c.shadowBlur=0;c.shadowOffsetY=0;
    }
    const g=Math.max(30,Math.min(w*.05,72)),gx=w*.975-g,gy=h*.97-g;c.drawImage(gear,gx,gy,g,g);
    if(settings){
      const pw=Math.min(380,w*.54),ph=190,px=w*.975-pw,py=gy-8-ph,pad=Math.max(16,Math.min(w*.02,30));c.drawImage(panel,px,py,pw,ph);
      c.textAlign="left";c.textBaseline="top";c.fillStyle="#ffe3ae";c.font=`600 ${Math.max(15,Math.min(w*.02,28))}px "Menu Test Lora","Menu Test Noto"`;c.fillText(text["settings.title"],px+pad,py+pad);
      c.textAlign="right";c.fillText("×",px+pw-18,py+14);c.textAlign="left";c.fillStyle="#efdab3";c.font=`500 ${Math.max(12,Math.min(w*.015,21))}px "Menu Test Lora","Menu Test Noto"`;c.fillText(text["settings.language"],px+pad,py+80);
      c.fillStyle="#111d1c";c.fillRect(px+pad,py+108,pw-2*pad,38);c.strokeStyle="#9a7a49";c.strokeRect(px+pad,py+108,pw-2*pad,38);c.fillStyle="#f2dfba";c.textBaseline="middle";c.fillText(locale==="zh-CN"?"中文（简体）":"Deutsch",px+pad+10,py+127);c.beginPath();c.moveTo(px+pw-pad-18,py+123);c.lineTo(px+pw-pad-10,py+123);c.lineTo(px+pw-pad-14,py+129);c.closePath();c.fill();
    }
    c.restore();
  }
  const tileW=640,tileH=Math.ceil(tileW*948/1659)+32,c=raster.createCanvas(tileW*2,tileH*4),p=c.getContext("2d");p.fillStyle="#111b1d";p.fillRect(0,0,c.width,c.height);
  Object.keys(locales).forEach((locale,i)=>{const x=i%2*tileW,y=Math.floor(i/2)*tileH;p.font="16px sans-serif";p.fillStyle="#efdab3";p.fillText(locale,x+14,y+22);draw(p,locale,x,y+32,tileW);});
  fs.writeFileSync(path.join(out,"seven-languages-composition.png"),await c.encode("png"));
  const settings=raster.createCanvas(1160,Math.ceil(1160*948/1659)),s=settings.getContext("2d");draw(s,"de",0,0,1160,true);fs.writeFileSync(path.join(out,"settings-composition.png"),await settings.encode("png"));
  const report={nativeBrowser:false,localGlyphCoverage:true,uniqueCharacters:used.length,embeddedFontExact:true,limitation:"Font metrics and Canvas reference only; not native CSS layout/hover/select rendering.",widths:[200,320,375,600,900,1160,1659],checks};
  fs.writeFileSync(path.join(out,"text-fit.json"),JSON.stringify(report,null,2)+"\n");console.log(`PASS ${checks.length} font-fit checks across seven languages/seven widths; reference compositions saved (not browser screenshots)`);
}
main().catch(e=>{console.error(e);process.exitCode=1;});
