const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { setup } = require("./harness.cjs");

async function main() {
  const { run, loaded, raster } = await setup();
  // Expose the real private painter in this VM only. Gameplay's public API is unchanged.
  const source = fs.readFileSync(path.join(__dirname, "..", "gameplay-art.js"), "utf8");
  run(source.slice(source.indexOf("function createGameplayArt()"))
    .replace("function createGameplayArt()", "function createFloorProbe()")
    .replace("return { appearance,", "return { floorRepeat, terrainThemes, drawFloorMaterial, appearance,"));
  run(`globalThis.floorProbe=createFloorProbe();globalThis.savedFloorRandom=Math.random;
    Math.random=()=>{throw Error('Floor composition cannot consume gameplay RNG');};`);

  const measurements=[];
  let sharpPixels=0;
  for (const material of [0,1,2,3]) for (const variant of [0,1]) {
    const tile=run(`floorProbe.floorRepeat(floorProbe.terrainThemes[${material}],256,${variant})`).surface;
    const { width, height }=tile;
    const pixels=tile.getContext("2d").getImageData(0,0,width,height).data;
    let border=0,interior=0,samples=0;
    for(let y=0;y<height;y++)for(let channel=0;channel<3;channel++) {
      border+=Math.abs(pixels[y*width*4+channel]-pixels[(y*width+width-1)*4+channel]);
    }
    for(let x=0;x<width;x++)for(let channel=0;channel<3;channel++) {
      border+=Math.abs(pixels[x*4+channel]-pixels[((height-1)*width+x)*4+channel]);
    }
    for(let y=0;y<height-1;y+=2)for(let x=0;x<width-1;x+=2)for(let channel=0;channel<3;channel++) {
      const index=(y*width+x)*4+channel;
      interior+=Math.abs(pixels[index]-pixels[index+4])+Math.abs(pixels[index]-pixels[index+width*4]);
      samples+=2;
    }
    const ratio=(border/(3*(width+height)))/(interior/samples);
    assert(ratio<1.5,`Material ${material}/${variant}: repeated edges cannot form an artificial high-contrast grid (${ratio})`);
    for(let index=3;index<pixels.length;index+=4)assert.equal(pixels[index],255,"No transparent gaps at clipped joins");

    // Compare an unchanged interior against the original atlas, at identical scale.
    // A broad blur/crossfade would fail this check even if it hid the joins.
    const materialSource=["slate","limestone","earth","carved"][material];
    const image=loaded.get(`assets/gameplay-terrain-${materialSource}.png`);
    const reference=raster.createCanvas(1024,1024),brush=reference.getContext("2d");
    const size=image.width/2,inset=size*.008;
    brush.imageSmoothingEnabled=true;brush.imageSmoothingQuality="high";
    brush.drawImage(image,variant*size+inset,inset,size-inset*2,size-inset*2,0,0,1024,1024);
    const original=brush.getImageData(0,0,1024,1024).data;
    for(let y=400;y<640;y+=8)for(let x=400;x<640;x+=8) {
      const index=(y*width+x)*4,expected=(y*1024+x)*4;
      for(let channel=0;channel<4;channel++)assert.equal(pixels[index+channel],original[expected+channel],"Painted detail stays sharp and unchanged away from the join");
      sharpPixels++;
    }
    measurements.push({material:materialSource,variant,borderRatio:Number(ratio.toFixed(3))});
    tile.width=tile.height=reference.width=reference.height=1;
  }

  run(`globalThis.floorSurface=document.createElement('canvas');floorSurface.width=640;floorSurface.height=320;
    globalThis.floorInk=floorSurface.getContext('2d');`);
  const surface=run("floorSurface");
  function paint(material,seed) {
    run(`floorInk.resetTransform();floorInk.clearRect(0,0,640,320);floorInk.scale(2,2);
      floorProbe.drawFloorMaterial(floorInk,floorProbe.terrainThemes[${material}],20,10,16,floorProbe.terrainThemes[${material}],${seed});`);
    return Buffer.from(surface.getContext("2d").getImageData(0,0,640,320).data);
  }
  for(let material=0;material<7;material++) {
    const first=paint(material,19061);
    assert.deepEqual(paint(material,19061),first,"Same seed rebuilds the same painted floor");
    assert.notDeepEqual(paint(material,19061^512),first,"A new seed can use the other atlas variant");
  }
  run("Math.random=savedFloorRandom");
  console.log(JSON.stringify({result:"passed",measurements,sharpPixels,materials:7,
    cases:"Continuous repeat boundaries, fully opaque cuts, original sharp detail, seeded variants and deterministic composition without gameplay RNG",
    limitation:"Local Canvas; native browser verification unavailable"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
