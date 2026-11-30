"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const {setup} = require("./harness.cjs");
const root = path.resolve(__dirname,"..");

async function main(){
  const {run,inventory} = await setup();
  const families=run("enemyFamilies"),types=run("enemyTypes"),active=run("availableEnemyTypes");
  const expected={undead:4,slimes:5,monsters:3,ghosts:4,constructs:5,naturals:3};
  assert.deepEqual(Object.keys(families),Object.keys(expected));
  assert.equal(Object.keys(types).length,24);
  assert.equal(Object.values(types).filter(type=>!type.available).length,19);
  assert.equal(JSON.stringify(active),JSON.stringify(["skeleton","slime","rat","beetle","armor"]));
  assert.equal(JSON.stringify(Object.keys(run("enemyArtData"))),JSON.stringify(active));
  assert.equal(JSON.stringify(Object.keys(run("enemyBaseAttributes"))),JSON.stringify(active));
  for(const [family,count]of Object.entries(expected)){
    const members=Object.values(types).filter(type=>type.family===family);
    assert.equal(members.length,count);
    assert.equal(JSON.stringify(members.map(type=>type.order)),JSON.stringify(Array.from({length:count},(_,i)=>i+1)));
    assert.equal(JSON.stringify(run(`enemyTypesForFamily('${family}')`)),JSON.stringify(members.filter(type=>type.available).map(type=>type.id)));
  }
  for(const [id,type]of Object.entries(types)){
    assert.equal(type.id,id);assert(type.name&&type.description&&families[type.family]);
    assert.equal(active.includes(id),type.available);
    assert(run(`Object.isFrozen(enemyTypes[${JSON.stringify(id)}])`));
    if(!type.available)assert.throws(()=>run(`enemyStatsAtLevel(${JSON.stringify(id)})`),/sem atributos disponíveis/);
  }
  assert.equal(types.rat.family,types.beetle.family);
  assert.equal(types.armor.family,"ghosts");assert.equal(types.skeleton.family,"undead");
  assert.equal(types.slime.order,2);assert.equal(types.armor.order,3);
  assert.match(types.gargoyle.description,/não voa/);
  assert.match(types["ghost-knight"].description,/machado gigante.*fogo.*elmo/);
  assert(run("Object.isFrozen(enemyTypes)&&Object.isFrozen(enemyFamilies)&&Object.isFrozen(availableEnemyTypes)"));
  const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
  assert(html.indexOf('src="enemy-definitions.js"')<html.indexOf('src="game.js"'));

  // Independently retain the pre-refactor seed mixing and weighted distribution.
  const originalTypeAt=(seed,depth,index)=>{
    let value=(seed^Math.imul(depth,0x9e3779b1)^Math.imul(index+1,0x85ebca6b))>>>0;
    value=Math.imul(value^(value>>>16),0x7feb352d)>>>0;
    const entries=run(`enemyPoolFor(${depth}).entries`);
    let roll=value/4294967296*entries.reduce((total,entry)=>total+entry.weight,0);
    for(const entry of entries){roll-=entry.weight;if(roll<0)return entry.id;}
    return entries.at(-1).id;
  };
  let seededChecks=0,generated=0;
  for(const seed of [0,1,19061,0xffffffff])for(let depth=1;depth<=30;depth++)for(let index=0;index<16;index++){
    assert.equal(run(`enemyTypeAt(${seed},${depth},${index})`),originalTypeAt(seed,depth,index));seededChecks++;
  }
  inventory.close();
  for(const depth of [1,5,10,30]){
    const floor=run(`generateFloor(19061,${depth})`);
    assert(floor.enemies.length>0);
    const bosses=floor.enemies.filter(enemy=>enemy.isBoss);
    assert.equal(bosses.length,1);
    assert.equal(bosses[0].family,types[bosses[0].type].family);
    floor.enemies.filter(enemy=>!enemy.isBoss).forEach((enemy,index)=>{
      assert(active.includes(enemy.type));assert.equal(enemy.family,types[enemy.type].family);
      assert.equal(enemy.type,originalTypeAt(19061,depth,index));
      const stats=run(`enemyStatsAtLevel('${enemy.type}',${depth})`);
      for(const key of ["health","maxHealth","strength","armor","stamina","willpower","intellect"])
        assert.equal(enemy[key],stats[key]);
      generated++;
    });
  }
  // The metadata is standalone and usable by art tools without DOM or game code.
  const standalone=vm.runInNewContext(fs.readFileSync(path.join(root,"enemy-definitions.js"),"utf8")+";Object.keys(enemyTypes).length");
  assert.equal(standalone,24);
  console.log(JSON.stringify({result:"passed",families:6,types:24,active:5,planned:19,seededChecks,generated}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
