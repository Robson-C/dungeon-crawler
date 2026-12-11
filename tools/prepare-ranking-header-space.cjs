'use strict';
// Normalize a generated upper strip. Keep all lower panel/detail pixels from the original.
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),out=path.join(root,'docs/interface/ranking-catalogo-respiro-20261211');
async function main(){
  const original=path.join(root,'assets/ranking/table-background-v2.webp'),source=path.join(out,'ranking-edit-source.png');
  // Join at the existing bronze divider, not across the middle of the stone texture.
  const region={left:0,top:0,width:1672,height:579},sourceRegion={...region};
  const patch=await sharp(source).extract(sourceRegion).png().toBuffer();
  const result=await sharp(original).ensureAlpha().composite([{input:patch,left:0,top:0}]).webp({lossless:true}).toBuffer();
  const target='assets/ranking/table-background-v3.webp';fs.writeFileSync(path.join(root,target),result);
  const a=await sharp(original).ensureAlpha().raw().toBuffer(),b=await sharp(result).ensureAlpha().raw().toBuffer();let changedInside=0,changedOutside=0;
  for(let y=0;y<941;y++)for(let x=0;x<1672;x++){const i=(y*1672+x)*4;if(a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2]&&a[i+3]===b[i+3])continue;if(y<579)changedInside++;else changedOutside++;}
  assert.equal(changedOutside,0,'Lower table, divider and details must remain exactly original');
  const report={builtInImagegen:true,source:'ranking-edit-source.png',sourceRegion,target,region,changedInside,changedOutside,bytes:result.length,sha256:crypto.createHash('sha256').update(result).digest('hex'),normalization:'Generated top frame begins near194 instead of requested173; use actual position in CSS. Composite the complete upper panel and join at its existing bronze divider y579; no seam across the middle of the texture. Lower character-details pixels preserved exactly.'};
  fs.writeFileSync(path.join(out,'art.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
}
main().catch(error=>{console.error(error);process.exitCode=1});
