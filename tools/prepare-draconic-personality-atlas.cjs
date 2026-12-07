// Offline atlas packing only. Each pose is an intact AI-drawn whole body.
// No articulation, deformation or painted weapon is synthesized here.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const {createCanvas,ImageData} = require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
if(!/^draconic-personalizado-(guardian|elementalist|alchemist|berserker|healer|blacksmith|scholar|monk|accumulator)$/.test(process.argv[2]||'')||!process.argv[3])throw Error('Supply draconic-personalizado-class directory and output name explicitly');
const root=path.resolve(__dirname,'..'), dir=path.join(root,'assets/characters',process.argv[2]);
const {rowCuts,columnCuts:findColumnCuts}=require('./draconic-personality-grid.cjs');
const sourceGrid=fs.existsSync(path.join(dir,'source-grid.json'))?JSON.parse(fs.readFileSync(path.join(dir,'source-grid.json'))):{};
const selected=fs.existsSync(path.join(dir,'source-selection.json'))?JSON.parse(fs.readFileSync(path.join(dir,'source-selection.json'))):{};
const views=['east','south','north','southeast','northeast'];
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
  const placements=[], cells=[];
  for(const [row,view] of views.entries()){
    const source=path.join(dir,selected[view]||('sources/'+view+'.png')), meta=await sharp(source).metadata(),cuts=await rowCuts(source,3);
    const poses=[],xCuts=[];for(let line=0;line<3;line++)xCuts.push(await findColumnCuts(source,cuts[line],cuts[line+1]-cuts[line],3));
    for(let pose=0;pose<9;pose++){
      const col=pose%3,line=Math.floor(pose/3),left=xCuts[line][col],columnCuts=sourceGrid[view]?.[col]||cuts,top=columnCuts[line];
      const width=xCuts[line][col+1]-left,height=columnCuts[line+1]-top;
      const {data,info}=await sharp(source).extract({left,top,width,height}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
      keepWholeFigure(data,width,height);
      let x0=width,y0=height,x1=-1,y1=-1;
      for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(data[(y*width+x)*4+3]>32){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
      if(x1<0)throw Error('Empty cell '+view+':'+pose);
      // Hair/head centroid is only an offline registration guide. Frames keep
      // one common scale per view; no per-pose stretch or independent limbs.
      let sum=0,count=0;
      for(let y=y0;y<y0+(y1-y0)*.17;y++)for(let x=x0;x<=x1;x++){const a=data[(y*width+x)*4+3];if(a>64){sum+=x;count++;}}
      poses.push({data,info,bounds:{left:x0,top:y0,width:x1-x0+1,height:y1-y0+1},headX:sum/count,sourceCell:{file:selected[view]||("sources/"+view+".png"),left,top,width,height}});
    }
    const correction=path.join(dir,'sources',view+'-opposite.png');
    if(fs.existsSync(correction)){
      const cm=await sharp(correction).metadata();
      for(let index=0;index<2;index++){
        const left=Math.round(index*cm.width/2),width=Math.round((index+1)*cm.width/2)-left;
        const raw=await sharp(correction).extract({left,top:0,width,height:cm.height}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
        keepWholeFigure(raw.data,raw.info.width,raw.info.height);
        let x0=width,y0=cm.height,x1=0,y1=0;
        for(let y=0;y<cm.height;y++)for(let x=0;x<width;x++)if(raw.data[(y*width+x)*4+3]>32){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
        // Uniformly match the replaced pose's height, preserving the new
        // whole-body drawing's proportions. No limb mirroring or deformation.
        const p=3+index,target=poses[p].bounds.height;
        const resized=await sharp(raw.data,{raw:raw.info}).extract({left:x0,top:y0,width:x1-x0+1,height:y1-y0+1}).resize({height:target}).raw().toBuffer({resolveWithObject:true});
        let sum=0,count=0;
        for(let y=0;y<resized.info.height*.17;y++)for(let x=0;x<resized.info.width;x++)if(resized.data[(y*resized.info.width+x)*4+3]>64){sum+=x;count++;}
        poses[p]={data:resized.data,info:resized.info,bounds:{left:0,top:0,width:resized.info.width,height:resized.info.height},headX:sum/count,
          sourceCell:{file:view+'-opposite.png',left,top:0,width,height:cm.height}};
      }
    }
    const scale=236/poses[0].bounds.height;
    const proof=createCanvas(960,864),ink=proof.getContext('2d');ink.fillStyle='#1a292f';ink.fillRect(0,0,960,864);
    for(const [pose,p]of poses.entries()){
      const width=Math.round(p.bounds.width*scale),height=Math.round(p.bounds.height*scale);
      const headTarget=pose>=1&&pose<=4?178:pose>=5&&pose<=7?174:169;
      const left=Math.round(headTarget-(p.headX-p.bounds.left)*scale),baseline=pose===2||pose===4?261:264,top=baseline-height;
      if(left<0||left+width>320||top<0)throw Error('Frame clipping '+view+':'+pose+' '+JSON.stringify({left,top,width,height}));
      const input=await sharp(p.data,{raw:p.info}).extract(p.bounds).resize(width,height,{fit:'fill'}).png().toBuffer();
      const cell=await sharp({create:{width:320,height:288,channels:4,background:'#00000000'}}).composite([{input,left,top}]).png().toBuffer();
      cells.push({input:cell,left:pose*320,top:row*288});
      placements.push({view,row,pose,sourceCell:p.sourceCell,bounds:p.bounds,scale,left,top,width,height,baseline});
      const x=(pose%3)*320,y=Math.floor(pose/3)*288;ink.putImageData(new ImageData(Uint8ClampedArray.from(await sharp(cell).ensureAlpha().raw().toBuffer()),320,288),x,y);
      ink.strokeStyle='#9ab0b133';ink.lineWidth=1;
      for(let step=0;step<=320;step+=40){ink.beginPath();ink.moveTo(x+step,y);ink.lineTo(x+step,y+288);ink.stroke();}
      for(let step=0;step<=288;step+=40){ink.beginPath();ink.moveTo(x,y+step);ink.lineTo(x+320,y+step);ink.stroke();}
      ink.font='12px sans-serif';ink.fillStyle='#f8dc9e';ink.fillText(view+' '+pose,x+4,y+14);
      for(let step=40;step<320;step+=40)ink.fillText(String(step),x+step+2,y+28);
      for(let step=40;step<288;step+=40)ink.fillText(String(step),x+2,y+step-2);
    }
    fs.writeFileSync(path.join(dir,'registration-'+view+'.png'),proof.toBuffer('image/png'));
  }
  const raw=await sharp({create:{width:2880,height:1440,channels:4,background:'#00000000'}}).composite(cells).raw().toBuffer();
  for(let p=0;p<raw.length;p+=4)if(raw[p+3]===0)raw.fill(0,p,p+3);
  await sharp(raw,{raw:{width:2880,height:1440,channels:4}}).webp({lossless:true}).toFile(path.join(dir,process.argv[3]+'.webp'));
  fs.writeFileSync(path.join(dir,'placements.json'),JSON.stringify({cellWidth:320,cellHeight:288,views,placements},null,2)+'\n');
  console.log(JSON.stringify({result:'prepared',views:5,poses:45,atlas:path.relative(root,path.join(dir,(process.argv[3]||'goblin-adventurer')+'.webp')),size:[2880,1440]}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
