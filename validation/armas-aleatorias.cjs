const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { setup, itemName } = require("./harness.cjs");
const plain = value => JSON.parse(JSON.stringify(value));

async function main() {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "items.js"), "utf8"), context);
  const { createDroppedItem, itemLevelRange, weaponDropRules, itemCatalog, itemDropCategories } =
    vm.runInContext("({createDroppedItem, itemLevelRange, weaponDropRules, itemCatalog, itemDropCategories})", context);
  const originalCatalog = JSON.stringify(itemCatalog);
  const high = .999999999;
  function fromRolls(rolls, depth = 1) {
    const queue = [...rolls];
    const item = createDroppedItem(depth, () => {
      assert(queue.length, "Generation must not request an unexpected roll");
      return queue.shift();
    });
    assert.equal(queue.length, 0, "Every stage must consume exactly its own roll");
    return item;
  }
  // Category, level, rarity, extra count, each extra, then the appearance.
  function weapon({ depth=1, level=0, rarity=0, count=0, extras=[], appearance=0 } = {}) {
    return fromRolls([0, level, rarity, count, ...extras, appearance], depth);
  }

  const ranges = [[1,1,2],[2,1,3],[3,2,5],[10,5,15],[20,10,30],
    [21,11,31],[30,20,40],[100,90,110]];
  for (const [depth,min,max] of ranges) {
    assert.deepEqual(plain(itemLevelRange(depth)), {min,max});
    assert.equal(weapon({depth,level:0}).level, min);
    assert.equal(weapon({depth,level:high}).level, max);
    const selected = new Set();
    for (let step=0;step<=max-min;step++) {
      selected.add(weapon({depth,level:(step+.5)/(max-min+1)}).level);
    }
    assert.equal(selected.size,max-min+1,"Every integer in the level range is reachable");
  }

  const rarityCounts = {normal:0,rare:0,epic:0};
  for (let step=0;step<100;step++) {
    const roll=(step+.5)/100;
    const result=weapon({rarity:roll,extras:roll>=.9?[0]:[]});
    rarityCounts[result.rarity]++;
  }
  assert.deepEqual(rarityCounts,{normal:60,rare:30,epic:10});
  const quantityCases = [
    {roll:0,id:"normal",counts:[50,50,0,0]},
    {roll:.6,id:"rare",counts:[20,50,30,0]},
    {roll:.9,id:"epic",counts:[0,30,50,20]}
  ];
  for (const rarity of quantityCases) {
    const actual=[0,0,0,0];
    for (let step=0;step<100;step++) {
      let count=0,remaining=step;
      while(remaining>=rarity.counts[count]) remaining-=rarity.counts[count++];
      const result=weapon({rarity:rarity.roll,count:(step+.5)/100,extras:Array(count).fill(0)});
      assert.equal(result.rarity,rarity.id);actual[result.extras.length]++;
    }
    assert.deepEqual(actual,rarity.counts);
  }
  // Exact probability boundaries, rather than relying only on sample frequencies.
  assert.equal(weapon({rarity:.599999999}).rarity,"normal");
  assert.equal(weapon({rarity:.899999999}).rarity,"rare");
  assert.equal(weapon({rarity:high,extras:[0]}).rarity,"epic");
  assert.equal(weapon({count:.499999999}).extras.length,0);
  assert.equal(weapon({count:.5,extras:[0]}).extras.length,1);
  for (const [roll,expected] of [[.199999999,0],[.2,1],[.699999999,1],[.7,2]]) {
    assert.equal(weapon({rarity:.6,count:roll,extras:Array(expected).fill(0)}).extras.length,expected);
  }
  for (const [roll,expected] of [[.299999999,1],[.3,2],[.799999999,2],[.8,3]]) {
    assert.equal(weapon({rarity:.9,count:roll,extras:Array(expected).fill(0)}).extras.length,expected);
  }

  const expectedStats = ["fireDamage","iceDamage","poisonDamage","lightningDamage",
    "strength","stamina","willpower","intellect","armor"];
  assert.deepEqual(plain(weaponDropRules.extraStats.map(extra=>extra.stat)),expectedStats);
  for (let first=0;first<9;first++) for (let second=0;second<9;second++) for (let third=0;third<9;third++) {
    const indexes=[first,second,third];
    const result=weapon({rarity:.9,count:.8,extras:indexes.map(index=>(index+.5)/9)});
    assert.deepEqual(plain(result.extras.map(extra=>extra.stat)),indexes.map(index=>expectedStats[index]));
    assert.deepEqual(plain(result.damage),{min:1,max:5});
    for (const extra of result.extras) {
      if(extra.damage) assert.deepEqual(plain(extra.damage),{min:1,max:1});
      else assert.equal(extra.value,1);
    }
    if(first===second&&second===third&&first<4) {
      assert.notEqual(result.extras[0],result.extras[1]);
      assert.notEqual(result.extras[0].damage,result.extras[1].damage,"Repeated elements own independent ranges");
    }
  }

  const categoryCounts=Object.fromEntries(itemDropCategories.map(category=>[category,0]));
  const appearances = new Set();
  for(let step=0;step<60;step++) {
    const category=Math.floor(step/10);
    const rolls=category===0?[(step+.5)/60,0,0,0,0]
      :category>=4?[(step+.5)/60,0,0,0,.9,0]:[(step+.5)/60,0,0,0,0];
    categoryCounts[fromRolls(rolls).category]++;
  }
  assert(Object.values(categoryCounts).every(count=>count===10),"Categories are equal despite having 15 or 10 templates");
  for (const [categoryIndex,category] of itemDropCategories.entries()) {
    const templates=itemCatalog.filter(item=>item.category===category);
    for(let index=0;index<templates.length;index++) {
      const categoryRoll=(categoryIndex+.5)/itemDropCategories.length,appearance=(index+.5)/templates.length;
      const accessory=category==="necklace"||category==="ring";
      const result=category==="weapon"?fromRolls([categoryRoll,0,0,0,appearance])
        :accessory?fromRolls([categoryRoll,0,0,0,.9,appearance]):fromRolls([categoryRoll,0,0,0,appearance]);
      assert.equal(result.id,templates[index].id);appearances.add(result.id);
      assert.equal(result.icon,templates[index].icon);
      assert.notEqual(result,templates[index],"Drops own independent item objects");
      if(accessory) {
        assert.equal(result.baseStat,null);assert.equal(result.extras.length,0);
        assert.equal(result.damage,undefined,"Accessory stats never introduce mandatory weapon damage");
      } else if(category!=="weapon") {
        assert.equal(result.level,1);assert.equal(result.rarity,"normal");
        assert.deepEqual(plain(result.baseStat),{stat:"armor",value:1});
        assert.equal(result.extras.length,0);assert.equal(result.damage,undefined);
      }
    }
  }
  assert.equal(appearances.size,75);
  const first=weapon({count:.5,extras:[0]}),second=weapon({count:.5,extras:[0]});
  first.damage.max=999;first.extras[0].damage.max=999;first.extras.push({stat:"armor",value:999});
  assert.deepEqual(plain(second.damage),{min:1,max:5});
  assert.deepEqual(plain(second.extras),[{stat:"fireDamage",damage:{min:1,max:1}}]);
  assert.equal(JSON.stringify(itemCatalog),originalCatalog,"Catalog and initial sword survive all generated rolls");

  // Seeded statistical check across the combined stages, not a guaranteed result per run.
  let seed=19061;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const sampleCategories=Object.fromEntries(itemDropCategories.map(category=>[category,0]));
  const sampleRarities={normal:0,rare:0,epic:0},sampleExtras=Array(9).fill(0);
  for(let index=0;index<60000;index++) {
    const result=createDroppedItem(10,random);sampleCategories[result.category]++;
    if(result.category==="weapon") {
      sampleRarities[result.rarity]++;
      for(const extra of result.extras) sampleExtras[expectedStats.indexOf(extra.stat)]++;
    }
  }
  for(const count of Object.values(sampleCategories)) assert(Math.abs(count/60000-1/6)<.0075);
  const weapons=sampleCategories.weapon,totalExtras=sampleExtras.reduce((sum,count)=>sum+count,0);
  for(const [id,rate] of Object.entries({normal:.6,rare:.3,epic:.1})) assert(Math.abs(sampleRarities[id]/weapons-rate)<.015);
  for(const count of sampleExtras) assert(Math.abs(count/totalExtras-1/9)<.015);

  const {run,bag,weaponSlot,inventory,drag,clickWorld,elements}=await setup();
  const catalogBefore=run("JSON.stringify(itemCatalog)");
  const statsBefore=run("JSON.stringify(initialCharacterStats(player.race,player.characterClass))");
  inventory.close();
  run(`const savedWeaponRandom=Math.random;
    clearPlayerOrder();clearSwings();floor.tiles.fill(1);floor.drops=[];
    floor.stairs={left:800,right:832,top:400,bottom:432};
    Object.assign(player,{x:160,y:160,health:100,finished:false,xp:0});
    floor.enemies=[{...enemySpawn,x:178,y:160,health:0}];
    globalThis.weaponRolls=[.1,0,.999999,.95,.9,0,0,.5,0,.1,.95];
    Math.random=()=>{if(!weaponRolls.length)throw Error('Unexpected death roll');return weaponRolls.shift();};
    dropEnemyItem(floor.enemies[0],-1000);
    globalThis.generatedWeapon=floor.drops[0].item;
    globalThis.generatedSnapshot=JSON.stringify(generatedWeapon);
    globalThis.xpAfterWeapon=player.xp;
    Math.random=()=>{throw Error('Loot must not reroll during drawing, collecting or equipping');};
    dropEnemyItem(floor.enemies[0]);gameTime=0;previous=null;updateCamera();frame(0);`);
  assert.equal(run("weaponRolls.length"),0);
  assert.equal(run("player.xp"),run("xpAfterWeapon"));
  assert.equal(run("generatedWeapon.rarity"),"epic");
  assert.equal(run("generatedWeapon.level"),2);
  const point=run("({x:floor.drops[0].x,y:floor.drops[0].y-2})");
  clickWorld(point.x,point.y);
  assert.equal(run("playerOrder.type"),"pickup");
  for(let time=50;time<=700;time+=50) run(`frame(${time})`);
  assert.equal(run("floor.drops.length"),0,"Actual pickup consumes the original world drop");
  assert.equal(itemName(bag[0]),run("generatedWeapon.name"));
  inventory.show();bag[0].dispatch("pointerenter");
  const tooltip=elements.get("item-tooltip-stats");
  assert.equal(elements.get("item-tooltip-level").textContent,"Nível 2");
  assert.equal(elements.get("item-tooltip-rarity").textContent,"Épico");
  assert.equal(elements.get("item-tooltip-rarity").dataset.rarity,"epic");
  assert.equal(tooltip.textContent,"Dano 1–5\nDano de fogo 1–1\nDano de fogo 1–1\nForça +1");
  assert.equal(tooltip.hidden,false);
  assert.equal(elements.get("item-tooltip").hidden,false);
  const lastAbility=run("abilityCatalog.at(-1)");
  assert.equal(elements.get("item-tooltip-ability-name").textContent,lastAbility.name);
  assert.equal(elements.get("item-tooltip-ability-icon").src,`assets/abilities/${lastAbility.id}.webp`);
  assert.equal(elements.get("item-tooltip-ability").hidden,false);
  drag(bag[0],weaponSlot);
  assert(run("inventoryView.getEquipped('weapon')===generatedWeapon"),"Equip preserves item identity");
  weaponSlot.dispatch("pointerenter");
  assert.equal(tooltip.textContent,"Dano 1–5\nDano de fogo 1–1\nDano de fogo 1–1\nForça +1");
  assert.equal(run("JSON.stringify(inventoryView.getEquipped('weapon'))"),run("generatedSnapshot"));
  assert.equal(run("Math.random=()=>0;calculateDamage(10,inventoryView.getEquipped('weapon'),5)"),66/7,"Mandatory physical damage is already used by combat");
  run("Math.random=()=>{throw Error('Equipping must not reroll loot');}");
  assert.equal(run("player.strength"),run("initialCharacterStats(player.race,player.characterClass).strength+1"),"Equipped extra attributes apply once");
  drag(weaponSlot,bag[1]);drag(bag[0],weaponSlot);drag(bag[1],weaponSlot);
  assert(run("inventoryView.getEquipped('weapon')===generatedWeapon"));
  bag[0].dispatch("pointerenter");
  assert.equal(elements.get("item-tooltip").hidden,true,"Empty slots hide the previous item tooltip");
  bag[1].dispatch("pointerenter");
  assert.equal(tooltip.textContent,"Dano 1–5","Initial sword keeps its original tooltip and damage");
  run("Math.random=savedWeaponRandom;enterFloor(depth+1)");
  assert(run("inventoryView.getEquipped('weapon')===generatedWeapon"));
  assert.equal(run("JSON.stringify(inventoryView.getEquipped('weapon'))"),run("generatedSnapshot"));
  assert.equal(run("JSON.stringify(itemCatalog)"),catalogBefore);
  assert.equal(run("JSON.stringify(initialCharacterStats(player.race,player.characterClass))"),statsBefore);
  elements.get("reset").dispatch("click");
  assert(bag.every(slot=>itemName(slot)==="vazio"));
  assert(run("inventoryView.getEquipped('weapon')===gameItems.shortSword"));
  assert.equal(run("gameItems.shortSword.damage.max"),5);

  console.log(JSON.stringify({result:"passed",levelRanges:ranges.length,orderedExtraCombinations:729,
    appearances:appearances.size,sampleDrops:60000,sampleCategories,sampleRarities,
    cases:"Exact probability boundaries, inclusive levels, uniform repeatable weapon-only extras, independent instances, actual pickup, tooltip, equip/swap/floor/restart, catalog preservation",
    limitation:"DOM/events and local Canvas; no browser layout verification. Bonus application is covered by bonus-equipamentos.cjs."},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
