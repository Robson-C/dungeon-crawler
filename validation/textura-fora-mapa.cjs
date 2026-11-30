const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const cp = require("node:child_process");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, loaded, raster } = await setup();
  const width=896,height=512;
  run(`globalThis.testSurface=document.createElement('canvas');testSurface.width=896;testSurface.height=512;
    globalThis.testInk=testSurface.getContext('2d');globalThis.testView={width:896,height:512};
    globalThis.textureFloor=generateFloor(19061,7);
    globalThis.textureTiles=new Uint8Array(columns*rows);
    for(let row=7;row<25;row++)for(let col=7;col<49;col++)textureTiles[row*columns+col]=1;
    for(let row=7;row<11;row++)for(let col=32;col<49;col++)textureTiles[row*columns+col]=0;
    textureFloor.tiles=textureTiles;textureFloor.stairs={left:160,right:192,top:320,bottom:352};
    globalThis.savedTextureRandom=Math.random;Math.random=()=>{throw Error('Painting cannot consume gameplay randomness');};`);
  const surface=run("testSurface"),ink=surface.getContext("2d");
  const pixels=()=>Buffer.from(ink.getImageData(0,0,width,height).data);
  function paint() {
    run("testInk.resetTransform();testInk.clearRect(0,0,896,512);gameplayArt.room(testInk,textureFloor,testView,0,0,0,columns,rows,tileSize)");
    return pixels();
  }
  const floorBefore=run("JSON.stringify(textureFloor)");
  const original=paint();
  assert.equal(run("JSON.stringify(textureFloor)"),floorBefore,"Painting leaves the layout and entities unchanged");
  assert.deepEqual(paint(),original,"Repeated frames do not animate the rock texture");
  run("globalThis.freshTextureArt=createGameplayArt();testInk.clearRect(0,0,896,512);freshTextureArt.room(testInk,textureFloor,testView,0,0,0,columns,rows,tileSize)");
  assert.deepEqual(pixels(),original,"A fresh cache rebuild yields exactly the same texture");
  const rockPath="assets/gameplay-terrain-carved.png",rock=loaded.get(rockPath);
  loaded.delete(rockPath);
  try {
    run("globalThis.lateTextureArt=createGameplayArt();testInk.clearRect(0,0,896,512);lateTextureArt.room(testInk,textureFloor,testView,0,0,0,columns,rows,tileSize)");
    const fallback=pixels();
    // The harness uses the image's surface to simulate an asynchronous load.
    // Capture the texture Image via its constructor, preserving the real renderer.
    run(`globalThis.savedTextureImage=Image;globalThis.delayedRock=null;
      Image=class extends savedTextureImage {set src(path){super.src=path;if(path==='${rockPath}')delayedRock=this;}};
      globalThis.delayedTextureArt=createGameplayArt();Image=savedTextureImage;
      testInk.clearRect(0,0,896,512);delayedTextureArt.room(testInk,textureFloor,testView,0,0,0,columns,rows,tileSize);`);
    const delayed=run("delayedRock");delayed.surface=rock;
    run("testInk.clearRect(0,0,896,512);delayedTextureArt.room(testInk,textureFloor,testView,0,0,0,columns,rows,tileSize)");
    assert.notDeepEqual(fallback,original,"Missing artwork has a distinct opaque fallback");
    assert.deepEqual(pixels(),original,"Late artwork load invalidates the cache on the same floor");
  } finally { loaded.set(rockPath,rock); }

  let opaqueOutside=0;
  const outsideColors=new Set();
  const tiles=run("textureTiles"),columns=56,tileSize=16;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++) {
    if(tiles[Math.floor(y/tileSize)*columns+Math.floor(x/tileSize)])continue;
    const index=(y*width+x)*4;
    assert.equal(original[index+3],255,"Every solid pixel remains opaque");
    opaqueOutside++;
    if(x%3===0&&y%3===0)outsideColors.add(original.subarray(index,index+3).join(","));
  }
  assert(outsideColors.size>500,"Painted rock has spatial detail beyond flat cell fills");
  // Change only the collision mask. Interior floor pixels should remain identical:
  // the outside layer must never cover the playable area or alter its texture.
  run("textureFloor={...textureFloor,tiles:new Uint8Array(columns*rows).fill(1)}");
  const allFloor=paint();
  let preservedFloorPixels=0;
  for(let y=240;y<272;y++)for(let x=336;x<400;x++) {
    const index=(y*width+x)*4;
    assert.equal(original.readUInt32LE(index),allFloor.readUInt32LE(index),"Outside painting cannot bleed onto the floor");
    preservedFloorPixels++;
  }
  run("textureFloor={...textureFloor,tiles:textureTiles,appearance:{...textureFloor.appearance,seed:1234567}}");
  assert.notDeepEqual(paint(),original,"A different visual seed changes rock without changing geometry");
  assert.deepEqual(run("textureFloor.tiles"),tiles);

  const board=raster.createCanvas(960,600),out=board.getContext("2d");
  out.fillStyle="#111918";out.fillRect(0,0,960,600);
  const themes=[[0,"Pedra"],[2,"Terra"],[3,"Vulcânico"],[4,"Gelo"]];
  const variations=[];
  for(const [index,[theme,label]] of themes.entries()) {
    run(`textureFloor={...textureFloor,appearance:{theme:${theme},seed:19061,regions:[{cx:28,cy:16,material:${theme}}]}}`);
    const result=paint();variations.push(result);
    const colors=new Set();
    for(let y=16;y<90;y+=2)for(let x=16;x<210;x+=2) {
      const offset=(y*width+x)*4;colors.add(result.subarray(offset,offset+3).join(","));
    }
    assert(colors.size>100,`${label}: external interior contains texture`);
    const x=index%2*480,y=Math.floor(index/2)*300;
    out.drawImage(surface.surface,240,40,400,230,x+12,y+36,456,262);
    out.fillStyle="#edd4a6";out.font="17px sans-serif";out.fillText(label,x+16,y+25);
  }
  for(let index=1;index<variations.length;index++)assert.notDeepEqual(variations[0],variations[index]);
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/textura-fora-mapa-20261128"],{encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  const preview=path.resolve(evidence,"materiais.png");fs.writeFileSync(preview,board.toBuffer("image/png"));
  run("Math.random=savedTextureRandom");
  console.log(JSON.stringify({result:"passed",outsideColors:outsideColors.size,opaqueOutside,preservedFloorPixels,
    materials:themes.length,preview,
    cases:"Continuous rock detail, full opacity, no bleeding onto floor, deterministic fresh cache, delayed artwork, visual seeds, unchanged geometry and no gameplay RNG",
    limitation:"Preview rendered by the game in local Canvas; no native browser verification"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
