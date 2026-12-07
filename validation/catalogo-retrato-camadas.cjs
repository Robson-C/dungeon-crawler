"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");
async function main(){
  const root=path.resolve(__dirname,".."),html=fs.readFileSync(path.join(root,"index.html"),"utf8"),css=fs.readFileSync(path.join(root,"catalog.css"),"utf8");
  const portrait=html.match(/<div id="catalog-skill-portrait">([\s\S]*?)<\/div>/)[1];
  assert(portrait.indexOf('id="catalog-skill-art"')<portrait.indexOf('id="catalog-skill-portrait-cover"'));
  assert(portrait.includes('class="catalog-skill-picture"'));assert(portrait.includes('class="catalog-skill-cover"'));
  const coverPath=portrait.match(/id="catalog-skill-portrait-cover"[^>]*src="([^"]+)"/)[1];
  assert.equal(coverPath,"assets/catalog/skills/reinforced-stone-frame.png");
  const rule=selector=>{const line=css.split(/\r?\n/).find(line=>line.startsWith(selector+" {"));assert(line,selector);return line;};
  assert(rule("#game-catalog .catalog-skill-button,#catalog-skill-portrait").includes("isolation:isolate"));
  const baseRule=rule(".catalog-skill-button::before,#catalog-skill-portrait::before");
  assert(baseRule.includes("z-index:0;inset:0;background:#101a19"));
  assert(rule(".catalog-skill-picture").includes("z-index:1;inset:0"));
  assert(rule(".catalog-skill-cover").includes("z-index:2;inset:0"));
  assert(rule(".catalog-skill-picture").includes("width:100%;height:100%;object-fit:contain"));
  assert(rule(".catalog-skill-cover").includes("width:100%;height:100%"));
  const clipped=rule(".catalog-skill-button::before,#catalog-skill-portrait::before,.catalog-skill-picture,.catalog-skill-cover");
  assert(clipped.includes("clip-path:var(--skill-outline)"));
  assert(!css.includes("#catalog-skill-portrait::after"));assert(!/^#catalog-skill-art \{/m.test(css),"No inset or square override on the portrait picture");
  const bounds=rule("#catalog-skill-portrait");assert(bounds.includes("width:calc(112 * var(--cu));aspect-ratio:1"));
  assert(rule("#catalog-skill-header").includes("left:70.3%;top:25.7%;width:23%"));
  const {run,elements,inventory,raster,loaded}=await setup();inventory.close();run("showMenu()");
  const get=id=>elements.get(id);get("open-game-catalog").dispatch("click");get("catalog-tab-skills").dispatch("click");
  const book=raster.createCanvas(960,240),out=book.getContext("2d");out.fillStyle="#25302d";out.fillRect(0,0,960,240);
  const rim=await raster.loadImage(path.join(root,coverPath)),size=112;
  const cover=raster.createCanvas(size,size),r=cover.getContext("2d");r.drawImage(rim,0,0,size,size);const rimPixels=r.getImageData(0,0,size,size).data;
  let count=0,opaqueRimChecks=0,cornerChecks=0;
  for(let page=0;page<2;page++){
    for(const button of get("catalog-skill-grid").children){
      button.dispatch("click");const image=get("catalog-skill-art").src;
      assert.equal(image,button.children[0].src);assert.equal(coverPath,button.children[1].src);
      const tile=raster.createCanvas(size,size),c=tile.getContext("2d"),cut=size*.053;
      c.beginPath();c.moveTo(cut,0);c.lineTo(size-cut,0);c.lineTo(size,cut);c.lineTo(size,size-cut);c.lineTo(size-cut,size);c.lineTo(cut,size);c.lineTo(0,size-cut);c.lineTo(0,cut);c.closePath();c.clip();
      c.fillStyle="#101a19";c.fillRect(0,0,size,size);c.drawImage(loaded.get(image),0,0,size,size);c.drawImage(rim,0,0,size,size);
      const pixels=c.getImageData(0,0,size,size).data;
      for(const [x,y]of [[0,0],[1,1],[110,1],[111,0],[0,111],[1,110],[110,110],[111,111]]){assert.equal(pixels[(y*size+x)*4+3],0,"No icon/base/cover may leak into corner cutouts");cornerChecks++;}
      // The extracted rim peaks at alpha254. Near-opaque rim pixels must still
      // dominate the artwork (allow only its remaining <=5/255 contribution).
      for(let y=8;y<size-8;y++)for(let x=8;x<size-8;x++){
        const at=(y*size+x)*4;if(rimPixels[at+3]<250)continue;
        for(let channel=0;channel<3;channel++)assert(Math.abs(pixels[at+channel]-rimPixels[at+channel])<=7,"Near-opaque cover must dominate the icon");opaqueRimChecks++;
      }
      assert(pixels[((56*size+56)*4)+3]>0,"Illustration center remains visible");
      out.drawImage(tile,16+(count%8)*118,8+Math.floor(count/8)*118);count++;
    }
    get("catalog-skills-next").dispatch("click");
  }
  assert.equal(count,15);assert(opaqueRimChecks>1000);
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/catalogo-retrato-camadas-20261204"],{cwd:root,encoding:"utf8"}).trim();fs.mkdirSync(evidence,{recursive:true});
  fs.writeFileSync(path.join(evidence,"quinze-retratos.png"),book.toBuffer("image/png"));
  console.log(JSON.stringify({result:"passed",skills:count,cornerChecks,opaqueRimChecks,evidence,limitation:"CSS/DOM contracts and Canvas layer composition, not a native browser screenshot"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
