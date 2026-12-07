"use strict";
// Packs complete generated figures with the established whole-body packers.
// Never paints, bends or builds character parts. Runtime activation is separate.
const fs=require('fs'),path=require('path'),vm=require('vm'),{spawnSync}=require('child_process');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const {rowCuts}=require('./ghost-grid.cjs');
const root=path.resolve(__dirname,'..'),task='F2-GOBLIN-PERSONALIDADE-20261206';
const jobs=['guardian','elementalist','alchemist','berserker','healer','blacksmith','scholar','monk','accumulator'];
const keys=['east','south','north','southeast','northeast','lateral-first','lateral-opposite'];
const P=s=>s[0].toUpperCase()+s.slice(1);
function run(file,args){const r=spawnSync(process.execPath,[file,...args],{cwd:root,encoding:'utf8'});if(r.status)throw Error(r.stdout+r.stderr);}
function dir(job){if(!jobs.includes(job))throw Error('Unreserved class '+job);return path.join(root,'assets/characters/goblin-personalizado-'+job);}
async function prepare(job){
 const d=dir(job);for(const k of keys){if(!fs.existsSync(path.join(d,'sources',k+'.png')))throw Error('Missing source '+job+'/'+k);}
 for(const [part,start]of [['first',0],['opposite',4]]){const file=path.join(d,'sources/lateral-'+part+'.png'),m=await sharp(file).metadata(),cuts=await rowCuts(file,2);for(let i=0;i<4;i++){const col=i%2,left=Math.round(col*m.width/2),right=Math.round((col+1)*m.width/2),row=Math.floor(i/2);await sharp(file).extract({left,top:cuts[row],width:right-left,height:cuts[row+1]-cuts[row]}).png().toFile(path.join(d,'sources',job+'-'+(start+i)+'.png'));}}
 run('tools/prepare-ghost-atlas.cjs',['goblin-personalizado-'+job,'goblin-personalizado-'+job]);
 run('tools/prepare-ghost-lateral.cjs',['goblin-personalizado-'+job,job]);
 const old=path.join(root,'assets/characters/goblin-'+job),n=P(job);let renderer=fs.readFileSync(path.join(old,'renderer.js'),'utf8').replaceAll('Goblin'+n,'GoblinPersonalizado'+n).replaceAll('goblin'+n,'goblinPersonalizado'+n).replaceAll('goblin-'+job,'goblin-personalizado-'+job);
 fs.writeFileSync(path.join(d,'renderer.js'),renderer);
 const identity=JSON.parse(fs.readFileSync(path.join(d,'identity.json'))),requests=keys.map(k=>JSON.parse(fs.readFileSync(path.join(d,'sources',k+'.json'))));
 fs.writeFileSync(path.join(d,'prompts.json'),JSON.stringify({task,tool:'imagegen integrated',identity,requests},null,2)+'\n');
 console.log(JSON.stringify({job,prepared:true,active:false,poses:53}));
}
async function check(job){const d=dir(job),box={};vm.runInNewContext(fs.readFileSync(path.join(d,'registration.js'),'utf8')+';this.r=goblinPersonalizado'+P(job)+'Registration',box);const failures=[];for(const [file,width,points]of [['goblin-personalizado-'+job+'.webp',2880,box.r.frames.flatMap((r,ri)=>r.map(([x,y],ci)=>({ri,ci,x,y})))],[job+'.webp',2560,box.r.lateralHands.map(([x,y],ci)=>({ri:0,ci,x,y}))]]){const b=await sharp(path.join(d,file)).ensureAlpha().raw().toBuffer();for(const p of points){const alpha=b[((p.ri*288+p.y)*width+p.ci*320+p.x)*4+3];if(!Number.isFinite(alpha)||alpha<96)failures.push({file,...p,alpha});}}
 for(const f of ['registration.js','renderer.js'])run('--check',[path.join(d,f)]);
 fs.writeFileSync(path.join(d,'essential.json'),JSON.stringify({task,job,points:53,failures,note:'Alpha contact supplements anatomical visual inspection; never proves anatomy.'},null,2)+'\n');console.log(JSON.stringify({job,failures}));if(failures.length)process.exitCode=1;
}
function integrate(job){const d=dir(job),n=P(job);if(!JSON.parse(fs.readFileSync(path.join(d,'hand-inspection.json'))).inspection?.anatomical)throw Error('Manual anatomical inspection required');if(JSON.parse(fs.readFileSync(path.join(d,'essential.json'))).failures.length)throw Error('Contact check failed');for(const file of ['gameplay-art.js','index.html']){const p=path.join(root,file),before=fs.readFileSync(p,'utf8');let after;if(file==='gameplay-art.js'){const profile='"goblin-'+job+'": {sheet:"assets/characters/goblin-'+job+'/goblin-'+job+'.webp"';if(!before.includes(profile))throw Error('Profile marker changed '+job);after=before.replace(profile,'"goblin-'+job+'": {sheet:"assets/characters/goblin-personalizado-'+job+'/goblin-personalizado-'+job+'.webp"');const factory='typeof createGoblin'+n+'Art === "function" ? createGoblin'+n+'Art(sharedArt)';if(!after.includes(factory))throw Error('Factory marker changed '+job);after=after.replace(factory,'typeof createGoblinPersonalizado'+n+'Art === "function" ? createGoblinPersonalizado'+n+'Art(sharedArt)');}else{after=before;for(const f of ['registration.js','renderer.js']){const from='assets/characters/goblin-'+job+'/'+f;if(!after.includes(from))throw Error('HTML import marker '+from);after=after.replace(from,'assets/characters/goblin-personalizado-'+job+'/'+f);}}fs.writeFileSync(p,after);}console.log(JSON.stringify({job,active:true}));}
(async()=>{const [mode,...args]=process.argv.slice(2);for(const job of args){dir(job);if(mode==='prepare')await prepare(job);else if(mode==='check')await check(job);else if(mode==='integrate')integrate(job);else throw Error('Unknown mode');}})().catch(e=>{console.error(e);process.exitCode=1});
