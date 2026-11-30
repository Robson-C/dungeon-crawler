const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const cp = require("node:child_process");
const sharp = require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const { setup } = require("./harness.cjs");

async function main() {
  const { run, calls, elements, loaded, raster } = await setup();
  run(`floor=generateFloor(19061,1);floor.tiles.fill(1);
    floor.tiles[8*columns+6]=0;floor.tiles[8*columns+13]=0;
    floor.appearance={theme:0,seed:19061};floor.stairs={left:800,right:832,top:400,bottom:432};
    globalThis.torchFloorBefore=JSON.stringify(floor);
    globalThis.savedTorchRandom=Math.random;
    Math.random=()=>{throw Error('Torch animation cannot consume gameplay RNG');};`);
  const room=elements.get("room"),ink=room.getContext("2d");
  const torchPath="assets/gameplay-wall-torch.png";
  const frame=raster.createCanvas(640,240),paint=frame.getContext("2d");
  function render(time,art="gameplayArt") {
    calls.length=0;
    run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.setTransform(4,0,0,4,-80*4,-116*4);
      ${art}.room(ctx,floor,{width:160,height:60},80,116,${time},columns,rows,tileSize)`);
    paint.clearRect(0,0,640,240);
    paint.drawImage(room.surface,0,0,640,240,0,0,640,240);
    return { pixels:Buffer.from(paint.getImageData(0,0,640,240).data),
      torchCalls:calls.filter(call=>call.src===torchPath),
      propCalls:calls.filter(call=>call.src==="assets/gameplay-props.png") };
  }
  const first=render(0),next=render(137);
  assert.equal(first.torchCalls.length,26,"Two torches draw twelve flame strips and one fixed support each");
  assert.notDeepEqual(first.pixels,next.pixels,"Visible flames and light change with time");
  const supports=sample=>sample.torchCalls.filter(call=>call.args[1]===448);
  assert.equal(supports(first).length,2);
  const fixedSupports=JSON.stringify(supports(first));
  const rootY=supports(first).map(call=>call.args[5]);
  const deltas=[];
  for(let torch=0;torch<2;torch++) {
    const initial=first.torchCalls.slice(torch*13,torch*13+12);
    const changed=next.torchCalls.slice(torch*13,torch*13+12);
    assert.notDeepEqual(changed,initial,"Fire changes independently of its metal support");
    const tipMovement=changed[0].args[4]-initial[0].args[4];
    const rootMovement=changed[11].args[4]-initial[11].args[4];
    assert(Math.abs(tipMovement)>Math.abs(rootMovement)+.01,"The tip sways more than the root");
    deltas.push([tipMovement,changed[0].args[5]-initial[0].args[5]]);
    for(const time of [0,61,137,300,600,1100,2000,10000]) {
      const sample=render(time);
      const lastStrip=sample.torchCalls[torch*13+11];
      assert(Math.abs(lastStrip.args[5]+lastStrip.args[7]-rootY[torch])<1e-10,"Flame remains attached to the bowl");
      assert.equal(JSON.stringify(supports(sample)),fixedSupports,"Metal position, crop and transform are unchanged");
    }
  }
  assert.notDeepEqual(deltas[0],deltas[1],"Different wall positions use different fire phases");
  // Sample the light away from the flame and metal to verify brightness itself.
  const glowIndex=(116*640+168)*4;
  assert.notDeepEqual(first.pixels.subarray(glowIndex,glowIndex+3),next.pixels.subarray(glowIndex,glowIndex+3),
    "Torch light flickers on the surrounding ground");
  render(900);render(27);render(1600);
  assert.deepEqual(render(137).pixels,next.pixels,"Animation depends on time, not accumulated frames");
  assert.equal(run("JSON.stringify(floor)"),run("torchFloorBefore"));
  assert.deepEqual([...run("ctx.getTransform()").toFloat64Array()],
    [4,0,0,0,0,4,0,0,0,0,1,0,-320,-464,0,1],"Drawing leaves the camera transform intact");

  // Keep animated fallbacks when the principal sprite has not arrived yet.
  const mainImage=loaded.get(torchPath);
  loaded.delete(torchPath);
  try {
    run("globalThis.fallbackTorchArt=createGameplayArt()");
    const a=render(0,"fallbackTorchArt"),b=render(137,"fallbackTorchArt");
    assert.equal(a.torchCalls.length,0);
    assert.equal(a.propCalls.length,26);
    assert.notDeepEqual(a.pixels,b.pixels,"Atlas fallback also animates");
    const source=run("gameplayPropFrames[2]");
    const supportY=source.y+Math.round(source.h*448/1448);
    assert.deepEqual(a.propCalls.filter(call=>call.args[1]===supportY),
      b.propCalls.filter(call=>call.args[1]===supportY));
    const props=loaded.get("assets/gameplay-props.png");
    loaded.delete("assets/gameplay-props.png");
    try {
      run("globalThis.simpleTorchArt=createGameplayArt()");
      assert.notDeepEqual(render(0,"simpleTorchArt").pixels,render(137,"simpleTorchArt").pixels,
        "The geometric fallback retains its simple flicker");
    } finally { loaded.set("assets/gameplay-props.png",props); }
  } finally { loaded.set(torchPath,mainImage); }

  const raw=[],phases=raster.createCanvas(900,240),phaseInk=phases.getContext("2d");
  const samples=[0,180,360,600,900,1380];
  phaseInk.fillStyle="#111918";phaseInk.fillRect(0,0,900,240);
  for(let index=0;index<30;index++) {
    const time=index*60,result=render(time);raw.push(result.pixels);
    if(samples.includes(time)) {
      const x=samples.indexOf(time)*150;
      phaseInk.drawImage(frame,68,24,64,104,x+15,30,120,195);
      phaseInk.fillStyle="#edd4a6";phaseInk.font="14px sans-serif";phaseInk.fillText(time+" ms",x+15,20);
    }
  }
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/animacao-tochas-20261128"],{encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  const preview=path.resolve(evidence,"tochas-animadas.gif");
  await sharp(Buffer.concat(raw),{raw:{width:640,height:240*30,channels:4,pageHeight:240}})
    .gif({delay:Array(30).fill(60),loop:0,effort:2}).toFile(preview);
  const metadata=await sharp(preview,{animated:true}).metadata();
  assert(metadata.pages>1&&metadata.pages<=30);
  assert.equal(metadata.delay.reduce((sum,delay)=>sum+delay,0),1800);
  const sheet=path.resolve(evidence,"fases.png");fs.writeFileSync(sheet,phases.toBuffer("image/png"));
  run("Math.random=savedTorchRandom");
  console.log(JSON.stringify({result:"passed",torches:2,samples:samples.length,durationMs:1800,preview,sheet,
    cases:"Fixed metal crop/position, pinned fire root, tip deformation, independent phases, ground light, time determinism, camera/map/RNG preservation and two fallbacks",
    limitation:"Local Canvas preview; native browser playback unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
