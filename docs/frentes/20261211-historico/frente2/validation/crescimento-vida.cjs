const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,inventory,clickWorld}=await setup();inventory.close();
  const base=run("JSON.stringify(enemyBaseAttributes)");
  let statCases=0;
  for(const type of run("Object.keys(enemyBaseAttributes)"))for(let level=1;level<=501;level++){
    const current=run(`enemyStatsAtLevel('${type}',${level})`),prior=run(`enemyStatsAtLevel('${type}',${Math.max(1,level-1)})`);
    const family=run(`enemyBaseAttributes['${type}']`);
    assert.equal(current.stamina,family.stamina+Math.floor(level/2));
    assert.equal(current.maxHealth,current.stamina*10);assert.equal(current.health,current.maxHealth);
    if(level>1)assert.equal(current.stamina-prior.stamina,level%2===0?1:0);
    for(const stat of ["strength","armor","willpower","intellect"])assert.equal(current[stat],family[stat]+level-1);
    for(const stat of ["fireResistance","iceResistance","poisonResistance","lightningResistance"])assert.equal(current[stat],family[stat]);
    assert.equal(current.maxEnergy,(family.willpower+level-1)*10);assert.equal(current.energy,current.maxEnergy);
    statCases++;
  }
  assert.equal(run("JSON.stringify(enemyBaseAttributes)"),base);
  const variant=run("enemyStatsAtLevel('skeleton',50,{stamina:3,intellect:2,armor:1})");
  assert.equal(variant.maxHealth,320);assert.equal(variant.armor,55);assert.equal(variant.intellect,53);

  // Numeric comparison: actual functions, exact PC, real generated gear and relative XP.
  // These are isolated offensive duels, not a claim that a hero survives a full run.
  const report=run(`(()=>{
    const oldStats=(type,level)=>{const stats={...enemyBaseAttributes[type],level};
      for(const stat of enemyGrowthStats)stats[stat]+=level-1;return withFullResources(stats);};
    const checkpoints=[1,5,15,30,50],rows=[],snapshots=[];
    const avg=range=>range?(range.min+range.max)/2:0;
    function gearValue(item,power){
      const bonuses=emptyEquipmentBonuses();addEquipmentStat(bonuses,item.baseStat);
      for(const extra of item.extras||[])addEquipmentStat(bonuses,extra);
      return (bonuses[power]||0)*2+avg(item.damage)+Object.values(bonuses.elementalDamage).reduce((sum,v)=>sum+avg(v),0)+
        bonuses.armor*.15+bonuses.stamina*.1+bonuses.willpower*.1;
    }
    function makeHero(level,power,equipped){
      const magical=power==='intellect';
      const hero={...initialCharacterStats(magical?'draconic':'human',magical?'alchemist':'adventurer')};
      hero[power]+=level-1;hero.stamina+=level-1;
      const bonuses=emptyEquipmentBonuses();
      for(const item of Object.values(equipped)){if(!item)continue;addEquipmentStat(bonuses,item.baseStat);
        for(const extra of item.extras||[])addEquipmentStat(bonuses,extra);}
      for(const stat of equipmentNumericStats)if(stat!=='maxHealth'&&stat!=='maxEnergy')hero[stat]+=bonuses[stat];
      Object.assign(hero,resourceMaximums(hero));hero.maxHealth+=bonuses.maxHealth;hero.maxEnergy+=bonuses.maxEnergy;
      hero.health=hero.maxHealth;hero.energy=hero.maxEnergy;
      return {hero,bonuses,weapon:equipped.weapon,magical};
    }
    function duel(stats,loadout){
      const enemy={...stats},hero={...loadout.hero},fire=abilityCatalog.find(s=>s.id==='fire'),poison=abilityCatalog.find(s=>s.id==='poison');
      let nextAttack=150,nextFire=0,nextPoison=0,hits=0,casts=0,time=0;const pulses=[];
      const damage=value=>enemy.health=Math.max(0,enemy.health-value);
      for(time=50;time<=120000&&enemy.health>0;time+=50){
        if(time>=nextAttack){damage(physicalDamageAfterArmor(hero.strength+avg(loadout.weapon?.damage),enemy.armor));
          for(const [element,resistance]of [['fire','fireResistance'],['ice','iceResistance'],['poison','poisonResistance'],['lightning','lightningResistance']]){
            const raw=avg(loadout.bonuses.elementalDamage[element]);if(raw>0&&enemy.health>0)damage(elementalDamageAfterResistance(raw,enemy[resistance]));}
          hits++;nextAttack+=basicAttackIntervalMs;}
        if(enemy.health<=0)break;
        if(loadout.magical&&time>=nextFire&&hero.energy>=fire.cost){hero.energy-=fire.cost;nextFire=time+fire.cooldown*1000;
          damage(elementalDamageAfterResistance(hero.intellect*fire.factor,enemy.fireResistance));casts++;}
        if(enemy.health<=0)break;
        if(loadout.magical&&time>=nextPoison&&hero.energy>=poison.cost){hero.energy-=poison.cost;nextPoison=time+poison.cooldown*1000;
          for(let pc=1;pc<=poison.durationPC;pc++)pulses.push({at:time+350+pc*combatRules.pcMs,damage:hero.intellect*poison.factor});casts++;}
        for(let i=pulses.length-1;i>=0;i--)if(time>=pulses[i].at){damage(elementalDamageAfterResistance(pulses[i].damage,enemy.poisonResistance));pulses.splice(i,1);}
        if(enemy.health<=0)break;
        if(time%combatRules.pcMs===0){regenerateActorResources(enemy,.05);regenerateActorResources(hero,.05);}
      }
      return {result:enemy.health<=0?'defeated':'timeout',seconds:Math.min(time,120000)/1000,hits,casts};
    }
    for(const seed of [42,19061,90001])for(const power of ['strength','intellect']){
      let randomState=seed>>>0,xp=0,level=1;
      const random=()=>{randomState=(Math.imul(randomState,1664525)+1013904223)>>>0;return randomState/4294967296;};
      const equipped={weapon:gameItems.shortSword};
      function consider(item){const previous=equipped[item.category];if(!previous||gearValue(item,power)>gearValue(previous,power))equipped[item.category]=item;}
      for(let depth=1;depth<=50;depth++){
        const map=generateFloor(seed,depth);
        // Snapshot at entry; gear and XP come only from earlier fully explored floors.
        if(checkpoints.includes(depth)){
          const loadout=makeHero(level,power,equipped);
          snapshots.push({seed,power,depth,heroLevel:level,strength:loadout.hero.strength,intellect:loadout.hero.intellect,
            maxHealth:loadout.hero.maxHealth,maxEnergy:loadout.hero.maxEnergy,
            gear:Object.values(equipped).map(item=>({id:item.id,category:item.category,level:item.level??null,rarity:item.rarity??null}))});
          // Original five-profile comparison; the other 19 use provisional attributes.
          for(const type of ['rat','skeleton','slime','beetle','armor']){
            const old=oldStats(type,depth),current=enemyStatsAtLevel(type,depth);
            rows.push({seed,power,depth,type,heroLevel:level,oldHealth:old.maxHealth,newHealth:current.maxHealth,
              oldRegen:+(old.maxHealth*healthRegenerationPerSecond(old.stamina)).toFixed(3),
              newRegen:+(current.maxHealth*healthRegenerationPerSecond(current.stamina)).toFixed(3),
              old:duel(old,loadout),current:duel(current,loadout)});
          }
        }
        // Preserve the original common-enemy comparison; bosses have their own suite.
        for(const enemy of map.enemies.filter(enemy=>!enemy.isBoss)){xp+=calculateEnemyExperience(enemy.level,level,random());
          while(xp>=experiencePerLevel){xp-=experiencePerLevel;level++;}
          if(random()<enemyDropChance)consider(createItemInstance(createDroppedItem(depth,random),random));}
        for(const chest of map.chests)for(let index=0;index<chestRules.items;index++)consider(createItemInstance(createDroppedItem(depth,random),random));
      }
    }
    const stress=[];
    for(const depth of [50,100,200,500]){
      const enemy=enemyStatsAtLevel('skeleton',depth),strength=12+depth-1,weapon=scaleWeaponDamage(depth);
      const dps=physicalDamageAfterArmor(strength+avg(weapon),enemy.armor)/.7;
      stress.push({depth,health:enemy.maxHealth,armor:enemy.armor,regen:+(enemy.maxHealth*healthRegenerationPerSecond(enemy.stamina)).toFixed(3),
        basicDps:+dps.toFixed(3),rawEffectiveHealth:+(enemy.maxHealth*(1+enemy.armor/combatRules.armorScale)).toFixed(3)});
    }
    return {assumptions:'Counterfactual offensive duels, invulnerable hero, full-clear common-enemy XP from earlier floors, random normal drops/chests, bosses excluded, simple greedy gear score, +1 damage stat/+1 Vigor per level; physical basic or Draconic Alchemist basic+fire+poison, average item damage, exact 500ms PC, stationary target. No titles, enemy attacks, pathing, tactics or full-run survival.',snapshots,rows,stress};
  })()`);
  assert.equal(report.rows.length,150);assert.equal(report.snapshots.length,30);
  for(const row of report.rows){
    assert(row.newHealth<=row.oldHealth);assert(row.newRegen<=row.oldRegen);
    if(row.old.result==='defeated'){
      assert.equal(row.current.result,'defeated');assert(row.current.seconds<=row.old.seconds);
    }
    if(row.depth===1)assert.deepEqual(JSON.parse(JSON.stringify(row.current)),JSON.parse(JSON.stringify(row.old)));
  }
  // Genuine mouse/basic and magic activations: same renderer-independent game loop.
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawHudPortrait=()=>{};drawInventoryFigure=()=>{}");
  const actual=[];
  for(const depth of [1,5,15,30,50])for(const magical of [false,true]){
    run(`startRun();floor.tiles.fill(1);floor.chests=[];floor.drops=[];floor.stairs={left:800,right:832,top:800,bottom:832};
      Object.assign(player,{race:'draconic',characterClass:'alchemist',x:160,y:160,health:100000,maxHealth:100000,
        strength:${12+depth-1},intellect:${11+depth-1},stamina:0,willpower:10,energy:100,maxEnergy:100});
      abilities.reset();floor.enemies=[{...enemySpawn,...enemyStatsAtLevel('skeleton',${depth}),type:'skeleton',x:176,y:160,state:'recovery',remaining:1000}];
      inventoryView.getEquipped('weapon').damage=scaleWeaponDamage(${depth});Math.random=()=>.5;gameTime=0;previous=null;regenerationElapsedMs=0;updateCamera();frame(0);`);
    inventory.close();clickWorld(176,150);
    let time=50,casts=0;
    for(;time<=60000&&run("floor.enemies[0].health>0");time+=50){
      if(magical&&run("player.energy>=18&&(abilities.inspect().cooldowns.get('fire')||0)<=gameTime")){
        run("abilities.assign(0,'fire');abilities.activate(0);abilities.confirm({x:200,y:150})");casts++;clickWorld(176,150);
      }
      run(`frame(${time})`);
    }
    assert.equal(run("floor.enemies[0].health"),0);assert(run("player.health>0"));
    assert.equal(run("runStats.defeated"),1);assert(Number.isInteger(run("floor.enemies[0].experienceReward")));
    actual.push({depth,mode:magical?'basic+fire':'basic',seconds:(time-50)/1000,casts});
  }
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/vigor-pares-20261130"],{encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  const summary=[1,5,15,30,50].map(depth=>{
    const rows=report.rows.filter(row=>row.depth===depth),old=rows.filter(row=>row.old.result==='defeated'),current=rows.filter(row=>row.current.result==='defeated');
    return {depth,cases:rows.length,oldTimeouts:rows.length-old.length,newTimeouts:rows.length-current.length,
      oldMeanSeconds:+(old.reduce((sum,row)=>sum+row.old.seconds,0)/old.length).toFixed(3),
      newMeanSeconds:+(current.reduce((sum,row)=>sum+row.current.seconds,0)/current.length).toFixed(3)};
  });
  fs.writeFileSync(path.join(evidence,"comparacao.json"),JSON.stringify({statCases,...report,actual,summary},null,2));
  console.log(JSON.stringify({result:"passed",statCases,comparisonCases:report.rows.length,summary,actual,stress:report.stress,
    evidence,limitation:report.assumptions},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
