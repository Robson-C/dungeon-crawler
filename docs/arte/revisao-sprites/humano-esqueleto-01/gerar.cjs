const {cycle,draw,step,floor,dt}=require('./rig.js'),fs=require('fs'),path=require('path');
const {createCanvas}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const save=(f,b)=>fs.writeFileSync(path.join(__dirname,f),b);
const W=320,H=288;
async function generate(){
 save('poses.json',JSON.stringify({step,floor,dt,cycle},null,2));
 for(const [file,cols,opt] of [['quadros',4,{}],['espelho',4,{mirror:true,blade:true}],['fases',4,{color:true,guides:true}],['normal',1,{}],['lento',1,{color:true,guides:true}]]){
  const w=W*cols,h=H*8/cols,c=createCanvas(w,h),g=c.getContext('2d');
  for(const p of cycle){
    g.save();g.translate(p.i%cols*W,Math.floor(p.i/cols)*H);g.fillStyle='#10212a';g.fillRect(0,0,W,H);
    g.fillStyle='#587074';g.fillRect(0,264,W,1);
    if(cols===1)for(let j=-2;j<4;j++)g.fillRect(218+(4*j+1-p.i)*step-1,265,2,7);
    g.fillStyle='#f4d199';g.font='bold 15px Arial';g.fillText('5:'+p.i,14,25);draw(g,p,opt);g.restore();
  }
  if(cols>1)save(file+'.png',c.toBuffer('image/png'));
  else save(file+'.webp',await sharp(Buffer.from(g.getImageData(0,0,w,h).data),{raw:{width:w,height:h,channels:4,pageHeight:H}}).webp({lossless:true,loop:0,delay:cycle.map(p=>file==='normal'?63-p.i%2:250)}).toBuffer());
 }
}
generate().catch(e=>{console.error(e);process.exitCode=1});
