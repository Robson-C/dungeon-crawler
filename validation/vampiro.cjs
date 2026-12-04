const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), cp = require("node:child_process");
const crypto = require("node:crypto");
const sharp = require(require.resolve("sharp", { paths: [path.dirname(process.execPath)] }));
const { setup, itemName } = require("./harness.cjs");

async function main() {
  const h = await setup();
  const { run, elements, races, classes, inventory, window, calls, raster, bag, equipment, drag } = h;
  const root = path.resolve(__dirname, "..");
  const evidence = cp.execFileSync("git", ["rev-parse", "--git-path", "codex-evidence/vampiro-quatro-classes-20261130-151644"], { cwd: root, encoding: "utf8" }).trim();
  fs.mkdirSync(evidence, { recursive: true });
  assert.deepEqual(races.map(option => option.value), ["human", "goblin", "skeleton", "draconic", "demon", "vampire", "ghost"]);
  assert.equal(classes.length, 7);
  const art = run("gameplayArt"), scale = 118 / 21;
  const cell = run("document.createElement('canvas')");
  cell.width=220;cell.height=180;
  const ink = cell.getContext("2d");
  const board = raster.createCanvas(1440, classes.length*200), out = board.getContext("2d");
  out.fillStyle = "#18282c"; out.fillRect(0, 0, board.width, board.height);
  const portraits = raster.createCanvas(classes.length*180, 250), portraitInk = portraits.getContext("2d");
  portraitInk.fillStyle = "#18282c"; portraitInk.fillRect(0, 0, portraits.width, 250);
  const stats = {
    adventurer: { health:110, energy:90, armor:10, strength:11, intellect:10 },
    guardian: { health:110, energy:100, armor:12, strength:10, intellect:8 },
    elementalist: { health:100, energy:110, armor:10, strength:8, intellect:10 },
    alchemist: { health:100, energy:110, armor:8, strength:10, intellect:11 },
    berserker: { health:100, energy:100, armor:10, strength:10, intellect:10 },
    healer: { health:100, energy:100, armor:10, strength:10, intellect:10 },
    blacksmith: { health:100, energy:100, armor:10, strength:10, intellect:10 }
  };
  const directions = [0, Math.PI/4, Math.PI/2, Math.PI*3/4, Math.PI, -Math.PI*3/4, -Math.PI/2, -Math.PI/4];
  let poses = 0, weaponCases = 0;
  const gripChecks = [], checksums = {};
  for (const [ci, characterClass] of classes.entries()) {
    inventory.close(); run("showMenu()");
    races.forEach(option => option.checked = option.value === "vampire");
    classes.forEach(option => option.checked = option === characterClass);
    run("updateCharacter()");
    const key = `vampire-${characterClass.value}`, asset = `assets/characters/${key}.webp`;
    assert.equal(elements.get("race-current").textContent, "Vampiro");
    assert.equal(elements.get("preview").style.backgroundImage, `url("${asset}")`);
    assert.equal(run("hudPortraitAppearance"), key);
    portraitInk.drawImage(elements.get("hud-portrait-canvas").surface, ci*180+14, 12, 152, 152);
    portraitInk.fillStyle = "#edcc94"; portraitInk.font = "15px Georgia";
    portraitInk.fillText(characterClass.value, ci*180+14, 195);
    elements.get("start").dispatch("click");
    assert.equal(run("player.race"), "vampire");
    assert.equal(run("player.characterClass"), characterClass.value);
    for (const [stat, value] of Object.entries(stats[characterClass.value])) assert.equal(run(`player.${stat}`), value, key+" "+stat);
    const fixed = characterClass.value === "alchemist" ? ["poison"] : [];
    if(characterClass.value === "healer") fixed.push("heal");
    assert.equal(JSON.stringify(run("abilities.inspect().fixedSlots")), JSON.stringify(fixed));
    assert(bag.every(slot => itemName(slot) === "vazio"));
    assert.equal(equipment.filter(slot => itemName(slot) !== "vazio").length, 1);
    assert.equal(elements.get("race-trait-description").textContent,"+50% regeneração de vida");
    const baseRecovery = run("healthRegenerationPerSecond(player.stamina)");
    const max = run("player.maxHealth"), vigor = run("player.stamina"), will = run("player.willpower"), maxEnergy = run("player.maxEnergy");
    run("player.health=1;player.energy=0;regenerationElapsedMs=0;regenerateResources(500)");
    assert(Math.abs(run("player.health")-(1+max*baseRecovery*.5*1.5))<1e-8);
    assert(Math.abs(run("player.energy")-maxEnergy*will*.001)<1e-8);
    const { data, info } = await sharp(path.join(root, asset)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    assert.equal(info.width, 1440); assert.equal(info.height, 720);
    let clear = 0;
    for (let p=3; p<data.length; p+=4) if (!data[p]) clear++;
    assert(clear > 1440*720*.5, "The sheet has a transparent margin");
    checksums[key] = crypto.createHash("sha256").update(data).digest("hex");
    for (let row=0;row<5;row++) {
      const unique = new Set();
      for (let col=1;col<=4;col++) {
        const pixels = await sharp(path.join(root, asset)).extract({left:col*160,top:row*144,width:160,height:144}).raw().toBuffer();
        unique.add(crypto.createHash("sha256").update(pixels).digest("hex"));
      }
      assert.equal(unique.size,4,"Four distinct running drawings in "+key+" row "+row);
    }
    for (const [di, direction] of directions.entries()) {
      for (const pose of [{ moving:false, stride:0, blade:null }, ...[0,9,18,27].map(stride=>({moving:true,stride,blade:null})),
        ...[.1,.4,.9].map(sweep=>({moving:false,stride:0,blade:{phase:.5,sweep}}))]) {
        calls.length=0; ink.resetTransform(); ink.clearRect(0,0,220,180); ink.setTransform(scale,0,0,scale,20,15);
        assert(art.character(ink,80/scale,132/scale,"vampire",characterClass.value,direction,pose.moving,pose.stride,false,pose.blade,run("gameItems.shortSword")));
        assert(calls.some(call=>call.src===asset));
        assert.equal(calls.filter(call=>call.src===run("gameItems.shortSword.weaponSprite")).length,1);
        const patch=calls.find(call=>call.src===asset && call.args[2]===10);
        if(patch) {
          const x=Math.round(patch.args[0]+5),y=Math.round(patch.args[1]+5);
          let nearest=Infinity;
          for(let dy=-12;dy<=12;dy++)for(let dx=-12;dx<=12;dx++) {
            const sx=x+dx,sy=y+dy;
            if(sx<0||sx>=info.width||sy<0||sy>=info.height)continue;
            const p=(sy*info.width+sx)*4,r=data[p],g=data[p+1],b=data[p+2];
            if(data[p+3]>128&&r>120&&g>100&&b>85&&Math.max(r,g,b)-Math.min(r,g,b)<85)nearest=Math.min(nearest,Math.hypot(dx,dy));
          }
          gripChecks.push({key,direction,pose,x,y,nearest});
          assert(nearest<=12,`Grip remains at the pale hand: ${key}, ${direction}, ${JSON.stringify(pose)} (${nearest})`);
        }
        if(!pose.moving&&!pose.blade){out.drawImage(cell.surface,di*180,ci*200,180,147);out.fillStyle="#edcc94";out.font="12px Georgia";out.fillText(characterClass.value+" / "+Math.round(direction*180/Math.PI),di*180+5,ci*200+174);}
        poses++;
      }
    }
    inventory.show();
    for(const item of run("itemCatalog.filter(item=>item.category==='weapon')")) {
      const index=bag.findIndex(slot=>itemName(slot)==="vazio");
      assert(run(`inventoryView.addItem(itemCatalog.find(item=>item.id===${JSON.stringify(item.id)}))`));
      drag(bag[index],equipment.find(slot=>slot.dataset.equipment==="weapon"));
      assert.equal(run("inventoryView.getEquipped('weapon').id"),item.id);
      calls.length=0; assert(art.character(ink,80/scale,132/scale,"vampire",characterClass.value,0,false,0,false,null,item));
      assert.equal(calls.filter(call=>call.src===item.weaponSprite).length,1);weaponCases++;
    }
    inventory.close();run("finishRun()");elements.get("reset").dispatch("click");
    assert.equal(run("player.race"),"vampire");assert.equal(run("player.characterClass"),characterClass.value);
    assert.equal(JSON.stringify(run("abilities.inspect().fixedSlots")),JSON.stringify(fixed));
  }
  assert.equal(new Set(Object.values(checksums)).size,7,"Each class has its own illustrated sheet");
  // Compare identical actors: race multiplies only the completed health rate,
  // after its Vigor cap. Untyped actors and every existing race retain 1x.
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
  let regenerationCases=0;
  for(const vigor of [0,1,5,10,50,100,150])for(const race of [undefined,...races.map(option=>option.value)]) {
    const actor={race,stamina:vigor,willpower:12,health:1,maxHealth:10000,energy:0,maxEnergy:1000};
    run(`globalThis.vampHealingActor=${JSON.stringify(actor)};regenerateActorResources(vampHealingActor,.05)`);
    const actual=run("vampHealingActor"),normal=10000*.05*(Math.min(100,vigor)/100)**.2*.5;
    near(actual.health,1+normal*(race==="vampire"?1.5:1));near(actual.energy,12);
    regenerationCases++;
  }
  run("vampHealingActor={race:'vampire',stamina:100,willpower:10,health:1,maxHealth:1000,energy:0,maxEnergy:100};regenerateActorResources(vampHealingActor,.1)");
  near(run("vampHealingActor.health"),76,"Vampire exceeds the ordinary 5%/s rate with 7.5%/s");
  near(run("vampHealingActor.energy"),2);
  run("vampHealingActor.health=999;regenerateActorResources(vampHealingActor,.05)");near(run("vampHealingActor.health"),1000);
  run("vampHealingActor.health=0;vampHealingActor.energy=0;regenerateActorResources(vampHealingActor,.05)");
  near(run("vampHealingActor.health"),0);near(run("vampHealingActor.energy"),0);
  inventory.close();run("showMenu()");
  races.forEach(option=>option.checked=option.value==="vampire");
  classes.forEach(option=>option.checked=option.value==="adventurer");
  run("updateCharacter()");elements.get("start").dispatch("click");
  run("floor.enemies=[];player.health=1;player.energy=0;regenerationElapsedMs=0;regenerateResources(499)");near(run("player.health"),1);
  run("regenerateResources(1)");
  near(run("player.health"),1+110*.05*(11/100)**.2*.5*1.5);
  near(run("player.energy"),90*9*.001);
  // Vigor and direct max-health gear change the underlying rate normally; the
  // racial multiplier is not duplicated by refresh, swap, title or level.
  inventory.show();
  assert(run("inventoryView.addItem({id:'vamp-test-boots',category:'boots',name:'Botas de teste',baseStat:{stat:'armor',value:1},extras:[{stat:'stamina',value:2},{stat:'maxHealth',value:20}]})"));
  const bootSlot=equipment.find(slot=>slot.dataset.equipment==="boots");drag(bag[0],bootSlot);
  assert.equal(run("player.stamina"),13);assert.equal(run("player.maxHealth"),150);
  const current=run("player.health");run("refreshEquipmentBonuses();refreshEquipmentBonuses();regenerateResources(500)");
  near(run("player.health"),current+150*.05*(13/100)**.2*.5*1.5);
  drag(bootSlot,bag.find(slot=>itemName(slot)==="vazio"));
  assert.equal(run("player.stamina"),11);assert.equal(run("player.maxHealth"),110);
  run("gainExperience(experiencePerLevel)");elements.get("level-up-stamina").dispatch("click");elements.get("level-up-willpower").dispatch("click");
  assert.equal(run("player.stamina"),12);assert.equal(run("player.willpower"),10);
  run("player.health=1;player.energy=0;regenerationElapsedMs=0;regenerateResources(500)");
  near(run("player.health"),1+120*.05*(12/100)**.2*.5*1.5);near(run("player.energy"),1);
  inventory.close();const backgroundHealth=run("player.health");window.dispatch("blur");run("regenerateResources(10000)");
  near(run("player.health"),Math.min(120,backgroundHealth+120*.05*(12/100)**.2*10*1.5));window.dispatch("focus");
  run("enterFloor(2)");assert.equal(run("player.race"),"vampire");
  run("player.health=1;regenerationElapsedMs=0;regenerateResources(500)");near(run("player.health"),1+120*.05*(12/100)**.2*.5*1.5);
  fs.writeFileSync(path.join(evidence,"vampiro-oito-direcoes.png"),board.toBuffer("image/png"));
  fs.writeFileSync(path.join(evidence,"vampiro-retratos.png"),portraits.toBuffer("image/png"));
  fs.writeFileSync(path.join(evidence,"grip-checks.json"),JSON.stringify(gripChecks,null,2));
  console.log(JSON.stringify({result:"passed",classes:7,poses,weaponCases,gripChecks:gripChecks.length,regenerationCases,evidence,
    cases:"Selection, base attributes, real portraits, health-only passive, no racial fixed slot, alchemist fixed spell, 8 directions, idle/run/attack, 15 equipped weapons, empty inventory and restart",
    limitation:"Real Canvas drawing and simulated DOM; native browser unavailable"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
