const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { setup, itemName } = require("./harness.cjs");
const plain = value => JSON.parse(JSON.stringify(value));

async function main() {
  const context=vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(__dirname,"..","items.js"),"utf8"),context);
  const {createDroppedItem,accessoryDropRules,itemCatalog,itemDropCategories}=vm.runInContext(
    "({createDroppedItem,accessoryDropRules,itemCatalog,itemDropCategories})",context);
  const catalogSnapshot=JSON.stringify(itemCatalog),rulesSnapshot=JSON.stringify(accessoryDropRules);
  const stats=["strength","stamina","willpower","intellect","fireResistance","iceResistance",
    "poisonResistance","lightningResistance","fireDamage","iceDamage","poisonDamage","lightningDamage"];
  const weights=[[20,20,20,20,4,4,4,4,1,1,1,1],
    [15,15,15,15,8,8,8,8,2,2,2,2],[10,10,10,10,10,10,10,10,5,5,5,5]];
  const high=.999999999;
  const categoryRoll=category=>(itemDropCategories.indexOf(category)+.5)/itemDropCategories.length;
  function accessory({category="ring",depth=1,level=0,rarity=0,count=0,base=.9,
    baseChoice=0,extras=[],appearance=0}={}) {
    const queue=[categoryRoll(category),level,rarity,count,base,...(base<.6?[baseChoice]:[]),...extras,appearance];
    const item=createDroppedItem(depth,()=>{
      assert(queue.length,"Every RNG request must belong to an expected stage");
      return queue.shift();
    });
    assert.equal(queue.length,0,"No skipped base or extra rolls");
    assert.equal(item.extras.length,extras.length);
    assert.equal(Boolean(item.baseStat),base<.6);
    assert.equal(item.damage,undefined,"Accessories never receive mandatory physical damage");
    return item;
  }
  function statCenter(position,index) {
    return (weights[position].slice(0,index).reduce((sum,value)=>sum+value,0)+weights[position][index]/2)/100;
  }
  const countCases=[{rarity:0,count:0,length:0},{rarity:0,count:.5,length:1},
    {rarity:.6,count:.7,length:2},{rarity:.9,count:.8,length:3}];
  assert.equal(accessoryDropRules.baseChance,.6);
  assert.deepEqual(plain(accessoryDropRules.extraStats.map(stat=>stat.stat)),stats);
  assert.deepEqual(plain(accessoryDropRules.extraStats.map(stat=>stat.statRarity)),
    [...Array(4).fill("common"),...Array(4).fill("uncommon"),...Array(4).fill("rare")]);
  for(const [position,expected] of weights.entries()) {
    assert.deepEqual(plain(accessoryDropRules.extraStats.map(stat=>
      accessoryDropRules.weightsByExtra[position][stat.statRarity])),expected);
    assert.equal(expected.reduce((sum,value)=>sum+value,0),100);
  }
  for(const category of ["necklace","ring"]) {
    // Base existence never determines, limits or renumbers the extras.
    for(const scenario of countCases) {
      let present=0;
      for(let step=0;step<100;step++) {
        const result=accessory({category,...scenario,base:(step+.5)/100,extras:Array(scenario.length).fill(.99)});
        if(result.baseStat) present++;
        assert.equal(result.extras.length,scenario.length);
        assert(result.extras.every(extra=>extra.stat==="lightningDamage"));
      }
      assert.equal(present,60,"60/40 applies at every extra count");
      for(const base of [0,.599999999,.6,high]) accessory({category,...scenario,base,extras:Array(scenario.length).fill(.99)});
    }
    const rarityCounts={normal:0,rare:0,epic:0};
    for(let step=0;step<100;step++) {
      const rarity=(step+.5)/100,result=accessory({category,rarity,extras:rarity>=.9?[0]:[]});
      rarityCounts[result.rarity]++;
    }
    assert.deepEqual(rarityCounts,{normal:60,rare:30,epic:10});
    for(const rarity of [{roll:0,counts:[50,50,0,0]},{roll:.6,counts:[20,50,30,0]},
      {roll:.9,counts:[0,30,50,20]}]) {
      const actual=[0,0,0,0];
      for(let step=0;step<100;step++) {
        let count=0,remaining=step;
        while(remaining>=rarity.counts[count]) remaining-=rarity.counts[count++];
        const result=accessory({category,rarity:rarity.roll,count:(step+.5)/100,
          base:step%2?.1:.9,extras:Array(count).fill(0)});
        actual[result.extras.length]++;
      }
      assert.deepEqual(actual,rarity.counts,"Item rarity only determines extra quantity");
    }
    for(const [depth,min,max] of [[1,1,2],[2,1,3],[3,2,5],[10,5,15],[20,10,30],[21,11,31],[30,20,40],[100,90,110]]) {
      assert.equal(accessory({category,depth,level:0}).level,min);
      assert.equal(accessory({category,depth,level:high}).level,max);
    }
    // Sample every percentage interval directly for base and each extra position.
    for(const position of [0,1,2]) {
      const actual=Array(12).fill(0),baseCounts=Array(12).fill(0);
      for(let step=0;step<100;step++) {
        const choice=(step+.5)/100,extras=Array(position+1).fill(0);extras[position]=choice;
        const result=accessory({category,rarity:.9,count:position===0?0:position===1?.5:.8,
          base:.1,baseChoice:choice,extras});
        actual[stats.indexOf(result.extras[position].stat)]++;
        baseCounts[stats.indexOf(result.baseStat.stat)]++;
      }
      assert.deepEqual(actual,weights[position]);
      assert.deepEqual(baseCounts,weights[0],"Base always uses the first table, even on Epic items with three extras");
    }
    // Exact boundaries between the three groups, including a missing base.
    for(const [position,attributeEnd,resistanceEnd] of [[0,.8,.96],[1,.6,.92],[2,.4,.8]]) {
      for(const [roll,stat] of [[attributeEnd-1e-9,"intellect"],[attributeEnd,"fireResistance"],
        [resistanceEnd-1e-9,"lightningResistance"],[resistanceEnd,"fireDamage"],[high,"lightningDamage"]]) {
        const extras=Array(position+1).fill(0);extras[position]=roll;
        const result=accessory({category,rarity:.9,count:position===0?0:position===1?.5:.8,extras});
        assert.equal(result.extras[position].stat,stat);
      }
    }
    const templates=itemCatalog.filter(item=>item.category===category);
    for(const [index,template] of templates.entries()) {
      const result=accessory({category,appearance:(index+.5)/templates.length});
      assert.equal(result.id,template.id);assert.equal(result.icon,template.icon);
      assert.notEqual(result,template);
    }
  }
  // Every ordered triple remains possible, including repeated stats or base/extra matches.
  for(let first=0;first<12;first++) for(let second=0;second<12;second++) for(let third=0;third<12;third++) {
    const indexes=[first,second,third];
    const result=accessory({rarity:.9,count:.8,base:.1,baseChoice:statCenter(0,first),
      extras:indexes.map((index,position)=>statCenter(position,index))});
    assert.deepEqual(plain(result.extras.map(extra=>extra.stat)),indexes.map(index=>stats[index]));
    assert.deepEqual(plain(result.baseStat),plain(result.extras[0]));
    assert.notEqual(result.baseStat,result.extras[0]);
    for(const stat of [result.baseStat,...result.extras]) {
      if(stat.damage) assert.deepEqual(plain(stat.damage),{min:1,max:1});
      else assert.equal(stat.value,["fireResistance","iceResistance","poisonResistance",
        "lightningResistance"].includes(stat.stat) ? 5 : 1);
    }
  }
  const fireRecipe={rarity:.9,count:.8,base:.1,baseChoice:.96,extras:[.96,.92,.8]};
  const one=accessory(fireRecipe),two=accessory(fireRecipe);
  one.baseStat.damage.max=99;one.extras[0].damage.max=98;one.extras.push({stat:"strength",value:99});
  assert.equal(one.extras[1].damage.max,1);assert.equal(one.extras[2].damage.max,1);
  assert.equal(two.baseStat.damage.max,1);assert.equal(two.extras.length,3);
  assert.equal(JSON.stringify(itemCatalog),catalogSnapshot);
  assert.equal(JSON.stringify(accessoryDropRules),rulesSnapshot,"Instances never alter rules or the catalog");

  let seed=19061;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const sample={basePresent:0,total:60000,baseGroups:[0,0,0],extraGroups:[[0,0,0],[0,0,0],[0,0,0]],
    byExtraCount:Array.from({length:4},()=>({total:0,present:0}))};
  for(let index=0;index<sample.total;index++) {
    let firstRoll=true;
    const result=createDroppedItem(10,()=>{if(firstRoll){firstRoll=false;return categoryRoll(index%2?"ring":"necklace");}return random();});
    const count=sample.byExtraCount[result.extras.length];count.total++;
    if(result.baseStat) {
      sample.basePresent++;count.present++;
      sample.baseGroups[Math.floor(stats.indexOf(result.baseStat.stat)/4)]++;
    }
    result.extras.forEach((extra,position)=>sample.extraGroups[position][Math.floor(stats.indexOf(extra.stat)/4)]++);
  }
  assert(Math.abs(sample.basePresent/sample.total-.6)<.01);
  for(const count of sample.byExtraCount) assert(Math.abs(count.present/count.total-.6)<.04);
  for(const [index,rate] of [.8,.16,.04].entries()) assert(Math.abs(sample.baseGroups[index]/sample.basePresent-rate)<.015);
  for(const [position,rates] of [[.8,.16,.04],[.6,.32,.08],[.4,.4,.2]].entries()) {
    const total=sample.extraGroups[position].reduce((sum,value)=>sum+value,0);
    rates.forEach((rate,index)=>assert(Math.abs(sample.extraGroups[position][index]/total-rate)<.04));
  }

  const {run,bag,equipment,inventory,drag,clickWorld,elements}=await setup();
  run("globalThis.savedAccessoryRandom=Math.random");
  const liveCases=[
    {category:"necklace",rarity:.9,count:.8,base:.9,extras:[.96,.92,.8],
      text:"Dano de fogo 1–1\nDano de fogo 1–1\nDano de fogo 1–1"},
    {category:"ring",rarity:0,count:0,base:.1,baseChoice:.9,extras:[],
      text:"Resistência a veneno +5"},
    {category:"ring",rarity:0,count:0,base:.9,extras:[],text:""}
  ];
  const playerStats="JSON.stringify(['strength','stamina','willpower','intellect','armor','maxHealth','maxEnergy',"+
    "'fireResistance','iceResistance','poisonResistance','lightningResistance'].map(key=>player[key]))";
  for(const scenario of liveCases) {
    inventory.close();
    const rolls=[.1,categoryRoll(scenario.category),high,scenario.rarity,scenario.count,scenario.base,
      ...(scenario.base<.6?[scenario.baseChoice]:[]),...scenario.extras,0,.1,.45];
    run(`Math.random=savedAccessoryRandom;inventoryView.reset();clearPlayerOrder();clearSwings();
      depth=1;floor.tiles.fill(1);floor.drops=[];floor.stairs={left:800,right:832,top:400,bottom:432};
      Object.assign(player,{x:160,y:160,health:100,energy:100,xp:0,finished:false});
      floor.enemies=[{...enemySpawn,x:178,y:160,health:0}];
      globalThis.accessoryRolls=${JSON.stringify(rolls)};
      Math.random=()=>{if(!accessoryRolls.length)throw Error('Unexpected death roll');return accessoryRolls.shift();};
      dropEnemyItem(floor.enemies[0],-1000);
      globalThis.generatedAccessory=floor.drops[0].item;
      globalThis.accessorySnapshot=JSON.stringify(generatedAccessory);
      Math.random=()=>{throw Error('Never reroll a resolved accessory');};
      dropEnemyItem(floor.enemies[0]);gameTime=0;previous=null;updateCamera();frame(0);`);
    assert.equal(run("accessoryRolls.length"),0);assert.equal(run("player.xp"),run("floor.enemies[0].experienceReward"));
    const initialStats=run(playerStats),point=run("({x:floor.drops[0].x,y:floor.drops[0].y-2})");
    clickWorld(point.x,point.y);
    for(let time=50;time<=700;time+=50) run(`frame(${time})`);
    assert.equal(run("floor.drops.length"),0);assert.equal(itemName(bag[0]),run("generatedAccessory.name"));
    inventory.show();bag[0].focus();
    assert.equal(elements.get("item-tooltip-level").textContent,"Nível 2");
    assert.equal(elements.get("item-tooltip-rarity").textContent,scenario.rarity === .9 ? "Épico" : "Normal");
    assert.equal(elements.get("item-tooltip-stats").textContent,scenario.text);
    assert.equal(elements.get("item-tooltip-ability-name").textContent,"Sopro de Fogo");
    assert.equal(elements.get("item-tooltip-ability-icon").src,"assets/abilities/fire.webp");
    assert.equal(elements.get("item-tooltip-ability").hidden,false,
      "An accessory without base or extras can still grant an independent ability");
    const slot=equipment.find(slot=>slot.dataset.equipment===scenario.category);
    drag(bag[0],slot);
    assert(run(`inventoryView.getEquipped('${scenario.category}')===generatedAccessory`));
    slot.dispatch("pointerenter");assert.equal(elements.get("item-tooltip-stats").textContent,scenario.text);
    const equippedStats=run(playerStats);
    if (scenario.text.includes("Resistência")) {
      assert.notEqual(equippedStats,initialStats,"An equipped accessory applies its base resistance");
    } else {
      assert.equal(equippedStats,initialStats,"Elemental-only or empty accessories do not invent attributes");
    }
    // Swap with a deterministic catalog model, then unequip/re-equip the generated item.
    run(`inventoryView.addItem(itemCatalog.find(item=>item.category==='${scenario.category}'))`);
    drag(bag[0],slot);drag(bag[0],slot);drag(slot,bag[1]);drag(bag[1],slot);
    assert(run(`inventoryView.getEquipped('${scenario.category}')===generatedAccessory`));
    assert.equal(run(`JSON.stringify(inventoryView.getEquipped('${scenario.category}'))`),run("accessorySnapshot"));
    assert.equal(run(playerStats),equippedStats,"Swapping and re-equipping preserves the applied accessory bonuses");
    run("Math.random=savedAccessoryRandom;enterFloor(depth+1)");
    assert(run(`inventoryView.getEquipped('${scenario.category}')===generatedAccessory`));
    assert.equal(run(`JSON.stringify(inventoryView.getEquipped('${scenario.category}'))`),run("accessorySnapshot"));
    elements.get("reset").dispatch("click");
    assert.equal(run(`inventoryView.getEquipped('${scenario.category}')`),null);
    assert(bag.every(slot=>itemName(slot)==="vazio"));
    assert.equal(run("gameItems.shortSword.damage.max"),5);
  }
  console.log(JSON.stringify({result:"passed",categories:["necklace","ring"],orderedExtraCombinations:1728,
    liveCases:liveCases.length,sample,
    cases:"Independent base 60/40 at all extra counts, exact per-position probabilities, stat/item rarity separated, repeats, inclusive levels, all accessory art, immutable instances, pickup/tooltips/swap/floor/restart",
    limitation:"DOM/events and local Canvas; browser layout unverified. Bonus application is covered by bonus-equipamentos.cjs."},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
