const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),crypto=require("node:crypto");
const {setup}=require("./harness.cjs");
const near=(a,b,label="")=>assert(Math.abs(a-b)<1e-8,`${label}: ${a} != ${b}`);

async function main(){
  const {run,races,classes,elements,window,inventory,equipAbility,bag,equipment,drag,raster}=await setup();
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/curandeiro-sete-racas-20261130"],{encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  const choose=(race,job)=>{
    inventory.close();run("showMenu()");races.forEach(x=>x.checked=x.value===race);classes.forEach(x=>x.checked=x.value===job);
    run("updateCharacter();startRun();floor.tiles.fill(1);floor.enemies=[];floor.drops=[];gameTime=0;previous=null;regenerationElapsedMs=0");
  };
  const prepare=(power=10)=>run(`abilities.reset();player.resourceDebt=[];gameTime=0;clearSwings();clearPlayerOrder();
    Object.assign(player,{power:${power},health:player.maxHealth/4,energy:player.maxEnergy,finished:false,stamina:0,willpower:0});`);
  const press=slot=>window.dispatch("keydown",{code:"Digit"+(slot+1)});
  let originCases=0,regenCases=0,guardCases=0;
  for(const race of races)for(const job of classes){
    choose(race.value,job.value);
    const fixed=JSON.parse(JSON.stringify(run("abilities.inspect().fixedSlots")));
    if(job.value==="healer")assert.equal(fixed.at(-1),"heal");
    else {assert(!fixed.includes("heal"));equipAbility("heal");}
    const slot=job.value==="healer"?fixed.indexOf("heal"):fixed.length;
    for(const power of [0,10,12.75]){
      prepare(power);if(job.value!=="healer")run(`abilities.assign(${slot},'heal')`);
      const life=run("player.health"),energy=run("player.energy"),amount=race.value==="ghost"?0:power*(job.value==="healer"?2:1);
      const before=run("JSON.stringify({strength:player.strength,armor:player.armor,maxHealth:player.maxHealth})");
      press(slot);near(run("player.health"),life+amount,`${race.value}/${job.value}`);near(run("freeResource(player,'energy')"),energy-20);
      assert.equal(run("abilities.isAiming()"),false);near(run("abilities.inspect().cooldowns.get('heal')"),race.value==="skeleton"?5400:6000);
      assert.equal(run("JSON.stringify({strength:player.strength,armor:player.armor,maxHealth:player.maxHealth})"),before);
      press(slot);near(run("player.health"),life+amount);near(run("freeResource(player,'energy')"),energy-20);
      const button=elements.get("ability-slots").children[slot];button.dispatch("pointerenter");
      assert.equal(elements.get("ability-tooltip-power-label").textContent,"Cura");
      assert.equal(elements.get("ability-tooltip-type").textContent,"Recuperação");
      assert.equal(elements.get("ability-tooltip-power").textContent,String(Math.floor(amount)));
      button.dispatch("pointerleave");
      run("gameTime=6000;tickCharacterPassives(player,6000);abilities.tick(0)");press(slot);
      near(run("player.health"),Math.min(run("player.maxHealth"),life+amount*2));near(run("freeResource(player,'energy')"),energy-40);
      originCases++;
    }
  }

  choose("human","healer");prepare();
  // Full Life, insufficient Energy and death are rejected without spending resources or starting cooldown.
  for(const fixture of ["player.health=player.maxHealth","player.energy=19","player.health=0","player.finished=true"]){
    prepare();run(fixture);run("playerOrder={type:'move',target:{x:210,y:180}}");
    const before=run("JSON.stringify({health:player.health,energy:player.energy,order:playerOrder})");press(0);
    assert.equal(run("JSON.stringify({health:player.health,energy:player.energy,order:playerOrder})"),before);
    assert.equal(run("abilities.inspect().cooldowns.size"),0);assert(!run("abilities.isAiming()"));guardCases++;
  }
  prepare(12.75);run("player.health=player.maxHealth-2.25;player.energy=20");press(0);
  near(run("player.health"),run("player.maxHealth"));near(run("player.energy"),0);guardCases++;
  prepare(12.75);press(0);const cured=run("player.health");
  run("gameTime=1000;abilities.tick(0);player.health=player.maxHealth-30;player.power=99");
  press(0);near(run("player.health"),run("player.maxHealth-30"),"Cooldown remains despite new Intellect");guardCases++;
  assert(cured>0);

  // Support has no minimum offensive damage, no title damage bonus and no Berserker multiplier.
  for(const job of ["adventurer","berserker","healer"]){
    for(const raw of [-10,0,.25,10,12.75,100]){
      const expected=Math.max(0,raw)*(job==="healer"?2:1);
      near(run(`abilityHealingPower({characterClass:'${job}',health:1,maxHealth:100},${raw})`),expected);guardCases++;
    }
  }
  for(const fixture of ["{health:0,maxHealth:100}","{health:10,maxHealth:100,finished:true}","{health:10,maxHealth:0}"]){
    run(`globalThis.healingGuardActor=${fixture}`);const before=run("JSON.stringify(healingGuardActor)");
    near(run("receiveAbilityHealing(healingGuardActor,100)"),0);assert.equal(run("JSON.stringify(healingGuardActor)"),before);guardCases++;
  }
  choose("human","berserker");equipAbility("heal");prepare(10);run("player.health=1;player.titleId='devastador';abilities.assign(0,'heal')");
  press(0);near(run("player.health"),11,"Berserker and offensive title do not amplify recovery");guardCases++;

  // Natural regeneration remains the same across classes; Vampire retains only its racial +50%.
  for(const race of races)for(const vigor of [0,10,100]){
    run(`globalThis.normalRegen={race:'${race.value}',characterClass:'adventurer',health:10,maxHealth:100,energy:10,maxEnergy:100,stamina:${vigor},willpower:10};
      globalThis.healerRegen={...normalRegen,characterClass:'healer'};regenerateActorResources(normalRegen,.05);regenerateActorResources(healerRegen,.05)`);
    near(run("healerRegen.health"),run("normalRegen.health"));near(run("healerRegen.energy"),run("normalRegen.energy"));
    const expected=vigor===0||race.value==="ghost"?0:100*.05*Math.pow(vigor/100,.2)*.5*(race.value==="vampire"?1.5:1);
    near(run("healerRegen.health-10"),expected);regenCases++;
  }
  choose("vampire","healer");prepare(10);const base=run("player.health");press(0);near(run("player.health"),base+20,"Vampire regen does not multiply direct healing");guardCases++;

  // A real item source grants healing to another class; removing it cleans its free slot.
  choose("human","adventurer");equipAbility("heal");prepare(10);run("abilities.assign(0,'heal')");press(0);
  inventory.show();const source=equipment.find(x=>run(`inventoryView.getEquipped('${x.dataset.equipment}')?.grantedAbility`)==="heal");
  assert(source);drag(source,bag.find(x=>!x.children.length));inventory.close();
  assert.equal(run("abilities.inspect().slots.includes('heal')"),false);const noSource=run("player.health");press(0);near(run("player.health"),noSource);guardCases++;
  choose("human","healer");equipAbility("heal");prepare(10);run("abilities.assign(1,'heal')");const once=run("player.health");press(0);press(1);
  near(run("player.health"),once+20);assert.equal(run("abilities.inspect().fixedSlots[0]"),"heal");guardCases++;

  // Render the body-following effect through the game's renderer; no gameplay RNG is consumed.
  choose("human","healer");prepare(10);run("Object.assign(player,{x:160,y:160});Math.random=()=>{throw Error('Healing rendering must not use RNG')}");press(0);
  const board=raster.createCanvas(1200,240),out=board.getContext("2d");out.fillStyle="#203034";out.fillRect(0,0,1200,240);
  const frame=run("document.createElement('canvas')");frame.width=200;frame.height=220;const ink=frame.getContext("2d"),hashes=new Set();
  for(const [i,time]of [0,100,200,400,599,600].entries()){
    run(`gameTime=${time};abilities.tick(0)`);ink.resetTransform();ink.clearRect(0,0,200,220);ink.setTransform(5,0,0,5,-700,-640);
    assert(run("gameplayArt").character(ink,160,160,"human","healer",0,false,0,false,null,run("gameItems.shortSword")));
    run("abilities").draw(ink,{x:160,y:160});out.drawImage(frame.surface,i*200,0);
    const image=frame.surface.toBuffer("image/png");hashes.add(crypto.createHash("sha256").update(image).digest("hex"));
  }
  assert(hashes.size>=4,"Healing changes over time and ends cleanly");assert.equal(run("abilities.inspect().effects.length"),0);
  fs.writeFileSync(path.join(evidence,"cura-fases.png"),board.toBuffer("image/png"));
  const result={result:"passed",originCases,regenCases,guardCases,visualPhases:6,cases:"All 100 origins, live Power, doubled ability healing only, current caps/fractions, no aim, cost/cooldown, full-Life/death/energy guards, item source and removal, shared cooldown, unchanged Vampire regeneration, Berserker/title independence and deterministic effect"};
  fs.writeFileSync(path.join(evidence,"healing-results.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify(result,null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
