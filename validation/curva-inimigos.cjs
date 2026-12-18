"use strict";
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {setup}=require('./harness.cjs'),profiles=require('./fixtures/enemy-profiles.cjs');
async function main(){
  const {run,inventory}=await setup();inventory.close();
  assert.deepEqual(JSON.parse(run('JSON.stringify(enemyBaseAttributes)')),profiles);
  assert.equal(run('provisionalEnemyTypes.length'),0);
  const result=run(`(()=>{
    const before=JSON.stringify(enemyBaseAttributes),ids=availableEnemyTypes,stats=['strength','stamina','willpower','power','armor'];
    let profiles=0,resources=0,resists=0,monotonic=0;
    for(const type of ids){const base=enemyBaseAttributes[type];let prior=null;
      for(let d=1;d<=501;d++){const e=enemyStatsAtLevel(type,d);
        if(!Object.values(e).every(Number.isFinite))throw Error('Nonfinite '+type+'/'+d);
        for(const key of stats){
          if(!Number.isInteger(e[key])||e[key]<1)throw Error('Invalid integer '+type+'/'+key);
          const growth={strength:12,power:12,stamina:6,willpower:6,armor:2}[key];
          const expected=Math.floor(base[key]*(100+growth*(d-1))/100);
          if(e[key]!==expected)throw Error('Growth '+type+'/'+d+'/'+key);
          if(prior&&e[key]<prior[key])throw Error('Nonmonotonic');
          monotonic++;
        }
        if(e.health!==e.maxHealth||e.energy!==e.maxEnergy||e.maxHealth!==e.stamina*10||e.maxEnergy!==e.willpower*10)throw Error('Invalid full resources');resources++;
        for(const key of resistanceKeys){if(e[key]!==base[key])throw Error('Resistance changed with depth');resists++;}
        prior=e;profiles++;
      }
    }
    if(JSON.stringify(enemyBaseAttributes)!==before)throw Error('Base mutation');
    return {profiles,resources,resists,monotonic};
  })()`);
  // Check the transition out of the first floor and the exact integer steps.
  for(const [level,strength,life] of [[1,26,50],[2,29,50],[5,38,60],[10,54,70],[20,85,100],[50,178,190],[501,1586,1550]]){
    const rat=run("enemyStatsAtLevel('rat',"+level+")");
    const blue=run("enemyStatsAtLevel('slime-blue',"+level+")");
    assert.deepEqual([rat.strength,blue.maxHealth,blue.poisonResistance,blue.lightningResistance],
      [strength,life,0,-15],"Rat and blue slime at level "+level);
  }
  const examples={1:[27,4,2,2,5,40],10:[56,6,3,4,5,60],30:[120,10,5,8,7,100],50:[185,15,7,13,9,150],51:[189,16,8,14,10,160],100:[347,27,13,25,14,270],200:[671,51,25,49,24,510],500:[1643,123,61,121,54,1230]};
  for(const [level,expected]of Object.entries(examples))assert.deepEqual(Array.from(run(`{const e=enemyStatsAtLevel('skeleton',${level});[e.strength,e.stamina,e.willpower,e.power,e.armor,e.health]}`)),expected,'independent checkpoint '+level);
  // Decimal boundaries round down once; the increment is always a share of level 1.
  assert.equal(run("enemyStatsAtLevel('scorpion',26).strength"),112);
  assert.equal(run("enemyStatsAtLevel('skeleton',101).strength"),351);
  const base=run("JSON.stringify(enemyBaseAttributes)");
  const normal=run("enemyStatsAtLevel('skeleton',50)"),bonus=run("enemyStatsAtLevel('skeleton',50,{stamina:3,power:2,armor:1})");
  assert.equal(bonus.maxHealth,normal.maxHealth+30);assert.equal(bonus.power,normal.power+2);assert.equal(bonus.armor,normal.armor+1);assert.equal(run("JSON.stringify(enemyBaseAttributes)"),base);
  for(const input of ['0','-4','NaN','Infinity','-Infinity'])assert.equal(run(`enemyStatsAtLevel('rat',${input}).level`),1);
  assert.equal(run("enemyStatsAtLevel('rat',5.9).level"),5);
  assert.throws(()=>run("enemyStatsAtLevel('missing-type',1)"),/sem atributos/);
  assert.equal(run("elementalDamageAfterResistance(10,enemyStatsAtLevel('golem-magma',50).iceResistance)"),12.5);
  assert.equal(run("physicalDamageAfterArmor(100,enemyStatsAtLevel('golem-iron',500).armor)"),25);
  const generated=run(`(()=>{let count=0;const seen=new Set();
    for(const d of [1,2,6,15,24,30,40,50,51,100,200])for(const seed of [42,19061,90001]){
      const map=generateFloor(seed,d),common=map.enemies.filter(e=>!e.isBoss);if(common.length<8||common.length>15)throw Error('Population');
      if(map.enemies.filter(e=>e.isBoss).length!==1)throw Error('Missing boss');
      for(const e of map.enemies){const expected=enemyStatsAtLevel(e.type,d);for(const key of ['strength','power','stamina','willpower','armor','energy','maxEnergy',...resistanceKeys])if(e[key]!==expected[key])throw Error('Spawn mismatch '+key);
        if(e.maxHealth!==expected.maxHealth*(e.isBoss?2:1)||e.health!==e.maxHealth)throw Error('Spawn HP');seen.add(e.type);count++;
      }
      if(JSON.stringify(map)!==JSON.stringify(generateFloor(seed,d)))throw Error('Seed changed');
    }return {count,seen:[...seen]};})()`);
  const report={passed:true,...result,generated,examples,scope:'24 profiles, 1–501 growth, full derived resources, persistent resistances/negative weaknesses, integer boundaries, immutable bases/one-time bonuses, physical cap, actual spawns/boss scaling/seed determinism',limits:'Automated Node/DOM/Canvas; no native playtest or proof of infinite balance'};
  const out=process.env.CHAOS_VALIDATION_OUT;
  if(out){fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'curva.json'),JSON.stringify(report,null,2));}
  console.log(JSON.stringify(report));
}
main().catch(e=>{console.error(e);process.exitCode=1});
