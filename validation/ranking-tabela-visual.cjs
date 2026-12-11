"use strict";
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict'),crypto=require('crypto');
const root=path.resolve(__dirname,'..');const raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const c=vm.createContext({});for(const file of ['ranking-locales.js','ranking-content-locales.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),c);
const ui=vm.runInContext('rankingLocales',c),content=vm.runInContext('rankingContentLocales',c);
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

const lora=glyphs('assets/fonts/lora-variable.ttf'),noto=glyphs('assets/fonts/ranking-noto-serif-sc.ttf');
const flat=v=>typeof v==='string'?[v]:Object.values(v).flatMap(flat),characters=[...new Set([...flat(ui),...flat(content)].join(''))];
for(const ch of characters)assert(lora(ch.codePointAt(0))||noto(ch.codePointAt(0))||/\s/.test(ch),'Missing glyph '+ch);
const binary=fs.readFileSync(path.join(root,'assets/fonts/ranking-noto-serif-sc.ttf')),css=fs.readFileSync(path.join(root,'assets/fonts/ranking-noto-serif-sc.css'),'utf8');assert(css.includes(binary.toString('base64')));
raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/lora-variable.ttf'),'RankLora');raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts/ranking-noto-serif-sc.ttf'),'RankNoto');
const ctx=raster.createCanvas(1672,941).getContext('2d');let measurements=0;
for(const [locale,words] of Object.entries(ui))for(const width of [560,700,984,1160]){
 const unit=width/1672;ctx.font='500 '+30*unit+'px RankLora, RankNoto';
 for(const [key,box] of [['score',185],['scoreFloor',133],['date',260]]){assert(ctx.measureText(words[key]).width<box*unit,locale+'/'+key+'/'+width);measurements++;}
 ctx.font='500 '+23*unit+'px RankLora, RankNoto';
 for(const key of ['health','energy']){assert(ctx.measureText(words[key]+' 999').width<161*unit,locale+'/'+key);measurements++;}
}
const result={passed:true,glyphs:characters.length,fontBytes:binary.length,fontHash:crypto.createHash('sha256').update(binary).digest('hex'),embeddedFontIdentical:true,textMeasurements:measurements,widths:[560,700,984,1160],nativeCSS:'Current adjustment not inspected natively: internal browser unavailable; Canvas only'};
fs.writeFileSync(path.join(root,'docs/ranking/amostra-testes-20261210/font-metrics.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
