"use strict";
const {changedVisual}=require("./integracao-frentes-20261204.cjs");
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const {setup}=require('./harness.cjs');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),asset='assets/characters/poisoner-dark/human-alchemist.webp';
async function main(){
  const {run,elements,raster,loaded,calls,races,classes,inventory,bag,weaponSlot,drag}=await setup();
  const room=elements.get('room'),ctx=room.getContext('2d');
  const meta=await sharp(path.join(root,asset)).metadata();assert.equal(meta.width,2880);assert.equal(meta.height,1440);assert(meta.hasAlpha);
  const {data}=await sharp(path.join(root,asset)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const alpha=(x,y)=>data[(Math.round(y)*2880+Math.round(x))*4+3];
  const lateralAsset='assets/characters/poisoner-dark/alchemist.webp';
  const lateralMeta=await sharp(path.join(root,lateralAsset)).metadata();assert.equal(lateralMeta.width,2560);assert.equal(lateralMeta.height,288);assert(lateralMeta.hasAlpha);
  const lateralPixels=await sharp(path.join(root,lateralAsset)).ensureAlpha().raw().toBuffer();
  const uniqueLateralFrames=new Set();for(let frame=0;frame<8;frame++){uniqueLateralFrames.add(crypto.createHash('sha256').update(await sharp(path.join(root,lateralAsset)).extract({left:frame*320,top:0,width:320,height:288}).raw().toBuffer()).digest('hex'));}assert.equal(uniqueLateralFrames.size,8);
  const css=fs.readFileSync(path.join(root,'style.css'),'utf8');assert(css.includes('url("'+asset+'")'));
  const states=[{moving:false,stride:0,blade:null},...[0,9,18,27].map(stride=>({moving:true,stride,blade:null})),
    ...[.1,.5,.9].map(sweep=>({moving:false,stride:0,blade:{phase:.5,sweep}})),{moving:false,stride:0,blade:{phase:.9,sweep:1}}];
  let poses=0,movingAttacks=0,grips=0,otherPoses=0;const failures=[];
  const weapons=run('itemCatalog.filter(item=>item.category==="weapon")');assert.equal(weapons.length,25);
  for(const [wi,item]of weapons.entries())for(let dir=0;dir<8;dir++)for(const state of states){
    calls.length=0;
    run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);gameplayArt.character(ctx,30,36,'human','alchemist',${dir*Math.PI/4},${state.moving},${state.stride},false,${JSON.stringify(state.blade)},${JSON.stringify(item)})`);
    const expectedAsset=[0,4].includes(dir)&&state.moving&&!state.blade?lateralAsset:asset;
    const body=calls.find(c=>c.src===expectedAsset&&c.args[2]===320),weapon=calls.find(c=>c.src===item.weaponSprite);
    assert(body);assert(weapon);assert.equal(calls.filter(c=>c.src===item.weaponSprite).length,1);
    assert.equal(body.args[3],288);assert.equal(ctx.getTransform().a,1);
    const [sx,sy,sw,sh,dx,dy,dw,dh]=body.args;
    const hx=sx+((weapon.matrix[4]-body.matrix[4])/body.matrix[0]-dx)/dw*sw;
    const hy=sy+((weapon.matrix[5]-body.matrix[5])/body.matrix[3]-dy)/dh*sh;
    const handAlpha=expectedAsset===lateralAsset?lateralPixels[(Math.round(hy)*2560+Math.round(hx))*4+3]:alpha(hx,hy);
    if(wi===0){grips++;if(handAlpha<96)failures.push({dir,pose:[sx/320,sy/288],hand:[hx-sx,hy-sy],alpha:handAlpha});}
    poses++;
    if(state.blade&&state.blade.phase<.83){
      const before=[sx,sy];calls.length=0;
      assert(run(`gameplayArt.character(ctx,32,36,'human','alchemist',${dir*Math.PI/4},true,9,false,${JSON.stringify(state.blade)},${JSON.stringify(item)})`));
      const moving=calls.find(c=>c.src===asset&&c.args[2]===320);assert.deepEqual(moving.args.slice(0,2),before);movingAttacks++;
    }
  }
  assert.equal(failures.length,0,JSON.stringify(failures));
  const preservation=JSON.parse(fs.readFileSync(path.join(root,'assets/characters/poisoner-dark/preservation.json'),'utf8'));
  const digest=buffer=>crypto.createHash('sha256').update(buffer).digest('hex');
  // Historical source-code hashes describe Front 3 before the principal rules migration.
  // Keep those records intact; this visual regression checks their unchanged artwork.
  const protectedArtwork=preservation.protectedFiles.filter(p=>p.file.startsWith('assets/'));
  for(const p of protectedArtwork)assert.equal(digest(fs.readFileSync(path.join(root,p.file))),p.sha256,p.file+' preserved');
  // Human/Berserker A was subsequently redrawn; its own suite preserves all48others.
  for(const p of preservation.poses){if(changedVisual(p.race,p.job))continue;if(p.race==='human'&&['berserker','healer'].includes(p.job))continue;const s=preservation.states[p.stateIndex];
    run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(4,0,0,4,80,140);gameplayArt.character(ctx,0,0,'${p.race}','${p.job}',${p.dir*Math.PI/4},${s.moving},${s.stride},false,${JSON.stringify(s.blade)},${JSON.stringify(weapons[0])})`);
    assert.equal(digest(ctx.getImageData(0,0,160,160).data),p.sha256,p.race+'/'+p.job+' unchanged');otherPoses++;calls.length=0;
  }
  let lateralPoses=0,lateralGrips=0;
  for(let frame=0;frame<8;frame++)for(const dir of [0,4])for(const [wi,item]of weapons.entries()){
    calls.length=0;run(`ctx.resetTransform();gameplayArt.character(ctx,30,36,'human','alchemist',${dir*Math.PI/4},true,${frame*4.5},false,null,${JSON.stringify(item)})`);
    const body=calls.find(c=>c.src===lateralAsset&&c.args[2]===320),weapon=calls.find(c=>c.src===item.weaponSprite);assert(body);assert(weapon);assert.equal(body.args[0],frame*320);assert.equal(body.matrix[0],dir===0?1:-1);
    const [sx,sy,sw,sh,dx,dy,dw,dh]=body.args;
    const hx=sx+((weapon.matrix[4]-body.matrix[4])/body.matrix[0]-dx)/dw*sw,hy=sy+((weapon.matrix[5]-body.matrix[5])/body.matrix[3]-dy)/dh*sh;
    if(wi===0){const a=lateralPixels[(Math.round(hy)*2560+Math.round(hx))*4+3];if(a<96)failures.push({frame,dir,hand:[hx-sx,hy],alpha:a});lateralGrips++;}lateralPoses++;
  }
  assert.equal(failures.length,0,JSON.stringify(failures));
  let unarmedPoses=0;
  for(let dir=0;dir<8;dir++)for(const s of states){calls.length=0;run(`ctx.resetTransform();gameplayArt.character(ctx,30,36,'human','alchemist',${dir*Math.PI/4},${s.moving},${s.stride},false,${JSON.stringify(s.blade)},null)`);assert(calls.some(c=>c.src===asset||c.src===lateralAsset));assert(!calls.some(c=>c.src.includes('assets/items/')));unarmedPoses++;}
  races.forEach(o=>o.checked=o.value==='human');classes.forEach(o=>o.checked=o.value==='alchemist');run('updateCharacter()');
  assert.equal(run('hudPortraitSource.width'),320);assert.equal(run('hudPortraitAppearance'),'human-alchemist');

  // Equip and remove the actual item through the existing drag interaction.
  inventory.show();assert(run('inventoryView.addItem(itemCatalog.find(item=>item.category==="weapon"))'));drag(bag[0],weaponSlot);
  assert(run('inventoryView.getEquipped("weapon")'));drag(weaponSlot,bag[1]);
  assert.match(weaponSlot.attrs['aria-label'],/: vazio$/);assert.equal(bag[1].children.length,1);
  assert.equal(run('inventoryView.getEquipped("weapon")'),null);
  const out=path.join(root,'previews/classes/poisoner-dark');
  const preview=raster.createCanvas(1392,830),ink=preview.getContext('2d'),native=ink.drawImage;
  ink.drawImage=function(img,...args){return native.call(this,img.surface||img,...args);};
  const pvm=vm.createContext({Image:class{set src(p){this.surface=loaded.get(p);}get complete(){return Boolean(this.surface);}get naturalWidth(){return this.surface?.width||0;}},Path2D:raster.Path2D});
  for(const file of ['items.js','gameplay-art.js','previews/classes/poisoner-dark/preview.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),pvm);
  pvm.proofContext=ink;pvm.proofWeapon=weapons[0];
  const frames=[];
  for(let frame=0;frame<36;frame++){
    vm.runInContext(`drawPoisonerDarkPreview(proofContext,${frame*100},proofWeapon,true)`,pvm);
    frames.push(preview.toBuffer('image/png'));
    if(frame===5)fs.writeFileSync(path.join(out,'oito-direcoes.png'),frames.at(-1));
  }
  await sharp(frames,{join:{animated:true}}).webp({quality:88,loop:0,delay:100}).toFile(path.join(out,'animacoes.webp'));
  const portrait=elements.get('hud-portrait-canvas').surface;fs.writeFileSync(path.join(out,'retrato.png'),portrait.toBuffer('image/png'));
  const result={result:'passed',poses,movingAttacks,grips,preservedAppearances:otherPoses/72,otherPoses,unarmedPoses,lateralPoses,lateralGrips,protectedArtwork:protectedArtwork.length,weapons:25,atlas:[2880,1440],animationFrames:36,lateralFrames:8,
    limitations:'Renderer real Canvas, DOM/eventos simulados. Não é validação interativa no navegador.'};
  fs.writeFileSync(path.join(out,'validation.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
