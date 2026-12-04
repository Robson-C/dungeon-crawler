"use strict";
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const {setup}=require('./harness.cjs');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),dir='assets/characters/scholar-librarian',out=path.join(root,'previews/classes/scholar-librarian');
const digest=data=>crypto.createHash('sha256').update(data).digest('hex');
async function main(){
  const missing=['human-scholar.webp','scholar.webp',...Array.from({length:8},(_,i)=>'sources/scholar-'+i+'.png')].filter(file=>!fs.existsSync(path.join(root,dir,file)));
  assert.equal(missing.length,0,'Incomplete generation; do not report final validation: '+missing.join(', '));
  const {run,elements,raster,loaded,calls}=await setup();
  if(run("typeof scholarLibrarianRegistration === 'undefined'"))
    for(const f of ['registration.js','renderer.js'])run(fs.readFileSync(path.join(root,dir,f),'utf8'));
  run('const scholarArt=createScholarLibrarianArt(gameplayArt)');
  const ctx=elements.get('room').getContext('2d');
  const asset=dir+'/human-scholar.webp',lateralAsset=dir+'/scholar.webp';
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
    assert(run(`scholarArt.draw(ctx,30,36,${dir*Math.PI/4},${s.moving},${s.stride},false,${JSON.stringify(s.blade)},${JSON.stringify(item)})`));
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
  assert.equal(run("scholarArt.character(ctx,0,0,'goblin','scholar',0,false,0,false,null,null)"),false,'Other race outside module scope');
  assert.equal(run("scholarArt.character(ctx,0,0,'human','adventurer',0,false,0,false,null,null)"),false,'Other class outside module scope');
  run('ctx.save();scholarArt.draw(ctx,0,0,0,false,0,true,null,null);ctx.restore()');assert.equal(ctx.globalAlpha,1);
  // Historical whole-checkout hashes apply only on the source branch.
  // Main's rules/preservation are checked by integracao-frentes-20261204.cjs.
  const sourceBaseline=!fs.existsSync(path.join(root,'character-rules.js'));
  const preservation=sourceBaseline?JSON.parse(fs.readFileSync(require('node:child_process').execFileSync('git',['rev-parse','--git-path','codex-backups/estudioso-final-20261204/manifest.json'],{encoding:'utf8'}).trim())).filter(entry=>!['STATUS_FRENTE.md','REVISAO_OPERACIONAL.md','assets/characters/scholar-librarian/prompts.json','assets/characters/scholar-librarian/registration.js','assets/characters/scholar-librarian/README.md','assets/characters/scholar-librarian/generation-interruption.json','previews/classes/scholar-librarian/index.html','previews/classes/scholar-librarian/README.md','validation/humano-estudioso-c.cjs','assets/characters/scholar-librarian/scholar-registration.png','assets/characters/scholar-librarian/hand-check-east.png','assets/characters/scholar-librarian/hand-check-south.png','assets/characters/scholar-librarian/hand-check-north.png','assets/characters/scholar-librarian/hand-check-southeast.png','assets/characters/scholar-librarian/hand-check-northeast.png','assets/characters/scholar-librarian/hand-check.json'].includes(entry.file)):[];
  for(const entry of preservation)if(!['STATUS_FRENTE.md','REVISAO_OPERACIONAL.md'].includes(entry.file))assert.equal(digest(fs.readFileSync(path.join(root,entry.file))),entry.sha256,entry.file+' preserved');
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
  for(const file of ['items.js','gameplay-art.js',dir+'/registration.js',dir+'/renderer.js','previews/classes/scholar-librarian/preview.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),pvm);
  pvm.proofContext=ink;pvm.proofWeapon=weapons[0];const frames=[];
  for(let frame=0;frame<36;frame++){
    vm.runInContext(`drawScholarLibrarianPreview(proofContext,${frame*100},proofWeapon,true)`,pvm);frames.push(canvas.toBuffer('image/png'));
    if(frame===5)fs.writeFileSync(path.join(out,'oito-direcoes.png'),frames.at(-1));
  }
  await sharp(frames,{join:{animated:true}}).webp({quality:88,loop:0,delay:100}).toFile(path.join(out,'animacoes.webp'));
  const portrait=raster.createCanvas(320,288),portraitContext=portrait.getContext('2d'),portraitDraw=portraitContext.drawImage;
  portraitContext.drawImage=function(image,...args){return portraitDraw.call(this,image.surface||image,...args);};
  pvm.portraitContext=portraitContext;assert(vm.runInContext('scholarLibrarianPreviewArt.portrait(portraitContext)',pvm));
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
  const uiDocument={getElementById(id){return id==='scholarLibrarian-preview'?{getContext(){return uiContext;}}:id==='weapon'?select:id==='pause'?toggle:null;},createElement(){return {};}};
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
  const result={result:'passed',preservationScope:sourceBaseline?'source checkout':'integration fixture',poses,movingAttacks,grips,lateralPoses,lateralGrips,unarmedPoses,protectedFiles:preservation.length,sources,offlineScripts:scripts,previewControls:{weapons:25,empty:true,pause:true,resume:true,environment:'simulated DOM and real Canvas'},atlas:[2880,1440],lateral:[2560,288],animationFrames:36,lateralFrames:8,weapons:25,
    limitations:'Art module only; not integrated into active game. Real Canvas/weapon renderer with simulated DOM. Alpha confirms registration touches opaque pixels, not anatomical correctness. Naturalness requires user evaluation; no native browser playback.'};
  fs.writeFileSync(path.join(out,'validation.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({...result,sources:sources.length},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
