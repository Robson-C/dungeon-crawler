"use strict";
// Measurement proof only. These are unapproved proposals, not anatomical checks.
const fs=require('fs'),path=require('path'),raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),out=path.join(root,'previews/races/ghost-dez-20261205');
const base={frames:[
 [[151,174],[125,167],[223,114],[214,131],[128,171],[126,92],[231,109],[238,153],[150,174]],
 [[140,178],[165,150],[165,145],[143,163],[167,160],[134,95],[182,114],[178,157],[142,176]],
 [[219,170],[222,125],[224,124],[220,125],[224,127],[224,76],[234,66],[235,152],[219,168]],
 [[146,171],[165,146],[162,145],[199,136],[125,158],[119,84],[227,102],[232,150],[147,170]],
 [[202,167],[226,119],[217,111],[151,149],[220,113],[126,75],[233,67],[255,141],[210,151]]
 ],lateralHands:[[202,123],[197,129],[195,118],[196,119],[195,128],[191,138],[187,123],[185,128]],inspection:{anatomical:false,reason:'Proposal derived from Adventurer proof; must visually inspect and adjust every class before registration'}};
async function main(){for(const job of process.argv.slice(2)){
 const file=path.join(out,'maos-'+job+'.proposta.json');if(!fs.existsSync(file))fs.writeFileSync(file,JSON.stringify(base,null,2)+'\n');
 const measure=JSON.parse(fs.readFileSync(file)),dir=path.join(root,'assets/characters/ghost-'+job),sheet=await raster.loadImage(path.join(dir,'ghost-'+job+'.webp')),side=await raster.loadImage(path.join(dir,job+'.webp'));
 const c=raster.createCanvas(1080,780),x=c.getContext('2d');x.fillStyle='#172b2c';x.fillRect(0,0,1080,780);
 const points=measure.frames.flatMap((row,ri)=>row.map(([px,py],ci)=>({ri,ci,px,py}))).concat(measure.lateralHands.map(([px,py],ci)=>({ri:5,ci,px,py})));
 for(const [i,p]of points.entries()){
  const a=i%9*120,b=Math.floor(i/9)*130,im=p.ri===5?side:sheet;
  x.fillStyle='#eed4a0';x.font='12px sans-serif';x.fillText((p.ri===5?'lat':p.ri)+':'+p.ci+' '+p.px+','+p.py,a+3,b+15);
  x.drawImage(im,p.ci*320+p.px-27,(p.ri===5?0:p.ri*288)+p.py-27,54,54,a+5,b+22,108,108);
  x.strokeStyle='#ff504a';x.lineWidth=1;x.beginPath();x.moveTo(a+53,b+76);x.lineTo(a+65,b+76);x.moveTo(a+59,b+70);x.lineTo(a+59,b+82);x.stroke();
 }
 fs.writeFileSync(path.join(out,'maos-'+job+'-prova.png'),c.toBuffer('image/png'));console.log({job,points:53,approved:measure.inspection.anatomical});
}}
main().catch(e=>{console.error(e);process.exitCode=1;});
