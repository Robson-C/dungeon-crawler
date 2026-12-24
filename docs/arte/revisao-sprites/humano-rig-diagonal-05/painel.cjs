const fs=require('fs'),path=require('path'),{loadImage,createCanvas}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
(async()=>{
 const art=await Promise.all(['pintura','originais','figuras'].map(f=>loadImage(path.join(__dirname,f+'.png'))));
 const c=createCanvas(900,656),g=c.getContext('2d');g.fillStyle='#0a171c';g.fillRect(0,0,900,656);g.textAlign='center';
 for(let n=0;n<3;n++){
  const x=n*300;g.fillStyle='#f9d096';g.font='bold 21px Georgia';g.fillText(['Pintura original','Prévia 04','Prévia 05'][n],x+150,33);
  for(let k=0;k<2;k++){
   const y=46+k*305;g.fillStyle='#152831';g.fillRect(x+2,y,296,301);
   g.drawImage(art[n],10,k*288,300,288,x,y,300,288);
   g.fillStyle='#c6d4cb';g.font='16px Georgia';g.fillText(k?'Guardião':'Aventureiro',x+150,y+286);
  }
 }
 fs.writeFileSync(path.join(__dirname,'painel.png'),c.toBuffer('image/png'))
})().catch(e=>{console.error(e);process.exitCode=1})
