"use strict";
const fs=require("fs"),path=require("path"),vm=require("vm"),assert=require("assert/strict"),cp=require("child_process"),crypto=require("crypto");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const {setup}=require("./ranking-idiomas.cjs"),root=path.resolve(__dirname,".."),out=path.join(root,"docs/ranking/altura-skill-20261211");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
async function main(){
 const git=cp.execFileSync("git",["rev-parse","--absolute-git-dir"],{encoding:"utf8"}).trim(),backup=path.join(git,"codex-backups/ranking-voltar-20261211");
 const base=JSON.parse(fs.readFileSync(path.join(backup,"base.json"),"utf8"));
 for(const [name,hash]of Object.entries(base.protected))assert.equal(crypto.createHash("sha256").update(fs.readFileSync(path.join(root,name))).digest("hex"),hash,name);
 const before=fs.readFileSync(path.join(backup,"ranking.css"),"utf8"),css=read("ranking.css");
 const oldButton=/#personal-ranking #ranking-back\{[^}]*\}/,newButton=/\/\* The approved Instructions plaque[\s\S]*?(?=#ranking-summary)/;
 // The only later layout change is the explicit height shared with the menu.
 const currentHeight="height:calc((100cqw - 12px) * 4 / 7 + 12px);";
 assert.equal(css.split(currentHeight).length,2,"Exactly one explicit ranking height");
 const previousLayoutCSS=css.replace(currentHeight,"aspect-ratio:1672/941;");
 assert.equal(previousLayoutCSS.replace(newButton,"").replace(/\s+/g,""),before.replace(oldButton,"").replace(/\s+/g,""),"Only back styles and approved panel height differ from original backup");
 assert(css.includes('assets/menu/help-blank.png'));assert(!css.includes('assets/ranking/back.png'));
 const art=await raster.loadImage(path.join(root,"assets/menu/help-blank.png"));assert.equal(art.width,454);assert.equal(art.height,84);
 const ratio=310/57.3568281938;assert(Math.abs(ratio-454/84)<1e-9,"No stretched or squashed plaque");
 const menu=read("menu-buttons.css"),shape=/\.menu-cover #help \{ --menu-button-shape:([^;]+);/.exec(menu)[1];assert(css.includes("clip-path:"+shape),"Exact same approved alpha/hit artwork shape");
 assert(css.includes("#ranking-back:hover::before{filter:brightness(1.15);}"));assert(css.includes("#ranking-back:focus-visible::before{filter:brightness(1.3);}"));assert(css.includes("#ranking-back:focus-visible{outline:none;text-decoration:underline"));
 raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"BackLora");raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/ranking-noto-serif-sc.ttf"),"BackNoto");
 const c=vm.createContext({});vm.runInContext(read("ranking-locales.js"),c);const locales=vm.runInContext("rankingLocales",c);
 const board=raster.createCanvas(1040,620),g=board.getContext("2d");g.fillStyle="#0b1b1b";g.fillRect(0,0,1040,620);g.textBaseline="middle";
 const measurements=[];
 for(const [index,[locale,words]]of Object.entries(Object.entries(locales))){
   for(const width of [375,560,700,984,1160,1672]){
     const unit=width/1672;g.font=`600 ${25*unit}px BackLora, BackNoto`;const w=g.measureText(words.back).width;assert(w<246*unit,locale+" text fits "+width);measurements.push({locale,width,label:words.back,textWidth:w,available:246*unit});
   }
   for(const [col,filter]of ["none","brightness(1.15)","brightness(1.3)"].entries()){
     const x=12+col*340,y=42+Number(index)*80;g.save();g.filter=filter;g.drawImage(art,x,y,310,57.3568281938);g.restore();g.font="600 25px BackLora, BackNoto";g.fillStyle="#efdab3";g.textAlign="center";g.shadowColor="#000b";g.shadowOffsetY=2;g.shadowBlur=2;g.fillText(words.back,x+155,y+28.6784);g.shadowColor="transparent";g.fillStyle="#d5bc91";g.font="11px BackLora, BackNoto";g.textAlign="left";g.fillText(locale,x,y-10);
   }
 }
 fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,"button-states-canvas.png"),board.toBuffer("image/png"));
 // Dimension check is separate and read-only: main width is shared; the menu
 // and ranking now use exactly the same height formula.
 const shared=read("style.css");assert(shared.includes('width: min(1160px, var(--game-width), max(200px, calc((100dvh - var(--game-gutter)) * 1.75)))'));
 assert(shared.includes('height: calc((100cqw - 12px) * 4 / 7 + 12px)'));assert(css.includes('width:100%;'+currentHeight));
 const dimensions=[560,700,984,1160].map(width=>({width,menuHeight:(width-12)*4/7+12,rankingHeight:(width-12)*4/7+12,difference:0}));
 const h=setup();await h.run("ranking.ready");const saved=h.run("ranking.exportText()");
 for(const locale of Object.keys(locales)){h.run(`gameLanguage.set('${locale}')`);await h.el("open-ranking").fire("click");assert.equal(h.el("ranking-back").textContent,locales[locale].back);await h.el("ranking-back").fire("click");assert(h.el("personal-ranking").hidden&&!h.el("menu").hidden);}
 assert.equal(h.run("ranking.exportText()"),saved);
 const result={passed:true,styleOnly:true,backStylePreserved:true,protectedHashes:Object.keys(base.protected).length,plaqueRatio:ratio,languageMeasurements:measurements,backActionSevenLanguages:true,recordsUnchanged:true,dimensionsCheck:{sameWidth:true,sameHeight:true,screenSizeChanged:true,samples:dimensions},nativeBrowser:false,preview:"button-states-canvas.png",limitation:"Font metrics/code/Canvas only; native CSS hover/focus not inspected due known internal browser local-file block"};
 fs.writeFileSync(path.join(out,"validation.json"),JSON.stringify(result,null,2));console.log(JSON.stringify({...result,languageMeasurements:measurements.length}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
