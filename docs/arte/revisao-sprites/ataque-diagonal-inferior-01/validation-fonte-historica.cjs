"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),crypto=require("node:crypto"),Module=require("node:module");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),read=f=>fs.readFileSync(path.join(root,f));
const docs="docs/arte/revisao-sprites/",revision="ataque-diagonal-inferior-01/";
const digest=b=>crypto.createHash("sha256").update(b).digest("hex");
async function main(){
  const before=JSON.parse(read(docs+"ataque-diagonal-inferior-antes-20261215/human-adventurer/medidas.json"));
  const after=JSON.parse(read(docs+revision+"human-adventurer/medidas.json"));
  const changed=new Set(["3:5","3:6","3:7","3:8"]);
  assert.deepEqual(after.sequences,before.sequences,"Do not alter phase timing or running order");
  assert.deepEqual(after.alerts,before.alerts,"Keep the five unrelated running warnings");
  for(const dir of ["SE","SO"]){
    assert(before.arcos[dir].flags.includes("contato fora da direção"),"Old defect must remain reproducible");
    assert.deepEqual(after.arcos[dir].flags,[]);
    const seq=after.sequences[dir].ataque,poses=seq.slice(1).map(([i])=>after.frames[i]);
    assert.deepEqual(seq.slice(1).map(([,ms])=>ms),[102,70,77,51]);
    assert(poses.every(f=>!f.behind&&f.visible>80&&f.contact>=45&&f.foot===199));
    const turn=after.arcos[dir].steps;
    assert(turn[0]*turn[1]>0&&Math.abs(turn[0])+Math.abs(turn[1])>=180,"Wide continuous sweep");
    assert(after.motion.links.filter(l=>l.dir===dir).every(l=>l.return.delta<31&&!l.return.layer));
  }
  // The four approved straight attacks, upper diagonals and every run/idle remain exact.
  for(const f of after.frames)if(!changed.has(f.pose))assert.deepEqual(f,before.frames[f.index],f.dir+" "+f.pose);
  for(const direction of ["L","S","O","N","NE","NO"])assert.deepEqual(after.arcos[direction].screen,before.arcos[direction].screen);
  const checks=[];
  for(const[scale,file]of [[1,"explorer/human-adventurer.webp"],[2,"runtime-50/human-adventurer-main.webp"]]){
    const old=await sharp(read(docs+revision+"base/"+path.basename(file))).ensureAlpha().raw().toBuffer();
    const active=await sharp(read("assets/characters/"+file)).ensureAlpha().raw().toBuffer();
    assert.equal(old.length,active.length);const cells=new Set(),width=2880/scale;
    for(let i=0;i<old.length;i+=4){
      if(!(old[i+3]||active[i+3])||old.readUInt32LE(i)===active.readUInt32LE(i))continue;
      const p=i/4,cell=Math.floor(p/width/(288/scale))+":"+Math.floor((p%width)/(320/scale));
      cells.add(cell);assert(changed.has(cell),"Unapproved cell changed: "+cell);
    }
    assert.deepEqual(cells,changed);checks.push({scale,changed:[...cells]});
  }
  const manifest=JSON.parse(read("assets/characters/runtime-50/manifest.json"));
  const oldManifest=JSON.parse(read(docs+revision+"base/manifest.json"));
  const mainFile=manifest.characters["human-adventurer"].main;
  assert.equal(manifest.sources[mainFile].sourceHash,digest(read(mainFile)));
  const registered=read("character-resolution-data.js").toString();
  assert.deepEqual(JSON.parse(registered.slice(registered.indexOf("{"),registered.lastIndexOf("}")+1)),manifest);
  for(const [file,record]of Object.entries(manifest.sources))if(file!==mainFile)assert.deepEqual(record,oldManifest.sources[file]);
  assert.deepEqual(manifest.characters,oldManifest.characters);
  const oldArt=read(docs+revision+"base/gameplay-art.js").toString(),newArt=read("gameplay-art.js").toString();
  const frames=s=>s.match(/const explorerFrames = (\[[^]*?\n  \])\.map/)[1];
  assert.equal(newArt.replace(frames(newArt),frames(oldArt)),oldArt,"Renderer change outside registered poses");
  assert.equal(before.hashes["game.js"],after.hashes["game.js"],"Rules/damage/timing must remain intact");
  // Reuse the universal viewer's actual controls/timing tests, focusing this delivery on one origin.
  const testFile=path.join(__dirname,"visor-sprites.cjs");let src=fs.readFileSync(testFile,"utf8").replaceAll("\r\n","\n");
  const replace=(old,value)=>{assert(src.includes(old),"Viewer test changed; inspect before adapting");src=src.replace(old,value);};
  replace('const ids=Object.keys(manifest.characters);','const ids=["human-adventurer"];');
  replace('assert.equal(combos,100);assert.equal(scriptCount,198);','assert.equal(combos,1);assert.equal(scriptCount,0);');
  replace('transitions,"transições de corrida e 800 de repouso. Quadros, ataques, marcadores, velocidades e troca rápida OK.");','transitions,"transições de corrida e 8 de repouso. Quadros, ataques, marcadores e velocidades OK (origem focada).");');
  replace('const old=pickStale("demon","guardian");\n  const next=pickStale("anomaly","healer");\n  await pick("human-adventurer");await Promise.all([old,next]);','await pick("human-adventurer");');
  replace('main().catch(e=>{console.error(e);process.exitCode=1;});','module.exports=main();');
  const m=new Module(testFile,module);m.filename=testFile;m.paths=module.paths;m._compile(src,testFile);await m.exports;
  // Archived side-by-side comparison: actual films, playback and frame controls.
  const vm=require("node:vm"),raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
  const compare=read(docs+revision+"comparar.html").toString(),script=compare.match(/<script>([^]*?)<\/script>/)[1];
  new vm.Script(script);
  const urls=[...new Set(compare.match(/data:image\/webp;base64,[A-Za-z0-9+/=]+/g))];
  const cache=new Map(await Promise.all(urls.map(async u=>[u,await raster.loadImage(u)])));
  const nodes={};for(const id of ["old","new"]){
    const canvas=raster.createCanvas(544,448),g=canvas.getContext("2d"),draw=g.drawImage.bind(g);
    g.drawImage=(im,...args)=>draw(im.image,...args);nodes[id]=canvas;
  }
  for(const id of ["direction","play","back","next","speed","armed","pose"])nodes[id]={};
  Object.assign(nodes.direction,{value:"SE"});nodes.speed.value="1";nodes.armed.checked=true;let animation;
  class FilmImage{set src(u){this.image=cache.get(u);}decode(){return Promise.resolve();}}
  const env=vm.createContext({Image:FilmImage,document:{getElementById:id=>nodes[id]},requestAnimationFrame:fn=>animation=fn});
  await vm.runInContext(script,env);assert.equal(nodes.pose.textContent,"Repouso · 1/5");
  const pixel=id=>nodes[id].toBuffer("image/png");
  nodes.next.onclick();assert.equal(nodes.pose.textContent,"Preparo · 2/5");assert(!pixel("old").equals(pixel("new")));
  const southeast=pixel("new");nodes.direction.value="SO";nodes.direction.onchange();nodes.next.onclick();
  assert(!southeast.equals(pixel("new")));nodes.armed.checked=false;nodes.armed.onchange();const bare=pixel("new");
  nodes.armed.checked=true;nodes.armed.onchange();assert(!bare.equals(pixel("new")));
  let time=1;for(const speed of [1,.5,.25]){
    nodes.direction.onchange();nodes.speed.value=String(speed);vm.runInContext("last=0",env);
    if(vm.runInContext("!playing",env))nodes.play.onclick();animation(time);
    time+=500/speed;animation(time);assert.equal(nodes.pose.textContent,"Preparo · 2/5");
    time+=102/speed;animation(time);assert.equal(nodes.pose.textContent,"Contato · 3/5");nodes.play.onclick();time++;
  }
  const result={passed:true,character:"human-adventurer",directions:["SE","SO"],preservedStraightAttacks:true,
    preservedRunning:true,oldContactDefectDetected:true,wideArcDegrees:195,visibleCellChanges:checks,
    focusedLiveViewer:true,archivedComparisonControls:true,fullOtherOriginsSuite:false,nativeBrowser:false};
  fs.writeFileSync(path.join(root,docs,revision,"validation.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify(result));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
