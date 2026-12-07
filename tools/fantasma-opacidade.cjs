"use strict";
// Only ghost renderers and ghost profile consumers; original atlas alpha intact.
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..');
function adaptRenderer(s){
 s=s.replaceAll('if(flashing)context.globalAlpha=.45;','context.globalAlpha *= .7 * (flashing ? .45 : 1);');
 return s.replace('context.drawImage(sheet,0,0,320,288,0,0,320,288);return true;','context.save();context.globalAlpha *= .7;context.drawImage(sheet,0,0,320,288,0,0,320,288);context.restore();return true;');
}
if(require.main===module)for(const job of process.argv.slice(2)){
 const p=path.join(root,'assets/characters/ghost-'+job+'/renderer.js');fs.writeFileSync(p,adaptRenderer(fs.readFileSync(p,'utf8')));
}
module.exports={adaptRenderer};
