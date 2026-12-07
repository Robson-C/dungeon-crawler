"use strict";
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),out=path.join(root,'previews/races/goblin-personalidade-20261206');
for(const job of process.argv.slice(2)){
 if(job==='adventurer')throw Error('Adventurer is protected');
 const source=path.join(out,'maos-'+job+'.json'),m=JSON.parse(fs.readFileSync(source)),d=path.join(root,'assets/characters/goblin-personalizado-'+job);
 if(m.frames.length!==5||m.frames.some(r=>r.length!==9)||m.lateralHands.length!==8)throw Error('Need 45+8 measured points');
 const P=job[0].toUpperCase()+job.slice(1);fs.writeFileSync(path.join(d,'registration.js'),'"use strict";\n// Manually measured centers; approval evidence in hand-inspection.json.\nconst goblinPersonalizado'+P+'Registration = '+JSON.stringify({frames:m.frames,lateralHands:m.lateralHands},null,2)+';\n');fs.copyFileSync(source,path.join(d,'hand-inspection.json'));console.log({job,points:53,anatomicallyApproved:m.inspection.anatomical});
}
