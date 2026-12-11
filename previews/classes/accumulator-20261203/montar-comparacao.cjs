// Presentation layout only: no sprite anatomy, paint or pixels are synthesized.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require(require.resolve('sharp', {paths:[path.dirname(process.execPath)]}));
const {createCanvas, loadImage, GlobalFonts} = require(require.resolve('@napi-rs/canvas', {paths:[path.dirname(process.execPath)]}));
async function main() {
  const root = path.resolve(__dirname, '../../..');
  GlobalFonts.registerFromPath(path.join(root,'assets/fonts/lora-variable.ttf'),'Preview Lora');
  const board = createCanvas(1600,830), ctx = board.getContext('2d');
  ctx.fillStyle='#172227'; ctx.fillRect(0,0,1600,830);
  ctx.textAlign='center'; ctx.fillStyle='#eed8ad'; ctx.font='600 32px "Preview Lora"';
  ctx.fillText('HUMANO — ACUMULADOR',800,49);
  ctx.font='18px "Preview Lora"'; ctx.fillStyle='#b4c0c0';
  ctx.fillText('Uma pose parada por opção • mesma altura para comparação',800,83);
  const options=[['Referência provisória','Aventureiro usado na Principal','referencia-provisoria.png'],['A · Relicário','Casaco escuro, bronze e talismãs','proposta-a.png'],['B · Colecionador','Colete, bolsos e bolsas compactas','proposta-b.png'],['C · Condutor','Azul-petróleo e amuletos repetidos','proposta-c.png']];
  const report=[];
  for(let i=0;i<options.length;i++) {
    const [name,desc,file]=options[i], left=i*400, center=left+200;
    ctx.fillStyle=i%2?'#1d2a30':'#1a272c';ctx.fillRect(left+12,105,376,690);
    ctx.font='600 26px "Preview Lora"';ctx.fillStyle='#f0d298';ctx.fillText(name,center,145);
    ctx.font='16px "Preview Lora"';ctx.fillStyle='#c3ccca';ctx.fillText(desc,center,177);
    const input=path.join(__dirname,file);
    const {data,info}=await sharp(input).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    let x0=info.width,y0=info.height,x1=-1,y1=-1,clear=0,opaque=0;
    for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++){
      const a=data[(y*info.width+x)*4+3];if(a===0)clear++;if(a===255)opaque++;
      if(a>16){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
    }
    if(x1<0||clear===0)throw Error('Invalid transparent sprite '+file);
    const crop={left:x0,top:y0,width:x1-x0+1,height:y1-y0+1};
    const image=await loadImage(await sharp(input).extract(crop).png().toBuffer());
    const h=380,w=h*image.width/image.height;
    ctx.imageSmoothingEnabled=i!==0;ctx.drawImage(image,center-w/2,585-h,w,h);
    ctx.strokeStyle='#344349';ctx.beginPath();ctx.moveTo(left+40,587);ctx.lineTo(left+360,587);ctx.stroke();
    ctx.font='14px "Preview Lora"';ctx.fillStyle='#aab9b9';ctx.fillText(i===0?'Referência ampliada':'Proposta ampliada',center,614);
    const sh=112,sw=sh*image.width/image.height;ctx.imageSmoothingEnabled=i!==0;
    ctx.drawImage(image,center-sw/2,751-sh,sw,sh);
    ctx.font='13px "Preview Lora"';ctx.fillStyle='#aab9b9';ctx.fillText('112 px de altura',center,777);
    report.push({file,width:info.width,height:info.height,clearPixels:clear,opaquePixels:opaque,bounds:crop});
  }
  fs.writeFileSync(path.join(__dirname,'comparacao-acumulador.png'),board.toBuffer('image/png'));
  fs.writeFileSync(path.join(__dirname,'validacao.json'),JSON.stringify({purpose:'Arte conceitual estática; não é captura do navegador nem validação de animações.',options:report},null,2)+'\n');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
