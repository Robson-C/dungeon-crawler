"use strict";
// Proofs for human inspection. Existing grips are proposals only until reviewed.
const fs=require('fs'),path=require('path'),vm=require('vm');
const r=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),out=path.join(root,'previews/races/goblin-personalidade-20261206');
async function main(){for(const job of process.argv.slice(2)){
 const dir=path.join(root,'assets/characters/goblin-personalizado-'+job),file=path.join(out,'maos-'+job+'.json'),P=job[0].toUpperCase()+job.slice(1);
 if(!fs.existsSync(file)){const box={};vm.runInNewContext(fs.readFileSync(path.join(root,'assets/characters/goblin-'+job+'/registration.js'),'utf8')+';this.r=goblin'+P+'Registration',box);fs.writeFileSync(file,JSON.stringify({...box.r,inspection:{anatomical:false,note:'Previous class grips are unapproved proposals; manually measure new whole figures.'}},null,2)+'\n');}
 const measure=JSON.parse(fs.readFileSync(file)),atlas=await r.loadImage(path.join(dir,'goblin-personalizado-'+job+'.webp')),side=await r.loadImage(path.join(dir,job+'.webp'));
 const points=measure.frames.flatMap((row,ri)=>row.map(([px,py],ci)=>({ri,ci,px,py}))).concat(measure.lateralHands.map(([px,py],ci)=>({ri:5,ci,px,py})));
 const board=r.createCanvas(1800,1140),x=board.getContext('2d'),proof=r.createCanvas(1080,780),z=proof.getContext('2d');x.fillStyle=z.fillStyle='#172b2c';x.fillRect(0,0,1800,1140);z.fillRect(0,0,1080,780);
 for(const [i,p]of points.entries()){
  const a=i%9*200,b=Math.floor(i/9)*190,im=p.ri===5?side:atlas;x.font='13px sans-serif';x.fillStyle='#eed4a0';x.fillText(job+' '+p.ri+':'+p.ci,a+3,b+15);x.drawImage(im,p.ci*320,(p.ri===5?0:p.ri*288),320,288,a,b+20,200,170);
  x.strokeStyle='#adc9c530';x.lineWidth=1;for(let n=40;n<320;n+=40){x.beginPath();x.moveTo(a+n*200/320,b+20);x.lineTo(a+n*200/320,b+190);x.stroke();}for(let n=40;n<288;n+=40){x.beginPath();x.moveTo(a,b+20+n*170/288);x.lineTo(a+200,b+20+n*170/288);x.stroke();}
  x.strokeStyle='#ff5050';const cx=a+p.px*200/320,cy=b+20+p.py*170/288;x.beginPath();x.moveTo(cx-4,cy);x.lineTo(cx+4,cy);x.moveTo(cx,cy-4);x.lineTo(cx,cy+4);x.stroke();
  const q=i%9*120,t=Math.floor(i/9)*130;z.fillStyle='#eed4a0';z.font='12px sans-serif';z.fillText(p.ri+':'+p.ci+' '+p.px+','+p.py,q+3,t+15);z.drawImage(im,p.ci*320+p.px-27,(p.ri===5?0:p.ri*288)+p.py-27,54,54,q+5,t+22,108,108);z.strokeStyle='#ff504a';z.beginPath();z.moveTo(q+53,t+76);z.lineTo(q+65,t+76);z.moveTo(q+59,t+70);z.lineTo(q+59,t+82);z.stroke();
 }
 fs.writeFileSync(path.join(out,'figuras-'+job+'.png'),board.toBuffer('image/png'));fs.writeFileSync(path.join(out,'maos-'+job+'-prova.png'),proof.toBuffer('image/png'));console.log({job,points:53,anatomical:measure.inspection.anatomical});
}}
main().catch(e=>{console.error(e);process.exitCode=1});
