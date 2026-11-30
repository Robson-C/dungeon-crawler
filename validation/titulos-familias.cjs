"use strict";
const assert=require("node:assert/strict");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,inventory}=await setup();
  inventory.close();
  const pairs={"quebra-ossos":"skeleton","caca-ratos":"rat","racha-cascos":"beetle","dissolve-gosmas":"slime","exorcista":"armor"};
  const generated=new Map();
  for(let depth=1;depth<=30&&generated.size<5;depth++){
    for(const enemy of run(`generateFloor(19061,${depth}).enemies`))generated.set(enemy.type,enemy);
  }
  assert.equal(generated.size,5,"Use real generated enemies carrying the new family metadata");
  const types=run("enemyTypes");
  let checks=0;
  for(const [title,matchingType]of Object.entries(pairs)){
    for(const type of Object.keys(types)){
      const target=generated.get(type)??{type,family:types[type].family};
      for(const options of [{kind:"physical"},{kind:"magic"},{kind:"magic",element:"fire"},{kind:"magic",element:"poison"}]){
        const actual=run(`titleDamage({titleId:${JSON.stringify(title)}},${JSON.stringify(target)},10,${JSON.stringify(options)})`);
        assert.equal(actual,type===matchingType?13:10,`${title}/${type}/${JSON.stringify(options)}`);
        checks++;
      }
    }
    assert.equal(run(`titleDamage({titleId:'${title}'},{type:'${matchingType}'},10)`),13,"Legacy fixtures remain compatible");
    assert.equal(run(`titleDamage({titleId:'${title}'},{type:'${matchingType}',family:'${types[matchingType].family}'},0)`),0);
  }
  assert.equal(run("titleCatalog.filter(title=>title.available).length"),30);
  console.log(JSON.stringify({result:"passed",titles:5,registeredTypes:24,generatedTypes:generated.size,checks}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
