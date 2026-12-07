"use strict";
// Packs complete painted frames. Only whole-figure uniform scaling/translation;
// no limb rotation, shape deformation, recolouring or generated drawing here.
const fs=require('node:fs'),path=require('node:path');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const {createCanvas,ImageData}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
if(!/^draconic-personalizado-(guardian|elementalist|alchemist|berserker|healer|blacksmith|scholar|monk|accumulator)$/.test(process.argv[2]||'')||!process.argv[3])throw Error('Supply draconic-personalizado-class directory and output name explicitly');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'assets/characters',process.argv[2]);
const jobs=[process.argv[3]],heights=[236,232,234,238,236,232,234,238];
function keepWholeFigure(data,width,height){
  const seen=new Uint8Array(width*height),queue=new Int32Array(width*height),components=[];
  for(let start=0;start<seen.length;start++){
    if(seen[start]||data[start*4+3]<32)continue;
    let head=0,tail=1;queue[0]=start;seen[start]=1;
    while(head<tail){const p=queue[head++],x=p%width,y=Math.floor(p/width);
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
        const nx=x+dx,ny=y+dy,next=ny*width+nx;
        if(nx<0||ny<0||nx>=width||ny>=height||seen[next]||data[next*4+3]<32)continue;
        seen[next]=1;queue[tail++]=next;
      }
    }
    components.push(Array.from(queue.subarray(0,tail)));
  }
  const largest=Math.max(0,...components.map(c=>c.length)),primary=components.find(c=>c.length===largest)||[],threshold=Math.max(12,largest*.0005),keep=new Uint8Array(width*height);
  let primaryTop=height,primaryBottom=0;for(const p of primary){const y=Math.floor(p/width);primaryTop=Math.min(primaryTop,y);primaryBottom=Math.max(primaryBottom,y);}
  function belongs(component){if(component.length<threshold)return false;let y0=height,y1=0;for(const p of component){const y=Math.floor(p/width);y0=Math.min(y0,y);y1=Math.max(y1,y);}const cy=(y0+y1)/2;return cy>=primaryTop-height*.01&&cy<=primaryBottom+height*.01||component.length>=largest*.03&&y1-y0>=height*.08;}
  // Painted accessories can have transparent gaps: retain meaningful disconnected
  // bones/accessories; discard only tiny alpha islands, never just the torso.
  for(const component of components)if(belongs(component))for(const p of component){const x=p%width,y=Math.floor(p/width);
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const nx=x+dx,ny=y+dy;if(nx>=0&&ny>=0&&nx<width&&ny<height)keep[ny*width+nx]=1;}
  }
  for(let p=0;p<keep.length;p++)if(!keep[p])data.fill(0,p*4,p*4+4);
}
async function main(){
  const report=[];
  for(const job of jobs){
    const cells=[],records=[],proof=createCanvas(1280,656),ctx=proof.getContext('2d');
    ctx.fillStyle='#18272d';ctx.fillRect(0,0,1280,656);
    for(let frame=0;frame<8;frame++){
      const file=`sources/${job}-${frame}.png`,input=await sharp(path.join(dir,file)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
      const {data,info}=input;keepWholeFigure(data,info.width,info.height);
      let x0=info.width,y0=info.height,x1=-1,y1=-1;
      for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++)if(data[(y*info.width+x)*4+3]>32){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
      if(x1<0)throw Error('Empty frame '+file);
      const bounds={left:x0,top:y0,width:x1-x0+1,height:y1-y0+1};let sum=0,count=0;
      for(let y=y0;y<y0+bounds.height*.18;y++)for(let x=x0;x<=x1;x++)if(data[(y*info.width+x)*4+3]>64){sum+=x;count++;}
      const scale=heights[frame]/bounds.height,headCenter=sum/count;
      const image=await sharp(data,{raw:info}).extract(bounds).resize({height:heights[frame]}).png().toBuffer(),meta=await sharp(image).metadata();
      const left=Math.round(172-(headCenter-x0)*scale),top=264-meta.height;
      if(left<0||left+meta.width>320||top<0)throw Error('Clipped frame '+file);
      const cell=await sharp({create:{width:320,height:288,channels:4,background:'#00000000'}}).composite([{input:image,left,top}]).png().toBuffer();
      cells.push({input:cell,left:frame*320,top:0});
      const x=(frame%4)*320,y=Math.floor(frame/4)*328;
      ctx.putImageData(new ImageData(Uint8ClampedArray.from(await sharp(cell).ensureAlpha().raw().toBuffer()),320,288),x,y+25);ctx.fillStyle='#f2d49b';ctx.font='16px Georgia';ctx.fillText(`${job} · ${frame+1}`,x+8,y+18);
      ctx.strokeStyle='#9bb6bc30';ctx.lineWidth=1;ctx.font='11px sans-serif';
      for(let tick=40;tick<320;tick+=40){ctx.beginPath();ctx.moveTo(x+tick,y+25);ctx.lineTo(x+tick,y+313);ctx.stroke();ctx.fillText(String(tick),x+tick+2,y+39);}
      for(let tick=40;tick<288;tick+=40){ctx.beginPath();ctx.moveTo(x,y+25+tick);ctx.lineTo(x+320,y+25+tick);ctx.stroke();ctx.fillText(String(tick),x+2,y+23+tick);}
      records.push({frame,file,bounds,scale,left,top,width:meta.width,height:meta.height,baseline:264});
    }
    const raw=await sharp({create:{width:2560,height:288,channels:4,background:'#00000000'}}).composite(cells).raw().toBuffer();
    for(let p=0;p<raw.length;p+=4)if(raw[p+3]===0)raw.fill(0,p,p+3);
    await sharp(raw,{raw:{width:2560,height:288,channels:4}}).webp({lossless:true}).toFile(path.join(dir,job+'.webp'));
    fs.writeFileSync(path.join(dir,job+'-registration.png'),proof.toBuffer('image/png'));report.push({job,frames:8,cell:[320,288],records});
  }
  fs.writeFileSync(path.join(dir,'lateral-placements.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({result:'prepared',jobs,frames:8}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
