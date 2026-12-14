"use strict";
const assert = require("node:assert/strict");
const {setup} = require("./catalogo-idiomas.cjs");

async function main() {
  const {elements,document,window,inventory,run,equipAbility} = await setup();
  const el=id=>elements.get(id),state=()=>run("abilities.inspect()");
  const bar=el("ability-slots").children, picker=el("ability-picker");
  const left=i=>bar[i].dispatch("click",{button:0,detail:1});
  function right(i) {
    let prevented=false;
    bar[i].dispatch("pointerdown",{button:2,preventDefault(){prevented=true;}});
    assert(prevented);
  }
  const key=code=>window.dispatch("keydown",{code});
  const choose=id=>el("ability-choices").children.find(b=>b.dataset.ability===id).dispatch("click");
  const health=()=>run("player.health"),energy=()=>run("player.energy");
  run("stopGameClock();characterLoading.stop();floor.enemies=[];player.health=30;player.energy=100");
  inventory.close();
  equipAbility("fire","ring"); equipAbility("heal","necklace");
  const weaponState=run("JSON.stringify(inventoryView.getEquippedItems())");
  assert.equal(state().slots[0],"fire");
  left(0);assert.equal(state().aiming,"fire");assert.equal(energy(),100);
  key("Escape");assert(!state().aiming);
  key("Digit1");assert.equal(state().aiming,"fire");
  right(0);assert.equal(state().editing,0);assert(!state().aiming);assert.equal(energy(),100);
  choose("heal");assert.equal(state().slots[0],"heal");assert(picker.hidden);
  right(1);choose("fire");assert.equal(state().slots[1],"fire");
  assert.equal(run("JSON.stringify(inventoryView.getEquippedItems())"),weaponState);
  left(0);assert(health()>30);assert.equal(energy(),80);
  left(0);key("Digit1");assert.equal(energy(),80);
  left(2);assert.equal(state().editing,2);choose("heal");
  left(2);assert.equal(energy(),80,"Cooldown is shared even after reassigning");
  right(2);key("Escape");assert(picker.hidden);
  right(3);assert.equal(state().editing,3);el("ability-picker-close").dispatch("click");
  run("player.energy=0");left(1);assert(!state().aiming);assert.equal(energy(),0);
  run("player.energy=100");left(1);assert(state().aiming);
  el("room").dispatch("pointerdown",{button:2});assert(!state().aiming);
  left(1);assert(run("abilities.confirm({x:player.x+30,y:player.y})"));
  assert.equal(energy(),82);
  key("Digit2");assert(!state().aiming);
  key("KeyI");assert(inventory.open);left(0);right(1);assert(picker.hidden);assert.equal(energy(),82);
  key("Escape");assert(!inventory.open);
  run('Object.assign(player,{race:"draconic",characterClass:"healer",energy:100});abilities.reset()');
  right(0);right(1);assert(picker.hidden);
  left(0);assert.equal(state().aiming,"fire");key("Escape");
  key("Numpad1");assert.equal(state().aiming,"fire");key("Escape");
  run('Object.assign(player,{race:"human",characterClass:"adventurer"});abilities.reset()');
  assert(bar[5].hidden);key("Digit6");left(5);right(5);assert(!state().aiming && picker.hidden);
  for(const job of ["adventurer","scholar"]){
    run('player.characterClass="'+job+'";abilities.reset()');
    const count=job==="scholar"?6:5;
    for(let i=0;i<count;i++){
      right(i);assert.equal(state().editing,i);choose("fire");
      key("Digit"+(i+1));assert.equal(state().aiming,"fire");key("Escape");
      left(i);assert.equal(state().aiming,"fire");key("Escape");
    }
  }
  run("showMenu()");
  function noNav(target){
    for (const k of ["Tab","Enter","Space","ArrowRight","ArrowDown","Home","End","PageUp","PageDown"]){
      let prevented=false;
      document.dispatch("keydown",{code:k,target,preventDefault(){prevented=true;}});
      assert(prevented,k);
    }
  }
  noNav(el("play"));el("play").dispatch("click");noNav(el("class-current"));
  assert.notEqual(document.activeElement,el("character-title"));
  key("Escape");assert(!el("menu").hidden);
  el("open-game-catalog").dispatch("click");
  const tab=el("catalog-tab-items");noNav(tab);
  tab.dispatch("keydown",{key:"ArrowRight"});
  assert.equal(tab.getAttribute("aria-selected"),"true");
  el("catalog-tab-skills").dispatch("click");
  assert.equal(el("catalog-tab-skills").getAttribute("aria-selected"),"true");
  document.dispatch("keydown",{code:"Escape"});assert(el("game-catalog").hidden);
  el("help").dispatch("click");noNav(el("instructions-next"));
  document.dispatch("keydown",{code:"Escape"});assert(el("instructions").hidden);
  console.log(JSON.stringify({passed:true,mouse:true,fixed:true,empty:true,slots:[5,6],cooldown:true,menus:true}));
}
main().catch(e=>{console.error(e);process.exit(1)});
