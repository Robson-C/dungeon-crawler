"use strict";
// Exercise the actual game entry point without decoding unrelated sprite atlases.
const fs=require("node:fs"),path=require("node:path"),Module=require("node:module"),assert=require("node:assert/strict"),cp=require("node:child_process");
const root=path.resolve(__dirname,".."),file=path.join(__dirname,"harness.cjs");
const near=(a,b,label="")=>assert(Math.abs(a-b)<1e-7,`${label}: ${a} != ${b}`);
async function main(){
  let src=fs.readFileSync(file,"utf8");
  const preload='for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {';
  assert(src.includes(preload));
  src=src.replace(preload,'for (const file of []) {').replace('elements.get("start").dispatch("click");','run("gameplayArt.prepareScene=async()=>{};characterLoading.prepare=async()=>{};drawRoom=()=>{}");elements.get("start").dispatch("click");');
  const m=new Module(file,module);m.filename=file;m.paths=module.paths;m._compile(src,file);
  const h=await m.exports.setup(),{run,races,classes,elements,inventory}=h;
  let cases=0;
  async function fresh(race="human",job="adventurer",power=30,mastery=true){
    inventory.close();run("showMenu()");
    races.forEach(x=>x.checked=x.value===race);classes.forEach(x=>x.checked=x.value===job);
    run("updateCharacter()");await run("startRun()");
    run(`stopGameClock();characterLoading.stop();drawRoom=()=>{};drawMinimap=()=>{};
      player.skillTestMode=true;abilities.syncEquipment();floor.tiles.fill(1);floor.enemies=[];floor.drops=[];floor.chests=[];
      Object.assign(player,{specialization:${mastery?"'mastery'":"player.specialization"},power:${power},health:${race==="ghost"?0:100},maxHealth:${race==="ghost"?0:1000},energy:500,maxEnergy:1000,stamina:100,willpower:10,finished:false});
      gameTime=0;previous=null;regenerationElapsedMs=0;clearPlayerOrder();clearSwings();
      globalThis.healSlot=abilities.inspect().fixedSlots.indexOf('heal');
      if(healSlot<0){healSlot=abilities.inspect().fixedSlots.length;abilities.assign(healSlot,'heal');}`);
  }
  const cast=()=>{const before=run("abilities.inspect().cooldowns.get('heal')");run("abilities.activate(healSlot)");return run("abilities.inspect().cooldowns.get('heal')")!==before;};
  const multiplier=t=>run(`healingRegenerationMultiplier(player,${t})`);
  function tick(t){run(`gameTime=${t};regenerateResources(500)`);}
  try{
    for(const [power,mastery] of [[9,false],[10,true],[10.5,true],[50,false],[100,true]]){
      await fresh("human","adventurer",power,mastery);assert(cast());
      near(run("player.health"),100+power+Math.max(0,power-10));near(run("player.energy"),480);
      near(run("abilities.inspect().cooldowns.get('heal')"),6000);
      near(multiplier(1),mastery?1.5:1);cases++;
    }
    // Ten full boosted pulses, then the next pulse returns to baseline; Energy unchanged.
    await fresh();assert(cast());
    for(let t=500;t<=5000;t+=500)tick(t);
    near(run("player.health"),150+225);near(multiplier(5000),1);
    const energy=run("player.energy"),hp=run("player.health");tick(5500);
    near(run("player.health")-hp,15);assert(run("player.energy")>energy);cases++;
    // A cast between pulses only amplifies the elapsed fraction inside its window.
    await fresh();run("gameTime=250;regenerationElapsedMs=250");assert(cast());
    run("gameTime=500;regenerateResources(250)");near(run("player.health"),150+18.75);
    run("gameTime=5500;regenerateResources(5000)");near(run("player.health"),150+240);cases++;
    // Renewal extends expiry and keeps x1.5, never x2 or x2.25. Failed casts do not renew.
    await fresh();assert(cast());run("gameTime=3000;abilities.inspect().cooldowns.clear();player.health=100");assert(cast());
    near(run("player.healingRegenerationUntil"),8000);near(multiplier(7000),1.5);
    const until=run("player.healingRegenerationUntil");assert(!cast());near(run("player.healingRegenerationUntil"),until);
    run("abilities.inspect().cooldowns.clear();player.specialization=null;player.health=100;gameTime=3500");assert(cast());
    near(run("player.healingRegenerationUntil"),until);near(multiplier(7000),1.5);cases++;
    // A renewal exactly at expiry must preserve the final elapsed boosted pulse.
    await fresh();assert(cast());run("gameTime=5000;abilities.inspect().cooldowns.clear();player.health=100");assert(cast());
    near(run("player.healingRegenerationUntil"),10000);
    near(run("healingRegenerationMultiplier(player,5000,500)"),1.5);cases++;
    for(const fixture of ["player.health=player.maxHealth","player.energy=19","player.health=0","player.finished=true"]){
      await fresh();run(fixture);const before=run("JSON.stringify({health:player.health,energy:player.energy})");
      assert(!cast());assert.equal(run("JSON.stringify({health:player.health,energy:player.energy})"),before);
      near(multiplier(1),1);assert.equal(run("abilities.inspect().cooldowns.size"),0);cases++;
    }
    // Losing Power / removing the source does not remove an already applied buff.
    await fresh("human","adventurer",10,false);inventory.show();
    const empty=h.bag.find(x=>!x.children.length);
    assert(run("inventoryView.addItem({...itemCatalog.find(item=>item.category==='ring'),baseStat:null,extras:[{stat:'power',value:40}],grantedAbility:'heal'})"));
    h.drag(empty,h.equipment.find(x=>x.dataset.equipment==='ring'));inventory.close();
    near(run("player.power"),50);run("player.health=1");assert(cast());near(run("player.health"),91);near(multiplier(1),1);
    run("gameTime=250;grantHeroAttribute(player,'power');abilities.inspect().cooldowns.clear();player.health=1");assert(cast());near(multiplier(251),1.5);
    run("player.skillTestMode=false;abilities.syncEquipment()");
    inventory.show();const source=h.equipment.find(x=>run(`inventoryView.getEquipped('${x.dataset.equipment}')?.grantedAbility`)==="heal");
    assert(source);h.drag(source,h.bag.find(x=>!x.children.length));inventory.close();
    near(run("player.power"),11);near(multiplier(1000),1.5);cases++;
    // Floor keeps the actor's remaining duration, restart creates a fresh actor.
    run("gameTime=2000;enterFloor(2);stopGameClock();floor.enemies=[]");near(run("player.healingRegenerationUntil"),5250);near(multiplier(4999),1.5);
    await fresh();near(multiplier(1),1);assert.equal(run("player.healingRegenerationUntil"),undefined);cases++;
    // Natural cap, racial x1.5, and Healer direct-only bonus compose independently.
    for(const [race,job,racial,direct] of [["human","adventurer",1,50],["vampire","adventurer",1.5,50],["human","healer",1,100]]){
      await fresh(race,job);assert(cast());near(run("player.health"),100+direct);
      const before=run("player.health");run("player.stamina=1000");tick(500);
      near(run("player.health")-before,15*racial*1.5);cases++;
    }
    // Ghost still pays and animates but Heal does not recover Life/Energy or boost Energy regen.
    await fresh("ghost");assert(cast());near(run("player.health"),0);near(run("player.energy"),480);near(multiplier(1),1);
    assert(run("abilities.inspect().effects.some(e=>e.kind==='heal')"));
    tick(500);near(run("player.energy"),480+1000*.03*(.1**.2)*.5);cases++;
    await fresh("ghost","monk");assert(cast());near(run("committedResource(player,'energy')"),20);
    near(run("freeResource(player,'energy')"),480);near(multiplier(1),1);cases++;
    // Monk cancels the oldest debt first even at total maximum; passive recovery also cancels it.
    await fresh("human","monk");run("player.health=1000;commitResource(player,'health',200,0)");assert(cast());
    near(run("player.health"),1000);near(run("committedResource(player,'health')"),150);
    tick(500);near(run("committedResource(player,'health')"),150-15*1.5);near(run("player.health"),1000);cases++;
    await fresh("snowman");run("player.overlife=17");assert(cast());near(run("player.overlife"),17);tick(500);near(run("player.overlife"),17);cases++;
    // Inventory and blur keep simulation running; level-up pauses the same clock.
    await fresh();assert(cast());run("advanceGameClock(0);advanceGameClock(1000);levelUpDialog.showModal();advanceGameClock(9000)");
    near(run("gameTime"),1000);near(multiplier(1000),1.5);
    run("levelUpDialog.close();advanceGameClock(9000)");inventory.show();h.window.dispatch("blur");run("advanceGameClock(13000)");
    near(run("gameTime"),5000);near(multiplier(5000),1);inventory.close();h.window.dispatch('focus');cases++;
    // Confirm the real regeneration path at the combat boundary, with and without Vitality.
    for(const [race,job,base] of [["human","adventurer",15],["human","guardian",25],["vampire","guardian",37.5]]){
      await fresh(race,job);
      run("registerHeroCombat(player,0)");assert(cast());
      if(job==="guardian")run("player.specialization='vitality'");
      tick(500);near(run("player.health"),150+base*.5*1.5);
      tick(3000);near(run("player.health"),150+base*2.25);
      tick(5500);near(run("player.health"),150+base*3.25);cases++;
    }
    // Recast via actual Will leadership at half cooldown. Do not clear any timers.
    await fresh("human","scholar");assert(cast());
    run("player.specialization='overcharge'");run("gameTime=249");assert(!cast());
    run("gameTime=3000;player.energy=34.99");assert(!cast());
    near(run("player.healingRegenerationUntil"),5000);
    run("player.energy=35");assert(cast());near(run("player.energy"),0);
    near(run("player.healingRegenerationUntil"),5000);
    near(run("abilities.inspect().cooldowns.get('heal')"),9000);
    tick(3500);near(run("player.health"),222.5);cases++;
    // Separate activations straddle a pulse. Only 100 ms in the gap are unboosted.
    await fresh("human","scholar");run("gameTime=250;regenerationElapsedMs=250");assert(cast());
    run("gameTime=5000;regenerateResources(4750);gameTime=5350;regenerationElapsedMs=350;abilities.inspect().cooldowns.clear()");assert(cast());
    const pre=run("player.health");run("gameTime=5500;regenerateResources(150)");
    near(run("player.health")-pre,21);cases++;
    // Actual live tooltip, shared ranking model/renderer, and catalog in all seven locales.
    await fresh();const locales=["pt-BR","en","es","ru","zh-CN","de","fr"],texts=[];
    const slot=elements.get("ability-slots").children[run("healSlot")];
    const rankSource=fs.readFileSync(path.join(root,"ranking-tooltips.js"),"utf8");
    assert(rankSource.includes("describeAbilityTooltip(definition,actor"));assert(rankSource.includes("local(model.evolution)"));
    for(const locale of locales){
      elements.get("language-test-select").value=locale;elements.get("language-test-select").dispatch("change");
      run("player.power=50;player.specialization=null");slot.dispatch("pointerenter");assert.equal(elements.get("ability-tooltip-evolution").hidden,true);slot.dispatch("pointerleave");
      run("player.power=12;player.specialization='mastery'");slot.dispatch("pointerenter");const actual=elements.get("ability-tooltip-evolution").textContent;
      assert(actual);assert.equal(elements.get("ability-tooltip-evolution").hidden,false);
      const expected=run(`translateRankingTooltip(describeAbilityTooltip(abilityCatalog.find(s=>s.id==='heal'),{power:12,specialization:'mastery',race:'human',characterClass:'adventurer'}).evolution,${JSON.stringify(locale)})`);
      assert.equal(actual,expected);assert(actual.includes("50")&&actual.includes("5"));assert(!/\{\w+\}/.test(actual));
      if(locale!=="pt-BR")assert.notEqual(actual,run("describeAbilityTooltip(abilityCatalog.find(s=>s.id==='heal'),player).evolution"));
      slot.dispatch("pointerleave");inventory.close();run("showMenu()");elements.get("open-game-catalog").dispatch("click");elements.get("catalog-tab-skills").dispatch("click");
      while(!elements.get("catalog-skill-grid").children.some(b=>b.getAttribute('aria-label')===run(`rankingContentLocales[${JSON.stringify(locale)}].skill.heal`)))elements.get("catalog-skills-next").dispatch("click");
      elements.get("catalog-skill-grid").children.find(b=>b.getAttribute('aria-label')===run(`rankingContentLocales[${JSON.stringify(locale)}].skill.heal`)).dispatch("click");
      const catalog=elements.get("catalog-skill-evolution").textContent;assert(catalog.includes("50%")&&catalog.includes("5"));
      assert(!/Planejad|Planned|Planead|Заплан|计划中|Geplant|Prévue/.test(catalog));
      texts.push({locale,tooltip:actual,catalog});elements.get("catalog-back").dispatch("click");
      await run("startRun()");run("stopGameClock();characterLoading.stop();player.skillTestMode=true;abilities.syncEquipment();abilities.assign(0,'heal');player.power=50");
    }
    const out=process.env.CHAOS_VALIDATION_OUT||cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/P-CURA-50-20261215"],{cwd:root,encoding:"utf8"}).trim();
    fs.mkdirSync(out,{recursive:true});const result={passed:true,cases,locales:7,castsAndLifecycle:true,racialAndClassExceptions:true,partialPulses:true,sharedRankingModel:true,nativeBrowser:false};
    fs.writeFileSync(path.join(out,"result.json"),JSON.stringify(result,null,2));fs.writeFileSync(path.join(out,"translations.json"),JSON.stringify(texts,null,2));console.log(JSON.stringify(result));
  }finally{run("stopGameClock();characterLoading.stop()");}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
