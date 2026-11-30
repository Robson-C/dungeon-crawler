const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), cp = require("node:child_process");
const crypto = require("node:crypto");
const sharp = require(require.resolve("sharp", { paths: [path.dirname(process.execPath)] }));
const { setup, itemName } = require("./harness.cjs");

async function main() {
  const h = await setup();
  const { run, elements, races, classes, inventory, window, calls, raster, bag, equipment, drag } = h;
  const root = path.resolve(__dirname, "..");
  const evidence = cp.execFileSync("git", ["rev-parse", "--git-path", "codex-evidence/demonio-quatro-classes-20261130-144745"], { cwd: root, encoding: "utf8" }).trim();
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
    races.forEach(option => option.checked = option.value === "demon");
    classes.forEach(option => option.checked = option === characterClass);
    run("updateCharacter()");
    const key = `demon-${characterClass.value}`, asset = `assets/characters/${key}.webp`;
    assert.equal(elements.get("race-current").textContent, "Demônio");
    assert.equal(elements.get("preview").style.backgroundImage, `url("${asset}")`);
    assert.equal(run("hudPortraitAppearance"), key);
    portraitInk.drawImage(elements.get("hud-portrait-canvas").surface, ci*180+14, 12, 152, 152);
    portraitInk.fillStyle = "#edcc94"; portraitInk.font = "15px Georgia";
    portraitInk.fillText(characterClass.value, ci*180+14, 195);
    elements.get("start").dispatch("click");
    assert.equal(run("player.race"), "demon");
    assert.equal(run("player.characterClass"), characterClass.value);
    for (const [stat, value] of Object.entries(stats[characterClass.value])) assert.equal(run(`player.${stat}`), value, key+" "+stat);
    const fixed = characterClass.value === "alchemist" ? ["iron", "poison"] : ["iron"];
    if(characterClass.value === "healer") fixed.push("heal");
    assert.equal(JSON.stringify(run("abilities.inspect().fixedSlots")), JSON.stringify(fixed));
    assert(bag.every(slot => itemName(slot) === "vazio"));
    assert.equal(equipment.filter(slot => itemName(slot) !== "vazio").length, 1);
    const before = run("player.armor"), energy = run("player.energy"), strength = run("player.strength");
    window.dispatch("keydown", { code: "Digit1" });
    assert(!run("abilities.isAiming()"));
    assert.equal(run("player.armor"), before + strength*.5);
    assert.equal(run("player.energy"), energy-15);
    run("gameTime=100"); assert.equal(run("abilities.ironTone()"), 1);
    run("gameTime=6000;abilities.tick(0)"); assert.equal(run("player.armor"), before);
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
        assert(art.character(ink,80/scale,132/scale,"demon",characterClass.value,direction,pose.moving,pose.stride,false,pose.blade,run("gameItems.shortSword")));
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
            if(data[p+3]>128&&r>75&&g<r*.58&&b<r*.65)nearest=Math.min(nearest,Math.hypot(dx,dy));
          }
          gripChecks.push({key,direction,pose,x,y,nearest});
          assert(nearest<=12,`Grip remains at the red hand: ${key}, ${direction}, ${JSON.stringify(pose)} (${nearest})`);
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
      calls.length=0; assert(art.character(ink,80/scale,132/scale,"demon",characterClass.value,0,false,0,false,null,item));
      assert.equal(calls.filter(call=>call.src===item.weaponSprite).length,1);weaponCases++;
    }
    inventory.close();run("finishRun()");elements.get("reset").dispatch("click");
    assert.equal(run("player.race"),"demon");assert.equal(run("player.characterClass"),characterClass.value);
    assert.equal(run("abilities.inspect().fixedSlots[0]"),"iron");
  }
  assert.equal(new Set(Object.values(checksums)).size,7,"Each class has its own illustrated sheet");
  fs.writeFileSync(path.join(evidence,"demonio-oito-direcoes.png"),board.toBuffer("image/png"));
  fs.writeFileSync(path.join(evidence,"demonio-retratos.png"),portraits.toBuffer("image/png"));
  fs.writeFileSync(path.join(evidence,"grip-checks.json"),JSON.stringify(gripChecks,null,2));
  console.log(JSON.stringify({result:"passed",classes:7,poses,weaponCases,gripChecks:gripChecks.length,evidence,
    cases:"Selection, base attributes, real portraits, fixed iron cost/armor/expiry, alchemist second fixed spell, 8 directions, idle/run/attack, 15 equipped weapons, empty inventory and restart",
    limitation:"Real Canvas drawing and simulated DOM; native browser unavailable"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
