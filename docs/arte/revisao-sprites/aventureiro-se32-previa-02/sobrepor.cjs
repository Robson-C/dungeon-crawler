'use strict';
const fs=require('node:fs'),path=require('node:path');
const {createCanvas,loadImage}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const pose=require('../aventureiro-se32-esqueleto-02/pose.json').projection;
const file=f=>path.join(__dirname,f);
async function main(){
 const src=await loadImage(file('pintura-02.png'));
 const board=createCanvas(1080,584),c=board.getContext('2d');
 c.fillStyle='#0d1d24';c.fillRect(0,0,1080,584);
 for(let i=0;i<2;i++){
  const x=270+540*i;
  c.font='bold 22px Georgia';c.fillStyle=i?'#f7c579':'#e1edec';c.textAlign='center';
  c.fillText(i?'Guia aprovado sobre a pintura':'Proposta · 3:2',x,38);
  c.save();c.translate(x,36);c.scale(2,2);c.translate(-160,0);
  c.drawImage(src,189,67,764,1103,66,37,158,228);
  if(i)for(const [side,color] of [['far','#efc080'],['near','#59dfc5']]){
   const pts=pose[side];
   c.lineJoin=c.lineCap='round';
   for (const seq of [['hip','knee','ankle','heel','toe'],['shoulder','elbow','hand']]){
    c.beginPath();for(const name of seq)c.lineTo(...pts[name]);
    c.strokeStyle='#08171d';c.lineWidth=2.75;c.stroke();c.strokeStyle=color;c.lineWidth=1.6;c.stroke();
    for(const name of seq){c.beginPath();c.arc(...pts[name],2.6,0,Math.PI*2);c.fillStyle=color;c.fill();c.strokeStyle='#08171d';c.lineWidth=.9;c.stroke()}
   }
  }
  c.restore();
 }
 fs.writeFileSync(file('guia-pintura.png'),board.toBuffer('image/png'));
}
main().catch(e=>{console.error(e);process.exitCode=1});
