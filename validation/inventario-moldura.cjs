"use strict";
// Supplemental measurements only. The DOM and native font rasterizer are not simulated.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,".."), read=f=>fs.readFileSync(path.join(root,f),"utf8");
const cv=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const css=read("inventory-desktop.css");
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

function measureLabels() {
  const c=vm.createContext({gameLanguage:{get:()=>c.lang}}),run=s=>vm.runInContext(s,c);
  for(const f of ["ranking-content-locales","ranking-locales","creation-locales","creation-translation","inventory-locales"]) run(read(f+".js"));
  const files=["ranking","ranking-tooltip","catalog","instructions","menu"].map(n=>"assets/fonts/"+n+"-noto-serif-sc.ttf")
    .concat([0,1,2,3].map(n=>"assets/creation-localized/noto-serif-sc-"+n+".ttf"));
  const coverage=files.map(glyphs);
  const cn=[...new Set((read("inventory-locales.js")+JSON.stringify(run('rankingContentLocales["zh-CN"]'))).match(/[\u3400-\u9fff]/gu))];
  assert.deepEqual(cn.filter(k=>!coverage.some(has=>has(k.codePointAt(0)))),[]);
  const g=cv.createCanvas(1,1).getContext("2d"), txt=run("inventoryText");
  cv.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Lora");
  files.forEach((f,i)=>cv.GlobalFonts.registerFromPath(path.join(root,f),"TestCN"+i));
  let checks=0;
  for (const lang of run("creationLanguages")) {
    c.lang=lang;
    const ru=lang==="ru", names=run("rankingContentLocales[gameLanguage.get()]");
    const width=(str,size,weight=600)=>{
      g.font=weight+" "+size+"px "+(lang==="zh-CN"?files.map((_,i)=>"TestCN"+i).join(",")+",":"")+"Lora";
      return Math.ceil(g.measureText(str).width);
    };
    const fit=(key,w,max)=>{assert(w<=max,[lang,key,w,max].join(" "));checks++};
    for(const [id,size,max] of [["equipment",30,259],["bag",30,259],["sell",32,292],["drop",27,292],["protected",27,292],["pearls",29,280],["inventory",13,94]])
      fit(id,width(txt.t(id),size),max);
    // 319 units, 25% for the arrows, 8% of the rest for the right cap.
    const sortSize=ru?27:30;
    fit("organize",width(txt.t("organize"),sortSize),204);
    for (const key of ["category","name","level"])
      fit("sort-"+key,width(txt.t(key),sortSize)+Math.ceil(sortSize*.94),204);
    for (const key of ["general","category","name","level"])
      fit("menu-"+key,width(txt.t(key),30),200);
    for (const n of [1,2,3]) fit("price-"+n,width(txt.price(n),27),292);
    fit("spells",width(txt.t("spells"),22)+8*26+7*4+17,364);
    fit("progress",width(txt.t("level")+"999"+txt.t("xp")+"999/1000",ru?23:26)+(ru?36:50),364);
    for(const k of ["health","energy","armor","strength","stamina","willpower","power","fireResistance","iceResistance","poisonResistance","lightningResistance"])
      fit(k,width(txt.stat(k),ru?23:24,500)+width("-100",ru?23:24)+2*17+5,364);
    for(const rarity of Object.values(names.rarity))
      fit("rarity",width(txt.level(999),15)+width(rarity,17)+31,ru?232:192);
  }
  return {checks,han:cn.length};
}
async function checkFrame() {
  const load=f=>cv.loadImage(path.join(root,"assets",f+".png"));
  const frame=await load("inventory-frame"),stone=await load("inventory-carved-stone");
  const [plaque,highlight,pouch]=await Promise.all([load("ranking/score"),load("ranking/score-selected"),
    cv.loadImage(path.join(root,"assets/inventory-coin-pouch.svg"))]);
  assert.equal(plaque.width,highlight.width);
  assert.equal(plaque.height,highlight.height);
  const rect=id=>{
    const block=css.split("#"+id+" {").find(s=>s.trimStart().startsWith("--x:")).split("}")[0];
    return [...block.matchAll(/--[xywh]: ([0-9.]+)/g)].map(match=>Number(match[1]));
  };
  const sort=css.split("#bag-sort {")[1].split("}")[0];
  const [left,top,width,height]=[...sort.matchAll(/(?:left|top|width|height): calc[(]([0-9.]+) /g)].map(m=>Number(m[1]));
  const equip=rect("equipment-title"),bag=rect("bag-title"),sale=rect("sell-dropzone");
  assert.deepEqual(sale,[821,53,421,113]);
  assert.deepEqual(equip.slice(2),[width,height]);
  assert.deepEqual(bag.slice(1),[top,width,height]);
  assert.equal(height,Math.round(width*plaque.height/plaque.width));
  assert(equip[1]>=40 && equip[1]+height<=104);
  assert(bag[0]+width<left && sale[1]+sale[3]<top && top+height<rect("bag-slots")[1]);
  assert(80*pouch.height/pouch.width<sale[3]-18);
  const n=k=>Number(css.match(new RegExp("--"+k+": calc[(]([0-9]+) "))[1]);
  const sample=cv.createCanvas(632,240),out=sample.getContext("2d");
  for(let y=0;y<240;y+=10)for(let x=0;x<632;x+=10){out.fillStyle=(x+y)%20?"#988973":"#b9ac96";out.fillRect(x,y,10,10);}
  for (const w of [632,910,1298]) {
    const u=w/1298,h=Math.round(900*u),b=Math.floor(40*u),edge=u*n("edge"),cut=u*n("cut");
    const srcX=[0,103,frame.width-103,frame.width],srcY=[0,96,frame.height-96,frame.height];
    const X=[0,b,w-b,w],Y=[0,b,h-b,h];
    const outline=cv.createCanvas(w,h),ink=outline.getContext("2d");
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      if(i===1 && j===1)continue;
      ink.drawImage(frame,srcX[i],srcY[j],srcX[i+1]-srcX[i],srcY[j+1]-srcY[j],X[i],Y[j],X[i+1]-X[i],Y[j+1]-Y[j]);
    }
    const band=ink.getImageData(0,0,w,h).data;
    for(const masked of [false,true]){
      const surface=cv.createCanvas(w,h),g=surface.getContext("2d");
      g.save();
      if(masked){
        g.beginPath();
        for (const [x,y] of [[cut,edge],[w-cut,edge],[w-edge,cut],[w-edge,h-cut],[w-cut,h-edge],[cut,h-edge],[edge,h-cut],[edge,cut]])g.lineTo(x,y);
        g.closePath();g.clip();
      }
      g.fillStyle="#172324";g.fillRect(0,0,w,h);g.drawImage(stone,-w,0,w*2,h*2);g.restore();g.drawImage(outline,0,0);
      if(w===632){
        const sy=masked?120:0;
        for(const [j,x,y] of [[0,0,0],[1,w-144,0],[2,0,h-100],[3,w-144,h-100]])
          out.drawImage(surface,x,y,144,100,7+j*158,sy+10,144,100);
      }
      if (!masked)continue;
      const pix=g.getImageData(0,0,w,h).data;
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const dx=Math.min(x,w-x-1),dy=Math.min(y,h-y-1),p=4*(y*w+x)+3;
        if(Math.min(dx,dy)<8*u||dx+dy<32*u)assert.equal(pix[p],band[p],"outside "+[w,x,y]);
        if(Math.min(dx,dy)>22*u&&dx+dy>58*u)assert.equal(pix[p],255,"inside "+[w,x,y]);
      }
    }
  }
  if(process.argv.includes("--preview"))fs.writeFileSync(path.join(root,"docs/inventario/idiomas-20261212/cantos.png"),sample.toBuffer("image/png"));
  return [632,910,1298];
}
checkFrame().then(widths=>console.log(JSON.stringify({widths,...measureLabels()}))).catch(e=>{console.error(e);process.exitCode=1});
