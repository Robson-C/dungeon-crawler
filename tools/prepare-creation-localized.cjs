"use strict";
// ImageGen edits the plaques; retain every source pixel outside the two panels.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]})),root=path.resolve(__dirname,'..');
async function main(){
 const generated=process.argv[2];assert(generated,'Pass the approved ImageGen output');
 const dir=path.join(root,'assets/creation-localized');fs.mkdirSync(dir,{recursive:true});
 const source=path.join(root,'assets/chaos-crawl-creation-floor.png'),target=path.join(dir,'background.webp');
 const original=await sharp(source).metadata(),edited=await sharp(generated).metadata();assert.equal(original.width,edited.width);assert.equal(original.height,edited.height);
 fs.copyFileSync(generated,path.join(dir,'textless-source.png'));
 const regions=[{left:477,top:0,width:710,height:99},{left:152,top:251,width:341,height:548}];
 const patches=[];for(const region of regions)patches.push({input:await sharp(generated).extract(region).png().toBuffer(),left:region.left,top:region.top});
 await sharp(source).composite(patches).webp({lossless:true}).toFile(target);
 const before=await sharp(source).ensureAlpha().raw().toBuffer(),after=await sharp(target).ensureAlpha().raw().toBuffer();let protectedPixels=0;
 for(let y=0;y<original.height;y++)for(let x=0;x<original.width;x++)if(!regions.some(r=>x>=r.left&&x<r.left+r.width&&y>=r.top&&y<r.top+r.height)){
  const p=(y*original.width+x)*4;assert(before.subarray(p,p+4).equals(after.subarray(p,p+4)));protectedPixels++;
 }
 const sha=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
 fs.writeFileSync(path.join(dir,'source.json'),JSON.stringify({task:'P-CRIACAO-IDIOMAS-20261212',mode:'built-in image_gen edit',source:'assets/chaos-crawl-creation-floor.png',generated:'textless-source.png',prompt:'Remove all painted words/numbers only from the top header and left attributes panel; blank crisp basalt plaques, retain borders/rows/colored resistance bands; no blur or new text; preserve dungeon and altar.',regions,protectedPixels,width:original.width,height:original.height,hashes:{original:sha(source),generated:sha(generated),background:sha(target)},note:'No sprite or original file changed; exact original pixels outside the two panels, lossless WebP.'},null,2)+'\n');
 console.log(JSON.stringify({target,protectedPixels,regions,bytes:fs.statSync(target).size}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
