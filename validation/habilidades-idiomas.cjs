"use strict";
// Actual imported game/handlers, no atlas decoding, no native CSS claim.
const fs=require("fs"),path=require("path"),Module=require("module"),assert=require("assert/strict");
const root=path.resolve(__dirname,".."),file=path.join(__dirname,"harness.cjs");
async function main(){
  let src=fs.readFileSync(file,"utf8");
  const preload='for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {';
  const start='elements.get("start").dispatch("click");';assert(src.includes(preload)&&src.includes(start));
  src=src.replace(preload,'for (const file of []) {').replace(start,'run("gameplayArt.prepareScene=async()=>{};characterLoading.prepare=async()=>{};drawRoom=()=>{}");'+start);
  const m=new Module(file,module);m.filename=file;m.paths=module.paths;m._compile(src,file);
  const h=await m.exports.setup(),run=h.run,el=id=>h.elements.get(id),j=JSON.stringify;
  const locales=["pt-BR","en","es","ru","zh-CN","de","fr"],cards=[];
  const state=()=>run(`JSON.stringify({player,floor,depth,gameTime,runStats,runSeed,
    ability:abilities.inspect(),cooldowns:[...abilities.inspect().cooldowns],
    equipment:inventoryView.getEquippedItems(),profile:titleProgress.getProfile()})`);
  const numbers=s=>[...String(s).matchAll(/[+-]?\d+(?:[.,]\d+)?/g)].map(m=>Number(m[0].replace(",",".")));
  const set=locale=>{el("language-test-select").value=locale;el("language-test-select").dispatch("change");};
  const beforeSaved={profile:h.profileStorage.getItem("chaos-crawl.profile"),ranking:h.profileStorage.getItem("chaos-crawl.personal-ranking")};
  try{
    run("stopGameClock();characterLoading.stop();enterFloor(2);stopGameClock();canvas.focus()");h.inventory.close();
    run("player.skillTestMode=true;abilities.syncEquipment()");
    const right=button=>button.dispatch("pointerdown",{button:2,preventDefault(){}});
    const slot=el("ability-slots").children[0],tip=el("ability-tooltip");
    const keys=Object.keys(run('abilityLocales["pt-BR"]'));
    for(const locale of locales){
      const dict=run(`abilityLocales[${j(locale)}]`);assert.deepEqual(Object.keys(dict),keys);
      for(const key of keys){
        const placeholders=s=>[...s.matchAll(/\{\w+\}/g)].map(m=>m[0]).sort();
        assert.deepEqual(placeholders(dict[key]),placeholders(run(`abilityLocales["pt-BR"][${j(key)}]`)),locale+" / "+key);
      }
    }
    for(const skill of run("abilityCatalog"))for(const power of [10,50]){
      run(`Object.assign(player,{power:${power},specialization:${power===50?"'mastery'":"null"},race:'human',characterClass:'adventurer'});abilities.assign(0,${j(skill.id)});abilities.refresh()`);
      set("pt-BR");slot.dispatch("pointerenter");assert(!tip.hidden);
      const source=run(`describeAbilityTooltip(abilityCatalog.find(s=>s.id===${j(skill.id)}),player,{items:inventoryView.getEquippedItems(),time:gameTime,key:'1'})`);
      for(const locale of locales){
        const before=state();set(locale);assert.equal(state(),before,"Changing language may not change the run");
        assert(!tip.hidden);assert.equal(tip.getAttribute("lang"),locale);
        assert.equal(el("floor-label").textContent,run(`abilityLocales[${j(locale)}].floor`));assert.equal(el("floor-number").textContent,"02");
        assert.equal(el("ability-tooltip-name").textContent,run(`rankingContentLocales[${j(locale)}].skill[${j(skill.id)}]`));
        assert.equal(el("ability-tooltip-cost").textContent,String(skill.cost));
        assert.equal(el("ability-tooltip-cooldown").textContent,source.cooldown);
        assert.equal(el("ability-tooltip-cost-label").textContent,run(`abilityLocales[${j(locale)}].energy`));
        assert.equal(el("ability-tooltip-cooldown-label").textContent,run(`abilityLocales[${j(locale)}].cooldown`));
        assert.equal(el("ability-tooltip-icon").src,source.icon);
        const card={locale,id:skill.id,power,name:el("ability-tooltip-name").textContent};
        for(const field of ["type","description","evolution","power-label","power","note"]){
          const actual=el("ability-tooltip-"+field).textContent;
          assert.equal(actual,run(`liveAbilityText.body(${j(source[field])})`));
          // Sentences can reorder named parameters (Chinese: 4s / 8 pulses).
          // The actual damage sequence must retain its original order.
          const numeric=s=>field==="power"?numbers(s):numbers(s).sort((a,b)=>a-b);
          assert.deepEqual(numeric(actual),numeric(source[field]),"Numerical payload must stay identical: "+locale+" / "+skill.id+" / "+field);
          assert(!/\{\w+\}/.test(actual));card[field]=actual;
        }
        assert.equal(el("ability-tooltip-evolution").hidden,!source.evolution);
        assert.equal(el("ability-tooltip-key").textContent,"1");cards.push(card);
      }
      slot.dispatch("pointerleave");assert(tip.hidden);
    }
    // Ghost healing has distinct rules, so cover it explicitly, not 100 origins.
    run("player.race='ghost';abilities.assign(0,'heal');abilities.refresh()");slot.dispatch("focus");
    for(const locale of locales){set(locale);assert.equal(el("ability-tooltip-power").textContent,"0");assert.equal(el("ability-tooltip-note").textContent,run("liveAbilityText.body('Fantasma não recupera Vida nem Energia com Cura.')"));}
    slot.dispatch("blur");
    run("player.race='human';abilities.assign(0,'fire')");right(slot);assert(!el("ability-picker").hidden);
    const focus=h.document.activeElement;
    for(const locale of locales){
      const before=state();set(locale);assert.equal(state(),before);assert(!el("ability-picker").hidden);
      assert(slot.getAttribute("aria-label").includes(run("liveAbilityText.text('swap')")));assert.equal(h.document.activeElement,focus);
      assert.equal(el("ability-picker-title").textContent,run("liveAbilityText.text('picker',{key:1})"));
      for(const choice of el("ability-choices").children){
        assert(!choice.hidden);const id=choice.dataset.ability;
        assert.equal(choice.children[1].children[0].textContent,run(`rankingContentLocales[${j(locale)}].skill[${j(id)}]`));
        assert.equal(choice.children[1].children[1].textContent,run(`liveAbilityText.body(abilityTooltipSummaries[${j(id)}])`));
      }
    }
    el("ability-picker-close").dispatch("click");assert(el("ability-picker").hidden);
    run("Object.assign(player,{power:10,energy:100,health:100});floor.enemies=[];abilities.activate(0)");
    assert.equal(run("abilities.inspect().aiming"),"fire");
    const expiry=run("feedbackUntil");
    for(const locale of locales){const before=state();set(locale);assert.equal(state(),before);assert.equal(run("feedbackUntil"),expiry);assert.equal(el("game-feedback").textContent,run("liveAbilityText.text('aim',{skillId:'fire',modeId:'direction'})"));}
    assert(run("abilities.confirm({x:player.x+30,y:player.y-10})"));assert.equal(run("player.energy"),82);
    const cooldowns=run("JSON.stringify([...abilities.inspect().cooldowns])"),afterCast=state();
    for(const locale of locales){set(locale);assert.equal(state(),afterCast);assert.equal(el("game-feedback").textContent,run("liveAbilityText.text('used',{skillId:'fire'})"));}
    run("abilities.activate(0)");assert.equal(run("player.energy"),82);assert.equal(run("JSON.stringify([...abilities.inspect().cooldowns])"),cooldowns);
    for(const locale of locales){set(locale);assert.equal(el("game-feedback").textContent,run("liveAbilityText.text('cooling')"));}
    run("abilities.assign(0,'poison');player.energy=0;abilities.activate(0)");
    for(const locale of locales){set(locale);assert.equal(el("game-feedback").textContent,run("liveAbilityText.text('insufficient')"));}
    run("player.energy=100;abilities.activate(0)");assert(!run("abilities.confirm({x:-100,y:-100})"));
    for(const locale of locales){set(locale);assert.equal(el("game-feedback").textContent,run("liveAbilityText.text('cancelled')"));}
    run("abilities.assign(0,'heal');player.health=player.maxHealth;abilities.activate(0)");
    for(const locale of locales){set(locale);assert.equal(el("game-feedback").textContent,run("liveAbilityText.text('fullHealth')"));}
    run("player.health=0;abilities.activate(0)");
    // Existing activation rejects a dead actor at the resource guard first.
    // This localization must preserve that precedence, not change combat.
    for(const locale of locales){set(locale);assert.equal(el("game-feedback").textContent,run("liveAbilityText.text('insufficient')"));}
    // A non-ability notice stays under its owner's control on language change.
    run("tellPlayer('OUTSIDE THIS TRANSLATION')");set("de");assert.equal(el("game-feedback").textContent,"OUTSIDE THIS TRANSLATION");
    run("Object.assign(player,{health:100,energy:100,race:'draconic',characterClass:'alchemist'});abilities.reset()");
    assert.equal(run("abilities.inspect().fixedSlots.length"),2);
    for(const locale of locales){
      set(locale);const before=state();right(slot);assert.equal(state(),before);assert(el("ability-picker").hidden);
      slot.dispatch("click",{button:0});assert.equal(run("abilities.inspect().aiming"),"fire");
      assert.equal(el("game-feedback").textContent,run("liveAbilityText.text('aim',{skillId:'fire',modeId:'direction'})"));
      run("abilities.cancel()");
      assert(slot.getAttribute("aria-label").includes(run("liveAbilityText.text('fixedInstruction',{key:1})")));
    }
    run("Object.assign(player,{race:'human',characterClass:'scholar',skillTestMode:true});abilities.reset()");
    for(const locale of locales){set(locale);const sixth=el("ability-slots").children[5];assert(!sixth.hidden);right(sixth);assert.equal(el("ability-picker-title").textContent,run("liveAbilityText.text('picker',{key:6})"));el("ability-picker-close").dispatch("click");}
    run("Object.assign(player,{characterClass:'adventurer',skillTestMode:false});abilities.reset()");
    assert.equal(run("abilities.inspect().equipmentSkills.length"),0);
    for(const locale of locales){set(locale);slot.dispatch("click");assert.equal(el("game-feedback").textContent,run("liveAbilityText.text('equipSlot')"));assert(slot.getAttribute("aria-label").includes(run("liveAbilityText.text('choose')")));}
    assert.equal(JSON.stringify(run("liveAbilityText.missing()")),"[]");
    assert.equal(h.profileStorage.getItem("chaos-crawl.profile"),beforeSaved.profile);assert.equal(h.profileStorage.getItem("chaos-crawl.personal-ranking"),beforeSaved.ranking);
    const result={passed:true,languages:7,cards:cards.length,baseAndEvolved:true,ghostHealing:true,pickerFocusAndSixthSlot:true,
      floorProgression:true,aimAndCooldownPreserved:true,noDoubleCast:true,translatedFeedbackDoesNotExtendExpiry:true,
      realResourceCost:18,liveNumbersAndIconsPreserved:true,profileAndRankingUnchanged:true,nativeBrowser:false};
    const out=process.env.CHAOS_VALIDATION_OUT || path.join(root,"docs/habilidades/idiomas-partida-20261212");fs.mkdirSync(out,{recursive:true});
    fs.writeFileSync(path.join(out,"validation.json"),JSON.stringify(result,null,2)+"\n");
    fs.writeFileSync(path.join(out,"cards.json"),JSON.stringify(cards,null,2)+"\n");console.log(JSON.stringify(result));
  }finally{run("stopGameClock();characterLoading.stop()");}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
