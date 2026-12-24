const {createCanvas,loadImage}=require(require.resolve('@napi-rs/canvas',{paths:[require('path').dirname(process.execPath)]}));
const fs=require('fs'),path=require('path');
(async()=>{
const c=createCanvas(990,444),g=c.getContext('2d');
for(const [i,f] of ['assets/characters/explorer/human-adventurer.webp',__dirname+'/proposta-3-2.png',__dirname+'/../aventureiro-se32-previa-02/proposta-3-2.png'].entries()){
const im=await loadImage(fs.readFileSync(f));g.fillStyle=i===1?'#19343b':'#102329';g.fillRect(i*330,0,330,444);g.fillStyle='#ffda9d';g.font='bold 23px Georgia';g.textAlign='center';g.fillText(['Original','Nova prévia','Anterior (02)'][i],165+i*330,35);g.drawImage(im,i?40:680,i?18:882,220,260,i*330,46,330,390)}
fs.writeFileSync(__dirname+'/comparacao.png',c.toBuffer('image/png'))})();
