"use strict";
const assert = require("node:assert/strict");
const {setup} = require("./catalogo-idiomas.cjs");

async function main() {
  const {run,inventory,elements,bag,equipment,window,document,drag} = await setup();
  run("stopGameClock();characterLoading.stop()");
  const el = id=>elements.get(id);
  const ref = el("equipped-tooltip"), tip = el("item-tooltip");
  const status = el("item-comparison-skill"), rows = el("item-tooltip-status-list");
  const losses = el("item-comparison-losses"), header = el("item-comparison-heading");
  const slot = category => equipment.find(btn=>btn.dataset.equipment===category);
  const shift = (repeat=false)=>window.dispatch("keydown",{key:"Shift",code:"ShiftLeft",repeat});
  const label = key=>run('inventoryText.t("'+key+'")');
  const snapshot = ()=>run("JSON.stringify([player,inventoryView.getEquippedItems(),abilities.inspect(),runStats,itemCatalog])");
  const add = (category,fields={},index=0)=>{
    assert.ok(run(`inventoryView.addItem({...itemCatalog.filter(item=>item.category==='${category}')[${index}],level:12,rarity:"rare",...${JSON.stringify(fields)}})`));
  };
  const stat = (stat,value)=>({stat,value});
  const fire = (min,max)=>({stat:"fireDamage",damage:{min,max}});
  const equip = (category,fields,dest=category)=>{
    run("inventoryView.clearBag()");
    add(category,fields);
    drag(bag[0],slot(dest));
    assert.ok(run('inventoryView.getEquipped("'+dest+'")'));
    run("inventoryView.clearBag()");
  };
  const diff = row=>row.children.at(-1).children[0]?.children.map(n=>n.textContent).join("");
  const loss = row=>row.children.at(-1).children.map(n=>n.textContent).join("");
  const show=()=>bag[0].dispatch("pointerenter");
  equip("weapon",{damage:{min:2,max:8},extras:[stat("strength",2),fire(1,3),stat("armor",3)],grantedAbility:"heal"});
  add("weapon",{damage:{min:4,max:7},extras:[stat("strength",1),stat("strength",2),fire(2,4)],grantedAbility:"fire"},1);
  const before = snapshot();
  show();
  assert.ok(!ref.hidden && !tip.hidden);
  assert.equal(diff(rows.children[0]),"+2 / -1");
  assert.deepEqual(rows.children[0].children.at(-1).children[0].children.map(n=>n.className),["gain","","loss"]);
  assert.equal(diff(rows.children[1]),undefined);
  assert.equal(diff(rows.children[2]),"+1");
  assert.equal(diff(rows.children[3]),"+1");
  assert.equal(loss(losses.children[0]),"-3");
  assert.equal(status.textContent,label("newSkill"));
  assert.equal(ref.children.at(-1).textContent,label("lostSkill"));
  assert.equal(ref.children[2].children[0].style.background,slot("weapon").children[0].style.background);
  assert.equal(bag[0].getAttribute("aria-describedby"),"item-tooltip equipped-tooltip");
  for (const lang of run("creationLanguages")) {
    run('gameLanguage.set("'+lang+'")');
    assert.equal(ref.getAttribute("lang"),lang);
    assert.ok(ref.children[0].textContent.startsWith(label("equipped")));
    assert.equal(header.children[0].textContent,label("bag"));
    assert.equal(ref.children.at(-1).textContent,label("lostSkill"));
    assert.equal(status.textContent,label("newSkill"));
    assert.equal(diff(rows.children[0]),"+2 / -1");
  }
  let placements=0;
  for (const w of [700,800,1024,1280,1366,1920]) {
    document.documentElement.clientWidth=w;
    const h=document.documentElement.clientHeight=720;
    tip.bounds={width:272,height:532};ref.bounds={width:272,height:415};
    for (const left of [30,w*.34,w*.5,w*.68,w-90]) {
      bag[0].bounds={left,right:left+56,width:56,top:630,bottom:686,height:56};
      window.dispatch("resize");
      const a=parseFloat(tip.style.left),b=parseFloat(ref.style.left);
      const scale=Number(tip.style.transform?.slice(6,-1))||1;
      assert(Math.abs(a-b)>=272*scale+5.99 && Math.min(a,b)>=7.99 && Math.max(a,b)+272*scale<=w-7.99);
      assert(a>=left+56||a+272*scale<=left);
      assert.equal(parseFloat(tip.style.top),Math.min(630,h-532*scale-8));
      placements++;
    }
  }
  tip.scrollHeight=730;tip.clientHeight=700;
  window.dispatch("resize");assert.equal(tip.getAttribute("data-compact"),"true");
  tip.scrollHeight=430;
  window.dispatch("resize");assert.equal(tip.getAttribute("data-compact"),undefined);
  assert.equal(snapshot(),before);
  bag[0].dispatch("pointerleave");
  assert(ref.hidden && tip.hidden);
  drag(bag[0],slot("weapon"));
  assert(tip.hidden && ref.hidden);
  show();
  assert.equal(diff(rows.children[0]),"-2 / +1");
  slot("weapon").dispatch("pointerenter");
  assert(ref.hidden && !tip.hidden && status.hidden);
  run("inventoryView.clearBag()");
  add("ring",{grantedAbility:"fire"});
  show();
  assert(ref.hidden && !tip.hidden && header.hidden);
  assert.equal(status.textContent,label("repeatSkill"));
  shift();assert(header.hidden);
  run('player.race="goblin";inventoryView.setExtraAccessory(true)');
  equip("ring",{baseStat:stat("iceResistance",10),grantedAbility:"fire"});
  add("ring",{baseStat:stat("iceResistance",5),grantedAbility:"fire"},1);
  bag[0].focus();
  assert.equal(diff(rows.children[0]),"-5");
  shift();shift(true);
  assert(!ref.hidden && !header.hidden);
  assert.equal(diff(rows.children[0]),"-5");
  equip("necklace",{baseStat:stat("iceResistance",5),grantedAbility:"heal"},"accessory");
  add("ring",{baseStat:stat("iceResistance",15),grantedAbility:"heal"},1);
  show();
  const beforeShift=snapshot();
  assert.equal(status.textContent,label("repeatSkill"));
  assert.equal(ref.children.at(-1).textContent,label("sameSkill"));
  assert.equal(diff(rows.children[0]),"+5");
  shift();
  assert.equal(diff(rows.children[0]),"+5");
  assert.equal(beforeShift,snapshot());
  assert.equal(bag[0].getAttribute("aria-describedby"),"item-tooltip equipped-tooltip");
  run('gameLanguage.set("pt-BR");inventoryView.clearBag()');
  add("necklace");
  show();
  assert(!ref.hidden && status.hidden);
  assert.ok(ref.children[0].textContent.includes(label("extraSlot")));
  assert.equal(loss(losses.children[0]),"-5");
  const secondCard=()=>document.body.children.find(node=>node.id==="equipped-tooltip-2");
  for (const category of ["ring","necklace"]) {
    equip(category,{baseStat:stat("iceResistance",10),grantedAbility:"fire"});
    equip(category,{baseStat:stat("iceResistance",20),grantedAbility:"heal"},"accessory");
    add(category,{baseStat:stat("iceResistance",15),grantedAbility:"heal"},1);
    const beforePair=snapshot();
    show();
    const extra=secondCard();
    assert(!tip.hidden && !ref.hidden && !extra.hidden);
    assert.equal(bag[0].getAttribute("aria-describedby"),"item-tooltip equipped-tooltip equipped-tooltip-2");
    assert.equal(diff(rows.children[0]),undefined);
    assert(status.hidden);
    for(const lang of run("creationLanguages")) {
      run('gameLanguage.set("'+lang+'")');
      const a=ref.children.at(-1), b=extra.children.at(-1);
      assert.equal(a.children[0].textContent,label("onSwap"));
      assert.equal(loss(a.children[1]),"+5");
      assert.equal(loss(b.children[1]),"-5");
      assert.ok(a.children.at(-1).textContent.includes(label("repeatSkill")));
      assert.ok(b.children.at(-1).textContent.includes(label("sameSkill")));
      assert.ok(extra.children[0].textContent.includes(label("extraSlot")));
      assert.equal(snapshot(),beforePair);
    }
    shift();
    assert(!extra.hidden && !ref.hidden);
    run("inventoryView.clearBag()");
    assert(ref.hidden && extra.hidden && tip.hidden);
  }
  run('gameLanguage.set("pt-BR")');
  add("necklace");show();
  assert(!secondCard().hidden);
  window.dispatch("blur");assert(ref.hidden && tip.hidden && secondCard().hidden);
  run('gameWindowFocused=true;player.characterClass="blacksmith";inventoryView.clearBag()');
  add("weapon",{extras:[stat("strength",1),stat("strength",1)]},1);
  show();
  assert(!ref.hidden);
  const dice=rows.children.flatMap(r=>r.children.filter(el=>el.className==="reforge-die"));
  assert.equal(dice.length,2);
  dice[1].dispatch("click");
  assert(ref.hidden && !tip.hidden && !el("item-reforge").hidden);
  shift();assert(ref.hidden);
  inventory.close();assert(ref.hidden && tip.hidden);
  inventory.show();
  run('player.characterClass="accumulator";inventoryView.clearBag()');
  add("weapon",{grantedAbility:"fire"},1);
  const power=()=>run('abilityPotency(player,abilityCatalog.find(s=>s.id==="fire"),inventoryView.getEquippedItems())');
  const initial=power();
  show();assert.equal(status.textContent,label("repeatSkill"));
  assert.equal(power(),initial);
  let layouts=0;
  for (const count of [2,3,7]) for (const [w,h] of [[632,438],[800,600],[1024,720],[1360,768],[1920,1080]]) {
    for(const left of [20,w*.33,w*.5,w*.69,w-87]){
      const {points,scale}=run(`inventoryCardLayout({left:${left},right:${left+60},top:${h-60}},${w},${h},${count},272,480)`);
      assert(scale>0 && scale<=1);
      assert.equal(points.length,count);
      const dw=scale*272,dh=scale*480;
      for(const [idx,{x,y}] of points.entries()){
        assert(x>=7.99 && x+dw<=w-7.99 && y>=7.99 && y+dh<=h-7.99);
        assert(x+dw<=left || x>=left+60);
        for(const p of points.slice(0,idx))assert(Math.abs(p.x-x)>=dw+5.99 || Math.abs(p.y-y)>=dh+5.99);
      }
      layouts++;
    }
  }
  // Model six weapons without adding a new class or changing any equipment rules.
  run(`(() => {
    const weapon=(i)=>({item:{...gameItems.shortSword,damage:{min:1,max:5+i}},
        label:"Slot "+i, button:document.createElement("button"),icon:document.createElement("span")});
    const slots=Array.from({length:6},(_,i)=>weapon(i));
    const candidate=weapon(9), rows=inventoryCardData(candidate.item).rows;
    for (const row of rows) row.delta=document.createElement("span");
    const view=createInventoryComparison(document.getElementById("item-tooltip"),slots,()=>null);
    view.render(candidate,rows,false);
    globalThis.sevenCardIds=candidate.button.getAttribute("aria-describedby");
    view.close();
  })()`);
  assert.equal(new Set(run("sevenCardIds").split(" ")).size,7);
  console.log(JSON.stringify({passed:true,layouts,placements,languages:7,damage:true,repeatedStats:true,skillStates:4,goblin:true,reforge:true,accumulator:true}));
}
main().catch(error=>{console.error(error);process.exit(1)});
