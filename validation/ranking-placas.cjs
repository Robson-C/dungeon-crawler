"use strict";
const fs=require("fs"),path=require("path"),assert=require("assert/strict"),crypto=require("crypto");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),out=path.join(root,"docs/arte/ranking-placas-20261210");
const sha=b=>crypto.createHash("sha256").update(b).digest("hex");
async function main(){
  const preparation=JSON.parse(fs.readFileSync(path.join(out,"preparation.json"))),results=[];
  for(const spec of preparation.files){
    const file=path.join(root,"assets/ranking",spec.file),{data,info}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    assert.equal(info.width,spec.width);assert.equal(info.height,spec.height);
    assert.equal(data[3],0);assert.equal(data[((info.width*info.height)-1)*4+3],0);
    const middle=(Math.floor(info.height/2)*info.width+Math.floor(info.width/2))*4;assert(data[middle+3]>=250,"Basalt center must be at least 98% opaque; generated alpha may quantize to 253");
    let transparent=0,opaque=0;for(let i=3;i<data.length;i+=4){if(data[i]<20)transparent++;if(data[i]>250)opaque++;}assert(transparent>40);assert(opaque>info.width*info.height*.65);
    results.push({file:spec.file,width:info.width,height:info.height,sha256:sha(fs.readFileSync(file)),transparent,opaque});
    if(spec.file!=="back.png"){
      const selected=await sharp(path.join(root,"assets/ranking",spec.file.replace(".png","-selected.png"))).ensureAlpha().raw().toBuffer();
      let unchanged=0;for(let y=Math.floor(info.height*.28);y<info.height*.72;y++)for(let x=Math.floor(info.width*.12);x<info.width*.88;x++){const p=(y*info.width+x)*4;assert(selected.subarray(p,p+4).equals(data.subarray(p,p+4)),"Selection must preserve sharp interior texture");unchanged++;}assert(unchanged>10000);
    }
  }
  assert(new Set(results.map(r=>r.sha256)).size===4,"Own crack arrangement for each plaque");
  const before=await sharp(path.join(out,"sources/background-before.webp")).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const after=await sharp(path.join(root,"assets/ranking/background.webp")).ensureAlpha().raw().toBuffer(),r=preparation.background.region;let different=0;
  for(let y=0;y<before.info.height;y++)for(let x=0;x<before.info.width;x++){const p=(y*before.info.width+x)*4,equal=before.data.subarray(p,p+4).equals(after.subarray(p,p+4));if(!equal){assert(x>=r.left&&x<r.right&&y>=r.top&&y<r.bottom,"Do not repaint panel frames or other scenery");different++;}}
  assert.equal(different,preparation.background.changedPixels);
  const html=fs.readFileSync(path.join(root,"index.html"),"utf8"),start=html.indexOf('<section id="personal-ranking"'),end=html.indexOf('<section id="character-loading"',start),section=html.slice(start,end),css=fs.readFileSync(path.join(root,"ranking.css"),"utf8");
  assert.equal([...section.matchAll(/<button\b/g)].length,4);assert(!/id="ranking-(?:export|import|import-file)"/.test(section));
  assert(!css.includes("assets/creation-selector-plaque.png"));assert(css.includes('assets/ranking/background.webp'));
  assert(css.includes('left:8.5%;top:25.7%;width:19.2%'));assert(css.includes('left:7.3%;top:91.3%;width:20.6%'));
  assert(css.includes('background:transparent'));assert(css.includes('hover::before'));assert(css.includes('::before { background-image:var(--ranking-selected)'));
  const report={passed:true,nativeBrowser:false,plaques:results,selectedInteriorExact:true,backgroundOnlyHeaderRegionChanged:true,changedPixels:different,importExportUIAbsent:true,fourVisibleControls:true,titleInsideLeftPanel:true,backBelowPanel:true,alphaAndOpaqueStoneChecked:true};
  fs.writeFileSync(path.join(out,"art-validation.json"),JSON.stringify(report,null,2)+"\n");console.log(JSON.stringify({passed:true,plaques:4,selectedInteriorExact:true,changedPixels:different,fourVisibleControls:true,nativeBrowser:false}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
