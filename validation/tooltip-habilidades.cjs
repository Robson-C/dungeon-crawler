const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,elements,equipAbility,inventory,window,document,equipment,drag,races,classes,raster,loaded}=await setup();
  inventory.close();
  const popup=elements.get("ability-tooltip"),slot=elements.get("ability-slots").children[0];
  const text=name=>elements.get("ability-tooltip-"+name).textContent;
  assert.equal(run("mapDistanceUnitSize"),run("tileSize"),"Display conversion must match the actual map cell");
  assert.equal(run("columns"),56);assert.equal(run("rows"),56);
  for(const [distance,expected]of [[0,"0"],[16,"1"],[80,"5"],[120,"7,5"],[50,"3,125"],[90,"5,625"],[22,"1,375"],[30,"1,875"],[84.5,"5,28125"]])
    assert.equal(run(`formatMapDistance(${distance})`),expected,"Exact map distance, never attribute rounding");
  popup.bounds={width:308,height:315};
  slot.bounds={left:480,right:538,top:640,bottom:698,width:58,height:58};
  const snapshot=()=>run("JSON.stringify({player,state:abilities.inspect()})");
  const expected={double:["17 × 2","Dano · 2 cortes"],hook:["17","Dano"],circle:["26","Dano"],
    iron:["4","Redução física"],fire:["26","Dano"],poison:["5","Dano por pulso"],
    ice:["17","Dano ao quebrar gelo"],chain:["35 → 26 → 17 → 8","Dano por salto"],snowball:["17 → 53","Dano de gelo"],aura:["3","Dano por pulso"],weakness:["17","Dano único"],rage:["+4","Força extra"],mind:["4 s","Duração"],
    decoy:["2 golpes","Resistência da isca"],heal:["17","Cura"]};
  const cards=[];
  for(const skill of run("abilityCatalog")){
    equipAbility(skill.id);run(`abilities.assign(0,'${skill.id}');Object.assign(player,{strength:11.9,power:17.8});abilities.refresh()`);
    const before=snapshot();slot.dispatch("pointerenter");
    assert(!popup.hidden);assert.equal(slot.getAttribute("aria-describedby"),"ability-tooltip");
    assert(!slot.title,"No native browser title may remain on a skill slot");
    assert.equal(text("name"),skill.name);assert.equal(text("cost"),String(skill.cost));
    assert.equal(text("cooldown"),Math.floor(run(`abilityCooldown(player,abilityCatalog.find(s=>s.id==='${skill.id}'))`))+" s");assert.equal(text("key"),"1");
    assert.equal(text("power"),expected[skill.id][0]);assert.equal(text("power-label"),expected[skill.id][1]);
    if(skill.id==="snowball")assert.equal(text("note"),"Cresce até 5 unidades. Alcance 7,5 unidades; atinge o primeiro inimigo.");
    if(skill.id==="aura"){
      assert(text("note").includes("Raio 1,375 unidade"));
      run("player.power=50;abilities.refresh()");assert(text("note").includes("Raio 1,875 unidade"));
      run("player.power=17.8;abilities.refresh()");
    }
    assert(!/\bPC\b|\/PC/.test([text("description"),text("power-label"),text("note")].join(" ")),"Tooltip uses pulso, not the old combat-period abbreviation");
    assert.equal(elements.get("ability-tooltip-icon").src,`assets/abilities/${skill.id}.webp`);
    assert(!text("description").includes("%")&&!text("description").includes("Clique"),"Descriptions stay short and describe the effect");
    assert.equal(snapshot(),before,"Inspecting a skill cannot mutate game state or resources");
    if(["fire","poison","iron","decoy"].includes(skill.id))cards.push({id:skill.id,color:skill.color,...Object.fromEntries(
      ["name","type","description","cost","cooldown","power-label","power","note"].map(key=>[key,text(key)]))});
    slot.dispatch("pointerleave");assert(popup.hidden);assert.equal(slot.getAttribute("aria-describedby"),undefined);
  }
  equipAbility("fire");run("abilities.assign(0,'fire')");
  slot.focus();assert(!popup.hidden,"Keyboard focus exposes the same game tooltip");
  run("player.power=21.9;abilities.refresh()");assert.equal(text("power"),"32","Displayed damage tracks current attributes, rounded down");
  slot.dispatch("blur");assert(popup.hidden);
  for(const bounds of [
    {left:0,right:58,top:640,bottom:698,width:58,height:58},
    {left:1220,right:1278,top:640,bottom:698,width:58,height:58},
    {left:480,right:538,top:2,bottom:60,width:58,height:58}
  ]){
    slot.bounds=bounds;slot.dispatch("pointerenter");
    const x=parseFloat(popup.style.left),y=parseFloat(popup.style.top);
    assert(x>=8&&x+308<=1280-8);assert(y>=8&&y+315<=720-8);
  }
  document.documentElement.clientWidth=900;document.documentElement.clientHeight=600;
  window.dispatch("resize");assert(parseFloat(popup.style.left)+308<=892);
  assert(parseFloat(popup.style.top)+315<=592);
  document.documentElement.clientWidth=1280;document.documentElement.clientHeight=720;
  for(const [source,event,values]of [[window,"scroll",{}],[window,"blur",{}],[window,"keydown",{code:"Escape"}],[document,"pointerdown",{}]]){
    slot.dispatch("pointerenter");source.dispatch(event,values);assert(popup.hidden,event+" dismisses the panel");
    if(source===window&&event==="blur")window.dispatch("focus");
  }
  document.documentElement.classList.add("holding-item");slot.dispatch("pointerenter");assert(popup.hidden);
  document.documentElement.classList.remove("holding-item");
  slot.dispatch("click");
  const choice=elements.get("ability-choices").children.find(button=>button.dataset.ability==="fire");
  choice.dispatch("pointerenter");assert(!popup.hidden);assert.equal(text("name"),"Sopro de Fogo");
  assert(elements.get("ability-tooltip-key").hidden,"Picker entries do not invent a numeric shortcut");
  choice.dispatch("click");assert(popup.hidden);assert(elements.get("ability-picker").hidden);
  slot.dispatch("pointerenter");inventory.show();drag(equipment.find(button=>button.dataset.equipment==="ring"),elements.get("sell-dropzone"));
  assert(popup.hidden,"Removing the ability source closes its stale tooltip");
  inventory.close();
  races.forEach(option=>option.checked=option.value==="draconic");
  classes.forEach(option=>option.checked=option.value==="adventurer");
  run("updateCharacter()");elements.get("start").dispatch("click");
  slot.dispatch("pointerenter");assert(!popup.hidden);assert(!slot.title);assert.equal(text("name"),"Sopro de Fogo");
  run("player.finished=true;abilities.refresh()");assert(popup.hidden,"Death closes the panel");
  elements.get("reset").dispatch("click");assert(popup.hidden,"A new run starts without stale hover content");

  const root=path.resolve(__dirname,"..");
  const css=fs.readFileSync(path.join(root,"abilities.css"),"utf8");
  const panelCss=css.slice(css.indexOf("#ability-tooltip {"),css.indexOf("}",css.indexOf("#ability-tooltip {")));
  assert(panelCss.includes("pointer-events: none"));assert(panelCss.includes('url("assets/inventory-frame.png")'));
  assert(panelCss.includes("position: fixed"));

  // DOM-driven contact sheet using the shipped font, icons and frame artwork.
  // This is a presentation preview, not a native browser screenshot.
  raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Tooltip Lora");
  const board=raster.createCanvas(696,710),ink=board.getContext("2d");
  ink.fillStyle="#17211f";ink.fillRect(0,0,696,710);
  const frame=loaded.get("assets/inventory-frame.png");
  const names=["fire","poison","iron","decoy"];
  cards.sort((a,b)=>names.indexOf(a.id)-names.indexOf(b.id));
  cards.forEach((card,index)=>{
    const x=20+(index%2)*338,y=18+Math.floor(index/2)*346,w=308,h=326;
    ink.save();ink.translate(x,y);
    ink.fillStyle="#09181c";ink.fillRect(0,0,w,h);
    const xs=[0,103,frame.width-103,frame.width],ys=[0,96,frame.height-96,frame.height];
    const dx=[0,9,w-9,w],dy=[0,9,h-9,h];
    for(let row=0;row<3;row++)for(let col=0;col<3;col++)if(row!==1||col!==1)
      ink.drawImage(frame,xs[col],ys[row],xs[col+1]-xs[col],ys[row+1]-ys[row],dx[col],dy[row],dx[col+1]-dx[col],dy[row+1]-dy[row]);
    ink.drawImage(loaded.get(`assets/abilities/${card.id}.webp`),23,23,52,52);
    ink.fillStyle=card.color;ink.font='10px "Tooltip Lora"';ink.fillText(card.type.toUpperCase(),86,35);
    ink.fillStyle="#f2cf91";ink.font='bold 17px "Tooltip Lora"';ink.fillText(card.name,86,60);
    ink.fillStyle="#a5854950";ink.fillRect(23,88,262,1);
    ink.fillStyle="#ddd4be";ink.font='13px "Tooltip Lora"';
    let line="",lineY=112;
    for(const word of card.description.split(" ")){
      if(line&&ink.measureText(line+" "+word).width>262){ink.fillText(line,23,lineY);line=word;lineY+=19;}else line+=(line?" ":"")+word;
    }
    ink.fillText(line,23,lineY);
    ["cost","cooldown"].forEach((key,col)=>{
      const left=23+col*135;ink.fillStyle="#0005";ink.fillRect(left,160,127,56);
      ink.fillStyle="#b9b29e";ink.font='10px "Tooltip Lora"';ink.fillText(col?"RECARGA":"ENERGIA",left+10,177);
      ink.fillStyle=col?"#d4d9d0":"#e7c66e";ink.font='21px "Tooltip Lora"';ink.fillText(card[key],left+10,204);
    });
    ink.fillStyle="#0005";ink.fillRect(23,226,262,43);
    ink.fillStyle=card.color;ink.fillRect(23,226,3,43);
    ink.fillStyle="#c8c3b0";ink.font='12px "Tooltip Lora"';ink.fillText(card["power-label"],36,252);
    ink.textAlign="right";ink.fillStyle="#fae9bd";ink.font='17px "Tooltip Lora"';ink.fillText(card.power,275,253);
    ink.textAlign="center";ink.fillStyle="#a6b3aa";ink.font='10px "Tooltip Lora"';ink.fillText(card.note,154,294);
    ink.restore();
  });
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/tooltip-habilidades-20261128"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});fs.writeFileSync(path.join(evidence,"paineis.png"),board.toBuffer("image/png"));
  console.log(JSON.stringify({result:"passed",skills:15,cases:"Current floored damage/buffs; energy and cooldown; no native title; hover/focus/leave/click/scroll/blur/Esc; edges and resize; picker, equipment removal, fixed origin, death and restart; no state mutation",evidence,
    limitation:"Simulated DOM/events and Canvas contact sheet; native browser layout remains unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
