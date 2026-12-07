"use strict";
// Anatomically measured coordinates supplied after visual proof inspection.
// This tool only records the chosen grip, never guesses a hand from alpha.
const fs=require("fs"),path=require("path"),vm=require("vm");
const root=path.resolve(__dirname,".."),[job,file]=process.argv.slice(2),dir=path.join(root,"assets/characters/snowman-"+job),P=job[0].toUpperCase()+job.slice(1),measure=JSON.parse(fs.readFileSync(path.resolve(root,file)));
const angles=[[10,-35,-50,-50,-35,-125,0,55,10],[70,30,-20,15,-10,-75,55,80,65],[-35,-50,-60,-55,-55,-100,-15,55,-35],[40,-15,-20,-10,-20,-90,35,70,40],[0,-35,-35,-35,-35,-125,10,70,20]];
if(measure.frames.length!==5||measure.frames.some(r=>r.length!==9)||measure.lateralHands.length!==8||!measure.inspection?.anatomical)throw Error("Need 45+8 inspected anatomical points");
const record={frames:measure.frames.map((r,ri)=>r.map((p,ci)=>p.length===3?p:[...p,angles[ri][ci]])),lateralHands:measure.lateralHands};
fs.writeFileSync(path.join(dir,"registration.js"),'"use strict";\nconst snowman'+P+'Registration = '+JSON.stringify(record,null,2)+';\n');fs.copyFileSync(path.resolve(root,file),path.join(dir,"hand-inspection.json"));console.log(JSON.stringify({job,points:53,anatomicallyInspected:true}));
