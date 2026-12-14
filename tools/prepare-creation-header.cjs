"use strict";
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]})),root=path.resolve(__dirname,'..');
async function main(){
 const generated=process.argv[2];assert(generated,'Pass the built-in image edit output');const dir=path.join(root,'assets/creation-localized'),source=path.join(dir,'background.webp'),target=path.join(dir,'background-v2.webp'),region={left:640,top:64,width:392,height:35};
 const original=await sharp(source).metadata(),edited=await sharp(generated).metadata();assert.equal(edited.width,original.width);assert.equal(edited.height,original.height);
 fs.copyFileSync(generated,path.join(dir,'header-no-ornament-source.png'));
 await sharp(source).composite([{input:await sharp(generated).extract(region).png().toBuffer(),left:region.left,top:region.top}]).webp({lossless:true}).toFile(target);
 const a=await sharp(source).ensureAlpha().raw().toBuffer(),b=await sharp(target).ensureAlpha().raw().toBuffer();let protectedPixels=0;
 for(let y=0;y<original.height;y++)for(let x=0;x<original.width;x++)if(x<region.left||x>=region.left+region.width||y<region.top||y>=region.top+region.height){const p=(y*original.width+x)*4;assert(a.subarray(p,p+4).equals(b.subarray(p,p+4)));protectedPixels++;}
 const sha=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
 const receipt={task:'P-CRIACAO-ORNAMENTO-RESOLUCAO-20261212',mode:'built-in image_gen edit; localized lossless composite',source:'assets/creation-localized/background.webp',generated:'header-no-ornament-source.png',target:'assets/creation-localized/background-v2.webp',region,width:original.width,height:original.height,protectedPixels,hashes:{source:sha(source),generated:sha(generated),target:sha(target)},prompt:'Remove only the horizontal gold flourish and diamond below the empty creation title. Restore crisp matching basalt and simple lower rim, matching cave where the diamond protruded. Retain plaque silhouette, borders, scene, altar, attributes; no lettering or blur.'};
 fs.writeFileSync(path.join(dir,'header-no-ornament.json'),JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify({target:receipt.target,protectedPixels,region}));
}
main().catch(e=>{console.error(e);process.exitCode=1});
