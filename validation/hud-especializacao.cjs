"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {setup} = require("./catalogo-idiomas.cjs");
const canvas = require(require.resolve("@napi-rs/canvas", {paths:[path.dirname(process.execPath)]}));

async function main() {
  const {run, inventory, elements, document} = await setup();
  const get = id => elements.get(id);
  inventory.close();
  run("stopGameClock(); characterLoading.stop(); drawMinimap=()=>{}; floor.tiles.fill(1); floor.chests=[]; floor.drops=[]; floor.enemies=[]; abilities.reset()");
  const hud = get("player-hud"), badge = get("specialization-badge"), tip = get("specialization-tooltip");
  const room = get("room");
  room.bounds = {left:0,top:0,width:1160,height:666,right:1160,bottom:666};
  badge.bounds = {left:320,top:8,width:64,height:82};
  const over = () => room.dispatch("pointermove",{clientX:352,clientY:50});
  const lead = (key, ghost=false) => run(`player.race="${ghost?"ghost":"human"}";
    setIntrinsicAttributes(player,{strength:12,stamina:12,willpower:12,power:12,${key}:15});showHealth()`);
  const effects = [];
  for (const [attr,mode] of Object.entries({strength:"momentum",stamina:"vitality",willpower:"overcharge",power:"mastery",tie:"none",ghost:"vitality"})) {
    lead(attr==="ghost"?"stamina":attr,attr==="ghost");
    assert.equal(hud.dataset.specialization,mode);
    const texts = new Set();
    over();
    for (const lang of run("creationLanguages")) {
      run(`gameLanguage.set("${lang}")`);
      assert.equal(tip.hidden,false);
      assert.equal(tip.getAttribute("lang"),lang);
      const [name,stat,body] = ["name","stat","effect"].map(k=>get("specialization-"+k).textContent);
      assert(name && stat && body && badge.getAttribute("aria-label").includes(name));
      if (attr!=="tie") assert.equal(stat,run(`creationText.stat("${attr==="ghost"?"stamina":attr}")`));
      if (attr==="ghost") assert(body.includes("3") && !body.includes("5"));
      if (attr==="willpower") assert(body.includes("250"));
      assert.equal(get("specialization-bonus").hidden,mode!=="momentum");
      texts.add(body);
      effects.push({mode,lang,name,stat,body});
    }
    assert.equal(texts.size,7);
  }

  lead("strength");
  run('gameLanguage.set("pt-BR"); gameTime=0; player.x=160; player.y=160; floor.enemies=[{...enemySpawn,type:"skeleton",level:1,health:10000,maxHealth:10000,x:176,y:160}]');
  const check = n => {
    assert.equal(badge.dataset.level,String(n));
    assert.equal(get("specialization-bonus").textContent.trim().replace(/ +/g," "),n+" / 3 · +"+n*10+"%");
  };
  check(0);
  for (const now of [150,850,1550,2250]) {
    run(`gameTime=${now};swing={direction:0,started:gameTime-150,checked:0,hit:false,x:160,y:160};
      checkSwordHit(gameTime);showHealth()`);
    check(Math.min(3,1+(now-150)/700));
  }
  run("gameTime=7249;showHealth()");check(3);
  run("gameTime=7250;showHealth()");check(0);
  run("registerMomentumHit(player,gameTime);showHealth()");check(1);
  lead("tie");assert.equal(hud.dataset.specialization,"none");
  lead("strength");check(0);
  over();assert.equal(tip.hidden,false);
  room.dispatch("pointerleave");assert(tip.hidden);
  badge.focus();assert(!tip.hidden);
  document.dispatch("keydown",{key:"Escape",code:"Escape"});assert(tip.hidden);
  over();run("toggleInventory()");assert(tip.hidden);
  over();assert(tip.hidden);inventory.close();
  over();assert(!tip.hidden);
  room.dispatch("pointermove",{clientX:386,clientY:48});assert(tip.hidden);
  over();
  const input={clientX:352,clientY:50,button:0,detail:1,isPrimary:true};
  room.dispatch("pointerdown",input);assert(tip.hidden);
  run("floor.enemies=[];clearPlayerOrder()");
  room.dispatch("click",input);assert.equal(run("playerOrder?.type"),"move");
  over();
  run('player.skillTestMode=true;player.energy=1000;abilities.reset();abilities.assign(0,"chain");abilities.activate(0);showHealth()');
  assert(run("abilities.isAiming()"));assert(tip.hidden);
  over();assert(tip.hidden);run("abilities.cancel()");
  over();assert(!tip.hidden);
  run("levelUpDialog.showModal();showHealth()");assert(tip.hidden);
  over();assert(tip.hidden);run("levelUpDialog.close()");
  over();assert(!tip.hidden);
  run("player.finished=true;showHealth()");assert(tip.hidden);
  run("player.finished=false");
  over();run("showMenu()");assert(tip.hidden);

  const root=path.join(__dirname,"..");
  const css=fs.readFileSync(path.join(root,"style.css"),"utf8");
  assert.match(css,/#player-hud \{[^}]*pointer-events: none/);
  assert.match(css,/#specialization-badge \{[^}]*64 \/ 82/);
  const strip=await canvas.loadImage(path.join(root,"assets/hud-specializations.webp"));
  assert.equal(strip.width,960);assert.equal(strip.height,192);
  const source = await canvas.loadImage(path.join(root,"docs/interface/especializacoes-20261216/fonte.png"));
  const tiny=canvas.createCanvas(64,64).getContext("2d");
  tiny.imageSmoothingQuality="high";
  for(let i=0;i<5;i++){
    tiny.clearRect(0,0,64,64);tiny.drawImage(strip,i*192,0,192,192,0,0,64,64);
    assert.equal(tiny.getImageData(0,0,1,1).data[3],0);
    // The approved art has slight translucency. Compare coverage to the original at display scale.
    const alpha=()=>tiny.getImageData(0,0,64,64).data.filter((_,j)=>j%4===3);
    const coverage=a=>a.reduce((sum,v)=>sum+v,0)/255;
    const packed=alpha();
    tiny.clearRect(0,0,64,64);tiny.drawImage(source,15+428.3*i,141,426,430,0,0,64,64);
    const reference=alpha();
    assert.equal(packed[32*64+32],reference[32*64+32]);
    assert(Math.abs(coverage(packed)-coverage(reference))<4);
  }
  if(process.env.CHAOS_VALIDATION_OUT) fs.writeFileSync(path.join(process.env.CHAOS_VALIDATION_OUT,"hud-text.json"),JSON.stringify(effects,null,2));
  console.log("PASS HUD",effects.length,"localized views, four real hits, refresh, expiry, tie, hover, keyboard, click-through, inventory and menu.");
}
main().catch(e=>{console.error(e);process.exitCode=1});
