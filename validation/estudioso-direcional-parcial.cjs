"use strict";
// Explicit intermediate check. Does NOT validate or substitute the missing lateral cycle.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict'),crypto=require('crypto');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),dir='assets/characters/scholar-librarian',out=path.join(root,'previews/classes/scholar-librarian');
const hash=data=>crypto.createHash('sha256').update(data).digest('hex');
async function main(){
  const loaded=new Map(),calls=[],sandbox=vm.createContext({Path2D:raster.Path2D,Image:class{
    set src(file){this.assetPath=file;this.surface=loaded.get(file);}get complete(){return Boolean(this.surface);}get naturalWidth(){return this.surface?.width||0;}
  }});
  for(const file of ['items.js','gameplay-art.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),sandbox);
  const weapons=vm.runInContext('itemCatalog.filter(item=>item.category==="weapon")',sandbox);assert.equal(weapons.length,25);
  const asset=dir+'/human-scholar.webp';
  for(const file of [asset,...new Set(weapons.map(w=>w.weaponSprite))])loaded.set(file,await raster.loadImage(path.join(root,file)));
  for(const file of ['registration.js','renderer.js'])vm.runInContext(fs.readFileSync(path.join(root,dir,file),'utf8'),sandbox);
  vm.runInContext('const art=createScholarLibrarianArt()',sandbox);
  const canvas=raster.createCanvas(300,300),ctx=canvas.getContext('2d'),native=ctx.drawImage;
  ctx.drawImage=function(image,...args){const m=ctx.getTransform();calls.push({file:image.assetPath,args,matrix:[m.a,m.b,m.c,m.d,m.e,m.f]});return native.call(this,image.surface||image,...args);};
  sandbox.ctx=ctx;
  const pixels=await sharp(path.join(root,asset)).ensureAlpha().raw().toBuffer();
  const states=[{moving:false,stride:0,blade:null},...[0,9,18,27].map(stride=>({moving:true,stride,blade:null})),
    ...[.1,.5,.9].map(sweep=>({moving:false,stride:0,blade:{phase:.5,sweep}})),{moving:false,stride:0,blade:{phase:.9,sweep:1}}];
  let poses=0,grips=0,movingAttacks=0,unarmed=0;const failures=[];
  for(const [wi,item]of weapons.entries())for(let dirIndex=0;dirIndex<8;dirIndex++)for(const state of states){
    if([0,4].includes(dirIndex)&&state.moving&&!state.blade)continue;
    calls.length=0;assert(vm.runInContext(`art.draw(ctx,80,80,${dirIndex*Math.PI/4},${state.moving},${state.stride},false,${JSON.stringify(state.blade)},${JSON.stringify(item)})`,sandbox));
    const body=calls.find(c=>c.file===asset&&c.args[2]===320),weapon=calls.find(c=>c.file===item.weaponSprite);assert(body&&weapon);assert.equal(calls.filter(c=>c.file===item.weaponSprite).length,1);assert.equal(ctx.getTransform().a,1);
    assert.equal(body.matrix[0],[3,4,5].includes(dirIndex)?-1:1);
    if(wi===0){const [sx,sy,sw,sh,dx,dy,dw,dh]=body.args;
      const x=Math.round(sx+((weapon.matrix[4]-body.matrix[4])/body.matrix[0]-dx)/dw*sw),y=Math.round(sy+((weapon.matrix[5]-body.matrix[5])/body.matrix[3]-dy)/dh*sh);
      const alpha=pixels[(y*2880+x)*4+3];if(alpha<96)failures.push({dirIndex,state,hand:[x-sx,y-sy],alpha});grips++;
    }
    poses++;
    if(state.blade&&state.blade.phase<.83){const before=body.args.slice(0,2);calls.length=0;
      assert(vm.runInContext(`art.draw(ctx,80,80,${dirIndex*Math.PI/4},true,9,false,${JSON.stringify(state.blade)},${JSON.stringify(item)})`,sandbox));assert.deepEqual(calls.find(c=>c.file===asset&&c.args[2]===320).args.slice(0,2),before);movingAttacks++;
    }
  }
  assert.equal(failures.length,0,JSON.stringify(failures));
  for(let dirIndex=0;dirIndex<8;dirIndex++)for(const state of states){
    if([0,4].includes(dirIndex)&&state.moving&&!state.blade)continue;calls.length=0;
    assert(vm.runInContext(`art.draw(ctx,80,80,${dirIndex*Math.PI/4},${state.moving},${state.stride},false,${JSON.stringify(state.blade)},null)`,sandbox));assert(!calls.some(c=>c.file?.includes('assets/items/')));unarmed++;
  }
  assert.equal(vm.runInContext('art.draw(ctx,0,0,0,true,0,false,null,null)',sandbox),false,'Missing lateral must not silently use four frames');
  const manifest=JSON.parse(fs.readFileSync(path.join(root,dir,'preservation.json'))),changed=[];
  for(const entry of manifest)if(!['STATUS_FRENTE.md','REVISAO_OPERACIONAL.md'].includes(entry.file)&&hash(fs.readFileSync(path.join(root,entry.file)))!==entry.sha256)changed.push(entry.file);assert.deepEqual(changed,[]);
  const requests=JSON.parse(fs.readFileSync(path.join(root,dir,'prompts.json'))).requests,sources=[];
  for(const job of requests.filter(j=>j.status==='generated')){
    const bytes=fs.readFileSync(path.join(root,dir,job.localSource));assert.equal(hash(bytes),hash(fs.readFileSync(job.generatedSource)));
    const {data,info}=await sharp(bytes).ensureAlpha().raw().toBuffer({resolveWithObject:true});let clear=0,solid=0;
    for(let i=3;i<data.length;i+=4){if(!data[i])clear++;if(data[i]>128)solid++;}assert(clear&&solid);
    sources.push({key:job.key,width:info.width,height:info.height,clear,solid,sha256:hash(bytes),exactOriginalCopy:true});
  }
  assert.equal(sources.length,9);
  vm.runInContext(fs.readFileSync(path.join(root,'previews/classes/scholar-librarian/preview.js'),'utf8'),sandbox);
  const board=raster.createCanvas(1392,830),ink=board.getContext('2d'),draw=ink.drawImage;
  ink.drawImage=function(image,...args){return draw.call(this,image.surface||image,...args);};sandbox.proofContext=ink;sandbox.weapon=weapons[0];
  vm.runInContext('drawScholarLibrarianPreview(proofContext,500,weapon,true)',sandbox);
  ink.fillStyle='#ffce9a';ink.font='bold 16px sans-serif';ink.textAlign='center';ink.fillText('PARCIAL — quatro fontes laterais pendentes; corrida leste/oeste indisponível',696,826);
  fs.writeFileSync(path.join(out,'previa-direcional-parcial.png'),board.toBuffer('image/png'));
  const portrait=raster.createCanvas(320,288),pc=portrait.getContext('2d');pc.drawImage(loaded.get(asset),0,0,320,288,0,0,320,288);fs.writeFileSync(path.join(out,'retrato-parcial.png'),portrait.toBuffer('image/png'));
  const result={status:'partial-only',poses,movingAttacks,grips,unarmed,protectedFiles:manifest.length-2,sources,missingLateralFrames:[1,4,5,6],limitations:'Directional art only. No final animation validation, no eight-frame lateral atlas, no native browser playback. Alpha is a registration check, not anatomical proof.'};
  fs.writeFileSync(path.join(out,'validacao-parcial.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({...result,sources:sources.length},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
