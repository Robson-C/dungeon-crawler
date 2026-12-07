"use strict";
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {setup,historicalShortSword}=require('./harness.cjs');
const {canvasFor,poseDigest}=require('./integracao-frentes-20261204.cjs');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),out=path.join(root,'docs/integracoes/frente2-20261206');
const imported=['snowman','robot','ghost'];
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
async function main(){
 const h=await setup(),{run,raster,races,classes,calls,elements,inventory}=h,art=run('gameplayArt');
 const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/integracao-sprites-20261206.json')));
 assert.equal(fixture.origins.length,100);
 const compare=canvasFor(raster),historical=await historicalShortSword(),current=run('gameItems.shortSword');
 for(const e of fixture.origins){
  for(const [key,item]of [['body',null],['current',current],['historical',historical]]){
   assert.equal(poseDigest(art,compare,e.race,e.job,item),e[key],`${e.race}/${e.job}: ${key} matches ${e.origin}`);
  }
 }
 const weapons=run('itemCatalog.filter(i=>i.category==="weapon")');assert.equal(weapons.length,25);
 const ctx=elements.get('room').getContext('2d'),results=[];
 const states=[{moving:false,stride:0,blade:null},...[0,9,18,27].map(stride=>({moving:true,stride,blade:null})),
  ...[.1,.5,.9].map(sweep=>({moving:false,stride:0,blade:{phase:.5,sweep}})),{moving:false,stride:0,blade:{phase:.9,sweep:1}},
  ...[.1,.5,.9].map(sweep=>({moving:true,stride:18,blade:{phase:.5,sweep}})),{moving:true,stride:27,blade:{phase:.9,sweep:1}}];
 for(const race of imported)for(const option of classes){
  const job=option.value,dir=`assets/characters/${race}-${job}`,atlas=`${dir}/${race}-${job}.webp`,lateral=`${dir}/${job}.webp`,pixels=new Map();
  for(const [file,width,height]of [[atlas,2880,1440],[lateral,2560,288]]){
   const image=sharp(path.join(root,file)),m=await image.metadata();assert.equal(m.width,width);assert.equal(m.height,height);assert(m.hasAlpha);
   pixels.set(file,{width,data:await image.ensureAlpha().raw().toBuffer()});
  }
  for(let row=0;row<5;row++){
   const distinct=new Set();for(let col=1;col<=4;col++)distinct.add(hash(await sharp(path.join(root,atlas)).extract({left:col*320,top:row*288,width:320,height:288}).raw().toBuffer()));
   assert.equal(distinct.size,4,`${race}/${job} four distinct run phases`);
  }
  const phases=new Set();for(let col=0;col<8;col++)phases.add(hash(await sharp(path.join(root,lateral)).extract({left:col*320,top:0,width:320,height:288}).raw().toBuffer()));
  assert.equal(phases.size,8,`${race}/${job} eight distinct lateral phases`);
  let draws=0;
  function draw(direction,state,item){
   calls.length=0;ctx.resetTransform();ctx.clearRect(0,0,160,160);const alpha=ctx.globalAlpha;
   assert(art.character(ctx,80,140,race,job,direction*Math.PI/4,state.moving,state.stride,false,state.blade,item));
   const body=calls.find(c=>[atlas,lateral].includes(c.src)&&c.args[2]===320);assert(body,`${race}/${job} uses imported body`);
   if(item){
    const drawn=calls.filter(c=>c.src===item.weaponSprite);assert.equal(drawn.length,1,`${race}/${job}/${item.id} single separate weapon`);
    const weapon=drawn[0],[sx,sy,sw,sh,dx,dy,dw,dh]=body.args;
    const x=Math.round(sx+((weapon.matrix[4]-body.matrix[4])/body.matrix[0]-dx)/dw*sw);
    const y=Math.round(sy+((weapon.matrix[5]-body.matrix[5])/body.matrix[3]-dy)/dh*sh),sheet=pixels.get(body.src);
    assert((sheet.data[(y*sheet.width+x)*4+3]||0)>=96,`${race}/${job} contact outside body: ${direction}, ${sx/320},${sy/288}, ${x-sx},${y-sy}`);
   }
   assert.equal(ctx.getTransform().a,1);assert.equal(ctx.globalAlpha,alpha);draws++;
  }
  for(const item of weapons)for(let direction=0;direction<8;direction++)for(const state of states)draw(direction,state,item);
  for(let frame=0;frame<8;frame++)for(const direction of [0,4])draw(direction,{moving:true,stride:frame*4.5,blade:null},weapons[0]);
  for(let direction=0;direction<8;direction++)draw(direction,states[0],null);
  races.forEach(o=>o.checked=o.value===race);classes.forEach(o=>o.checked=o.value===job);run('updateCharacter()');
  assert.equal(elements.get('preview').dataset.appearance,`${race}-${job}`);assert(elements.get('preview').style.backgroundImage.includes(atlas));
  run('startRun();floor.enemies=[];floor.tiles.fill(1);player.x=160;player.y=160;updateCamera()');
  assert.equal(run('player.race'),race);assert.equal(run('player.characterClass'),job);assert.equal(run('abilities.inspect().slots.length'),job==='scholar'?6:5);
  calls.length=0;run('drawPlayerPose(gameTime);drawHudPortrait()');inventory.show();run('drawInventoryFigure()');inventory.close();assert(calls.some(c=>c.src===atlas));
  ctx.save();ctx.globalAlpha=.5;assert(art.character(ctx,80,140,race,job,0,false,0,false,null,weapons[0]));ctx.restore();assert.equal(ctx.globalAlpha,1);
  results.push({race,job,draws,weaponCount:25,directions:8,lateralFrames:8});console.log(`${race}/${job}: ${draws} draws passed`);
 }
 const result={passed:true,origins:100,primaryPreserved:70,sourceImported:30,referencePoseChecks:21600,draws:results.reduce((sum,r)=>sum+r.draws,0),classes:results,nativeBrowser:false};
 fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'sprites-validacao.json'),JSON.stringify(result,null,2));console.log(JSON.stringify({...result,classes:results.length}));
}
main().catch(e=>{console.error(e);process.exitCode=1});
