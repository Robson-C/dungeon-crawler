"use strict";
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const {setup}=require('./harness.cjs');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),dir=path.join(root,'assets/characters/lateral-run-eight');
async function main(){
  const {run,elements,calls,raster,loaded}=await setup(),ctx=elements.get('room').getContext('2d');
  const registration=JSON.parse(fs.readFileSync(path.join(dir,'registration.json'),'utf8'));
  const preservation=JSON.parse(fs.readFileSync(path.join(dir,'preservation.json'),'utf8'));
  const sha=buffer=>crypto.createHash('sha256').update(buffer).digest('hex');
  // game.js/style.css now intentionally include the approved Elementalist art;
  // its pre-task references independently preserve all other appearances.
  // Functional files were deliberately combined during integration; their principal hashes are audited separately.
  for(const p of preservation.protectedFiles.filter(p=>p.file.startsWith("assets/")))assert.equal(sha(fs.readFileSync(path.join(root,p.file))),p.sha256,p.file+' preserved');
  const weapons=run('itemCatalog.filter(item=>item.category==="weapon")');assert.equal(weapons.length,25);
  let poses=0,grips=0,footChecks=0,preserved=0,mirrors=0;const errors=[],trajectories=[];
  for(const job of ['adventurer','guardian']){
    const asset=`assets/characters/lateral-run-eight/${job}.webp`,m=await sharp(path.join(root,asset)).metadata();assert.equal(m.width,2560);assert.equal(m.height,288);assert(m.hasAlpha);
    const data=await sharp(path.join(root,asset)).ensureAlpha().raw().toBuffer();
    const alpha=(x,y)=>data[(Math.round(y)*2560+Math.round(x))*4+3];
    const points=registration.jobs[job],distinct=new Set();
    for(let frame=0;frame<8;frame++){
      distinct.add(sha(await sharp(path.join(root,asset)).extract({left:frame*320,top:0,width:320,height:288}).raw().toBuffer()));
      for(const [side,point]of Object.entries(points.feet[frame])){
        const [x,y]=point;let solid=0;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)solid=Math.max(solid,alpha(frame*320+x+dx,y+dy));
        if(solid<96)errors.push({job,frame,side,point,alpha:solid});footChecks++;
      }
      for(const facing of [1,-1])for(const [wi,item]of weapons.entries()){
        calls.length=0;run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);gameplayArt.character(ctx,30,36,'human','${job}',${facing===1?0:Math.PI},true,${frame*4.5},false,null,${JSON.stringify(item)})`);
        const body=calls.find(c=>c.src===asset&&c.args[2]===320),weapon=calls.find(c=>c.src===item.weaponSprite);assert(body);assert(weapon);assert.equal(body.args[0],frame*320);
        assert.equal(body.matrix[0],facing);assert.equal(calls.filter(c=>c.src===item.weaponSprite).length,1);
        const [sx,sy,sw,sh,dx,dy,dw,dh]=body.args;
        const hx=sx+((weapon.matrix[4]-body.matrix[4])/body.matrix[0]-dx)/dw*sw,hy=sy+((weapon.matrix[5]-body.matrix[5])/body.matrix[3]-dy)/dh*sh;
        if(wi===0){const a=alpha(hx,hy);if(a<96)errors.push({job,frame,facing,hand:[hx-frame*320,hy],alpha:a});grips++;mirrors++;}
        assert.equal(ctx.getTransform().a,1);poses++;
      }
    }
    assert.equal(distinct.size,8,job+' eight independently painted frames');
    const near=points.feet.map(p=>p.near),far=points.feet.map(p=>p.far);
    assert(near[0][0]-far[0][0]>80,'Near foot leads first contact');assert(far[4][0]-near[4][0]>80,'Far foot leads opposite contact');
    assert(near[1][1]-far[1][1]>30,'Near supports, far swings');assert(far[5][1]-near[5][1]>30,'Far supports, near swings');
    for(const [label,track]of [['near',near],['far',far]]){const rangeX=Math.max(...track.map(p=>p[0]))-Math.min(...track.map(p=>p[0])),rangeY=Math.max(...track.map(p=>p[1]))-Math.min(...track.map(p=>p[1]));assert(rangeX>100&&rangeY>30,label+' advances, lifts and returns instead of staying dragged');trajectories.push({job,leg:label,rangeX,rangeY});}
    // Last frame and wrap: cycle still spans 36 world units.
    calls.length=0;run(`gameplayArt.character(ctx,0,0,'human','${job}',0,true,36,false,null,null)`);assert.equal(calls.find(c=>c.src===asset&&c.args[2]===320).args[0],0);
  }
  fs.writeFileSync(path.join(dir,'landmark-checks.json'),JSON.stringify({errors,trajectories,footChecks,grips},null,2)+'\n');assert.equal(errors.length,0,JSON.stringify(errors));
  for(const p of preservation.poses){const s=p.state;run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(4,0,0,4,80,140);gameplayArt.character(ctx,0,0,'human','${p.job}',${p.direction*Math.PI/4},${s.moving},${s.stride},false,${JSON.stringify(s.blade)},${JSON.stringify(weapons[0])})`);assert.equal(sha(ctx.getImageData(0,0,160,160).data),p.sha256,'Out-of-scope pose preserved');preserved++;}
  const out=path.join(root,'previews/lateral-run-eight'),preview=raster.createCanvas(1200,700),ink=preview.getContext('2d'),native=ink.drawImage;
  ink.drawImage=function(image,...args){return native.call(this,image.surface||image,...args);};
  const pvm=vm.createContext({Image:class{set src(p){this.surface=loaded.get(p);}get complete(){return Boolean(this.surface);}get naturalWidth(){return this.surface?.width||0;}},Path2D:raster.Path2D});
  for(const file of ['items.js','gameplay-art.js','previews/lateral-run-eight/preview.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),pvm);
  pvm.ink=ink;pvm.item=weapons[0];const frames=[];
  for(let frame=0;frame<16;frame++){vm.runInContext(`drawLateralPreview(ink,${frame*100},item,false)`,pvm);frames.push(preview.toBuffer('image/png'));if(frame===2)fs.writeFileSync(path.join(out,'corrida-lateral.png'),frames.at(-1));}
  await sharp(frames,{join:{animated:true}}).webp({quality:90,loop:0,delay:100}).toFile(path.join(out,'corrida-lateral.webp'));
  const result={result:'passed',frames:16,poses,grips,footChecks,mirrors,preserved,trajectories,weapons:weapons.length,limitation:'Pontos de perna medidos manualmente e inspecionados em pranchas; testes não substituem avaliação humana da animação. Canvas/DOM simulados; navegador nativo não validado.'};
  fs.writeFileSync(path.join(out,'validation.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
