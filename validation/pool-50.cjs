"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");
const root=path.resolve(__dirname,"..");
const aliases={"rato":"rat","slime límpido":"slime-blue","cogumelo":"mushroom","esqueleto decapitado":"skeleton",
  "besouro":"beetle","slime venenoso":"slime","esqueleto errante":"skeleton-skull","planta carnívora":"carnivorous-plant",
  "escorpião":"scorpion","fantasma simples":"ghost","golem de barro":"golem-clay","esqueleto saqueador":"skeleton-worn-armor",
  "ent":"ent","golem de rocha":"golem-rock","fantasma com espada":"ghost-sword","armadura possuída":"armor","slime incandescente":"slime-fire",
  "slime glacial":"slime-ice","gárgula":"gargoyle","slime relâmpago":"slime-lightning","esqueleto legionário":"skeleton-full-armor",
  "golem de magma":"golem-magma","golem de ferro":"golem-iron","cavaleiro espectral":"ghost-knight"};
async function main(){
  const {run,elements,inventory,clickWorld,raster,calls}=await setup();inventory.close();
  const plan=fs.readFileSync(path.join(root,"docs/inimigos/FAMILIAS_E_TIPOS.md"),"utf8");
  const rows=[...plan.matchAll(/^\| (\d+) \| ([^|]+) \|/gm)].map(match=>({floor:+match[1],types:match[2].trim().split(';').map(name=>aliases[name.trim().toLowerCase()])}));
  assert.equal(rows.length,50);
  for(const row of rows){assert(row.types.every(Boolean));assert.deepEqual(Array.from(run(`enemyPoolFor(${row.floor}).entries.map(entry=>entry.id)`)),row.types);}
  assert.equal(run("availableEnemyTypes.length"),24);assert.equal(run("Object.keys(enemyArtData).length"),24);
  assert.equal(run("Object.keys(enemyBaseAttributes).length"),24);assert.equal(run("provisionalEnemyTypes.length"),0);
  for(const type of run("availableEnemyTypes")){
    const stats=run(`enemyBaseAttributes['${type}']`);assert.equal(Object.keys(stats).length,9);
    assert(stats.strength>1&&stats.stamina>1,"Every available type has a complete combat profile");
    assert.equal(run(`enemyStatsAtLevel('${type}',1).maxHealth`),stats.stamina*10);assert.equal(run(`enemyStatsAtLevel('${type}',1).maxEnergy`),stats.willpower*10);
  }
  // Batch pure encounter assertions inside the same realm, without geometry/rendering load.
  const compositions=run(`(()=>{let cases=0;const active=new Set(),variants=new Map(),dominants=new Map();
    for(let seed=0;seed<200;seed++)for(let level=1;level<=50;level++)for(let count=8;count<=15;count++){
      const encounter=enemyEncounter(seed,level,count),pool=enemyPoolFor(level),tally={};
      if(encounter.types.length!==count)throw Error('Wrong common count');
      for(const type of encounter.types){if(!pool.entries.some(e=>e.id===type))throw Error('Type outside pool');
        active.add(type);tally[type]=(tally[type]||0)+1;}
      if(Object.keys(tally).length!==encounter.selected.length)throw Error('Selected type missing');
      if(pool.entries.length===4&&![3,4].includes(encounter.selected.length))throw Error('Four candidate selection');
      for(const type of encounter.debut)if(tally[type]<1||tally[type]>2)throw Error('Debut exceeded reserve');
      if(level===1&&Object.keys(tally).length!==2)throw Error('Initial pair missing');
      if(JSON.stringify(encounter)!==JSON.stringify(enemyEncounter(seed,level,count)))throw Error('Seed unstable');
      if(level===27){variants.set(encounter.selected.length,true);const max=Math.max(...Object.values(tally));
        for(const [type,n]of Object.entries(tally))if(n===max)dominants.set(type,true);}
      cases++;
    }
    return {cases,active:[...active],fourTypeSizes:[...variants.keys()],dominants:[...dominants.keys()]};})()`);
  assert.equal(compositions.cases,80000);assert.equal(compositions.active.length,24);
  assert.deepEqual(Array.from(compositions.fourTypeSizes).sort(),[3,4]);assert.equal(compositions.dominants.length,4);
  // A late floor keeps the old weighted selection, rather than inventing infinite balance.
  run(`globalThis.oldEnemyPick=(seed,number,index)=>{let value=(seed^Math.imul(number,0x9e3779b1)^Math.imul(index+1,0x85ebca6b))>>>0;
    value=Math.imul(value^(value>>>16),0x7feb352d)>>>0;
    const entries=legacyEnemyPoolByDepth.at(-1).entries;let roll=value/4294967296*entries.reduce((sum,e)=>sum+e.weight,0);
    for(const entry of entries){roll-=entry.weight;if(roll<0)return entry.id;}return entries.at(-1).id;};`);
  for(const level of [51,100,501])for(let seed=0;seed<20;seed++)for(let index=0;index<15;index++)
    assert.equal(run(`enemyTypeAt(${seed},${level},${index})`),run(`oldEnemyPick(${seed},${level},${index})`));

  const evidence=cp.execFileSync('git',['rev-parse','--git-path','codex-evidence/pool-50-20261202'],{encoding:'utf8'}).trim();
  const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/pool-base-6ecff3d.json'),'utf8'));
  const picker=baseline.picker
    .replace('enemyTypeAt(','beforePoolPick(').replace('enemyPoolFor(number)',
      '(legacyEnemyPoolByDepth.find(pool=>number>=pool.from&&number<=pool.to)||legacyEnemyPoolByDepth.at(-1))');
  const populate=baseline.populate
    .replace('populateFloor(','beforePoolPopulate(').replace('enemyTypeAt(','beforePoolPick(');
  const generate=baseline.generate
    .replace('generateFloor(','beforePoolGenerate(').replace('populateFloor(','beforePoolPopulate(')
    .replace('if (!addFloorBoss(layout, seed, number)) layout = null;','');
  run(picker+'\n'+populate+'\n'+generate);
  for(const id of ['skeleton','slime','rat','beetle','armor']){
    const {intellect,...rest}=baseline.profiles[id];
    const expected={...rest,power:intellect};
    assert.deepEqual(JSON.parse(run(`JSON.stringify(enemyBaseAttributes['${id}'])`)),expected);
  }
  let geometryCases=0;
  for(let seed=0;seed<5;seed++)for(let level=1;level<=50;level++){
    run(`globalThis.beforePool=beforePoolGenerate(${seed},${level});globalThis.afterPool=generateFloor(${seed},${level})`);
    for(const key of ['tiles','spawn','stairs','chests','appearance','layoutStyle','roomShapes'])
      assert.equal(run(`JSON.stringify(beforePool.${key})`),run(`JSON.stringify(afterPool.${key})`),'Unchanged '+key);
    assert.equal(run('JSON.stringify(beforePool.enemies.map(e=>[e.x,e.y]))'),
      run('JSON.stringify(afterPool.enemies.filter(e=>!e.isBoss).map(e=>[e.x,e.y]))'));
    geometryCases++;
  }

  // Full generation: actual saved slots, majority boss and body-safe descent.
  let maps=0;const active=new Set(),majorityTypes=new Set();
  for(let seed=0;seed<20;seed++)for(let level=1;level<=50;level++){
    run(`globalThis.poolFloor=generateFloor(${seed},${level})`);
    const map=run('poolFloor'),common=map.enemies.filter(e=>!e.isBoss),boss=map.enemies.filter(e=>e.isBoss);
    assert(common.length>=8&&common.length<=15);assert.equal(boss.length,1);
    const expected=run(`enemyEncounter(${seed},${level},${common.length})`);
    assert.deepEqual(Array.from(common,e=>e.type),Array.from(expected.types));
    const tally={};for(const enemy of common){tally[enemy.type]=(tally[enemy.type]||0)+1;active.add(enemy.type);}
    assert.equal(tally[boss[0].type],Math.max(...Object.values(tally)));majorityTypes.add(boss[0].type);
    const normal=run(`enemyStatsAtLevel('${boss[0].type}',${level})`);
    assert.equal(boss[0].health,normal.health*2);assert.equal(boss[0].visualScale,1.5);
    for(const enemy of map.enemies){assert.equal(enemy.family,run(`enemyTypes['${enemy.type}'].family`));assert.equal(enemy.level,level);}
    if(seed===0){assert.equal(JSON.stringify(map),run(`JSON.stringify(generateFloor(${seed},${level}))`));
      assert(run(`(()=>{const saved=floor,px=player.x,py=player.y;floor={...poolFloor,enemies:poolFloor.enemies.filter(e=>e.isBoss)};
        Object.assign(player,floor.spawn);const route=findPlayerPath({x:(floor.stairs.left+floor.stairs.right)/2,y:(floor.stairs.top+floor.stairs.bottom)/2},0);
        floor=saved;player.x=px;player.y=py;return !!route;})()`));}
    maps++;
  }
  assert.equal(active.size,24);
  // Rendering covers every type/direction in idle, movement and every attack phase.
  const room=elements.get('room'),ink=room.getContext('2d'),board=raster.createCanvas(1440,1120),brush=board.getContext('2d');
  brush.fillStyle='#18272c';brush.fillRect(0,0,1440,1120);
  const states=[{state:'idle',moving:false},{state:'chase',moving:true,stride:7},
    {state:'windup',remaining:.3},{state:'recovery',remaining:.75},{state:'recovery',remaining:.45},{state:'recovery',remaining:.1}];
  let draws=0;
  for(const [index,type]of Array.from(run('availableEnemyTypes')).entries()){
    for(let direction=0;direction<8;direction++)for(const state of states){
      calls.length=0;ink.resetTransform();ink.clearRect(0,0,room.width,room.height);
      run(`ctx.setTransform(5,0,0,5,120,220);drawTarget({...enemySpawn,...enemyStatsAtLevel('${type}',1),
        ...${JSON.stringify(state)},type:'${type}',x:0,y:0,direction:${direction*Math.PI/4},lookDirection:${direction*Math.PI/4}},300)`);
      assert(calls.some(call=>call.src===run(`enemyArtData['${type}'].image`)),type+' draws its atlas');
      assert(!calls.some(call=>call.src==='assets/gameplay-actors.png'),type+' no fallback');
      near(ink.getTransform().a,5);assert.equal(ink.filter,'none');draws++;
    }
    ink.resetTransform();ink.clearRect(0,0,room.width,room.height);
    run(`ctx.setTransform(5,0,0,5,120,205);drawTarget({...enemySpawn,...enemyStatsAtLevel('${type}',1),type:'${type}',x:0,y:0},300)`);
    const x=index%6*240,y=Math.floor(index/6)*280;
    brush.drawImage(room.surface,0,0,240,240,x,y,240,240);brush.fillStyle='#f2dbae';brush.font='15px Georgia';brush.textAlign='center';
    brush.fillText(run(`enemyTypes['${type}'].name`),x+120,y+258,232);
  }
  // Real orders/frames for every type: move, damage player, die once, award XP/drop.
  run('drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};drawHudPortrait=()=>{};drawInventoryFigure=()=>{}');
  let duels=0;
  for(const type of run('availableEnemyTypes')){
    run(`startRun();floor.tiles.fill(1);floor.chests=[];floor.drops=[];floor.stairs={left:800,right:832,top:800,bottom:832};
      Object.assign(player,{x:160,y:160,health:10000,maxHealth:10000,strength:1000,stamina:0,willpower:0,finished:false});
      floor.enemies=[{...enemySpawn,...enemyStatsAtLevel('${type}',1),type:'${type}',family:enemyTypes['${type}'].family,
        x:176,y:160,state:'windup',direction:Math.PI,remaining:0}];
      gameTime=0;previous=null;clearSwings();clearPlayerOrder();Math.random=()=>0;updateCamera();
      updateEnemy(floor.enemies[0],0,0);`);
    assert(run('player.health<10000'));inventory.close();clickWorld(176,150);
    for(let time=0;time<=2500&&run('floor.enemies[0].health>0');time+=50)run(`frame(${time})`);
    assert.equal(run('floor.enemies[0].health'),0,type+' killed');assert.equal(run('runStats.defeated'),1);
    assert(run('floor.enemies[0].experienceReward>0'));assert.equal(run('floor.drops.length'),1);
    const snapshot=run('JSON.stringify({xp:player.xp,drops:floor.drops,stats:runStats})');run('dropEnemyItem(floor.enemies[0])');
    assert.equal(run('JSON.stringify({xp:player.xp,drops:floor.drops,stats:runStats})'),snapshot);duels++;
  }
  fs.mkdirSync(evidence,{recursive:true});fs.writeFileSync(path.join(evidence,'24-tipos-no-jogo.png'),board.toBuffer('image/png'));
  const result={result:'passed',plannedFloors:50,compositionCases:compositions.cases,geometryCases,maps,types:active.size,majorityTypes:majorityTypes.size,draws,duels,
    provisionalTypes:0,legacyFloors:'51+ unchanged',limitation:'Local Canvas/DOM simulation; profiles and 12/6/2 growth active, native browser pending; does not certify balance.'};
  fs.writeFileSync(path.join(evidence,'pool-result.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
}
function near(a,b){assert(Math.abs(a-b)<1e-8);}
main().catch(error=>{console.error(error);process.exitCode=1;});
