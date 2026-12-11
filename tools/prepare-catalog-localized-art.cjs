'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),out=path.join(root,'docs/catalogo/idiomas-20261211');
async function main(){
  const sheet=await sharp(path.join(out,'header-edit-source.png')).resize(1672,555,{fit:'fill'}).png().toBuffer();
  const shapes=[[[101,32],[347,32],[355,49],[346,65],[100,65],[92,49]],[[309,120],[605,120],[620,135],[620,151],[604,164],[310,164],[298,151],[298,135]],[[675,120],[997,120],[1010,135],[1010,151],[995,164],[676,164],[662,151],[662,135]],[[1065,120],[1360,120],[1375,135],[1375,151],[1359,164],[1066,164],[1052,151],[1052,135]]];
  const mask=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="185">'+shapes.map(points=>'<polygon fill="white" points="'+points.map(p=>p.join(',')).join(' ')+'"/>').join('')+'</svg>');
  const alpha=await sharp(mask).ensureAlpha().raw().toBuffer();
  const sources=['assets/catalog/skills/items-background-textless.webp','assets/catalog/enemies/background-textless.webp','assets/catalog/skills/background-textless.webp'];const reports=[];
  for(const [i,file]of sources.entries()){
    const patch=await sharp(sheet).extract({left:0,top:i*185,width:1672,height:185}).composite([{input:mask,blend:'dest-in'}]).png().toBuffer();
    const target=file.replace('-textless.webp','-localized.webp');
    const data=await sharp(path.join(root,file)).ensureAlpha().composite([{input:patch,left:0,top:0}]).webp({lossless:true}).toBuffer();fs.writeFileSync(path.join(root,target),data);
    const a=await sharp(path.join(root,file)).ensureAlpha().raw().toBuffer(),b=await sharp(data).ensureAlpha().raw().toBuffer();let changedOutside=0,changedInside=0;
    for(let y=0;y<941;y++)for(let x=0;x<1672;x++){const k=(y*1672+x)*4;if([0,1,2,3].some(c=>a[k+c]!==b[k+c])){if(y<185&&alpha[k+3])changedInside++;else changedOutside++;}}
    assert.equal(changedOutside,0);reports.push({original:file,target,changedInside,changedOutside,bytes:data.length,sha256:crypto.createHash('sha256').update(data).digest('hex')});
  }
  fs.writeFileSync(path.join(out,'art.json'),JSON.stringify({builtInImagegen:true,source:'header-edit-source.png',processing:'Resize contact sheet; composite only inner button faces with geometric masks; original rims, scenery and all body pixels preserved.',shapes,reports},null,2));console.log(JSON.stringify({backgrounds:3,changedOutside:0}));
}
main().catch(error=>{console.error(error);process.exitCode=1});
