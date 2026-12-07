"use strict";
// Derive the existing 25-weapon consumer exercise, preserving both historical
// and synchronized baselines. No fixture is captured or overwritten here.
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),file=path.join(root,'validation/goblin-personalidade.cjs');
if(fs.existsSync(file))throw Error('Test already exists; edit explicitly');
let s=fs.readFileSync(path.join(root,'validation/human-personalidade.cjs'),'utf8');
s=s.replace(/^const stats=.*\r?\n/m,'');
const start=s.indexOf("const fixture=JSON.parse"),end=s.indexOf("\nconst weapons=",start);if(start<0||end<0)throw Error('Fixture marker');
s=s.slice(0,start)+`const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/integracao-sprites-20261206.json'))),old=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/goblin-personalidade-preservacao.json')));assert.equal(fixture.origins.length,100);assert.equal(old.origins.length,91);const comparison=canvasFor(raster),historical=await historicalShortSword(),current=run('gameItems.shortSword');const preserved=fixture.origins.filter(e=>e.race!=='goblin'||e.job==='adventurer');assert.equal(preserved.length,91);for(const e of preserved)for(const [key,item]of [['body',null],['current',current],['historical',historical]])assert.equal(poseDigest(art,comparison,e.race,e.job,item),e[key],e.race+'/'+e.job+' synchronized '+key);const migrated=['demon','vampire','anomaly'];const unchangedHistory=old.origins.filter(e=>!migrated.includes(e.race));assert.equal(unchangedHistory.length,61);for(const e of unchangedHistory)assert.equal(poseDigest(art,comparison,e.race,e.job,historical),e.sha256,e.race+'/'+e.job+' original historical fixture');`+s.slice(end);
s=s.replace("const dir='assets/characters/human-'+job,atlas=dir+'/human-'+job", "const dir='assets/characters/goblin-personalizado-'+job,atlas=dir+'/goblin-personalizado-'+job");
s=s.replaceAll("'human'","'goblin'").replaceAll("'human-'+job","'goblin-'+job");
s=s.replace("assert.equal(run('player.strength'),stats[job][0]);assert.equal(run('player.stamina'),stats[job][1]);",'');
s=s.replace("'previews/races/human-'+job","'previews/races/goblin-personalizado-'+job");
s=s.replaceAll('HUMANO / ','GOBLIN / ').replace('stats:stats[job],','');
s=s.replace("fs.mkdirSync(path.join(root,'.git/codex-evidence/human-personalidade-20261206'),{recursive:true});fs.writeFileSync(path.join(root,'.git/codex-evidence/human-personalidade-20261206/validation-'+jobs.join('-')+'.json')", "fs.writeFileSync(path.join(root,'previews/races/goblin-personalidade-20261206/validation-'+jobs.join('-')+'.json')");
s=s.replace('preservedPoses:6552','synchronizedReferencePoses:19656,historicalAdditionalPoses:4392,baseline:"P-SINCRONIZACAO-20261206; historical fixture intact; 30 intentional migrated origins checked against synchronized reference"');
if(s.includes('stats[job]')||s.includes('human-')||s.includes("'human'"))throw Error('Unadapted human marker');
fs.writeFileSync(file,s);console.log({created:path.relative(root,file),historicalFixtureRewritten:false});
