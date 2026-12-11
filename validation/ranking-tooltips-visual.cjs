"use strict";
// Font/Canvas evidence only: never label this as native CSS/browser validation.
const fs=require("fs"),path=require("path"),vm=require("vm"),assert=require("assert/strict");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),out=path.join(root,"docs/ranking/tooltips-20261211"),read=f=>fs.readFileSync(path.join(root,f),"utf8");
const c=vm.createContext({});for(const f of ["character-rules.js","abilities.js","ranking-tooltip-locales.js","ranking-content-locales.js","ranking-locales.js"])vm.runInContext(read(f),c);
const run=s=>vm.runInContext(s,c),locales=["pt-BR","en","es","ru","zh-CN","de","fr"],words=run("rankingContentLocales"),copy=run("rankingTooltipLocales");
function glyphs(file){
 const b=fs.readFileSync(path.join(root,file));let cmap;
 for(let i=0;i<b.readUInt16BE(4);i++)if(b.toString("ascii",12+16*i,16+16*i)==="cmap")cmap=b.readUInt32BE(20+16*i);
 assert(cmap!==undefined);const maps=[];
 for(let i=0;i<b.readUInt16BE(cmap+2);i++){const at=cmap+b.readUInt32BE(cmap+8+8*i),format=b.readUInt16BE(at);if(format===4||format===12)maps.push({at,format});}
 return cp=>maps.some(({at,format})=>{
   if(format===12){for(let i=0;i<b.readUInt32BE(at+12);i++){const p=at+16+12*i,start=b.readUInt32BE(p),end=b.readUInt32BE(p+4);if(cp>=start&&cp<=end)return b.readUInt32BE(p+8)+cp-start!==0;}return false;}
   if(cp>65535)return false;const n=b.readUInt16BE(at+6)/2,starts=at+16+2*n,deltas=starts+2*n,ranges=deltas+2*n;
   for(let i=0;i<n;i++){const start=b.readUInt16BE(starts+2*i),end=b.readUInt16BE(at+14+2*i);if(cp<start||cp>end)continue;const delta=b.readInt16BE(deltas+2*i),offset=b.readUInt16BE(ranges+2*i);if(!offset)return((cp+delta)&65535)!==0;const g=b.readUInt16BE(ranges+2*i+offset+2*(cp-start));return g!==0&&((g+delta)&65535)!==0;}return false;
 });
}
const fonts=[["assets/fonts/lora-variable.ttf","TipLora"],["assets/fonts/ranking-noto-serif-sc.ttf","TipNoto"],["assets/fonts/ranking-tooltip-noto-serif-sc.ttf","TipExtra"]];
const coverage=fonts.map(([file,name])=>{raster.GlobalFonts.registerFromPath(path.join(root,file),name);return glyphs(file);});
const chars=[...new Set(Object.values(copy).flatMap(dict=>Object.values(dict)).join(""))];
for(const ch of chars)assert(/\s/.test(ch)||coverage.some(has=>has(ch.codePointAt(0))),"Missing tooltip glyph "+ch);
const bytes=fs.readFileSync(path.join(root,fonts[2][0]));assert(read("assets/fonts/ranking-tooltip-noto-serif-sc.css").includes(bytes.toString("base64")));
const canvas=raster.createCanvas(1312,1080),ink=canvas.getContext("2d"),family='"TipLora", "TipNoto", "TipExtra"';
function lines(value,size,width,bold=false){
 ink.font=`${bold?"bold ":""}${size}px ${family}`;const result=[];let line="";
 for(const ch of value){if(ink.measureText(line+ch).width>width&&line){result.push(line);line=ch;}else line+=ch;}if(line)result.push(line);return result;
}
const model=(id,power,locale)=>{const v=run(`describeAbilityTooltip(abilityCatalog.find(s=>s.id==='${id}'),{power:${power},willpower:25,race:'human',characterClass:'adventurer'},{key:'1'})`);for(const k of ["type","description","evolution","power-label","power","note"])v[k]=run(`translateRankingTooltip(${JSON.stringify(v[k])},'${locale}')`);v.name=words[locale].skill[id];return v;};
function layout(v){const name=lines(v.name,17,168,true),description=lines(v.description,13,262),evolution=v.evolution?lines(v.evolution,13,262):[],note=lines(v.note,10,262);return{name,description,evolution,note,height:23+Math.max(52,22+name.length*20)+26+description.length*19+evolution.length*19+(evolution.length?12:0)+66+49+20+note.length*14+23};}
async function main(){
 const frame=await raster.loadImage(path.join(root,"assets/inventory-frame.png")),stone=await raster.loadImage(path.join(root,"assets/inventory-carved-stone.png"));
 ink.fillStyle="#142122";ink.fillRect(0,0,1312,1080);let measured=0,maxHeight=0;
 for(const locale of locales)for(const power of [10,50])for(const skill of run("abilityCatalog")){const l=layout(model(skill.id,power,locale));assert(l.height<600,locale+"/"+skill.id+" card height");maxHeight=Math.max(maxHeight,l.height);measured++;}
 const examples=locales.map((locale,i)=>({locale,id:["double","fire","ice","iron","poison","snowball","decoy"][i]}));
 for(const [index,{locale,id}]of examples.entries()){
   const v=model(id,50,locale),l=layout(v),x=10+(index%4)*328,y=32+Math.floor(index/4)*530,w=308,h=l.height;
   ink.fillStyle="#e2cfaa";ink.font=`13px ${family}`;ink.fillText(locale,x,y-12);
   ink.save();ink.translate(x,y);ink.fillStyle="#091a1e";ink.fillRect(0,0,w,h);ink.globalAlpha=.12;ink.drawImage(stone,0,0,w,h);ink.globalAlpha=1;
   const sx=[0,103,frame.width-103,frame.width],sy=[0,96,frame.height-96,frame.height],dx=[0,9,w-9,w],dy=[0,9,h-9,h];
   for(let r=0;r<3;r++)for(let col=0;col<3;col++)if(r!==1||col!==1)ink.drawImage(frame,sx[col],sy[r],sx[col+1]-sx[col],sy[r+1]-sy[r],dx[col],dy[r],dx[col+1]-dx[col],dy[r+1]-dy[r]);
   ink.drawImage(await raster.loadImage(path.join(root,v.icon)),23,23,52,52);ink.strokeStyle="#a08451";ink.strokeRect(23,23,52,52);
   ink.fillStyle=v.color;ink.font=`10px ${family}`;ink.fillText(v.type.toUpperCase(),86,34);
   ink.fillStyle="#f2cf91";ink.font=`bold 17px ${family}`;l.name.forEach((line,i)=>ink.fillText(line,86,57+i*20));
   let at=23+Math.max(52,22+l.name.length*20)+26;ink.fillStyle="#ddd4be";ink.font=`13px ${family}`;l.description.forEach(line=>{ink.fillText(line,23,at);at+=19;});
   if(l.evolution.length){at+=5;ink.fillStyle="#f3a34d";l.evolution.forEach(line=>{ink.fillText(line,23,at);at+=19;});at+=7;}
   at+=8;for(const [col,label,value]of [[0,run(`rankingLocales['${locale}'].energy`),v.cost],[1,run(`translateRankingTooltip('Recarga','${locale}')`),v.cooldown]]){
     const left=23+col*135;ink.fillStyle="#0005";ink.fillRect(left,at,127,56);ink.fillStyle="#b9b29e";ink.font=`10px ${family}`;ink.fillText(label.toUpperCase(),left+10,at+17);ink.fillStyle="#e7c66e";ink.font=`21px ${family}`;ink.fillText(value,left+10,at+43);
   }
   at+=66;ink.fillStyle="#0005";ink.fillRect(23,at,262,43);ink.fillStyle=v.color;ink.fillRect(23,at,3,43);ink.fillStyle="#c8c3b0";ink.font=`12px ${family}`;ink.fillText(v["power-label"],36,at+26);ink.fillStyle="#fae9bd";ink.font=`bold 17px ${family}`;ink.textAlign="right";ink.fillText(v.power,275,at+27);ink.textAlign="left";
   at+=63;ink.fillStyle="#a6b3aa";ink.font=`10px ${family}`;l.note.forEach(line=>{ink.fillText(line,23,at);at+=14;});ink.restore();
 }
 fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,"cards-canvas.png"),canvas.toBuffer("image/png"));
 const result={passed:true,sharedModelLayouts:measured,maximumEstimatedHeight:maxHeight,fontCharacters:chars.length,addedFontBytes:bytes.length,fontEmbeddedIdentically:true,languages:locales,preview:"cards-canvas.png",limitation:"Canvas approximation with shipped fonts/materials/icons; native CSS/hover not inspected because internal browser blocked file URL"};fs.writeFileSync(path.join(out,"font-layout.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
