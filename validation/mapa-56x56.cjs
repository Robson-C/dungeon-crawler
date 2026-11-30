const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,elements,raster,inventory,clickWorld}=await setup();inventory.close();
  assert.equal(run("world.width"),896);assert.equal(run("world.height"),896);
  assert.equal(run("tileSize"),16);assert.equal(run("columns*rows"),3136);
  assert.equal(run("view.width"),448/1.5);assert.equal(run("view.height"),256/1.5);
  assert.equal(elements.get("room").width,1792);assert.equal(elements.get("room").height,1024);

  // Compare visible decorative pixels with a full-map reference; expose private
  // painters only in this VM fixture, without adding an API to production.
  const artSource=fs.readFileSync(path.join(__dirname,"..","gameplay-art.js"),"utf8");
  const factory=artSource.slice(artSource.indexOf("function createGameplayArt()"))
    .replace("return { appearance,","return { details: drawSurfaceDetails, appearance,");
  const detailStart=factory.indexOf("function drawSurfaceDetails("),detailEnd=factory.indexOf("function drawWallCaps(",detailStart);
  const fullDetail=factory.slice(detailStart,detailEnd)
    .replace(/const firstRow = [^;]+;/,"const firstRow = 0;")
    .replace(/const lastRow = [^;]+;/,"const lastRow = rows - 1;")
    .replace(/const firstCol = [^;]+;/,"const firstCol = 0;")
    .replace(/const lastCol = [^;]+;/,"const lastCol = columns;");
  const fullFactory=factory.slice(0,detailStart)+fullDetail+factory.slice(detailEnd);
  run(`globalThis.croppedDetails=(${factory})().details;globalThis.allDetails=(${fullFactory})().details;
    globalThis.croppedSurface=document.createElement('canvas');globalThis.fullDetailSurface=document.createElement('canvas');
    croppedSurface.width=fullDetailSurface.width=600;croppedSurface.height=fullDetailSurface.height=344;`);
  let detailComparisons=0;
  for(const [left,top]of [[0,0],[112.3,167.7],[597.333,725.333],[400,520]]){
    for(const [painter,surface]of [["croppedDetails","croppedSurface"],["allDetails","fullDetailSurface"]])run(`
      {const ink=${surface}.getContext('2d');ink.resetTransform();ink.clearRect(0,0,600,344);ink.fillStyle='#28312e';ink.fillRect(0,0,600,344);
      ink.setTransform(2,0,0,2,-${left}*2,-${top}*2);${painter}(ink,floor,columns,rows,tileSize,floor.appearance.seed,${left},${top},{width:300,height:172});}`);
    assert.deepEqual(run("croppedSurface.surface.toBuffer('image/png')"),run("fullDetailSurface.surface.toBuffer('image/png')"),"Clipping detail work must preserve every visible pixel");
    detailComparisons++;
  }

  // Walk and follow the camera in rows that did not exist in the old world.
  run(`floor.tiles.fill(0);for(let y=1;y<rows-1;y++)for(let x=1;x<columns-1;x++)floor.tiles[y*columns+x]=1;
    floor.enemies=[];floor.drops=[];clearPlayerOrder();clearSwings();
    Object.assign(player,{x:600,y:760});updateCamera();`);
  clickWorld(696,808);assert.equal(run("playerOrder?.type"),"move");let steps=0;
  while(run("playerOrder")&&steps<100){
    run("gameTime+=25;updatePlayerOrder(gameTime,.025);updateCamera()");
    assert(run("canStand(player.x,player.y)"));steps++;
  }
  assert(!run("playerOrder"));assert(Math.hypot(run("player.x")-696,run("player.y")-808)<.35);
  for(const [x,y]of [[8,8],[888,888],[448,448]]){
    run(`Object.assign(player,{x:${x},y:${y}});updateCamera()`);
    const camera=run("camera"),view=run("view");
    assert(camera.left>=0&&camera.top>=0&&camera.left+view.width<=896&&camera.top+view.height<=896);
  }
  assert(!run("clearFloor(896,800,radius)"));assert(!run("clearFloor(800,896,radius)"));
  const beforeDepth=run("depth");
  run("floor.stairs={left:780,right:812,top:780,bottom:812};Object.assign(player,{x:796,y:796});updateSimulation(gameTime,0)");
  assert.equal(run("depth"),beforeDepth+1);assert.equal(run("floor.tiles.length"),3136);

  // Real terrain renderer: square full-floor images and lower camera viewports.
  const board=raster.createCanvas(1024,1088),ink=board.getContext("2d");
  ink.fillStyle="#111b1d";ink.fillRect(0,0,board.width,board.height);
  run("globalThis.squareSurface=document.createElement('canvas');squareSurface.width=896;squareSurface.height=896;globalThis.squareInk=squareSurface.getContext('2d')");
  const surface=run("squareSurface"),brush=surface.getContext("2d");const renderMs=[];let opaquePixels=0;
  for(const [index,seed]of [3,17,19061,83417].entries()){
    run(`floor=generateFloor(${seed},7);depth=7;runSeed=${seed};Object.assign(player,floor.spawn);`);
    const before=run("JSON.stringify(floor)");const start=performance.now();
    assert(run("gameplayArt.room(squareInk,floor,{width:896,height:896},0,0,0,columns,rows,tileSize)"));
    renderMs.push(Math.round(performance.now()-start));assert.equal(run("JSON.stringify(floor)"),before);
    const pixels=brush.getImageData(0,512,896,384).data,colors=new Set();
    for(let i=0;i<pixels.length;i+=4){assert.equal(pixels[i+3],255,"New rows contain opaque terrain/outside texture");opaquePixels++;if(i%64===0)colors.add(pixels.subarray(i,i+3).join(","));}
    assert(colors.size>200,"Lower map keeps the detailed texture renderer");
    const x=index%2*512,y=Math.floor(index/2)*544;
    ink.drawImage(surface.surface,x,y+32,512,512);ink.fillStyle="#e6d3aa";ink.font="16px sans-serif";ink.fillText(`56 × 56 · seed ${seed} · ${run('floor.layoutStyle')}`,x+10,y+22);
    run("drawMinimap()");ink.drawImage(elements.get("minimap-canvas").surface,x+348,y+424,160,91);
  }
  run(`globalThis.lowerTile=[...floor.tiles.keys()].findLast(id=>id>=columns*40&&floor.tiles[id]&&clearFloor(tileCenter(id).x,tileCenter(id).y,radius));
    Object.assign(player,tileCenter(lowerTile));floor.enemies=[];clearPlayerOrder();updateCamera();previous=null;frame(0)`);
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/mapa-56x56-20261129"],{encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});fs.writeFileSync(path.join(evidence,"andares.png"),board.toBuffer("image/png"));
  fs.writeFileSync(path.join(evidence,"parte-inferior.png"),elements.get("room").surface.toBuffer("image/png"));
  console.log(JSON.stringify({result:"passed",cells:3136,detailComparisons,steps,opaquePixels,firstLocalRenderMs:renderMs,evidence,
    cases:"Unchanged zoom/block/canvas sizes, mouse movement below old bounds, camera limits, bottom descent, four actual full-terrain renders and opaque detailed new rows",
    limitation:"Local Canvas/DOM and CPU timings, not native browser appearance or frame rate"},null,2));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
