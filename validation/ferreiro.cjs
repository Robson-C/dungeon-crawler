const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), cp = require("node:child_process");
const crypto = require("node:crypto");
const sharp = require(require.resolve("sharp", { paths:[path.dirname(process.execPath)] }));
const { setup, itemName } = require("./harness.cjs");

async function main() {
  const { run, elements, races, classes, inventory, calls, raster, bag, equipment, drag, clickWorld } = await setup();
  const root = path.resolve(__dirname,"..");
  const evidence = cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/ferreiro-sete-racas-20261130"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  assert.deepEqual(classes.map(option=>option.value),["adventurer","guardian","elementalist","alchemist","berserker","healer","blacksmith"]);
  assert.equal(races.length,7);
  assert.equal(JSON.stringify(run("classDefinitions.blacksmith.modifiers")),"{}");
  assert.equal(run("classDefinitions.blacksmith.fixedAbility"),undefined);
  const neutral = {
    human:{health:90,energy:100,armor:10,strength:11,intellect:11},
    goblin:{health:120,energy:100,armor:9,strength:10,intellect:10},
    skeleton:{health:90,energy:120,armor:10,strength:10,intellect:10},
    draconic:{health:100,energy:80,armor:10,strength:12,intellect:10},
    demon:{health:100,energy:100,armor:10,strength:10,intellect:10},
    vampire:{health:100,energy:100,armor:10,strength:10,intellect:10},
    ghost:{health:100,energy:100,armor:10,strength:10,intellect:10}
  };
  const directions=[0,Math.PI/4,Math.PI/2,Math.PI*3/4,Math.PI,-Math.PI*3/4,-Math.PI/2,-Math.PI/4];
  const scale=118/21,art=run("gameplayArt"),weapon=run("gameItems.shortSword");
  const cell=run("document.createElement('canvas')");cell.width=180;cell.height=175;const ink=cell.getContext("2d");
  const board=raster.createCanvas(1440,races.length*200),out=board.getContext("2d");
  out.fillStyle="#203034";out.fillRect(0,0,board.width,board.height);
  const portraits=raster.createCanvas(races.length*180,230),faces=portraits.getContext("2d");
  faces.fillStyle="#203034";faces.fillRect(0,0,portraits.width,230);
  const checksums=new Set(),gripChecks=[],failures=[];let poses=0,weaponCases=0,combatCases=0;
  run("const smithTestOriginalRandom=Math.random");
  const skin=(race,r,g,b)=>race==="ghost"?g>100&&b>100&&g>r*.95&&b>r*.95:
    race==="goblin"?g>70&&g>r*.75&&g>b*1.3&&r<g*1.4:
    race==="demon"?r>90&&r>g*1.4&&g>b*.8:
    race==="draconic"?r>100&&r>g*1.2&&g>b*1.1:
    race==="skeleton"||race==="vampire"?r>130&&g>105&&b>75&&r<g*1.65:
    r>120&&g>65&&b>35&&r>g*1.05&&g>b;
  for(const [ri,raceOption] of races.entries()) {
    const race=raceOption.value,key=`${race}-blacksmith`,asset=`assets/characters/${key}.webp`;
    inventory.close();run("showMenu()");
    races.forEach(option=>option.checked=option===raceOption);
    classes.forEach(option=>option.checked=option.value==="blacksmith");run("updateCharacter()");
    assert.equal(elements.get("class-current").textContent,"Ferreiro");
    assert.equal(elements.get("class-trait-description").textContent,"Reforja um atributo extra sacrificando um equipamento da mesma categoria e de raridade igual ou superior.");
    assert.equal(elements.get("preview").style.backgroundImage,`url("${asset}")`);
    assert.equal(run("hudPortraitAppearance"),key);
    faces.drawImage(elements.get("hud-portrait-canvas").surface,ri*180+14,12,152,152);
    faces.fillStyle="#edcc94";faces.font="15px Georgia";faces.fillText(race,ri*180+14,196);
    elements.get("start").dispatch("click");
    assert.equal(run("player.characterClass"),"blacksmith");assert.equal(run("player.race"),race);
    for(const [stat,value] of Object.entries(neutral[race]))assert.equal(run(`player.${stat}`),value,key+" "+stat);
    const fixed=race==="draconic"?["fire"]:race==="demon"?["iron"]:race==="ghost"?["decoy"]:[];
    assert.equal(JSON.stringify(run("abilities.inspect().fixedSlots")),JSON.stringify(fixed));
    assert(bag.every(button=>itemName(button)==="vazio"));
    assert.equal(equipment.filter(button=>itemName(button)!=="vazio").length,1);
    assert.equal(run("outgoingDamageMultiplier(player)"),1);
    run("floor.tiles.fill(1);floor.enemies=[];floor.drops=[];floor.stairs={left:800,right:832,top:400,bottom:432};clearPlayerOrder();clearSwings();gameTime=0;player.x=160;player.y=160;player.titleId=null;updateCamera()");
    clickWorld(208,160);
    for(let step=0;step<150&&run("playerOrder");step++)run(`updatePlayerOrder(${step*25},.025)`);
    assert(Math.hypot(run("player.x")-208,run("player.y")-160)<.1,"Smith arrives at the clicked destination");
    assert.equal(run("playerOrder"),null);
    run("floor.enemies=[{...enemySpawn,type:'skeleton',x:226,y:160,health:1000,maxHealth:1000,armor:30}];Math.random=()=>0;swing={direction:0,started:0,checked:0,hit:false,x:208,y:160};checkSwordHit(150)");
    const expectedHit=(neutral[race].strength+run("inventoryView.getEquipped('weapon').damage.min"))*.5;
    assert(Math.abs(run("1000-floor.enemies[0].health")-expectedHit)<1e-8,"Basic attack uses normal damage, without a provisional class bonus");
    run("Math.random=smithTestOriginalRandom;floor.enemies=[];clearSwings();clearPlayerOrder()");combatCases++;
    const {data,info}=await sharp(path.join(root,asset)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    assert.equal(info.width,1440);assert.equal(info.height,720);checksums.add(crypto.createHash("sha256").update(data).digest("hex"));
    let clear=0;for(let p=3;p<data.length;p+=4)if(data[p]===0)clear++;
    assert(clear>info.width*info.height*.5,"Transparent margins in "+key);
    for(let row=0;row<5;row++) {
      const unique=new Set();for(let col=1;col<=4;col++)unique.add(crypto.createHash("sha256").update(
        await sharp(path.join(root,asset)).extract({left:col*160,top:row*144,width:160,height:144}).raw().toBuffer()).digest("hex"));
      assert.equal(unique.size,4,"Distinct running frames: "+key+" row "+row);
    }
    for(const [di,direction] of directions.entries()) for(const pose of [
      {moving:false,stride:0,blade:null},...[0,9,18,27].map(stride=>({moving:true,stride,blade:null})),
      ...[.1,.4,.9].map(sweep=>({moving:false,stride:0,blade:{phase:.5,sweep}}))]) {
      calls.length=0;ink.resetTransform();ink.clearRect(0,0,cell.width,cell.height);ink.setTransform(scale,0,0,scale,10,15);
      assert(art.character(ink,80/scale,132/scale,race,"blacksmith",direction,pose.moving,pose.stride,false,pose.blade,weapon));
      assert(calls.some(call=>call.src===asset));assert.equal(calls.filter(call=>call.src===weapon.weaponSprite).length,1);
      const patch=calls.find(call=>call.src===asset&&call.args[2]===10);
      if(patch) {
        const x=Math.round(patch.args[0]+5),y=Math.round(patch.args[1]+5);let nearest=Infinity;
        for(let dy=-12;dy<=12;dy++)for(let dx=-12;dx<=12;dx++) {
          const sx=x+dx,sy=y+dy;if(sx<0||sx>=info.width||sy<0||sy>=info.height)continue;
          const p=(sy*info.width+sx)*4;if(data[p+3]>128&&skin(race,data[p],data[p+1],data[p+2]))nearest=Math.min(nearest,Math.hypot(dx,dy));
        }
        const check={key,direction,pose,x,y,nearest};gripChecks.push(check);if(nearest>12)failures.push(check);
      }
      if(!pose.moving&&!pose.blade) {
        out.drawImage(cell.surface,di*180,ri*200);out.fillStyle="#edcc94";out.font="12px Georgia";
        out.fillText(race+" / "+Math.round(direction*180/Math.PI),di*180+5,ri*200+191);
      }
      poses++;
    }
    inventory.show();
    for(const item of run("itemCatalog.filter(item=>item.category==='weapon')")) {
      const index=bag.findIndex(button=>itemName(button)==="vazio");
      assert(run(`inventoryView.addItem(itemCatalog.find(item=>item.id===${JSON.stringify(item.id)}))`));
      drag(bag[index],equipment.find(button=>button.dataset.equipment==="weapon"));
      assert.equal(run("inventoryView.getEquipped('weapon').id"),item.id);
      calls.length=0;assert(art.character(ink,80/scale,132/scale,race,"blacksmith",0,false,0,false,null,item));
      assert.equal(calls.filter(call=>call.src===item.weaponSprite).length,1);weaponCases++;
    }
    inventory.close();run("finishRun()");elements.get("reset").dispatch("click");
    assert.equal(run("player.race"),race);assert.equal(run("player.characterClass"),"blacksmith");
    assert.equal(JSON.stringify(run("abilities.inspect().fixedSlots")),JSON.stringify(fixed));
  }
  fs.writeFileSync(path.join(evidence,"blacksmith-oito-direcoes.png"),board.toBuffer("image/png"));
  fs.writeFileSync(path.join(evidence,"blacksmith-retratos.png"),portraits.toBuffer("image/png"));
  fs.writeFileSync(path.join(evidence,"grip-checks.json"),JSON.stringify(gripChecks,null,2)+"\n");
  assert.equal(checksums.size,7,"Seven distinct racial sheets");
  assert.equal(failures.length,0,JSON.stringify(failures));
  const result={result:"passed",races:7,classes:7,poses,weaponCases,gripChecks:gripChecks.length,combatCases,
    cases:"Seven Ferreiros, actual click movement/basic attacks, independent racial stats and fixed skills, no fixed class skill; racial skill preserved; reforge covered by ferreiro-reforja.cjs, real portraits, 8-direction idle/run/attack, actual weapon swaps per race, empty inventory and restart",
    limitation:"Real Canvas drawing and simulated DOM/events; native browser verification pending"};
  fs.writeFileSync(path.join(evidence,"art-results.json"),JSON.stringify(result,null,2)+"\n");
  console.log(JSON.stringify(result,null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
