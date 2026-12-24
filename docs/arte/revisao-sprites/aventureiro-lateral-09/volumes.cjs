const {createCanvas}=require(require.resolve('@napi-rs/canvas',{paths:[require('path').dirname(process.execPath)]}));
const rig=require('../humano-esqueleto-01/rig.js');
const c=createCanvas(1280,1152),g=c.getContext('2d');g.fillStyle='#79919a';g.fillRect(0,0,1280,1152);
for(const [j,i] of [4,5,2,3].entries()){
 g.save();g.scale(2,2);g.translate(j%2*320,Math.floor(j/2)*288);
 const p=rig.cycle[i];
 function stroke(a,b,r,fill){g.strokeStyle=fill;g.lineCap='round';g.lineWidth=r;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}
 for(const [side,tone] of [['far','#211417'],['near','#b97948']]){
  const s=p[side];
  stroke(s.hip,s.knee,31,tone);stroke(s.knee,s.ankle,23,tone);stroke(s.heel,s.toe,13,tone);stroke(s.ankle,s.heel,17,tone)
 }
 stroke(p.far.shoulder,p.far.elbow,21,'#393021');stroke(p.far.elbow,p.far.hand,16,'#643a28');
 stroke(p.hip,p.neck,53,'#6c3d2c');stroke(p.head,p.head,53,'#f4ba88');
 stroke(p.near.shoulder,p.near.elbow,23,'#888241');stroke(p.near.elbow,p.near.hand,17,'#f4ba88');stroke(p.near.hand,p.near.hand,22,'#6c3d2c');g.restore();
}
require('fs').writeFileSync(require('path').join(__dirname,'fontes/guia-volumes.png'),c.toBuffer('image/png'))
