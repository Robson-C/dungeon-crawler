"use strict";
const fs=require('fs'),path=require('path');
const dir=__dirname,read=n=>JSON.parse(fs.readFileSync(path.join(dir,n))),write=(n,v)=>fs.writeFileSync(path.join(dir,n),JSON.stringify(v,null,2)+'\n');
const p=read('prompts.json');
for(const v of p.variants){
 if(v.originalAttempt){v.opacityEditAttempt={file:v.file,generatedSource:v.generatedSource,sha256:v.sha256,reason:'Edit did not produce broad interior partial alpha; original V2 retained for sharper painting.'};Object.assign(v,v.originalAttempt);delete v.reason;}
 v.previewOpacity=.7;
}
write('prompts.json',p);
write('render-policy.json',{opacity:.7,method:'Canvas globalAlpha on the complete figure when drawing the preview; source PNG alpha remains unchanged.',scope:'Preview composition only. No runtime changed. Carry this policy into approved ghost renderers after identity choice, including all classes and consumers; preserve weapon independence and review Isca multiplication.',sourceLimitation:'Both generated attempts have transparent backgrounds and fading edges, but broad clothing interiors remain predominantly opaque. Do not claim intrinsic interior alpha was generated successfully.'});
let s=fs.readFileSync(path.join(dir,'preparar.cjs'),'utf8');
s=s.replace('ctx.drawImage(im,b.left,b.top,b.width,b.height,x+', 'ctx.save();ctx.globalAlpha=v.previewOpacity||1;ctx.drawImage(im,b.left,b.top,b.width,b.height,x+');
s=s.replace('b.width*s,b.height*s);\n    ctx.fillStyle', 'b.width*s,b.height*s);ctx.restore();\n    ctx.fillStyle');
s=s.replace('ctx.drawImage(ri,x+45+n*146,1032-r.height,r.width,r.height);','ctx.save();ctx.globalAlpha=v.previewOpacity||1;ctx.drawImage(ri,x+45+n*146,1032-r.height,r.width,r.height);ctx.restore();');
fs.writeFileSync(path.join(dir,'preparar.cjs'),s);
