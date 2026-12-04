"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,"..");
const ids=["slime-blue","ghost","golem-clay","mushroom",
  "skeleton-skull","skeleton-worn-armor","skeleton-full-armor",
  "slime","slime-fire","slime-ice","slime-lightning","scorpion","ghost-sword","ghost-knight",
  "golem-rock","golem-magma","golem-iron","gargoyle","carnivorous-plant","ent"];

async function main(){
  const illustrations=JSON.parse(fs.readFileSync(path.join(root,"assets/catalog/portrait-illustrations.json"),"utf8"));
  const provenance=JSON.parse(fs.readFileSync(path.join(root,"assets/catalog/pool-enemies-sources.json"),"utf8"));
  assert.deepEqual(illustrations.map(entry=>entry.id),ids);
  const results=[];
  for(const id of ids){
    const entry=illustrations.find(row=>row.id===id),crop=entry.crop;
    const source=fs.readFileSync(path.join(root,entry.source));
    assert.equal(crypto.createHash("sha256").update(source).digest("hex"),entry.sourceSha256);
    const approvedDirectory=["carnivorous-plant","ent"].includes(id)?"assets/catalog/natural-illustrations-20261203":
      ["golem-rock","golem-magma","golem-iron","gargoyle"].includes(id)?"assets/catalog/construct-illustrations-20261203":
      ["ghost-sword","ghost-knight"].includes(id)?"assets/catalog/ghost-illustrations-20261203":id==="scorpion"?"previews/catalog-monsters-20261203":id.startsWith("skeleton-")?"previews/catalog-undead-20261203":
      ["slime","slime-fire","slime-ice","slime-lightning"].includes(id)?"previews/catalog-slimes-20261203":"previews/catalog-portraits-20261202";
    assert.equal(path.dirname(entry.reference).replaceAll("\\","/"),approvedDirectory);
    assert(source.equals(fs.readFileSync(path.join(root,approvedDirectory,id+".png"))),"Exactly the approved illustration");
    assert(crop.width>=700&&crop.height>=600,"A detailed illustration, not a tiny atlas cell");
    assert.equal(provenance.find(row=>row.id===id).pipeline,"approved-catalog-illustration");
    // Independent reference: copy approved artwork RGBA row-by-row, without extract.
    const decoded=await sharp(source).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    const cell=Buffer.alloc(crop.width*crop.height*4);
    for(let row=0;row<crop.height;row++){
      const offset=((crop.top+row)*decoded.info.width+crop.left)*4;
      decoded.data.copy(cell,row*crop.width*4,offset,offset+crop.width*4);
    }
    const expected=await sharp(cell,{raw:{width:crop.width,height:crop.height,channels:4}})
      .resize({width:entry.maxWidth,height:entry.maxHeight,fit:"inside",withoutEnlargement:true}).webp({quality:entry.quality}).toBuffer();
    const actual=fs.readFileSync(path.join(root,`assets/catalog/enemy-${id}.webp`));
    const image=await sharp(actual).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    assert(image.info.width<=crop.width&&image.info.height<=crop.height,"Never upscale the approved artwork");
    let left=image.info.width,top=image.info.height,right=-1,bottom=-1;
    for(let y=0;y<image.info.height;y++)for(let x=0;x<image.info.width;x++)
      if(image.data[(y*image.info.width+x)*4+3]>20){
        left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);
      }
    const visible={left,top,right,bottom,width:right-left+1,height:bottom-top+1};
    // Same contain box shared with the working skeleton/rat: no per-family CSS offsets.
    const scale=Math.min(70/image.info.width,72/image.info.height);
    const dx=(70-image.info.width*scale)/2,dy=(72-image.info.height*scale)/2;
    const centerError={x:Math.abs(dx+(left+right+1)*scale/2-35),y:Math.abs(dy+(top+bottom+1)*scale/2-36)};
    results.push({id,width:image.info.width,height:image.info.height,exactApprovedMatch:actual.equals(expected),
      visible,centerError,visibleExtent:Math.max(visible.width*scale,visible.height*scale)});
  }
  console.log(JSON.stringify({results,limitation:"Exact approved-artwork and local contain geometry; not a native browser layout check"},null,2));
  for(const result of results){
    assert(result.exactApprovedMatch,`${result.id}: portrait must use the approved high-resolution artwork`);
    assert(result.visibleExtent>=68,`${result.id}: visible figure must fill the icon box on one axis`);
    assert(result.centerError.x<1.5&&result.centerError.y<1.5,`${result.id}: visible figure must be centered`);
  }
  console.log(JSON.stringify({result:"passed",portraits:results.length,reference:"Independent row-by-row approved-artwork RGBA copy"}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
