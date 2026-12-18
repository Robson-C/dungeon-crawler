"use strict";
// Paired numerical study. Only the lightweight disposable game VM is changed.
const {setup} = require("./catalogo-idiomas.cjs");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

function simulate(seeds, seriesOnly, restMs, waitForCooldown) {
  const origins = [
    ["human","adventurer"], ["draconic","elementalist"], ["vampire","guardian"],
    ["robot","berserker"], ["demon","alchemist"], ["goblin","accumulator"], ["ghost","scholar"]
  ];
  const cycles = {strength:["strength"], power:["power"], stamina:["stamina"],
    balanced:["strength","stamina","power","willpower"]};
  if (seriesOnly) Object.assign(cycles,{
    willpower:["willpower"], power75:["power","power","power","willpower"],
    power50:["power","willpower"], power25:["willpower","willpower","willpower","power"]
  });
  const checks = [1,5,10,15,20,25,30,35,40,45,50];
  const priority = ["fire","chain","circle","double","ice","snowball","poison","aura"];
  const series = [], rows = [], progress = [], casts = {};
  const avg = r => r ? (r.min+r.max)/2 : 0;
  function rng(state) {
    return () => ((state = (Math.imul(state,1664525)+1013904223) >>> 0) / 4294967296);
  }
  // One transparent equipment policy across point allocations, no clairvoyance.
  function score(item) {
    const b = emptyEquipmentBonuses();
    for (const stat of [item.baseStat,...item.extras||[]]) addEquipmentStat(b,stat);
    return avg(item.damage) + b.strength + b.power + b.stamina + b.willpower*.4 +
      b.armor*.6 + b.maxHealth/10 + b.maxEnergy/25 +
      Object.values(b.elementalDamage).reduce((sum,r) => sum+avg(r),0) +
      (priority.includes(item.grantedAbility) ? 5 : 0);
  }
  function consider(gear, item, race) {
    const slot = item.category;
    let spare = item;
    if (!gear[slot] || score(item)>score(gear[slot])) {
      spare = gear[slot];
      gear[slot] = item;
    }
    if (race==="goblin" && spare && ["necklace","ring"].includes(slot) &&
        (!gear.accessory || score(spare)>score(gear.accessory))) gear.accessory = spare;
  }
  function hero(race, job, level, cycle, gear) {
    const p = {...initialCharacterStats(race, job), race, characterClass:job, level,
      titleId:null, finished:false, x:160, y:160, overload:0, resourceDebt:[]};
    for (let i=0; i<2*(level-1); i++) {
      grantHeroAttribute(p,cycle[i%cycle.length]);
    }
    player=p;
    inventoryView.getEquipped = slot => gear[slot] || null;
    const items = Object.values(gear);
    inventoryView.getEquippedItems = () => items;
    refreshEquipmentBonuses();
    p.health=p.maxHealth; p.energy=p.maxEnergy;
    return p;
  }
  const step = gameClockRules.stepMs;
  const interval = Math.round(enemyAttackIntervalSeconds*1000);
  const first = Math.ceil(enemyRules.windup*1000/step)*step;
  const pulse = attributeTiming.tickMs/attributeTiming.periodMs;
  const life = p => p[livingResource(p)];
  function pressure(base,e) {
    const p = {...base};
    const hit = calculateDamage(e.strength,e.weapon,p.armor,e);
    let hits=0;
    for(let t=step; t<=60000; t+=step) {
      if ((t-first)%interval===0) {
        receiveEnemyHit(p,hit,t); hits++;
        if (!actorAlive(p)) return {taken:hits, survival:t/1000, capped:0, hit};
      }
      if (t%attributeTiming.tickMs===0) regenerateActorResources(p,pulse,t);
    }
    return {taken:hits, survival:60, capped:1, hit};
  }

  // 50 ms clock, stationary target and no misses. Actual ability casts, cooldowns,
  // energy, effects and on-hit passives. Coordinates stand in for navigation.
  function duel(base, source, seed, useSkills, continuation=false) {
    Math.random=rng(seed);
    if (!continuation) player={...base};
    const e={...source,x:176,y:160};
    floor.enemies=[e];
    if (!continuation) {
      gameTime=0; doubleUntil=0; doubleAnimationUntil=0; swing=null;
      abilities.reset();
    }
    const start=gameTime;
    const {slots,cooldowns}=abilities.inspect();
    const rotation=priority.filter(id=>slots.includes(id)).map(id=>({
      skill:abilityCatalog.find(s=>s.id===id), slot:slots.indexOf(id)
    }));
    let hits=0, nextBasic=start+150, nextSkill=start, used=0, received=0, damageTaken=0;
    let spent=0, advances=0;
    const result = won => ({won,seconds:(gameTime-start)/1000,hits,used,received,damageTaken,
      left:life(player)/life(base),spent,advances,damage:source.health-Math.max(0,e.health)});
    for (;gameTime-start<=30000;gameTime+=step) {
      tickCharacterPassives(player,gameTime);
      tickAlchemistPoison(gameTime);
      if (e.health>0 && useSkills && gameTime>=nextSkill && gameTime>=doubleUntil) {
        // Prefer a ready skill. Only advance direct attacks, never refresh a field or buff in a loop.
        const ready=rotation.find(({skill})=>(cooldowns.get(skill.id)||0)<=gameTime && abilities.castStatus(skill).available);
        const choice=ready || (!waitForCooldown && player.specialization==="overcharge" && rotation.find(({skill})=>
          ["fire","chain","circle","double","snowball"].includes(skill.id) &&
          abilities.castStatus(skill).available));
        if (choice) {
          const {skill,slot}=choice;
          const energy=player.energy;
          abilities.activate(slot);
          if (abilities.isAiming() && !abilities.confirm({x:e.x,y:e.y-10})) throw Error(skill.id);
          if (player.energy>=energy) throw Error("Cast failed: "+skill.id);
          spent+=energy-player.energy;
          if(!ready)advances++;
          used++;
          casts[skill.id]=(casts[skill.id]||0)+1;
          nextSkill=gameTime+250;
          nextBasic=Math.max(nextBasic,gameTime+150,doubleUntil+150);
        }
      }
      if (e.health>0 && gameTime>=nextBasic) {
        hits++;
        const strikes=confirmedBasicAttackHits(e,gameTime);
        applyAlchemistPoison(e,gameTime);
        abilities.breakIce(e);
        for (const strike of strikes) applyEnemyDamage(e,strike.damage,gameTime);
        nextBasic=gameTime+basicAttackIntervalMs;
      }
      if (e.health>0 && useSkills) abilities.tick(step/1000);
      if (e.health<=0) return result(1);
      if ((gameTime-start-first)%interval===0 && !abilities.frozen(e)) {
        damageTaken+=receiveEnemyHit(player,calculateDamage(e.strength,e.weapon,player.armor,e),gameTime);
        received++;
        if (!actorAlive(player)) return result(0);
      }
      if (gameTime && gameTime%attributeTiming.tickMs===0) {
        regenerateActorResources(e,pulse);
        regenerateActorResources(player,pulse);
      }
    }
    return {...result(0),seconds:30,timeout:true};
  }
  function sequence(p,targets,seed) {
    let kills=0, seconds=0, used=0, hits=0, damageTaken=0, spent=0, advances=0, damage=0;
    for (const target of targets) {
      if (kills) {
        // Another room, no old projectiles or ground pools. Keep cooldowns,
        // ongoing aura, all resource levels, overload and regeneration cadence.
        abilities.clearFloor();
        floor.enemies=[];
        for (let i=step;i<=restMs;i+=step) {
          gameTime+=step;
          tickCharacterPassives(player,gameTime);
          if (i<restMs) {
            abilities.tick(step/1000);
            if (gameTime%attributeTiming.tickMs===0) regenerateActorResources(player,pulse);
          }
        }
      }
      const result=duel(p,target,seed+kills*7349,true,kills>0);
      seconds+=result.seconds;
      spent+=result.spent; advances+=result.advances; damage+=result.damage;
      damageTaken+=result.damageTaken;
      used+=result.used;
      hits+=result.hits;
      if (!result.won) break;
      kills++;
    }
    return {kills,seconds,used,hits,damageTaken,left:life(player)/life(p),energy:player.energy/p.maxEnergy,
      maxEnergy:p.maxEnergy,spent,advances,damage};
  }
  // Exercise damage without unlocking anything or awarding a second copy of loot.
  dropEnemyItem=()=>{}; showHealth=()=>{}; tellPlayer=()=>{}; addDamageNumber=()=>{};
  floor.tiles.fill(1); floor.chests=[]; floor.drops=[];
  for (const seed of seeds) {
    const maps=[];
    for (let d=1;d<=50;d++) {
      const layout=generateFloor(seed,d);
      const ordinary=layout.enemies.filter(e=>!e.isBoss);
      const boss=layout.enemies.find(e=>e.isBoss);
      const random=rng(seed^Math.imul(d,0x9e3779b1));
      const loot=()=>createItemInstance(createDroppedItem(d,random),random);
      const rewards=ordinary.map(()=>({roll:random(),item:random()<enemyDropChance?loot():null}));
      const bossLoot=Array.from({length:bossItemCount(random)},loot);
      const chests=layout.chests.map(()=>({roll:random(),items:Array.from({length:chestRules.items},loot)}));
      const shuffled=[...ordinary];
      for(let i=shuffled.length-1;i>0;i--) {
        const j=Math.floor(random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];
      }
      maps.push({sequence:shuffled.slice(0,5),ordinary,boss,rewards,bossLoot,bossRoll:random(),chests,samples:[...shuffled.slice(0,3),boss]});
    }
    for (const route of ["full","rush"]) {
      let level=1,xp=0;
      const gears=origins.map(()=>({weapon:{...gameItems.shortSword}}));
      for (let d=1;d<=50;d++) {
        const map=maps[d-1], all=route==="full";
        const n=all?map.ordinary.length:Math.ceil(map.ordinary.length/4);
        const before=level;
        if((seriesOnly?[1,15,30,50]:checks).includes(d)) for(const [i,[race,job]] of origins.entries()) {
          const gear=gears[i];
          for (const [build,cycle] of Object.entries(cycles)) {
            const p=hero(race,job,level,cycle,gear);
            if (seriesOnly) {
              if(map.sequence.length!==5) throw Error("Five enemies required");
              const outcome=sequence(p,map.sequence,seed+Math.imul(d,113));
              series.push({seed,route,race,job,build,d,level,specialization:p.specialization,...outcome});
              continue;
            }
            const recovered={...p,health:0.1*p.maxHealth, energy:0.1*p.maxEnergy};
            registerHeroCombat(recovered,0);
            regenerateActorResources(recovered,pulse,attributeTiming.tickMs);
            const regen=(life(recovered)-.1*life(p))*1000/attributeTiming.tickMs;
            for (const [k,e] of map.samples.entries()) {
              const combatSeed=seed+Math.imul(d,113)+k*7349;
              const basic=duel(p,e,combatSeed,false);
              const mixed=duel(p,e,combatSeed,true);
              rows.push({seed,route,race,job,build,d,level,type:e.type,boss:!!e.isBoss,
                weapon:gear.weapon.level??1, gear:Object.keys(gear).length,
                skills:priority.filter(id=>abilities.inspect().slots.includes(id)).length,
                hp:life(p),armor:p.armor,regen,str:p.strength,power:p.power,
                enemyHP:e.maxHealth,enemyArmor:e.armor,
                ...pressure(p,e),basic,mixed});
            }
          }
        }
        // Progress is conditional on clearing the planned route. Never count
        // these projected kills as the outcomes of the independent duels.
        const items=[];
        function award(roll) {
          xp+=calculateEnemyExperience(d,level,roll);
          while(xp>=experiencePerLevel){xp-=experiencePerLevel;level++;}
        }
        for (const reward of map.rewards.slice(0,n)) {
          award(reward.roll);
          if(reward.item)items.push(reward.item);
        }
        if(all){award(map.bossRoll);items.push(...map.bossLoot);}
        for(const chest of map.chests)if(all||chest.roll<.25)items.push(...chest.items);
        for(const [i,[race]] of origins.entries())for(const item of items)consider(gears[i],item,race);
        progress.push({seed,route,d,before,level,xp,kills:n+Number(all),items:items.length});
      }
    }
  }
  return {series,rows,progress,casts,checks,origins,seeds,restMs};
}

function summarise(raw, chain) {
  assert.deepEqual(raw.progress,chain.progress);
  assert.deepEqual(raw.seeds,chain.seeds);
  const {origins,checks,seeds,progress,rows} = raw;
  const {series} = chain;
  const mean = (a,f) => a.length ? +(a.reduce((s,r)=>s+f(r),0)/a.length).toFixed(3) : null;
  const pct = (a,f) => mean(a,r=>100*Number(f(r)));
  const builds=["strength","power","stamina","balanced"];
  function combat(a) {
    const stats = key => {
      const wins=a.filter(r=>r[key].won);
      return {wins:wins.length, pct:pct(a,r=>r[key].won), timeouts:a.filter(r=>r[key].timeout).length,
        secondsWon:mean(wins,r=>r[key].seconds), hitsWon:mean(wins,r=>r[key].hits),
        beforeFirstPct:pct(a,r=>r[key].won&&r[key].seconds<.4)};
    };
    return {n:a.length,hp:mean(a,r=>r.hp),armor:mean(a,r=>r.armor),regen:mean(a,r=>r.regen),
      enemyHP:mean(a,r=>r.enemyHP),enemyArmor:mean(a,r=>r.enemyArmor),incoming:mean(a,r=>r.hit),
      survival60:mean(a,r=>r.survival),aliveAt60Pct:pct(a,r=>r.capped),
      regenCoversPct:pct(a,r=>r.regen*1.2>=r.hit),
      basic:stats("basic"),mixed:stats("mixed")};
  }
  function five(a) {
    const wins=a.filter(r=>r.kills===5);
    return {n:a.length,completed:wins.length,percent:pct(a,r=>r.kills===5),
      kills:mean(a,r=>r.kills),combatSecondsWon:mean(wins,r=>r.seconds),damageTakenWon:mean(wins,r=>r.damageTaken),
      remainingPctWon:pct(wins,r=>r.left),energyPctWon:pct(wins,r=>r.energy)};
  }
  const groups=[], routes=[], perOrigin=[];
  for (const route of ["full","rush"]) {
    for (const d of checks) {
      const p=progress.filter(r=>r.route===route&&r.d===d);
      const a=rows.filter(r=>r.route===route&&r.d===d);
      const b=series.filter(r=>r.route===route&&r.d===d);
      routes.push({route,d,level:mean(p,r=>r.before),after:mean(p,r=>r.level),
        xp:mean(p,r=>r.xp),weapon:mean(a,r=>r.weapon),slots:mean(a,r=>r.gear),skills:mean(a,r=>r.skills)});
      for(const build of builds) {
        const selected=a.filter(r=>r.build===build);
        const tests=b.filter(r=>r.build===build);
        const common=selected.filter(r=>!r.boss),boss=selected.filter(r=>r.boss);
        assert.equal(common.length,seeds.length*origins.length*3);
        assert.equal(boss.length,seeds.length*origins.length);
        groups.push({route,d,build,common:combat(common),boss:combat(boss),series:tests.length?five(tests):null});
        if(d===50)for(const [race,job] of origins)perOrigin.push({route,build,race,job,
          common:combat(common.filter(r=>r.race===race)),boss:combat(boss.filter(r=>r.race===race)),
          series:five(tests.filter(r=>r.race===race))});
      }
    }
  }
  return {seeds,origins,checks,duels:rows.length*2,pressure:rows.length,series:series.length,
    types:[...new Set(rows.map(r=>r.type))],casts:raw.casts,seriesCasts:chain.casts,
    progression:["full","rush"].map(route=>{
      const p=progress.filter(r=>r.route===route);
      return {route,killsPerFloor:mean(p,r=>r.kills),itemsPerFloor:mean(p,r=>r.items)};
    }),routes,groups,perOrigin};
}

async function main() {
  const control=process.argv.includes("--control");
  const wait=process.argv.includes("--wait");
  if(wait && (control || !process.argv.includes("--series")))throw Error("--wait requires --series without --control");
  const out=require("node:child_process").execFileSync("git",
    ["rev-parse","--path-format=absolute","--git-path","codex-evidence/P-MAESTRIA-20261215/"+(control?"no-combat-reduction":wait?"wait":"after")],
    {cwd:__dirname,encoding:"utf8"}).trim();
  if(process.argv.includes("--report")) {
    const read=name=>JSON.parse(fs.readFileSync(path.join(out,name+".json"),"utf8"));
    const summary=summarise(read("raw"),read("series"));
    fs.writeFileSync(path.join(out,"dados.json"),JSON.stringify(summary,null,2)+"\n");
    console.log({duels:summary.duels,series:summary.series,progression:summary.progression});
    return;
  }
  const h=await setup();
  h.inventory.close();
  h.run("stopGameClock();characterLoading.stop()");
  // Disable only the new multiplier in the disposable VM for the paired control.
  if (control) h.run("combatHealthMultiplier=()=>1");
  const seeds=[42,701,19061,90001,13017,27182,50021,31337];
  if(process.argv.includes("--smoke"))seeds.length=1;
  const seriesOnly=process.argv.includes("--series");
  const restMs=process.argv.includes("--rest10")?10000:1000;
  if(restMs===10000 && !seriesOnly)throw Error("--rest10 requires --series");
  const result=h.run("("+simulate.toString()+")("+JSON.stringify(seeds)+","+seriesOnly+","+restMs+","+wait+")");
  if (seriesOnly) assert.equal(result.series.length,seeds.length*2*result.origins.length*8*4);
  else assert.equal(result.rows.length,seeds.length*2*result.origins.length*4*result.checks.length*4);
  assert.equal(result.progress.length,seeds.length*100);
  for (const r of result.rows) {
    assert(r.regen>0 && r.hp>0 && r.enemyHP>0 && r.hit>0 && r.gear>=1);
    assert(!r.basic.used && r.mixed.hits>=0);
    if(!r.skills)assert.deepEqual(r.basic,r.mixed);
  }
  fs.mkdirSync(out,{recursive:true});
  fs.writeFileSync(path.join(out,seeds.length===1?"smoke.json":!seriesOnly?"raw.json":restMs===10000?"series10.json":"series.json"),JSON.stringify(result));
  console.log({seeds:seeds.length,rows:result.rows.length,series:result.series.length,casts:result.casts});
}
main().catch(err=>{console.error(err);process.exitCode=1;});
