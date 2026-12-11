"use strict";
const fs=require("fs"),path=require("path"),assert=require("assert/strict"),vm=require("vm"),cp=require("child_process"),crypto=require("crypto");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const {setup}=require("./ranking-idiomas.cjs"),root=path.resolve(__dirname,".."),read=f=>fs.readFileSync(path.join(root,f),"utf8"),out=path.join(root,"docs/interface/cabecalhos-ranking-20261211");
async function main(){
 const git=cp.execFileSync("git",["rev-parse","--absolute-git-dir"],{encoding:"utf8"}).trim(),base=JSON.parse(fs.readFileSync(path.join(git,"codex-backups/cabecalhos-ranking-moldura-20261211/base.json")));
 for(const [name,hash]of Object.entries(base.protected))assert.equal(crypto.createHash("sha256").update(fs.readFileSync(path.join(root,name))).digest("hex"),hash,name);
 const shared=read("screen-header.css"),rank=read("ranking.css"),instructions=read("instructions.css"),html=read("index.html");assert(html.includes('href="screen-header.css"'));assert(!instructions.includes("title-basalt-v2.webp"));assert(shared.includes('left:4.9%;top:2.1%'));assert(shared.includes('left:32%;top:1.2%;width:50%;height:10%'));assert(shared.includes('assets/catalog/skills/divider.png'));
 const h=setup();await h.run("ranking.ready");const snapshots=h.run("ranking.exportText()");
 const c=vm.createContext({});for(const f of ["ranking-locales.js","instructions-locales.js"])vm.runInContext(read(f),c);
 const labels=vm.runInContext('Object.entries(rankingLocales).map(([locale,words])=>({locale,ranking:words.title,back:words.back,help:locale==="pt-BR"?"Como jogar":instructionTranslations[locale].labels.title}))',c);
 raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"HeaderLora");raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/ranking-noto-serif-sc.ttf"),"HeaderNoto");raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/instructions-noto-serif-sc.ttf"),"HelpNoto");
 const cv=raster.createCanvas(1,1),g=cv.getContext("2d"),measure=[];
 for(const l of labels){for(const title of [l.ranking,l.help]){g.font="600 70px HeaderLora, HeaderNoto, HelpNoto";const w=g.measureText(title).width;assert(w+168<835,l.locale+" title ornaments fit");measure.push({locale:l.locale,title,width:w,available:835,ornamentsAndGaps:168});}g.font=`600 ${l.locale==="ru"?22:25}px HeaderLora, HeaderNoto, HelpNoto`;assert(g.measureText(l.back).width<236,l.locale+" return fits");h.run(`gameLanguage.set('${l.locale}')`);await h.el("open-ranking").fire("click");assert.equal(h.el("ranking-title").textContent,l.ranking);await h.el("ranking-back").fire("click");assert(h.el("personal-ranking").hidden&&!h.el("menu").hidden);}
 assert.equal(h.run("ranking.exportText()"),snapshots);
 const geo=[560,700,984,1160].map(w=>{const unit=w/1672,height=(w-12)*4/7+12,inner=height-2;assert(.32*w>.049*w+284*unit+24*unit);const tableBottom=(.208+.386)*inner,detailTop=.63*inner;assert(detailTop>tableBottom);return {width:w,height,tableBottom,detailTop,headerTitleTop:.012*inner,backLeft:.049*w};});
 fs.mkdirSync(out,{recursive:true});const result={passed:true,protectedHashes:Object.keys(base.protected).length,sharedHeader:true,returnLanguages:7,titleMeasurements:measure,geometry:geo,snapshotsPreserved:true,nativeBrowser:false};fs.writeFileSync(path.join(out,"header-validation.json"),JSON.stringify(result,null,2));console.log(JSON.stringify({...result,titleMeasurements:measure.length}));
}
main().catch(e=>{console.error(e);process.exitCode=1});
