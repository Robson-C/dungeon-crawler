'use strict';
// Reuse the original geometric UI panel pixel for pixel; only expose restored floor below it.
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),out=path.join(root,'docs/interface/ranking-redistribuicao-20261211');
async function main(){
  const original='assets/ranking/table-background-v3.webp',target='assets/ranking/table-background-v4.webp',shift=27;
  const source=await sharp(path.join(root,original)).ensureAlpha().raw().toBuffer();
  // Mask follows the chamfered, rectilinear UI border, with a small allowance for its stone rim.
  const mask=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941"><path fill="white" d="M110 190H1565L1618 238V898L1571 941H100L54 898V239Z"/></svg>');
  const cutout=await sharp(source,{raw:{width:1672,height:941,channels:4}}).composite([{input:mask,blend:'dest-in'}]).png().toBuffer();
  const raised=await sharp(cutout).extract({left:0,top:shift,width:1672,height:941-shift}).png().toBuffer();
  const floorRegion={left:0,top:835,width:1672,height:106};
  const floor=await sharp(path.join(out,'floor-source.png')).resize(1672,941).extract(floorRegion).png().toBuffer();
  const result=await sharp(path.join(root,original)).ensureAlpha().composite([{input:floor,left:0,top:835},{input:raised,left:0,top:0}]).webp({lossless:true}).toBuffer();
  fs.writeFileSync(path.join(root,target),result);
  const after=await sharp(result).ensureAlpha().raw().toBuffer(),alpha=await sharp(cutout).ensureAlpha().raw().toBuffer();
  let preservedPixels=0,different=0;
  for(let y=shift;y<941;y++)for(let x=0;x<1672;x++){
    const old=(y*1672+x)*4,newIndex=((y-shift)*1672+x)*4;
    if(alpha[old+3]!==255)continue;preservedPixels++;
    if([0,1,2,3].some(c=>source[old+c]!==after[newIndex+c]))different++;
  }
  assert.equal(different,0,'Original panel must translate without any resize or repaint');
  fs.writeFileSync(path.join(out,'art.json'),JSON.stringify({original,target,shift,scale:1,preservedPixels,different,restoredBackground:floorRegion,bytes:result.length,sha256:crypto.createHash('sha256').update(result).digest('hex'),source:'floor-source.png',builtInImagegen:true},null,2));
  console.log(JSON.stringify({shift,scale:1,preservedPixels,different,bytes:result.length}));
}
main().catch(error=>{console.error(error);process.exitCode=1});
