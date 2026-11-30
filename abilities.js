"use strict";

const doubleCutDelayMs = 170;
const combatRules = Object.freeze({ pcMs: 500, armorScale: 30, minimumDamage: 1 });
const damageColors = Object.freeze({ physical: "#ffe0a4", fire: "#ee5a45",
  lightning: "#e8bf42", poison: "#96d852", ice: "#8cdefb" });

// Re-evaluate at each hit: healing and changes to maximum Life alter the
// missing-Life proportion. Keep this before mitigation and its minimum damage.
function outgoingDamageMultiplier(actor) {
  if (actor?.characterClass !== "berserker" || !Number.isFinite(actor.maxHealth) ||
      actor.maxHealth <= 0 || !Number.isFinite(actor.health)) return 1;
  return 2 - Math.max(0, Math.min(1, actor.health / actor.maxHealth));
}

// Ability healing is independent of outgoing damage and natural regeneration.
function abilityHealingPower(actor, raw) {
  return Number.isFinite(raw) ? Math.max(0, raw) * (actor?.characterClass === "healer" ? 2 : 1) : 0;
}

function receiveAbilityHealing(actor, raw) {
  if (!actor || actor.finished || !Number.isFinite(actor.health) || actor.health <= 0 ||
      !Number.isFinite(actor.maxHealth) || actor.maxHealth <= actor.health) return 0;
  const restored = Math.min(actor.maxHealth - actor.health, abilityHealingPower(actor, raw));
  actor.health += restored;
  return restored;
}

function physicalDamageAfterArmor(raw, armor = 0) {
  return Math.max(combatRules.minimumDamage,
    Math.max(0, raw) * combatRules.armorScale / (combatRules.armorScale + Math.max(0, armor)));
}

function elementalDamageAfterResistance(raw, resistance = 0) {
  // Negative percentage points are elemental weakness: -10 takes 110% damage.
  // Keep the upper cap and minimum damage shared by existing elemental hits.
  return Math.max(combatRules.minimumDamage,
    Math.max(0, raw) * (1 - Math.min(100, resistance) / 100));
}

const abilityCatalog = [
  {id:"double",name:"Golpe Duplo",mode:"direction",cost:12,cooldown:3,range:25,stat:"strength",factor:1,color:"#ffe2a0",description:"Dois cortes à frente, cada um com 100% da Força."},
  {id:"hook",name:"Gancho de Guerra",mode:"direction",cost:15,cooldown:5,range:100,stat:"strength",factor:1,color:"#dfbb88",description:"Projétil atinge o primeiro inimigo e o puxa. Dano igual à Força."},
  {id:"circle",name:"Ataque Circular",mode:"instant",cost:18,cooldown:4,range:30,stat:"strength",factor:1.5,color:"#ffdd89",description:"Atinge todos ao redor com 150% da Força."},
  {id:"iron",name:"Pele de Ferro",mode:"instant",cost:15,cooldown:8,range:0,color:"#bdccd0",description:"Armadura adicional igual a 50% da Força por 6s. Não acumula."},
  {id:"fire",name:"Sopro de Fogo",mode:"direction",cost:18,cooldown:4,range:65,stat:"intellect",factor:1.5,element:"fireResistance",color:"#ff8a32",description:"Cone de fogo causa 150% do Intelecto em cada inimigo."},
  {id:"poison",name:"Frasco Venenoso",mode:"ground",cost:22,cooldown:6,range:null,radius:28,stat:"intellect",factor:.3,durationPC:8,element:"poisonResistance",color:"#96d852",description:"Sem limite de distância, exige visão direta. Poça de 8 PC (4s), causando 30% do Intelecto por PC (0,5s) dentro dela. Mínimo de 1 por pulso após a resistência."},
  {id:"ice",name:"Prisão de Gelo",mode:"target",cost:20,cooldown:7,range:100,stat:"intellect",factor:1,element:"iceResistance",color:"#8cdefb",description:"Prende um alvo por 3s. Próximo dano quebra o gelo e acrescenta dano igual ao Intelecto."},
  {id:"chain",name:"Corrente Elétrica",mode:"target",cost:20,cooldown:5,range:110,stat:"intellect",factor:1.2,element:"lightningResistance",color:"#8dbeff",description:"120% do Intelecto em até 4 alvos, com saltos de até 50 unidades."},
  {id:"orbs",name:"Orbes Sentinelas",mode:"instant",cost:24,cooldown:8,range:0,stat:"intellect",factor:1,color:"#d09bff",description:"Três orbes por até 10s. Cada uma causa dano mágico igual ao Intelecto ao tocar um inimigo."},
  {id:"decoy",name:"Isca Ilusória",mode:"ground",cost:16,cooldown:7,range:null,radius:9,color:"#78eadb",description:"Cópia do jogador com 50% de transparência por até 6s. Desaparece no segundo golpe. Clique direito move a isca. Atrai inimigos em até 90 unidades, sem causar dano."},
  {id:"heal",name:"Cura",mode:"instant",cost:20,cooldown:6,range:0,stat:"intellect",factor:1,healing:true,color:"#8fe3b0",description:"Recupera imediatamente Vida igual ao Intelecto, sem ultrapassar o máximo. Curandeiro recebe o dobro da cura de habilidades."}
];

function createAbilitySystem(api) {
  const bar=document.getElementById("ability-slots"), picker=document.getElementById("ability-picker");
  const choices=document.getElementById("ability-choices");
  const tooltip=document.getElementById("ability-tooltip");
  const tip=Object.fromEntries(["icon","type","name","key","description","cost","cooldown","power-label","power","note"]
    .map(name=>[name,document.getElementById(`ability-tooltip-${name}`)]));
  const summaries={
    double:"Desfere dois cortes rápidos à frente.",hook:"Puxa o primeiro inimigo atingido.",
    heal:"Recupera sua Vida imediatamente.",
    circle:"Golpeia todos os inimigos ao redor.",iron:"Reforça a armadura por 6 s.",
    fire:"Queima os inimigos em um cone à frente.",poison:"Cria uma poça venenosa por 8 PC (4 s).",
    ice:"Congela um alvo por até 3 s. O próximo golpe quebra o gelo.",
    chain:"Descarga que salta entre até 4 inimigos.",
    orbs:"Invoca 3 orbes que atacam inimigos próximos por até 10 s.",
    decoy:"Distrai inimigos por até 6 s e resiste a 2 golpes."
  };
  let tooltipSource=null,tooltipSignature="";
  const modes={instant:"Imediata",direction:"Direção",ground:"Local",target:"Alvo"};
  let slots=[], aiming=null, editing=null, cooldowns=new Map(), effects=[], missiles=[], scheduled=[];
  let fixedSlots = [];
  let equipmentSkills = [];
  let iron=null, orbs=[], decoy=null;
  const buttons=[];
  const choiceButtons=[];
  const now=()=>api.time();
  const cooldownRemaining=skill=>Math.max(0,(cooldowns.get(skill?.id)||0)-now());
  // Project effects from the body while retaining foot coordinates for collision.
  const bodyOffset=10;
  const bodyOrigin=()=>({x:api.player().x,y:api.player().y-bodyOffset});
  function directionAngle(point){const origin=bodyOrigin();return Math.atan2(point.y-origin.y,point.x-origin.x);}
  const say=text=>api.notice?.(text);
  const lookup=id=>abilityCatalog.find(skill=>skill.id===id);
  const isFixed = index => index >= 0 && index < fixedSlots.length;
  const alive=()=>api.enemies().filter(enemy=>enemy.health>0);
  function hideTooltip(){
    tooltipSource?.button.removeAttribute("aria-describedby");
    tooltipSource=null;tooltipSignature="";tooltip.hidden=true;
  }
  function positionTooltip(){
    if(!tooltipSource||tooltip.hidden)return;
    const anchor=tooltipSource.button.getBoundingClientRect(),popup=tooltip.getBoundingClientRect();
    const width=document.documentElement.clientWidth,height=document.documentElement.clientHeight;
    const left=anchor.left+anchor.width/2-popup.width/2;
    let top=anchor.top-popup.height-10;
    if(top<8)top=anchor.bottom+10;
    tooltip.style.left=`${Math.max(8,Math.min(left,width-popup.width-8))}px`;
    tooltip.style.top=`${Math.max(8,Math.min(top,height-popup.height-8))}px`;
  }
  function refreshTooltip(){
    if(!tooltipSource)return;
    const skill=tooltipSource.skill(),p=api.player();
    if(!skill||!p||p.finished||tooltipSource.button.hidden){hideTooltip();return;}
    const signature=[skill.id,p.strength,p.intellect,p.characterClass,p.health,p.maxHealth,tooltipSource.key].join("|");
    if(signature===tooltipSignature)return;
    tooltipSignature=signature;
    const elements={fireResistance:"Fogo",poisonResistance:"Veneno",iceResistance:"Gelo",lightningResistance:"Elétrico"};
    tip.icon.src=`assets/abilities/${skill.id}.webp`;
    tip.type.textContent=elements[skill.element]||(skill.stat==="strength"?"Físico":skill.stat?"Mágico":"Suporte");
    tip.name.textContent=skill.name;tip.description.textContent=summaries[skill.id];
    tip.cost.textContent=String(Math.floor(skill.cost));tip.cooldown.textContent=`${Math.floor(skill.cooldown)} s`;
    tip.key.hidden=!tooltipSource.key;tip.key.textContent=tooltipSource.key||"";
    const damage=Math.floor(Math.max(combatRules.minimumDamage,Math.max(0,p[skill.stat]||0)*(skill.factor||0)*outgoingDamageMultiplier(p)));
    const labels={double:"Dano · 2 cortes",poison:"Dano por PC",ice:"Dano ao quebrar gelo",chain:"Dano por alvo",orbs:"Dano por orbe"};
    tip["power-label"].textContent=labels[skill.id]||"Dano";
    tip.power.textContent=skill.id==="double"?`${damage} × 2`:String(damage);
    tip.note.textContent="Dano base, antes da defesa do alvo.";
    if(skill.id==="poison")tip.note.textContent="1 PC = 0,5 s. Até 8 pulsos; mínimo de 1 após a resistência.";
    if(skill.healing){
      tip.type.textContent="Recuperação";tip["power-label"].textContent="Cura";
      tip.power.textContent=String(Math.floor(abilityHealingPower(p,Math.max(0,p[skill.stat]||0)*skill.factor)));
      tip.note.textContent="Limitada à Vida máxima. Curandeiro recebe o dobro.";
    }else if(skill.id==="iron"){
      tip.type.textContent="Proteção";tip["power-label"].textContent="Armadura";
      tip.power.textContent=`+${Math.floor(p.strength*.5)}`;tip.note.textContent="Não acumula.";
    }else if(skill.id==="decoy"){
      tip["power-label"].textContent="Resistência da isca";tip.power.textContent="2 golpes";tip.note.textContent="Não causa dano.";
    }
    tooltip.style.setProperty("--ability-color",skill.color);
    positionTooltip();
  }
  function bindTooltip(button,skill,key=""){
    const show=()=>{
      hideTooltip();
      if(document.documentElement.classList.contains("holding-item")||!skill())return;
      tooltipSource={button,skill,key};tooltip.hidden=false;
      button.setAttribute("aria-describedby",tooltip.id);refreshTooltip();
    };
    button.addEventListener("pointerenter",show);button.addEventListener("focus",show);
    for(const event of ["pointerleave","blur","pointerdown"])button.addEventListener(event,()=>{
      if(tooltipSource?.button===button)hideTooltip();
    });
  }
  window.addEventListener("resize",positionTooltip);
  window.addEventListener("scroll",hideTooltip,true);
  window.addEventListener("blur",hideTooltip);
  window.addEventListener("keydown",event=>{if(event.code==="Escape")hideTooltip();});
  document.addEventListener("pointerdown",hideTooltip);
  function closePicker(){hideTooltip();picker.hidden=true;editing=null;buttons.forEach(button=>button.setAttribute("aria-expanded","false"));}
  function cancel(){aiming=null;closePicker();render();}
  function usable(){return api.player()&&!api.player().finished&&api.active();}
  function syncEquipment(){
    const available=[...new Set(api.equipmentAbilities().filter(id=>lookup(id)))];
    const changed=available.join("|")!==equipmentSkills.join("|");
    equipmentSkills=available;
    if(aiming&&!fixedSlots.includes(aiming.id)&&!available.includes(aiming.id))aiming=null;
    if(changed)closePicker();
    for(let i=fixedSlots.length;i<5;i++)if(!available.includes(slots[i]))slots[i]=null;
    for(const id of available)if(!slots.includes(id)){
      const empty=slots.findIndex((value,index)=>index>=fixedSlots.length&&!value);
      if(empty<0)break;slots[empty]=id;
    }
    api.availableChanged([...new Set([...fixedSlots,...equipmentSkills])]);
    for(const choice of choiceButtons){
      choice.hidden=!equipmentSkills.includes(choice.dataset.ability);
      choice.disabled=choice.hidden;
    }
    render();
  }
  function render(){
    const energy=api.player()?.energy??0;
    buttons.forEach((button,index)=>{
      const skill=lookup(slots[index]),remaining=cooldownRemaining(skill);
      const fixed = isFixed(index);
      button.style.setProperty("--skill-image",skill?`url("assets/abilities/${skill.id}.webp")`:"none");
      button.dataset.aiming=String(!!aiming&&aiming.id===skill?.id);
      button.dataset.cooling=String(remaining>0);
      button.dataset.energyInsufficient=String(!!skill&&energy<skill.cost);
      button.dataset.fixed = String(fixed);
      button.setAttribute("aria-haspopup", String(!fixed));
      if (fixed) button.removeAttribute("aria-controls");
      else button.setAttribute("aria-controls", "ability-picker");
      const instruction = fixed ? "Habilidade fixa. Use a tecla " + (index + 1) + "." : equipmentSkills.length ? "Clique para trocar." : "Equipe um item com habilidade.";
      button.setAttribute("aria-label",`${index+1}. ${skill?.name||"Escolher habilidade"}. ${instruction}`);
      button.removeAttribute("title");
      button.children[1].textContent=remaining>0?Math.ceil(remaining/1000):"";
    });
    refreshTooltip();
  }
  function assign(index,id){
    if(!lookup(id)||index<0||index>4)return;
    if (isFixed(index)) {
      say(lookup(slots[index]).name + " é uma habilidade fixa.");
      return;
    }
    if(!equipmentSkills.includes(id)){say("Esta habilidade não está nos equipamentos atuais.");return;}
    slots[index]=id;aiming=null;closePicker();render();
    say(`${index+1}: ${lookup(id).name}. Use a tecla ${index+1}.`);
  }
  for(let i=0;i<5;i++){
    const button=document.createElement("button"),key=document.createElement("b"),timer=document.createElement("small");
    button.type="button";button.className="ability-slot";key.textContent=i+1;
    button.setAttribute("aria-haspopup","true");button.setAttribute("aria-controls","ability-picker");
    button.append(key,timer);bar.append(button);buttons.push(button);
    bindTooltip(button,()=>lookup(slots[i]),String(i+1));
    button.addEventListener("click",()=>{
      hideTooltip();
      if(!usable())return;
      if (isFixed(i)) {
        say(lookup(slots[i]).name + " é uma habilidade fixa. Use a tecla " + (i + 1) + ".");
        return;
      }
      if(!equipmentSkills.length){say("Equipe um item com habilidade para usar este slot.");return;}
      if(editing===i&&!picker.hidden){closePicker();return;}
      aiming=null;editing=i;picker.hidden=false;
      buttons.forEach((b,j)=>b.setAttribute("aria-expanded",j===i?"true":"false"));
      document.getElementById("ability-picker-title").textContent=`Escolher habilidade · Slot ${i+1}`;
      choiceButtons.find(choice=>!choice.hidden)?.focus();api.stop();render();
    });
  }
  for(const skill of abilityCatalog){
    const choice=document.createElement("button"),icon=document.createElement("img"),text=document.createElement("span"),name=document.createElement("strong"),description=document.createElement("small");
    choice.type="button";choice.className="ability-choice";choice.dataset.ability=skill.id;
    icon.src=`assets/abilities/${skill.id}.webp`;icon.alt="";name.textContent=skill.name;
    description.textContent=summaries[skill.id];
    text.append(name,description);choice.append(icon,text);choices.append(choice);
    choiceButtons.push(choice);
    bindTooltip(choice,()=>skill);
    choice.addEventListener("click",()=>{if(editing!==null){assign(editing,skill.id);api.focus();}});
  }
  document.getElementById("ability-picker-close").addEventListener("click",()=>{closePicker();api.focus();});
  function flash(x,y,r,color,kind="ring",angle=0){effects.push({x,y,r,color,kind,angle,start:now(),end:now()+350});}
  function amount(skill,target,factor=skill.factor){
    const raw=Math.max(0,api.player()[skill.stat]||0)*factor*outgoingDamageMultiplier(api.player());
    return skill.stat==="strength"?physicalDamageAfterArmor(raw,target.armor||0):
      elementalDamageAfterResistance(raw,target[skill.element]||0);
  }
  function breakIce(target){
    if(!target.prison)return;
    const prison=target.prison;target.prison=null;
    if(prison.until>now()&&target.health>0){
      const damage=elementalDamageAfterResistance(prison.power*outgoingDamageMultiplier(api.player()),target.iceResistance||0);
      dealDamage(target,damage,damageColors.ice,{kind:"magic",element:"ice"});flash(target.x,target.y,12,"#adf0ff");
    }
  }
  function dealDamage(target,damage,color,component){
    const living=target.health>0;
    const before=target.health;
    const adjusted=api.modifyDamage?.(target,damage,component)??damage;
    target.health=Math.max(0,target.health-adjusted);
    api.enemyDamaged?.(target,before-target.health);
    api.damageNumber?.(target,before-target.health,color);
    if(living&&target.health===0)api.defeat(target);
  }
  function hurt(target,skill,factor){
    if(!target.health)return;
    const damage=amount(skill,target,factor);if(damage>0)breakIce(target);
    const color=skill.stat==="strength"?damageColors.physical:
      damageColors[skill.element?.replace("Resistance","")]||skill.color;
    dealDamage(target,damage,color,{kind:skill.stat==="strength"?"physical":"magic",
      element:skill.element?.replace("Resistance","")??null});target.flashUntil=now()+150;
  }
  function cone(skill,angle,range,halfAngle,factor){
    const p=api.player();
    for(const enemy of alive()){
      const d=Math.hypot(enemy.x-p.x,enemy.y-p.y),a=Math.atan2(enemy.y-p.y,enemy.x-p.x);
      if(d<=range+enemy.radius&&Math.abs(Math.atan2(Math.sin(a-angle),Math.cos(a-angle)))<=halfAngle&&api.line(p,enemy,0))hurt(enemy,skill,factor);
    }
    effects.push({...bodyOrigin(),r:range,color:skill.color,kind:skill.id==="fire"?"fire":"slash",angle,halfAngle,start:now(),end:now()+350});
  }
  function valid(skill,point){
    const p=api.player();
    if(skill.mode==="instant")return true;
    if(skill.mode==="direction"){const origin=bodyOrigin();return Math.hypot(point.x-origin.x,point.y-origin.y)>1;}
    const enemy=skill.mode==="target"?targetAt(point):null;
    const destination=enemy||point;
    return (skill.mode!=="target"||!!enemy)&&(skill.mode==="ground"||Math.hypot(destination.x-p.x,destination.y-p.y)<=skill.range)&&
      api.floorClear(destination.x,destination.y,skill.mode==="ground"?(skill.id==="decoy"?api.decoyRadius:2):0)&&api.line(p,destination,0);
  }
  function targetAt(point){return api.targetAt(point);}
  function cast(skill,point){
    if(!usable())return false;
    const p=api.player();
    if(cooldownRemaining(skill)>0){aiming=null;say("Habilidade em recarga.");render();return false;}
    if(!valid(skill,point)){cancel();say("Mira cancelada.");return false;}
    if(p.energy<skill.cost){say("Energia insuficiente.");return false;}
    if(skill.healing&&(p.health<=0||p.health>=p.maxHealth)){
      say(p.health<=0?"Não é possível curar após a morte.":"Vida já está cheia.");render();return false;
    }
    cooldowns.set(skill.id,now()+skill.cooldown*1000);p.energy-=skill.cost;aiming=null;api.stop();
    const angle=skill.mode==="direction"?directionAngle(point):Math.atan2(point.y-p.y,point.x-p.x);if(skill.mode==="direction"||skill.mode==="target")api.face(angle);
    if(skill.healing){
      receiveAbilityHealing(p,Math.max(0,p[skill.stat]||0)*skill.factor);
      effects.push({kind:"heal",start:now(),end:now()+600});
    }else if(skill.id==="double"){
      api.beginDouble(angle);cone(skill,angle,25,.85);
      scheduled.push({at:now()+doubleCutDelayMs,id:"double",angle});
    }else if(skill.id==="circle"){
      for(const enemy of alive())if(Math.hypot(enemy.x-p.x,enemy.y-p.y)<=30+enemy.radius&&api.line(p,enemy,0))hurt(enemy,skill);
      effects.push({kind:"circular",start:now(),end:now()+350,angle:api.heading()});
    }else if(skill.id==="iron"){
      if(iron)p.armor-=iron.bonus;
      const bonus=p.strength*.5;p.armor+=bonus;iron={bonus,start:now(),end:now()+6000};
    }else if(skill.id==="fire")cone(skill,angle,65,Math.PI/6);
    else if(skill.id==="hook")missiles.push({x:p.x,y:p.y,origin:{x:p.x,y:p.y},angle,traveled:0,skill});
    else if(skill.id==="poison")effects.push({x:p.x,y:p.y,to:{x:point.x,y:point.y},color:skill.color,kind:"flask",start:now(),end:now()+350});
    else if(skill.id==="ice"){
      const enemy=targetAt(point);enemy.prison={start:now(),until:now()+3000,power:p.intellect};enemy.state="idle";enemy.remaining=0;
    }else if(skill.id==="chain"){
      let target=targetAt(point),from=p;const hit=new Set();
      for(let i=0;i<4&&target;i++){
        hit.add(target);hurt(target,skill);effects.push({x:from.x,y:from.y,to:{x:target.x,y:target.y},kind:"bolt",color:skill.color,start:now(),end:now()+400});
        from=target;target=alive().filter(e=>!hit.has(e)&&Math.hypot(e.x-from.x,e.y-from.y)<=50&&api.line(from,e,0)).sort((a,b)=>Math.hypot(a.x-from.x,a.y-from.y)-Math.hypot(b.x-from.x,b.y-from.y))[0];
      }
    }else if(skill.id==="orbs")orbs=[0,1,2].map(i=>({phase:i*Math.PI*2/3,end:now()+10000}));
    else if(skill.id==="decoy")decoy={x:point.x,y:point.y,health:2,end:now()+6000,
      direction:api.heading(),moving:false,stride:0,order:null,appearance:api.decoyAppearance()};
    say(`${skill.name} utilizada.`);api.refresh();render();return true;
  }
  function activate(index){
    if(!usable())return;
    syncEquipment();
    const skill=lookup(slots[index]);if(!skill)return;
    closePicker();aiming=null;
    if(cooldownRemaining(skill)>0){say("Habilidade em recarga.");render();return;}
    if(api.player().energy<skill.cost){say("Energia insuficiente.");render();return;}
    if(skill.mode==="instant")cast(skill,api.player());
    else{aiming=skill;api.stop();say(`${skill.name} — ${modes[skill.mode]}. Clique para usar. Clique inválido, botão direito ou Esc cancelam.`);render();}
  }
  function reset(){
    if(iron&&api.player())api.player().armor-=iron.bonus;
    iron=null;orbs=[];decoy=null;effects=[];missiles=[];scheduled=[];cooldowns.clear();aiming=null;closePicker();
    fixedSlots = api.fixedAbilities();
    slots = Array.from({length:5},(_,index)=>fixedSlots[index]||null);
    syncEquipment();
  }
  function clearFloor(){
    effects=[];missiles=[];scheduled=[];orbs=[];decoy=null;aiming=null;closePicker();
  }
  function tick(dt){
    const p=api.player();if(!p||p.finished||api.paused?.())return;
    if(iron&&now()>=iron.end){p.armor-=iron.bonus;iron=null;api.refresh();}
    for(const event of [...scheduled]){
      if(event.at>now())continue;
      scheduled.splice(scheduled.indexOf(event),1);
      cone(lookup("double"),event.angle,25,.85);
      if(api.paused?.()){render();return;}
    }
    for(const effect of effects){
      if(effect.kind==="flask"&&effect.end<=now()&&!effect.landed){
        const duration=lookup("poison").durationPC*combatRules.pcMs;
        effect.landed=true;effects.push({x:effect.to.x,y:effect.to.y,r:28,color:effect.color,kind:"poison",start:effect.end,end:effect.end+duration,tick:effect.end+combatRules.pcMs});
      }
      if(effect.kind==="poison")while(effect.tick<=Math.min(now(),effect.end)){
        for(const enemy of alive())if(Math.hypot(enemy.x-effect.x,enemy.y-effect.y)<=effect.r&&api.line(effect,enemy,0))hurt(enemy,lookup("poison"));
        effect.tick+=combatRules.pcMs;
        if(api.paused?.()){render();return;}
      }
    }
    effects=effects.filter(effect=>effect.end>now());
    for(const missile of missiles){
      let remaining=Math.min(dt*220,missile.skill.range-missile.traveled);
      while(remaining>0&&!missile.done){
        const step=Math.min(remaining,3),x=missile.x+Math.cos(missile.angle)*step,y=missile.y+Math.sin(missile.angle)*step;
        remaining-=step;missile.traveled+=step;
        if(!api.floorClear(x,y,1)){missile.done=true;break;}
        missile.x=x;missile.y=y;
        const enemy=alive().find(e=>Math.hypot(e.x-x,e.y-y)<=e.radius+2);
        if(enemy){
          hurt(enemy,missile.skill);missile.done=true;
          if(enemy.health){
            const distance=Math.hypot(enemy.x-p.x,enemy.y-p.y),stop=14;
            for(let d=3;d<distance-stop;d+=3){
              const nx=enemy.x+(p.x-enemy.x)*3/Math.hypot(p.x-enemy.x,p.y-enemy.y),ny=enemy.y+(p.y-enemy.y)*3/Math.hypot(p.x-enemy.x,p.y-enemy.y);
              if(!api.enemyCanStand(enemy,nx,ny))break;enemy.x=nx;enemy.y=ny;
            }
          }
        }
        if(missile.traveled>=missile.skill.range)missile.done=true;
      }
      if(api.paused?.()){
        missiles=missiles.filter(missile=>!missile.done);render();return;
      }
    }
    missiles=missiles.filter(missile=>!missile.done);
    orbs=orbs.filter(orb=>{
      if(api.paused?.())return true;
      if(orb.end<=now())return false;
      const a=now()/450+orb.phase,x=p.x+Math.cos(a)*19,y=p.y+Math.sin(a)*19;
      const enemy=alive().find(e=>Math.hypot(e.x-x,e.y-y)<=e.radius+4&&api.line(p,e,0));
      if(enemy){hurt(enemy,lookup("orbs"));flash(x,y,8,"#d09bff");return false;}return true;
    });
    if(api.paused?.()){render();return;}
    if(decoy&&(decoy.end<=now()||decoy.health<=0))decoy=null;
    if(decoy)api.updateDecoy(decoy,dt);
    for(const enemy of alive())if(enemy.prison?.until<=now())enemy.prison=null;
    render();
  }
  function ironTone(){
    return iron?Math.max(0,Math.min(1,(now()-iron.start)/100,(iron.end-now())/180)):0;
  }
  function circularPose(){
    const effect=effects.find(effect=>effect.kind==="circular"&&effect.start<=now()&&effect.end>now());
    if(!effect)return null;
    const phase=(now()-effect.start)/(effect.end-effect.start);
    const travel=Math.min(1,phase/.88),sweep=travel*travel*(3-2*travel);
    return {phase,sweep,angle:effect.angle-Math.PI/2+Math.PI*2*sweep};
  }
  function drawCircular(ctx,layer){
    const pose=circularPose(),p=api.player();
    if(!pose||!p)return;
    const fade=Math.max(0,Math.min(1,pose.phase/.08,(1-pose.phase)/.18));
    const tail=Math.min(2.1,pose.sweep*Math.PI*2)*Math.min(1,(1-pose.phase)/.18);
    const front=angle=>Math.sin(angle)>=0;
    const belongs=angle=>(layer==="front")===front(angle);
    const point=(angle,r)=>({x:p.x+Math.cos(angle)*r,y:p.y-9+Math.sin(angle)*r*.56});
    if(fade<=0)return;
    ctx.save();
    ctx.beginPath();ctx.rect(p.x-40,layer==="front"?p.y-9:p.y-49,80,40);ctx.clip();
    const tip=point(pose.angle,25),end=point(pose.angle-tail,25);
    const fill=ctx.createLinearGradient(end.x,end.y,tip.x,tip.y);
    fill.addColorStop(0,"#c8dad300");fill.addColorStop(.45,"#c8dad35c");
    fill.addColorStop(.8,"#e7efe5bf");fill.addColorStop(1,"#fff1ce22");
    const outer=[],inner=[];
    for(let index=0;index<=36;index++){
      const fraction=index/36,angle=pose.angle-tail*fraction;
      const width=Math.pow(Math.sin(Math.PI*fraction),.7);
      outer.push(point(angle,25+width));inner.push(point(angle,25-5*width));
    }
    ctx.globalAlpha=fade;ctx.fillStyle=fill;
    ctx.beginPath();ctx.moveTo(outer[0].x,outer[0].y);
    for(const vertex of outer.slice(1))ctx.lineTo(vertex.x,vertex.y);
    for(const vertex of inner.reverse())ctx.lineTo(vertex.x,vertex.y);
    ctx.closePath();ctx.fill();
    ctx.strokeStyle=fill;ctx.lineWidth=.7;
    ctx.beginPath();ctx.moveTo(outer[0].x,outer[0].y);
    for(const vertex of outer.slice(1))ctx.lineTo(vertex.x,vertex.y);
    ctx.stroke();ctx.restore();
    if(belongs(pose.angle)){
      const grip=point(pose.angle,5.5);
      ctx.save();
      ctx.globalAlpha=fade;
      ctx.translate(grip.x,grip.y);
      ctx.rotate(Math.atan2(Math.sin(pose.angle)*.56,Math.cos(pose.angle)));
      ctx.scale(1.65,1.3);
      api.drawWeapon(ctx,0,0,0);
      ctx.restore();
    }
  }
  function drawHealing(ctx,p,phase){
    const fade=Math.max(0,Math.sin(Math.PI*phase));
    const x=p.x,y=p.y-10;
    ctx.save();ctx.globalAlpha=fade;
    const glow=ctx.createRadialGradient(x,y,1,x,y,10);
    glow.addColorStop(0,"#b9f2ce38");glow.addColorStop(1,"#75d8a000");
    ctx.fillStyle=glow;ctx.fillRect(x-10,y-12,20,24);
    // Small rising motes follow the body; no enclosing circle or extra sprite.
    for(let i=0;i<7;i++){
      const t=(phase+i/7)%1,px=x+Math.sin(i*2.4)*6,py=p.y-3-t*20;
      ctx.globalAlpha=fade*Math.sin(Math.PI*t);ctx.fillStyle=i%2?"#b9f2ce":"#ecf9da";
      ctx.beginPath();ctx.moveTo(px,py-1);ctx.lineTo(px+.65,py);ctx.lineTo(px,py+1);ctx.lineTo(px-.65,py);ctx.closePath();ctx.fill();
    }
    ctx.restore();
  }
  function drawGround(ctx){
    if(!api.player())return;
    ctx.save();
    for(const effect of effects)if(effect.kind==="poison")drawPoisonPuddle(ctx,effect);
    ctx.restore();
  }
  function draw(ctx,point){
    const p=api.player();if(!p)return;
    ctx.save();ctx.lineWidth=1.2;
    for(const effect of effects){
      if(effect.kind==="circular"||effect.kind==="poison")continue;
      const phase=(now()-effect.start)/(effect.end-effect.start);
      if(effect.kind==="fire"){drawFire(ctx,effect,phase);continue;}
      if(effect.kind==="bolt"){drawLightning(ctx,effect,phase);continue;}
      if(effect.kind==="flask"){drawPoisonFlask(ctx,effect,phase);continue;}
      if(effect.kind==="heal"){drawHealing(ctx,p,phase);continue;}
      ctx.strokeStyle=effect.color;ctx.fillStyle=effect.color+"30";
      ctx.beginPath();
      if(effect.kind==="slash"){ctx.moveTo(effect.x,effect.y);ctx.arc(effect.x,effect.y,effect.r,effect.angle-effect.halfAngle,effect.angle+effect.halfAngle);ctx.closePath();}
      else ctx.arc(effect.x,effect.y,effect.r*(.5+phase*.5),0,Math.PI*2);
      ctx.fill();ctx.stroke();
    }
    for(const missile of missiles){
      const origin=bodyOrigin(),tip={x:missile.x,y:missile.y-bodyOffset};
      const dx=tip.x-origin.x,dy=tip.y-origin.y,length=Math.hypot(dx,dy),angle=Math.atan2(dy,dx);
      ctx.save();ctx.translate(origin.x,origin.y);ctx.rotate(angle);
      // Alternating iron links, rather than a single straight beam.
      for(let d=2,index=0;d<length-4;d+=3.1,index++){
        ctx.beginPath();ctx.ellipse(d,Math.sin(d*.12+now()/130)*.35,2,index%2?.55:1,0,0,Math.PI*2);
        ctx.lineWidth=.9;ctx.strokeStyle="#182126";ctx.stroke();
        ctx.lineWidth=.45;ctx.strokeStyle=index%2?"#a5b2ad":"#d2c19a";ctx.stroke();
      }
      ctx.translate(length,0);drawHook(ctx);ctx.restore();
    }
    for(const enemy of alive())if(enemy.prison)drawIcePrison(ctx,enemy);
    for(const orb of orbs){const a=now()/450+orb.phase;ctx.fillStyle="#d09bff";ctx.shadowColor="#b77dff";ctx.shadowBlur=5;ctx.beginPath();ctx.arc(p.x+Math.cos(a)*19,p.y-7+Math.sin(a)*19,3,0,Math.PI*2);ctx.fill();}ctx.shadowBlur=0;
    if(aiming){
      const validPoint=valid(aiming,point);
      ctx.lineWidth=.65;ctx.strokeStyle=validPoint?aiming.color+"c0":"#ed847ec0";ctx.fillStyle=validPoint?aiming.color+"20":"#ed847e20";
      ctx.beginPath();
      if(aiming.mode==="ground")ctx.arc(point.x,point.y,aiming.radius,0,Math.PI*2);
      else if(aiming.mode==="target"){const enemy=targetAt(point);ctx.arc(enemy?.x??point.x,enemy?.y??point.y,enemy?enemy.radius+5:7,0,Math.PI*2);}
      else{
        const origin=bodyOrigin(),a=directionAngle(point);
        if(aiming.id==="hook"){
          let length=0;
          for(let d=2;d<=aiming.range;d+=2){if(!api.floorClear(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d,1))break;length=d;}
          ctx.save();ctx.translate(origin.x,origin.y);ctx.rotate(a);
          ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(length,-2);ctx.lineTo(length,2);ctx.lineTo(0,2);ctx.closePath();ctx.fill();ctx.stroke();
          ctx.globalAlpha=.65;ctx.translate(length,0);drawHook(ctx);ctx.restore();
          ctx.beginPath();
        }else{
          const half=aiming.id==="double"?.85:Math.PI/6;
          ctx.moveTo(origin.x,origin.y);ctx.arc(origin.x,origin.y,aiming.range,a-half,a+half);ctx.closePath();
        }
      }
      ctx.fill();ctx.stroke();
    }
    ctx.restore();
  }
  function drawHook(ctx){
    ctx.lineJoin="round";ctx.fillStyle="#83918d";ctx.strokeStyle="#172327";ctx.lineWidth=.65;
    ctx.beginPath();ctx.moveTo(-5,-1);ctx.lineTo(0,-1);ctx.lineTo(1,-5);ctx.lineTo(5,-4);ctx.lineTo(6,-1);ctx.lineTo(3,-2);ctx.lineTo(3,2);ctx.lineTo(6,1);ctx.lineTo(5,4);ctx.lineTo(1,5);ctx.lineTo(0,1);ctx.lineTo(-5,1);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle="#e5d4a6";ctx.lineWidth=.45;ctx.beginPath();ctx.moveTo(-4,-.5);ctx.lineTo(1,-.5);ctx.lineTo(2,-4);ctx.lineTo(4,-3);ctx.stroke();
  }
  const clamp=(value,min=0,max=1)=>Math.max(min,Math.min(max,value));
  function drawPoisonFlask(ctx,effect,phase){
    const t=clamp(phase);
    const pose=at=>({x:effect.x+(effect.to.x-effect.x)*at,
      y:effect.y+(effect.to.y-effect.y)*at-bodyOffset*(1-at)-17*Math.sin(at*Math.PI)-3});
    const point=pose(t),groundY=effect.y+(effect.to.y-effect.y)*t;
    ctx.save();
    ctx.fillStyle="#071b1280";ctx.beginPath();ctx.ellipse(point.x,groundY,5,1.7,0,0,Math.PI*2);ctx.fill();
    for(let i=5;i>0;i--){
      const at=t-i*.026;if(at<0)continue;
      const tail=pose(at);
      ctx.fillStyle=`rgba(176,232,77,${.16*(1-i/6)})`;
      ctx.beginPath();ctx.arc(tail.x,tail.y,.55+(1-i/6)*.7,0,Math.PI*2);ctx.fill();
    }
    ctx.translate(point.x,point.y);ctx.rotate(-.35+t*Math.PI*1.7);
    ctx.beginPath();ctx.moveTo(-1.6,-4);ctx.lineTo(-1.6,-2.4);
    ctx.bezierCurveTo(-4.7,-1.7,-4.6,3.1,-2.3,4);ctx.quadraticCurveTo(0,4.9,2.3,4);
    ctx.bezierCurveTo(4.6,3.1,4.7,-1.7,1.6,-2.4);ctx.lineTo(1.6,-4);ctx.closePath();
    const glass=ctx.createLinearGradient(-4,-2,4,3);
    glass.addColorStop(0,"#c7e6bf9e");glass.addColorStop(.3,"#274936c9");glass.addColorStop(1,"#a3cfa666");
    ctx.fillStyle=glass;ctx.fill();ctx.strokeStyle="#d1e5bbb3";ctx.lineWidth=.55;ctx.stroke();
    ctx.save();ctx.clip();
    const liquid=ctx.createLinearGradient(0,0,0,4);
    liquid.addColorStop(0,"#cbec69");liquid.addColorStop(.35,"#79bc2a");liquid.addColorStop(1,"#294e1f");
    ctx.fillStyle=liquid;ctx.beginPath();ctx.moveTo(-5,.1);ctx.quadraticCurveTo(0,-1.3+Math.sin(t*11),5,.2);ctx.lineTo(5,6);ctx.lineTo(-5,6);ctx.closePath();ctx.fill();
    ctx.fillStyle="#e4ffb8b3";ctx.beginPath();ctx.arc(1.1,1.7,.55,0,Math.PI*2);ctx.fill();ctx.restore();
    ctx.strokeStyle="#efffd3cc";ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-2.5,-.7);ctx.quadraticCurveTo(-3,1.3,-1.6,2.8);ctx.stroke();
    ctx.fillStyle="#a87d43";ctx.fillRect(-1.7,-5.2,3.4,1.8);
    ctx.strokeStyle="#503b25";ctx.lineWidth=.4;ctx.strokeRect(-1.7,-5.2,3.4,1.8);
    ctx.strokeStyle="#d6bc79";ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-2,-3.4);ctx.lineTo(2,-3.4);ctx.stroke();
    ctx.restore();
  }
  function poisonOutline(ctx,radius,time){
    ctx.beginPath();
    for(let i=0;i<=72;i++){
      const angle=i*Math.PI/36;
      const edge=radius*(.94+.035*Math.sin(angle*3+.6)+.025*Math.sin(angle*7-time*.45));
      const x=Math.cos(angle)*edge,y=Math.sin(angle)*edge;
      if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.closePath();
  }
  function drawPoisonPuddle(ctx,effect){
    const age=Math.max(0,now()-effect.start),time=age/1000,fade=clamp((effect.end-now())/380);
    const radius=effect.r,spread=.28+.72*(1-Math.pow(1-clamp(age/180),3));
    ctx.save();ctx.translate(effect.x,effect.y);ctx.globalAlpha=fade;
    const glow=ctx.createRadialGradient(0,0,radius*.35,0,0,radius+3);
    glow.addColorStop(0,"#96d72c12");glow.addColorStop(.75,"#90da2e20");glow.addColorStop(1,"#90da2e00");
    ctx.fillStyle=glow;ctx.beginPath();ctx.arc(0,0,radius+3,0,Math.PI*2);ctx.fill();
    ctx.save();ctx.scale(spread,spread);
    poisonOutline(ctx,radius,time);
    const slime=ctx.createRadialGradient(-radius*.25,-radius*.3,1,0,0,radius);
    slime.addColorStop(0,"#92bd427d");slime.addColorStop(.42,"#507d266b");slime.addColorStop(.88,"#25451f99");slime.addColorStop(1,"#a3ce4d80");
    ctx.fillStyle=slime;ctx.strokeStyle="#142a1bd9";ctx.lineWidth=1.7;ctx.fill();ctx.stroke();
    ctx.strokeStyle="#b3d95d99";ctx.lineWidth=.6;ctx.stroke();
    ctx.save();ctx.clip();
    for(let i=0;i<7;i++){
      const angle=i*2.4,distance=radius*(.16+(i%3)*.19);
      const x=Math.cos(angle)*distance,y=Math.sin(angle)*distance;
      const swirl=ctx.createRadialGradient(x,y,0,x,y,3+i%3);
      swirl.addColorStop(0,i%2?"#b1cc494d":"#153b2259");swirl.addColorStop(1,i%2?"#b1cc4900":"#153b2200");ctx.fillStyle=swirl;
      ctx.beginPath();ctx.ellipse(x,y,3+i%3,1.7+i%2,angle+Math.sin(time*.8+i)*.25,0,Math.PI*2);ctx.fill();
    }
    ctx.strokeStyle="#e0f6986b";ctx.lineWidth=.6;
    for(let i=0;i<4;i++){
      const angle=i*1.57+.4;ctx.beginPath();ctx.arc(0,0,radius*(.8+i%2*.025),angle,angle+.2);ctx.stroke();
    }
    for(let i=0;i<9;i++){
      const angle=i*2.399,distance=radius*(.15+(i%4)*.18),cycle=(time*.68+i*.173)%1;
      const x=Math.cos(angle)*distance,y=Math.sin(angle)*distance,size=.6+cycle*(1.2+i%3*.45);
      ctx.globalAlpha=fade*(cycle>.78?(1-cycle)/.22:1);
      if(cycle<.78){
        const bubble=ctx.createRadialGradient(x-size*.3,y-size*.45,.1,x,y,size);
        bubble.addColorStop(0,"#e7ffa6b8");bubble.addColorStop(.5,"#89b93e99");bubble.addColorStop(1,"#284d25c4");
        ctx.fillStyle=bubble;ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fill();
        ctx.strokeStyle="#c5e97c99";ctx.lineWidth=.45;ctx.beginPath();ctx.arc(x,y,size*.75,Math.PI,Math.PI*1.55);ctx.stroke();
      }else{
        ctx.strokeStyle="#d3ec8c99";ctx.lineWidth=.45;ctx.beginPath();ctx.ellipse(x,y,size*1.3,size*.65,0,0,Math.PI*2);ctx.stroke();
      }
    }
    ctx.restore();ctx.restore();
    if(age<420){
      const flight=clamp(age/420);
      ctx.globalAlpha=fade*(1-flight)*.85;
      for(let i=0;i<9;i++){
        const angle=i*2.4,distance=radius*(.18+flight*(.55+(i%3)*.1));
        const x=Math.cos(angle)*distance,y=Math.sin(angle)*distance-Math.sin(flight*Math.PI)*(4+i%4);
        ctx.fillStyle=i%2?"#a8d74f":"#5c9c33";ctx.beginPath();ctx.ellipse(x,y,1.3-flight*.7,2.1-flight,angle,0,Math.PI*2);ctx.fill();
      }
    }
    ctx.globalAlpha=1;
    for(let i=0;i<5;i++){
      const cycle=(time*.46+i*.211)%1,angle=i*2.4,distance=radius*(.15+i%3*.19);
      const x=Math.cos(angle)*distance+Math.sin(cycle*5+i)*2,y=Math.sin(angle)*distance-cycle*18;
      const opacity=Math.sin(cycle*Math.PI)*.19*fade*clamp(age/200);
      ctx.strokeStyle=`rgba(183,219,105,${opacity})`;ctx.lineWidth=1.2+cycle*.8;ctx.lineCap="round";
      ctx.beginPath();ctx.moveTo(x,y+4);ctx.bezierCurveTo(x-3,y+1,x+3,y-3,x+1,y-6);ctx.stroke();
    }
    ctx.restore();
  }
  function drawFire(ctx,effect,phase){
    const progress=clamp(phase),fade=clamp(Math.min(progress/.12,(1-progress)/.25));
    const length=effect.r*(.84+.16*progress),half=effect.halfAngle;
    // Keep the effect's world-space origin explicit for renderers and previews.
    ctx.beginPath();ctx.moveTo(effect.x,effect.y);
    ctx.save();ctx.translate(effect.x,effect.y);ctx.rotate(effect.angle);ctx.globalCompositeOperation="lighter";
    ctx.globalAlpha=.16*fade;ctx.fillStyle="#ff5b1f";ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,length,-half,half);ctx.closePath();ctx.fill();
    ctx.globalAlpha=.58*fade;ctx.strokeStyle="#ff9b35";ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,0,length*.8,-half*.86,half*.86);ctx.stroke();
    for(let i=0;i<9;i++){
      const t=(i+.5)/9,center=(t-.5)*length*.28,base=length*(.04+t*.48),tip=base+length*(.16+.1*Math.sin(i*2.7+progress*5));
      const width=length*(.055+.025*Math.sin(i*1.9+1)),lean=Math.sin(i*4.1+progress*4)*length*.035;
      ctx.globalAlpha=(.52+.22*(i%3===0))*fade;ctx.fillStyle=i%3===0?"#ffe9a2":i%3===1?"#ff9b26":"#ff4a16";
      ctx.beginPath();ctx.moveTo(base,center-width);ctx.bezierCurveTo(base+length*.08,center-width*1.8,tip-length*.09+lean,center-width*.35,tip+lean,center);ctx.bezierCurveTo(tip-length*.09+lean,center+width*.35,base+length*.08,center+width*1.8,base,center+width);ctx.closePath();ctx.fill();
    }
    for(let i=0;i<10;i++){
      const t=((i*37)%101)/100,spread=(Math.sin(i*5.13+progress*8)*.5+.5)*length*.22;
      const distance=length*(.23+t*.72),size=.7+((i*17)%7)/7;
      ctx.globalAlpha=.22*fade*(1-t*.55);ctx.fillStyle=i%2?"#ffd66b":"#fff1bd";ctx.beginPath();ctx.arc(distance,spread,size,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
  function lightningPath(ctx,sx,sy,ex,ey,phase,offset=0){
    const dx=ex-sx,dy=ey-sy,length=Math.hypot(dx,dy)||1,nx=-dy/length,ny=dx/length;
    ctx.beginPath();ctx.moveTo(sx,sy);
    for(let i=1;i<7;i++){
      const t=i/7,jitter=Math.sin(i*9.17+phase*12+offset)*Math.min(5,length*.07);
      ctx.lineTo(sx+dx*t+nx*jitter,sy+dy*t+ny*jitter);
    }
    ctx.lineTo(ex,ey);ctx.stroke();
  }
  function drawLightning(ctx,effect,phase){
    const progress=clamp(phase),visible=clamp(progress/.24),sx=effect.x,sy=effect.y-7,ex=effect.to.x,ey=effect.to.y-7;
    const tx=sx+(ex-sx)*visible,ty=sy+(ey-sy)*visible;
    ctx.save();ctx.globalCompositeOperation="lighter";
    ctx.globalAlpha=.2;ctx.strokeStyle="#398dff";ctx.lineWidth=5;lightningPath(ctx,sx,sy,tx,ty,progress,0);
    ctx.globalAlpha=.95;ctx.strokeStyle="#9ed5ff";ctx.lineWidth=1.5;lightningPath(ctx,sx,sy,tx,ty,progress,1);
    ctx.globalAlpha=.9;ctx.strokeStyle="#ffffff";ctx.lineWidth=.55;lightningPath(ctx,sx,sy,tx,ty,progress,2);
    if(visible>.35){
      const dx=tx-sx,dy=ty-sy,length=Math.hypot(dx,dy)||1,nx=-dy/length,ny=dx/length;
      for(let branch=0;branch<3;branch++){
        const start=.48+branch*.16,bx=sx+dx*start,by=sy+dy*start;
        const endX=bx+nx*(branch%2?10:-10)+dx*.18,endY=by+ny*(branch%2?10:-10)+dy*.18;
        ctx.globalAlpha=.7*(1-progress);ctx.strokeStyle=branch%2?"#73b9ff":"#c9edff";ctx.lineWidth=.8;lightningPath(ctx,bx,by,endX,endY,progress,branch+4);
      }
    }
    ctx.globalAlpha=.8*(1-progress);ctx.fillStyle="#d9f4ff";ctx.beginPath();ctx.arc(tx,ty,2.5+2*(1-progress),0,Math.PI*2);ctx.fill();ctx.restore();
  }
  function crystal(ctx,x,y,length,width,angle,alpha){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.globalAlpha=alpha;
    ctx.beginPath();ctx.moveTo(0,-length);ctx.lineTo(width*.58,-length*.32);ctx.lineTo(width,0);ctx.lineTo(width*.35,length*.72);ctx.lineTo(0,length);ctx.lineTo(-width*.35,length*.72);ctx.lineTo(-width,0);ctx.lineTo(-width*.58,-length*.32);ctx.closePath();
    const fill=ctx.createLinearGradient(-width,-length,width,length);fill.addColorStop(0,"#e6fbff");fill.addColorStop(.28,"#77d8ff");fill.addColorStop(.62,"#2687c8");fill.addColorStop(1,"#123f83");
    ctx.fillStyle=fill;ctx.strokeStyle="#b8f1ff";ctx.lineWidth=.7;ctx.fill();ctx.stroke();
    ctx.globalAlpha=alpha*.7;ctx.strokeStyle="#e8ffff";ctx.lineWidth=.45;ctx.beginPath();ctx.moveTo(0,-length);ctx.lineTo(0,length*.76);ctx.moveTo(0,-length);ctx.lineTo(width*.58,-length*.32);ctx.moveTo(0,-length);ctx.lineTo(-width*.58,-length*.32);ctx.stroke();ctx.restore();
  }
  function drawIcePrison(ctx,enemy){
    const prison=enemy.prison;if(!prison)return;
    const elapsed=Math.max(0,now()-prison.start),phase=clamp(elapsed/320),remaining=clamp((prison.until-now())/500),fade=Math.min(1,phase,remaining);
    const cx=enemy.x,cy=enemy.y-12;
    ctx.save();ctx.globalCompositeOperation="lighter";ctx.globalAlpha=.15*fade;ctx.fillStyle="#65dfff";ctx.beginPath();ctx.arc(cx,cy,17+Math.sin(now()/90)*2,0,Math.PI*2);ctx.fill();
    for(let i=0;i<7;i++){
      const angle=i*Math.PI*2/7-.5,dist=9+((i*3)%4),len=13+((i*5)%8);crystal(ctx,cx+Math.cos(angle)*dist,cy+Math.sin(angle)*dist*.62,len,3.5+((i*7)%4),angle+Math.PI/2,.74*fade);
    }
    ctx.globalAlpha=.65*fade;ctx.strokeStyle="#d9f8ff";ctx.lineWidth=.8;ctx.beginPath();ctx.arc(cx,cy,12,0,Math.PI*2);ctx.stroke();ctx.restore();
  }
  function getDecoy(){return decoy&&decoy.health>0&&decoy.end>now()?decoy:null;}
  return {activate,assign,reset,cancel,clearFloor,tick,drawGround,draw,breakIce,targetAt,ironTone,circularPose,drawCircular,getDecoy,syncEquipment,
    confirm(point){return aiming?cast(aiming,point):false;},
    isAiming:()=>!!aiming,isPicking:()=>!picker.hidden,
    frozen:enemy=>!!enemy.prison&&enemy.prison.until>now(),
    lure(enemy){const illusion=getDecoy();return illusion&&Math.hypot(enemy.x-illusion.x,enemy.y-illusion.y)<=90&&api.line(enemy,illusion,0)?illusion:null;},
    hitDecoy(){if(getDecoy()&&--decoy.health===0)decoy=null;},
    commandDecoy(point){return !!(usable()&&!aiming&&picker.hidden&&getDecoy()&&api.commandDecoy(decoy,point));},
    refresh:render,
    inspect:()=>({slots:[...slots],fixedSlots:[...fixedSlots],equipmentSkills:[...equipmentSkills],aiming:aiming?.id,editing,iron,orbs:orbs.length,decoy,effects,missiles,cooldowns,scheduled})};
}
