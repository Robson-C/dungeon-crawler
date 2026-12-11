"use strict";
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const {setup}=require('./harness.cjs');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),dir='assets/characters/goblin-explorer',out=path.join(root,'previews/races/goblin-explorer');
const digest=data=>crypto.createHash('sha256').update(data).digest('hex');
async function main(){
  const missing=['goblin-adventurer.webp','adventurer.webp',...Array.from({length:8},(_,i)=>'sources/adventurer-'+i+'.png')].filter(file=>!fs.existsSync(path.join(root,dir,file)));
  assert.equal(missing.length,0,'Incomplete generation; do not report final validation: '+missing.join(', '));
  const {run,elements,raster,loaded,calls,races,classes,inventory,bag,weaponSlot,drag,clickWorld}=await setup();
  assert.equal(run('typeof createGoblinExplorerArt'),'function','Real page loads the Goblin art module');
  run('const adventurerArt=createGoblinExplorerArt(gameplayArt)');
  const ctx=elements.get('room').getContext('2d');
  const asset=dir+'/goblin-adventurer.webp',lateralAsset=dir+'/adventurer.webp';
  const sheets=new Map();
  for(const [file,width,height]of [[asset,2880,1440],[lateralAsset,2560,288]]){
    const meta=await sharp(path.join(root,file)).metadata();assert.equal(meta.width,width);assert.equal(meta.height,height);assert(meta.hasAlpha);
    sheets.set(file,{data:await sharp(path.join(root,file)).ensureAlpha().raw().toBuffer(),width,height});
  }
  const unique=new Set();
  for(let i=0;i<8;i++)unique.add(digest(await sharp(path.join(root,lateralAsset)).extract({left:i*320,top:0,width:320,height:288}).raw().toBuffer()));
  assert.equal(unique.size,8,'Eight independently painted lateral frames');
  const weapons=run('itemCatalog.filter(item=>item.category==="weapon")');assert.equal(weapons.length,25);
  const states=[{moving:false,stride:0,blade:null},...[0,9,18,27].map(stride=>({moving:true,stride,blade:null})),
    ...[.1,.5,.9].map(sweep=>({moving:false,stride:0,blade:{phase:.5,sweep}})),{moving:false,stride:0,blade:{phase:.9,sweep:1}}];
  const failures=[];let poses=0,movingAttacks=0,grips=0,lateralPoses=0,lateralGrips=0,unarmedPoses=0;
  function checkGrip(body,weapon,label){
    const [sx,sy,sw,sh,dx,dy,dw,dh]=body.args;
    const hx=sx+((weapon.matrix[4]-body.matrix[4])/body.matrix[0]-dx)/dw*sw;
    const hy=sy+((weapon.matrix[5]-body.matrix[5])/body.matrix[3]-dy)/dh*sh;
    const sheet=sheets.get(body.src),x=Math.round(hx),y=Math.round(hy);
    const alpha=x>=0&&y>=0&&x<sheet.width&&y<sheet.height?sheet.data[(y*sheet.width+x)*4+3]:0;
    if(alpha<96)failures.push({label,hand:[hx-sx,hy-sy],alpha});
  }
  function draw(dir,s,item){
    calls.length=0;
    assert(run(`gameplayArt.character(ctx,30,36,'goblin','adventurer',${dir*Math.PI/4},${s.moving},${s.stride},false,${JSON.stringify(s.blade)},${JSON.stringify(item)})`));
    const file=[0,4].includes(dir)&&s.moving&&!s.blade?lateralAsset:asset;
    const body=calls.find(c=>c.src===file&&c.args[2]===320);assert(body);assert.equal(body.args[3],288);
    assert.equal(body.matrix[0],[3,4,5].includes(dir)?-1:1);
    assert.equal(ctx.getTransform().a,1,'Transform restored');
    const weapon=item?calls.find(c=>c.src===item.weaponSprite):null;
    if(item){assert(weapon);assert.equal(calls.filter(c=>c.src===item.weaponSprite).length,1);}
    else assert(!calls.some(c=>c.src.includes('assets/items/')));
    return {body,weapon};
  }
  for(const [wi,item]of weapons.entries())for(let dir=0;dir<8;dir++)for(const s of states){
    const {body,weapon}=draw(dir,s,item);if(wi===0){checkGrip(body,weapon,{dir,state:s});grips++;}poses++;
    if(s.blade&&s.blade.phase<.83){const pose=body.args.slice(0,2),moving=draw(dir,{...s,moving:true,stride:9},item);assert.deepEqual(moving.body.args.slice(0,2),pose);movingAttacks++;}
  }
  for(let frame=0;frame<8;frame++)for(const dir of [0,4])for(const [wi,item]of weapons.entries()){
    const {body,weapon}=draw(dir,{moving:true,stride:frame*4.5,blade:null},item);assert.equal(body.args[0],frame*320);
    if(wi===0){checkGrip(body,weapon,{frame,dir});lateralGrips++;}lateralPoses++;
  }
  for(let dir=0;dir<8;dir++)for(const s of states){draw(dir,s,null);unarmedPoses++;}
  assert.equal(failures.length,0,JSON.stringify(failures));
  assert.equal(run("adventurerArt.character(ctx,0,0,'human','adventurer',0,false,0,false,null,null)"),false,'Other race outside module scope');
  assert.equal(run("adventurerArt.character(ctx,0,0,'goblin','guardian',0,false,0,false,null,null)"),false,'Other class outside module scope');
  run('ctx.save();adventurerArt.draw(ctx,0,0,0,false,0,true,null,null);ctx.restore()');assert.equal(ctx.globalAlpha,1);
  const preservation=JSON.parse(fs.readFileSync(require('node:child_process').execFileSync('git',['rev-parse','--git-path','codex-backups/aplicar-goblin-20261204/manifest.json'],{encoding:'utf8'}).trim())).filter(entry=>!["STATUS_FRENTE.md","REVISAO_OPERACIONAL.md","index.html","gameplay-art.js","game.js","style.css","validation/harness.cjs","validation/goblin-aventureiro.cjs","assets/characters/goblin-explorer/README.md","previews/races/goblin-explorer/README.md","previews/races/goblin-explorer/index.html","previews/races/goblin-explorer/validation.json"].includes(entry.file));
  for(const entry of preservation)assert.equal(digest(fs.readFileSync(path.join(root,entry.file))),entry.sha256,entry.file+' preserved');
  // Compare every unaffected appearance against the exact pre-activation render.
  const evidence=path.resolve(require('node:child_process').execFileSync('git',['rev-parse','--git-path','codex-evidence/aplicar-goblin-20261204'],{encoding:'utf8'}).trim());
  const before=JSON.parse(fs.readFileSync(path.join(evidence,'preserved-poses.json')));
  run("const preservedCanvas=document.createElement('canvas');preservedCanvas.width=160;preservedCanvas.height=144;const preservedContext=preservedCanvas.getContext('2d');");
  let otherPoses=0;
  for(const pose of before.poses){const state=before.states[pose.stateIndex];calls.length=0;
    run(`preservedContext.resetTransform();preservedContext.clearRect(0,0,160,144);preservedContext.setTransform(4,0,0,4,80,132);gameplayArt.character(preservedContext,0,0,'${pose.race}','${pose.job}',${pose.dir*Math.PI/4},${state.moving},${state.stride},false,${JSON.stringify(state.blade)},gameItems.shortSword)`);
    assert.equal(digest(run('preservedContext.getImageData(0,0,160,144).data')),pose.sha256,JSON.stringify(pose));otherPoses++;
  }
  // Exercise the actual menu, creation, run, equipment, HUD and inventory consumers.
  elements.get('play').dispatch('click');
  races.forEach(o=>o.checked=o.value==='goblin');classes.forEach(o=>o.checked=o.value==='adventurer');
  calls.length=0;run('updateCharacter()');
  assert(elements.get('preview').style.backgroundImage.includes(asset),'Creation chooses the new atlas');
  assert(elements.get('inventory-portrait').style['--character-sheet'].includes(asset),'Inventory fallback chooses the same atlas');
  assert.equal(run('hudPortraitAppearance'),'goblin-adventurer');assert.equal(run('hudPortraitSource.width'),320);
  assert(calls.some(c=>c.src===asset),'HUD paints the new character');
  const expectedStats=JSON.stringify(run("initialCharacterStats('goblin','adventurer',titleProgress.getProfile().selectedTitle)"));
  elements.get('start').dispatch('click');assert.equal(run('player.race'),'goblin');assert.equal(run('player.characterClass'),'adventurer');
  assert.equal(JSON.stringify(run("initialCharacterStats('goblin','adventurer',titleProgress.getProfile().selectedTitle)")),expectedStats);
  const worldProof=raster.createCanvas(640,360),worldInk=worldProof.getContext('2d');let inventoryWeapons=0,worldDirections=0;
  inventory.show();
  for(const item of weapons){run(`inventoryView.reset();inventoryView.addItem(${JSON.stringify(item)})`);drag(bag[0],weaponSlot);calls.length=0;run('drawInventoryFigure()');
    assert(calls.some(c=>c.src===asset&&c.args[2]===320),'Inventory uses new body');assert(calls.some(c=>c.src===item.weaponSprite),'Inventory uses selected weapon');inventoryWeapons++;
  }
  drag(weaponSlot,bag[1]);assert.equal(run('inventoryView.getEquipped("weapon")'),null);calls.length=0;run('drawInventoryFigure()');assert(!calls.some(c=>c.src.startsWith('assets/items/')));
  assert.equal(run('inventoryFigureCanvas.hidden'),false);inventory.close();
  for(let direction=0;direction<8;direction++){calls.length=0;run(`lastDirection=${direction*Math.PI/4};playerMoved=true;stride=9;clearSwings();drawPlayerPose(100)`);assert(calls.some(c=>c.src===([0,4].includes(direction)?lateralAsset:asset)),'World consumer selects new body');worldDirections++;}
  run(`floor=generateFloor(19061,1);floor.tiles.fill(0);for(let y=1;y<rows-1;y++)for(let x=1;x<columns-1;x++)floor.tiles[y*columns+x]=1;floor.enemies=[];floor.drops=[];floor.stairs={left:800,right:832,top:400,bottom:432};Object.assign(player,{x:160,y:80,finished:false});clearPlayerOrder();clearSwings();gameTime=0;stride=0;updateCamera();`);
  clickWorld(230,100);assert.equal(run('playerOrder.type'),'move');
  for(let tick=1;tick<=150&&run('playerOrder!==null');tick++)run(`gameTime=${tick*50};updatePlayerOrder(gameTime,.05)`);
  assert(Math.hypot(run('player.x')-230,run('player.y')-100)<=.35,'Goblin moves by actual click');
  // Compose the exact art selected by the consumers; this is not browser CSS QA.
  const proof=raster.createCanvas(880,650),proofInk=proof.getContext('2d');proofInk.fillStyle='#152126';proofInk.fillRect(0,0,880,650);
  const stage=raster.createCanvas(580,300),stageInk=stage.getContext('2d');stageInk.drawImage(loaded.get('assets/chaos-crawl-creation-floor.png'),540,70,580,300,0,0,580,300);const scale=185/236;stageInk.drawImage(loaded.get(asset),0,0,320,288,273-160*scale,240-264*scale,320*scale,288*scale);proofInk.drawImage(stage,0,30,440,228);
  proofInk.drawImage(elements.get('hud-portrait-canvas').surface,556,60,152,152);proofInk.drawImage(run('inventoryFigureCanvas').surface,84,355,240,216);
  const worldDraw=worldInk.drawImage;worldInk.drawImage=function(image,...args){return worldDraw.call(this,image.surface||image,...args);};worldInk.fillStyle='#18292d';worldInk.fillRect(0,0,640,360);const worldModule=run('createGoblinExplorerArt(gameplayArt)');worldInk.save();worldInk.translate(320,290);worldInk.scale(10,10);worldModule.draw(worldInk,0,0,0,true,9,false,null,weapons[0]);worldInk.restore();proofInk.drawImage(worldProof,440,312,440,247);
  proofInk.fillStyle='#f1d39e';proofInk.textAlign='center';proofInk.font='23px Georgia';for(const [label,x,y]of [['Seleção',220,24],['Retrato',660,24],['Inventário',220,316],['Partida',660,316]])proofInk.fillText(label,x,y);
  fs.writeFileSync(path.join(evidence,'quatro-consumidores.png'),proof.toBuffer('image/png'));
  const activeConsumers={creation:true,hud:true,inventoryWeapons,worldDirections,clickMovement:true,unarmed:true,environment:'Actual game functions, real Canvas and simulated DOM'};
  const prompts=JSON.parse(fs.readFileSync(path.join(root,dir,'prompts.json'))),sources=[];
  for(const job of prompts.requests){
    const file=path.join(root,dir,job.localSource),bytes=fs.readFileSync(file),meta=await sharp(bytes).metadata();assert(meta.hasAlpha);
    const pixels=await sharp(bytes).ensureAlpha().raw().toBuffer();let clear=0,solid=0;
    for(let p=3;p<pixels.length;p+=4){if(pixels[p]===0)clear++;if(pixels[p]>128)solid++;}assert(clear>0&&solid>0);
    const original=fs.existsSync(job.generatedSource)?digest(fs.readFileSync(job.generatedSource))===digest(bytes):null;
    if(original!==null)assert(original);sources.push({key:job.key,sha256:digest(bytes),width:meta.width,height:meta.height,clearPixels:clear,solidPixels:solid,exactOriginalCopy:original});
  }
  assert.equal(sources.length,13);
  const canvas=raster.createCanvas(1392,830),ink=canvas.getContext('2d'),native=ink.drawImage;
  ink.drawImage=function(image,...args){return native.call(this,image.surface||image,...args);};
  const pvm=vm.createContext({Image:class{set src(p){this.assetPath=p;this.surface=loaded.get(p);}get complete(){return Boolean(this.surface);}get naturalWidth(){return this.surface?.width||0;}},Path2D:raster.Path2D});
  for(const file of ['items.js','gameplay-art.js',dir+'/registration.js',dir+'/renderer.js','previews/races/goblin-explorer/preview.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),pvm);
  pvm.proofContext=ink;pvm.proofWeapon=weapons[0];const frames=[];
  for(let frame=0;frame<36;frame++){
    vm.runInContext(`drawGoblinExplorerPreview(proofContext,${frame*100},proofWeapon,true)`,pvm);frames.push(canvas.toBuffer('image/png'));
    if(frame===5)fs.writeFileSync(path.join(out,'oito-direcoes.png'),frames.at(-1));
  }
  await sharp(frames,{join:{animated:true}}).webp({quality:88,loop:0,delay:100}).toFile(path.join(out,'animacoes.webp'));
  const portrait=raster.createCanvas(320,288),portraitContext=portrait.getContext('2d'),portraitDraw=portraitContext.drawImage;
  portraitContext.drawImage=function(image,...args){return portraitDraw.call(this,image.surface||image,...args);};
  pvm.portraitContext=portraitContext;assert(vm.runInContext('goblinExplorerPreviewArt.portrait(portraitContext)',pvm));
  fs.writeFileSync(path.join(out,'retrato.png'),portrait.toBuffer('image/png'));
  const html=fs.readFileSync(path.join(out,'index.html'),'utf8');
  const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);for(const file of scripts)assert(fs.existsSync(path.join(root,file)),file+' offline dependency');
  const animation=await sharp(path.join(out,'animacoes.webp'),{animated:true}).metadata();assert.equal(animation.pages,36);assert.equal(animation.loop,0);assert(animation.delay.every(ms=>ms===100));
  // Exercise the offline page controls with a minimal DOM and real Canvas.
  // This is not a native-browser layout or playback claim.
  const uiCanvas=raster.createCanvas(1392,830),uiContext=uiCanvas.getContext('2d'),uiNative=uiContext.drawImage;
  const uiCalls=[];
  uiContext.drawImage=function(image,...args){uiCalls.push(image.assetPath);return uiNative.call(this,image.surface||image,...args);};
  const queue=[],handlers={},select={value:'',options:[],append(option){this.options.push(option);}},toggle={textContent:'Pausar',addEventListener(event,handler){handlers[event]=handler;}};
  const uiDocument={getElementById(id){return id==='goblinExplorer-preview'?{getContext(){return uiContext;}}:id==='weapon'?select:id==='pause'?toggle:null;},createElement(){return {};}};
  const ui=vm.createContext({window:{},document:uiDocument,requestAnimationFrame(callback){queue.push(callback);},Path2D:raster.Path2D,
    Image:class{set src(p){this.assetPath=p;this.surface=loaded.get(p);}get complete(){return Boolean(this.surface);}get naturalWidth(){return this.surface?.width||0;}}});
  for(const file of scripts)vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ui);
  assert.equal(select.options.length,25,'All equipped weapons selectable in addition to the HTML empty option');
  const tick=now=>{assert.equal(queue.length,1);queue.shift()(now);};
  tick(0);tick(100);const beforePause=digest(uiContext.getImageData(0,0,1392,830).data);
  handlers.click();assert.equal(toggle.textContent,'Continuar');tick(200);tick(300);
  assert.equal(digest(uiContext.getImageData(0,0,1392,830).data),beforePause,'Pause freezes animation time');
  for(const item of weapons){select.value=item.id;uiCalls.length=0;tick(400);assert(uiCalls.includes(item.weaponSprite),'Selected weapon rendered: '+item.id);}
  select.value='';uiCalls.length=0;tick(500);assert(!uiCalls.some(file=>file?.startsWith('assets/items/')),'Empty selection removes weapon');
  handlers.click();assert.equal(toggle.textContent,'Pausar');tick(600);
  assert.notEqual(digest(uiContext.getImageData(0,0,1392,830).data),beforePause,'Resume advances animation');
  const result={result:'passed',poses,movingAttacks,grips,lateralPoses,lateralGrips,unarmedPoses,protectedFiles:preservation.length,otherPoses,activeConsumers,sources,offlineScripts:scripts,previewControls:{weapons:25,empty:true,pause:true,resume:true,environment:'simulated DOM and real Canvas'},atlas:[2880,1440],lateral:[2560,288],animationFrames:36,lateralFrames:8,weapons:25,
    limitations:'Activated only for Goblin Adventurer in this worktree; Principal integration is separate. Real game/weapon renderer with simulated DOM. Alpha confirms registration touches opaque pixels, not anatomical correctness. Naturalness requires user evaluation; no native browser playback.'};
  fs.writeFileSync(path.join(out,'validation.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({...result,sources:sources.length},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
