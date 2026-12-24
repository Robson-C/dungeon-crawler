"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),read=f=>fs.readFileSync(path.join(root,f),"utf8");
const {measure}=require("../.agents/skills/chaos-crawl-revisao-sprites/scripts/materiais.cjs");
const {probe}=require("../.agents/skills/chaos-crawl-revisao-sprites/scripts/sombra.cjs");
const areas=require("../assets/characters/lateral-run-eight/materials-adventurer.json");
const baseline=require("../docs/arte/revisao-sprites/lateral-04/baseline.json");
const manifest=require("../assets/characters/runtime-50/manifest.json");
const art=read("gameplay-art.js");
const draw=vm.runInNewContext(art.match(/function drawGroundShadow[^]*?\n}/)[0]+";drawGroundShadow");
assert(baseline.shadow.cut);
for(const sign of [1,-1])for(const alpha of [1,.7,.35]){
  const m=probe(draw,sign,alpha);
  assert(m.restored&&!m.cut&&Math.abs(m.center-154*alpha)<3);
}
assert(art.includes("drawGroundShadow(context,x,y);"));
// Exercise the live enemy dispatch with the bodies omitted to isolate the shadow.
const enemyVM=vm.createContext({Image:class {complete=true;naturalWidth=1536;},
  setCharacterImageSource(){},drawCharacterImage(){},Path2D:class{rect(){}}});
vm.runInContext(read("items.js"),enemyVM);
for(const [,file] of read("index.html").matchAll(/src="([^"]+-art-data\.js|active-enemy-art\.js)"/g))
  vm.runInContext(read(file),enemyVM);
const {enemy,types}=vm.runInContext(art+"\n;({enemy:createGameplayArt().enemy,types:Object.keys(enemyArtData)})",enemyVM);
assert.equal(types.length,24);
for(const type of types)for(const direction of [0,Math.PI]){
  const result=probe((ctx,x,y)=>{
    ctx.clip=()=>{};
    assert(enemy(ctx,{type,x,y,direction,moving:true,stride:4,state:"chase",health:1},100));
  });
  assert.deepEqual(result,probe(draw),type);
}
console.log("24 inimigos nos dois sentidos, sombra isolada OK");
for(const [key,files] of Object.entries(manifest.characters)){
  if(key==="human-adventurer")continue;
  const src=read(path.dirname(files.main)+"/renderer.js");
  assert.equal(src.match(/drawGroundShadow\(context,x,y\);/g)?.length,1,key);
  assert(!src.includes("fillRect(x-9,y-3,18,6)"));
}
async function pixels(input){
  const {data,info}=await sharp(input).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  return {data,width:info.width};
}
async function check(){
  const base=await require("../tools/pack-explorer-lateral.cjs")({original:true});
  // A calibração de cores de 03 para 04 preservava alfa. A 09 tem desenhos novos.
  const ref="docs/arte/revisao-sprites/aventureiro-lateral-05/base/";
  for(const [kind,file,original] of [["full",ref+"original.webp",base.packed],["game",ref+"original-50.webp",base.half]]){
    const a=await pixels(original),b=await pixels(path.join(root,file));
    assert.equal(a.data.length,b.data.length);
    for(let j=3;j<a.data.length;j+=4)assert.equal(a.data[j],b.data[j]);
    const before=measure(a,areas),after=measure(b,areas);
    for(const key of Object.keys(areas)){
      const first=before[key],last=after[key];
      assert(first.review&&baseline[kind][key].review&&!last.review,key);
      assert(last.light<first.light&&last.chroma<first.chroma,key);
      assert(last.samples.every((s,i)=>Math.abs(s.contrast-first.samples[i].contrast)<3),key);
      console.log(kind,key,first.light,last.light,first.chroma,last.chroma);
    }
  }
  console.log("Alpha, contraste, materiais e sombra OK",probe(draw));
}
check().catch(e=>{console.error(e);process.exitCode=1});
