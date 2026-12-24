const {createCanvas}=require(require.resolve('@napi-rs/canvas',{paths:[require('path').dirname(process.execPath)]}));
const rig=require('../humano-esqueleto-01/rig.js');
for(const start of [0,4]){
 const c=createCanvas(1280,1152),ctx=c.getContext('2d');ctx.fillStyle='#192631';ctx.fillRect(0,0,1280,1152);
 for(let j=0;j<4;j++){ctx.save();ctx.scale(2,2);ctx.translate(j%2*320,Math.floor(j/2)*288);rig.draw(ctx,rig.cycle[start+j],{color:true});ctx.restore()}
 require('fs').writeFileSync(require('path').join(__dirname,'fontes/guia-'+start+'.png'),c.toBuffer('image/png'))
}
