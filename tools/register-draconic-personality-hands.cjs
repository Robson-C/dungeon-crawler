"use strict";
// Offline measurement suggestions. No body drawing/deformation. Suggestions
// require draconicPersonalized review on the marked full-pose sheets before integration.
const fs=require('fs'),path=require('path'),vm=require('vm');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const {createCanvas,loadImage}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),P=j=>j[0].toUpperCase()+j.slice(1);
function read(file,name){const b={};vm.runInNewContext(fs.readFileSync(file,'utf8')+';this.r='+name,b);return b.r;}
function components(data,width,height){const seen=new Uint8Array(width*height),out=[];
 const skin=i=>data[i*4+3]>150&&data[i*4]>95&&data[i*4+1]>85&&data[i*4+2]>55&&data[i*4]>data[i*4+1]*1.07&&data[i*4]<data[i*4+2]*2.3&&data[i*4+1]>data[i*4+2]*1.04;
 for(let start=0;start<seen.length;start++){if(seen[start]||!skin(start))continue;const q=[start];seen[start]=1;let sumx=0,sumy=0,x0=width,y0=height,x1=0,y1=0;
  for(let n=0;n<q.length;n++){const v=q[n],x=v%width,y=Math.floor(v/width);sumx+=x;sumy+=y;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy,w=yy*width+xx;if(xx<0||xx>=width||yy<0||yy>=height||seen[w]||!skin(w))continue;seen[w]=1;q.push(w);}}
  if(q.length>=8)out.push({x:sumx/q.length,y:sumy/q.length,x0,y0,x1,y1,area:q.length});
 }return out;
}
function suggest(data,w,h,seed,col){const candidates=components(data,w,h).filter(c=>c.y>95||(col===5&&c.y>65&&c.x<150));
 for(const c of candidates)c.distance=Math.hypot(c.x-seed[0],c.y-seed[1])+(c.area>1100?25:0)+(c.y<110&&col!==5?70:0);
 candidates.sort((a,b)=>a.distance-b.distance);const c=candidates[0];let point=seed.slice(0,2);
 if(c&&c.distance<85)point=[Math.round(c.x),Math.round(c.y)];
 // If an occluded anchor has no visible fingertips, retain the nearest opaque
 // projection for review. Never report that fallback as an anatomical proof.
 let alpha=data[(point[1]*w+point[0])*4+3]||0,fallback=false;
 if(alpha<96){fallback=true;let best=null;for(let y=Math.max(4,seed[1]-35);y<Math.min(h-4,seed[1]+35);y++)for(let x=Math.max(4,seed[0]-35);x<Math.min(w-4,seed[0]+35);x++){if(data[(y*w+x)*4+3]<180)continue;const d=Math.hypot(x-seed[0],y-seed[1]);if(!best||d<best.d)best={x,y,d};}if(!best)throw Error('No nearby body');point=[best.x,best.y];}
 return {point:[...point,seed[2]||0],candidate:c||null,fallback,reviewed:false};
}
async function main(){const reviewOnly=process.argv.includes("--review"),allowSuggestions=process.argv.includes("--suggest");for(const job of process.argv.slice(2).filter(a=>!a.startsWith("--"))){
 const d=path.join(root,'assets/characters/draconic-personalizado-'+job),reference=read(path.join(root,'assets/characters/draconic-'+job+'/registration.js'),'draconic'+P(job)+'Registration'),frames=[],laterals=[],report=[];
 const source=await sharp(path.join(d,'draconic-personalizado-'+job+'.webp')).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 for(let r=0;r<5;r++){const row=[];for(let c=0;c<9;c++){const cell=Buffer.alloc(320*288*4);for(let y=0;y<288;y++)source.data.copy(cell,y*320*4,((r*288+y)*2880+c*320)*4,((r*288+y)*2880+c*320+320)*4);const m=suggest(cell,320,288,reference.frames[r][c],c);row.push(m.point);report.push({r,c,...m});}frames.push(row);}
 const side=await sharp(path.join(d,job+'.webp')).ensureAlpha().raw().toBuffer({resolveWithObject:true});for(let c=0;c<8;c++){const cell=Buffer.alloc(320*288*4);for(let y=0;y<288;y++)side.data.copy(cell,y*320*4,(y*2560+c*320)*4,(y*2560+c*320+320)*4);const m=suggest(cell,320,288,reference.lateralHands[c],1);laterals.push(m.point.slice(0,2));report.push({r:5,c,...m});}
 if(reviewOnly){const current=read(path.join(d,'registration.js'),'draconicPersonalized'+P(job)+'Registration');frames.splice(0,frames.length,...current.frames);laterals.splice(0,laterals.length,...current.lateralHands);for(const r of report){r.point=r.r===5?[...current.lateralHands[r.c],0]:current.frames[r.r][r.c];r.fallback=false;}}
 else if(!allowSuggestions&&fs.existsSync(path.join(d,'registration.js')))throw Error('Refusing to replace measured hands; use --suggest explicitly');
 if(!reviewOnly)fs.writeFileSync(path.join(d,'registration.js'),'"use strict";\nconst draconicPersonalized'+P(job)+'Registration = '+JSON.stringify({frames,lateralHands:laterals},null,2)+';\n');if(!reviewOnly)fs.writeFileSync(path.join(d,'hand-suggestions.json'),JSON.stringify({mode:'Offline suggestions; must review all marked poses and correct before integrating',report},null,2));
 const board=createCanvas(2880,1780),ctx=board.getContext('2d');ctx.fillStyle='#17272d';ctx.fillRect(0,0,2880,1780);ctx.drawImage(await loadImage(path.join(d,'draconic-personalizado-'+job+'.webp')),0,0);ctx.drawImage(await loadImage(path.join(d,job+'.webp')),0,1470);for(const m of report){const x=m.c*320+m.point[0],y=(m.r===5?1470:m.r*288)+m.point[1];ctx.strokeStyle=m.fallback?'#ff50e0':'#6affb0';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.moveTo(x-11,y);ctx.lineTo(x+11,y);ctx.moveTo(x,y-11);ctx.lineTo(x,y+11);ctx.stroke();ctx.fillStyle='#ffeeaa';ctx.font='16px sans-serif';ctx.fillText(`${m.r}:${m.c} ${m.point[0]},${m.point[1]}`,m.c*320+5,(m.r===5?1470:m.r*288)+16);}
 fs.writeFileSync(path.join(d,reviewOnly?'hands-final.png':'hands-review.png'),board.toBuffer('image/png'));console.log(JSON.stringify({job,suggested:53,occludedFallbacks:report.filter(r=>r.fallback).length,reviewRequired:!reviewOnly}));
}}
main().catch(e=>{console.error(e);process.exitCode=1;});
