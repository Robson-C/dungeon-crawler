"use strict";
const assert = require("node:assert/strict");
const {setup} = require("./catalogo-idiomas.cjs");

async function main() {
  const {elements, run, document, inventory, bag, equipment, drag, window} = await setup();
  const get = id => elements.get(id);
  const part = key => get("bag-sort-"+key);
  const toggle=part("toggle"), apply=part("apply"), options=part("options");
  const modes = ["general","category","level","name"];
  // The lightweight harness parses IDs but doesn't link HTML parents.
  get("bag-sort").append(toggle,apply,options);
  options.append(...modes.map(part));
  const click = button => button.dispatch("click",{button:0,detail:1});
  const press = () => click(apply);
  const choose = id => {
    click(toggle); assert(!options.hidden);
    document.dispatch("pointerdown",{target:part(id)});
    assert(!options.hidden);
    click(part(id)); assert(options.hidden);
    for (const key of modes) assert.equal(part(key).getAttribute("aria-pressed"),String(id===key));
  };
  const label = key=>run("inventoryText.t('"+key+"')");
  const row = button=>[button.getAttribute("aria-label").split(": ").slice(1).join(": "),
    button.getAttribute("data-protected")!=null];
  const contents = () => bag.filter(b=>b.getAttribute("data-occupied")!=null).map(row);
  const inspect = () => JSON.stringify(bag.map(row));
  const state = () => run("JSON.stringify([player,inventoryView.getEquippedItems(),abilities.inspect(),itemCatalog])");
  const direction = dir => assert.equal(apply.dataset.direction,dir);
  const results = data => {
    assert.deepEqual(contents(),data.map(item=>[item.name+(item.locked?" · "+label("protected"):""),item.locked]));
    assert(bag.every((btn,i)=>(btn.getAttribute("data-occupied")!=null)===(i<data.length)));
  };
  run("stopGameClock();characterLoading.stop();floor.enemies=[];inventoryView.reset();inventoryView.setExtraAccessory(true)");
  const cats=["weapon","head","armor","boots","necklace","ring"];
  const spec=[[5,10],[3,2],[2,10],[4,1],[1,3],[0,6],[2,2],[4,9]];
  const data=spec.map(([cat,level],i)=>{
    const item="itemCatalog.filter(item=>item.category==='"+cats[cat]+"')["+Math.floor(i/6)+"]";
    assert(run("inventoryView.addItem({..."+item+",level:"+level+"})"));
    if(i===2)bag[i].dispatch("pointerdown",{button:2});
    return {name:run("inventoryText.item("+item+")"),cat,level,locked:i===2};
  });
  drag(bag[0],bag[29]); data.push(data.shift());
  const before=state(), initial=inspect();
  assert.equal(apply.textContent,label("organize"));
  direction("");
  click(toggle);assert(!options.hidden);assert.equal(inspect(),initial);
  document.dispatch("pointerdown",{target:bag[12]});assert(options.hidden);
  click(toggle);click(toggle);assert(options.hidden);
  const by={category:(a,b)=>a.cat-b.cat,level:(a,b)=>a.level-b.level,
    name:(a,b)=>a.name.localeCompare(b.name,"pt-BR",{sensitivity:"base",numeric:true})};
  function check(key,sign=1){
    direction(sign>0?"up":"down");
    assert.equal(apply.textContent,label(key));
    data.sort((a,b)=>sign*by[key](a,b));
    results(data);
    assert.equal(state(),before);
  }
  for(const key of ["category","level","name","category"]){press();check(key);}
  for(const key of ["category","level","name"]){
    choose(key);check(key);
    press();check(key,-1);
    inventory.close();inventory.show();press();check(key);
    press();check(key,-1);choose(key);check(key);
  }
  choose("general");direction("");press();check("category");
  click(toggle);window.dispatch("blur");assert(options.hidden);run("gameWindowFocused=true");
  click(toggle);inventory.close();assert(options.hidden);inventory.show();
  // Drag and reforge must not lose their source, even for a synthetic click.
  const fixed=inspect();
  bag[0].dispatch("pointerdown",{pointerId:5,button:0,isPrimary:true,clientX:0,clientY:0});
  assert(apply.disabled && toggle.disabled);press();click(toggle);assert(options.hidden);
  assert.equal(inspect(),fixed);inventory.dispatch("pointercancel",{pointerId:5});
  assert(!apply.disabled && !toggle.disabled);
  const selected=apply.textContent;
  for(const locale of run("creationLanguages")){
    run("gameLanguage.set("+JSON.stringify(locale)+")");
    click(toggle);assert(!options.hidden);
    for(const key of modes)assert.equal(part(key).textContent,label(key));
    click(part("name"));
    const ordered=contents().map(([name])=>name.split(" · ")[0]);
    assert.deepEqual(ordered,[...ordered].sort(new Intl.Collator(locale,{numeric:true,sensitivity:"base"}).compare));
    assert.equal(apply.textContent,label("name"));direction("up");
    assert.equal(contents().filter(e=>e[1]).length,1);
  }
  run('gameLanguage.set("pt-BR");inventoryView.reset()');
  assert.equal(apply.textContent,label("organize"));assert.equal(part("general").getAttribute("aria-pressed"),"true");
  press();assert.equal(apply.textContent,selected);assert.equal(contents().length,0);
  run("for(let i=0;i<30;i++)inventoryView.addItem(gameItems.shortSword)");
  bag[14].dispatch("pointerdown",{button:2});
  const full=inspect();choose("category");press();choose("level");press();choose("name");press();
  assert.equal(inspect(),full);assert.equal(contents().length,30);
  assert(!run("inventoryView.addItem(gameItems.shortSword)"));
  run(`inventoryView.clearBag();player.characterClass="blacksmith";
    inventoryView.addItem({...gameItems.shortSword,level:11,rarity:"rare",extras:[copyItemStat(itemDropRulesByCategory.weapon.extraStats[0],11)]});
    inventoryView.addItem({...gameItems.curvedSabre,level:2,rarity:"epic"})`);
  bag[0].dispatch("pointerenter");
  const die=get("item-tooltip-status-list").children.flatMap(r=>r.children).find(b=>b.className==="reforge-die");
  click(die);assert(apply.disabled && toggle.disabled);
  drag(bag[1],get("reforge-sacrifice"));
  const reserved=inspect();
  assert(!get("reforge-confirm").disabled);
  press();click(toggle);assert(options.hidden);assert.equal(inspect(),reserved);
  assert(!get("reforge-confirm").disabled);click(get("reforge-confirm"));
  assert(!apply.disabled && contents().length===1);
  choose("name");drag(bag[0],get("sell-dropzone"));assert.equal(contents().length,0);
  assert.equal(equipment.filter(b=>b.getAttribute("data-occupied")!=null).length,1);
  console.log(JSON.stringify({passed:true,general:true,reverse:3,locales:7,stable:true,capacity:30,
    locked:true,drag:true,reforge:true,sale:true,reset:true}));
}
main().catch(error=>{console.error(error);process.exit(1)});
