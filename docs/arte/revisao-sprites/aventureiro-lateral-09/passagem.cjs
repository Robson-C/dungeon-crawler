const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const {loadImage,createCanvas}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const file=n=>path.join(__dirname,n);
async function check(){
 const c=createCanvas(960,440),g=c.getContext('2d');
 g.fillStyle='#142629';g.fillRect(0,0,960,440);
 for(const [j,name] of ['../aventureiro-lateral-08/previa.webp','previa.webp'].entries()){
  const img=await loadImage(file(name));assert.equal(img.width,2560);
  const x=480*j;
  g.fillStyle=j?'#4c3820':'#244044';g.fillRect(x,0,480,48);
  g.font='bold 20px Georgia';g.fillStyle=j?'#ffdc9a':'#edf4f4';g.fillText(j?'09   ·   Desenho inteiro':'08   ·   Montagem anterior',x+20,31);
  g.fillStyle='#526364';g.fillRect(x,408,480,1);
  g.drawImage(img,640,0,320,288,x+20,45,440,396)
 }
 g.fillStyle='#94815a';g.fillRect(479,0,2,440);
 fs.writeFileSync(file('passagem.png'),c.toBuffer('image/png'));
}
check().catch(e=>{console.error(e);process.exitCode=1});
