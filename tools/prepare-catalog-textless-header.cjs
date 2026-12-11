'use strict';
// Only compositing/encoding. The actual text removal is the preserved imagegen source.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),folder=path.join(root,'docs/interface/tipografia-cabecalhos-a-20261211');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
async function main(){
  const source=path.join(folder,'catalog-textless-source.png');
  // Includes all letter silhouettes and their shadows; excludes the existing gold ornaments.
  const region={left:642,top:0,width:390,height:88};
  const patch=await sharp(source).resize(1672,941,{fit:'fill'}).extract(region).png().toBuffer();
  const entries=[];
  for(const file of ['assets/catalog/skills/items-background.png','assets/catalog/skills/background.png','assets/catalog/enemies/background.png']){
    const target=file.replace('.png','-textless.webp'),original=fs.readFileSync(path.join(root,file));
    const result=await sharp(original).ensureAlpha().composite([{input:patch,left:region.left,top:region.top}]).webp({lossless:true}).toBuffer();
    fs.writeFileSync(path.join(root,target),result);
    const a=await sharp(original).ensureAlpha().raw().toBuffer(),b=await sharp(result).ensureAlpha().raw().toBuffer();
    let changedInside=0,changedOutside=0;
    for(let y=0;y<941;y++)for(let x=0;x<1672;x++){
      const i=(y*1672+x)*4;
      if(a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2]&&a[i+3]===b[i+3])continue;
      if(x>=region.left&&x<region.left+region.width&&y<region.height)changedInside++;else changedOutside++;
    }
    assert.equal(changedOutside,0);
    entries.push({original:file,target,originalSha256:sha(original),targetSha256:sha(result),bytes:result.length,changedInside,changedOutside});
  }
  const report={mode:'built-in imagegen; crop/composite/lossless encode only',source:'catalog-textless-source.png',sourceSha256:sha(fs.readFileSync(source)),region,entries};
  fs.writeFileSync(path.join(folder,'art.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
}
main().catch(error=>{console.error(error);process.exitCode=1});
