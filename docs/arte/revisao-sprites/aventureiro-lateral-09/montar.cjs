'use strict';
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const dep=n=>require(require.resolve(n,{paths:[path.dirname(process.execPath)]})),sharp=dep('sharp');
const {createCanvas,loadImage}=dep('@napi-rs/canvas'),file=n=>path.join(__dirname,n);
const save=(n,b)=>fs.writeFileSync(file(n),b);
// Folha, quadrante, centro da cabeça na fonte, centro no quadro, altura da figura.
// Ajustes rígidos só na figura inteira. Nos apoios o último pixel da sola encosta no piso.
const selection=[
 [0,0,382,178,221],[0,1,1064,189,233],[6,2,360,177,242],[6,3,1027,183,244],
 [6,0,360,180,221],[6,1,1035,186,234],[5,2,383,183,242],[5,3,1011,183,244]
];
(async()=>{
 const full=createCanvas(2560,288),g=full.getContext('2d'),reg=[];
 for(const [i,[n,j,cx,target,height]] of selection.entries()){
  const input=file('fontes/folha-'+n+'.png'),{width,height:h}=await sharp(input).metadata();
  const ox=j%2*width/2,oy=Math.floor(j/2)*580,qh=j<2?580:h-580;
  const q=await sharp(input).extract({left:ox,top:oy,width:width/2,height:qh}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  let l=width,t=h,r=0,b=0;
  for(let y=0;y<qh;y++)for(let x=0;x<width/2;x++)if(q.data[(y*width/2+x)*4+3]>100){
   l=Math.min(x,l);t=Math.min(y,t);r=Math.max(x,r);b=Math.max(y,b)
  }
  const k=height/(b+1-t),y=(i%4?264:241)-height,x=target-(cx-ox-l)*k;
  console.log(i,l,t,r,b,x.toFixed(1),y, (x+(r-l+1)*k).toFixed(1));
  assert(l>2&&t>2&&r<width/2-3&&b<qh-3&&x>2&&x+(r-l+1)*k<318);
  const png=await sharp(input).extract({left:ox+l-2,top:oy+t-2,width:r-l+5,height:b-t+5}).resize({height:Math.round((b-t+5)*k)}).png().toBuffer();
  const im=await loadImage(png);
  g.drawImage(im,i*320+Math.round(x-2*k),y-1);
  reg.push({pose:i,sheet:n,quadrant:j,source:[ox+l,oy+t,ox+r,oy+b],k,x,y});
 }
 const a=await sharp(full.toBuffer('image/png')).webp({lossless:true}).toBuffer();
 save('previa.webp',a);save('previa-50.webp',await sharp(a).resize(1280).webp({lossless:true}).toBuffer());
 save('enquadramento.json',JSON.stringify(reg,null,2)+'\n');
 const c=createCanvas(1280,576),b=c.getContext('2d');b.fillStyle='#18282b';b.fillRect(0,0,c.width,c.height);
 b.drawImage(full,0,0);b.drawImage(full,-1280,288);save('quadros.png',c.toBuffer('image/png'));
 b.translate(c.width,0);b.scale(-1,1);b.fillRect(0,0,c.width,c.height);
 b.drawImage(full,0,0);b.drawImage(full,-1280,288);save('espelho.png',c.toBuffer('image/png'));
})().catch(e=>{console.error(e);process.exitCode=1});
