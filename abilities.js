"use strict";

// Presentation only: one unit is one cell of the 56×56 map (16 world coordinates).
// Combat keeps its existing coordinates; do not round displayed distances.
const mapDistanceUnitSize = 16;
const formatMapDistance = distance => String(distance / mapDistanceUnitSize).replace(".", ",");

const doubleCutDelayMs = 170;
const overchargeRetryMs = 250;
// Only archived ranking entries use the old threshold and linear scale.
const hasMastery = actor => actor?.legacySkillRules ? actor.power >= 50 : actor?.specialization === specializationByAttribute.power;
function skillPower(actor) {
  const power = Math.max(0, actor?.power || 0);
  return actor?.legacySkillRules ? power : power + Math.max(0, power - 10);
}
function controlBonus(actor) {
  if (actor?.legacySkillRules) return 0;
  return Math.min(2, Math.floor(Math.max(0, (actor?.power || 0) - 10) / 30));
}
const doubleAttackCuts = actor => hasMastery(actor) ? 3 : 2;
const icePrisonEvolved = actor => hasMastery(actor);
const hookEvolved = actor => hasMastery(actor);
const decoyHitCount = actor => (hasMastery(actor) ? 4 : 2) + controlBonus(actor);
const healingEvolved = actor => hasMastery(actor);
// Independent of racial/cap/combat factors. A pulse uses only the part of its
// elapsed interval inside the buff, including the last pulse ending at expiry.
function healingRegenerationMultiplier(actor, time, elapsedMs = 0) {
  if (!actor || actor.race === "ghost") return 1;
  const from = actor.healingRegenerationFrom, until = actor.healingRegenerationUntil;
  if (!Number.isFinite(from) || !Number.isFinite(until)) return 1;
  if (!(elapsedMs > 0)) return from <= time && time < until ? 1.5 : 1;
  // A recast just after expiry may share a 500 ms pulse with the previous window.
  const covered = (start, end) => Math.max(0, Math.min(time, end) - Math.max(time - elapsedMs, start));
  const prior = actor.previousHealingWindow;
  const overlap = covered(from, until) + (prior ? covered(prior.from, prior.until) : 0);
  return 1 + .5 * Math.min(1, overlap / elapsedMs);
}
// A control window remains on the actor after expiry so delayed pulses can
// still reject damage that belonged to the interval in which it was an ally.
function isControlledAlly(actor, time) {
  return !!actor && actor.health > 0 && actor.controlledFrom <= time && actor.controlledUntil > time;
}
const isHostileTarget = (actor, time) => !!actor && actor.health > 0 && !isControlledAlly(actor, time);
const newSkillVariants = Object.freeze({
  snowball: [{maxFactor:3},{maxFactor:4}],
  aura: [{factor:.2,radius:22},{factor:.25,radius:30}],
  weakness: [{reduction:.25},{reduction:.4}],
  rage: [{factor:.25},{factor:.5}],
  mind: [{duration:4000},{duration:6000}]
});
function newSkillValues(id, actor) {
  const evolved = hasMastery(actor);
  const values = {...newSkillVariants[id][evolved ? 1 : 0], evolved};
  if (id === "mind") values.duration += controlBonus(actor) * 1000;
  return values;
}
function ironSkinValues(actor) {
  const evolved = hasMastery(actor);
  return { evolved, reduction: skillPower(actor) * (evolved ? .4 : .25), duration: evolved ? 6000 : 4000 };
}
function circularAttackValues(actor, skill) {
  const evolved = hasMastery(actor);
  return { evolved, radius: skill.range * (evolved ? 1.5 : 1), factor: evolved ? 1.8 : skill.factor };
}
function fireBreathValues(actor, skill) {
  const evolved = hasMastery(actor);
  return { evolved, range: skill.range * (evolved ? 1.3 : 1), factor: evolved ? 1.8 : skill.factor };
}
function chainLightningValues(actor, skill) {
  const evolved = hasMastery(actor);
  return { evolved, factors: Array.from({length:4}, (_,i) => skill.factor + (evolved ? .5 : 0) - i * .5) };
}
function poisonFlaskValues(actor, skill) {
  const evolved = hasMastery(actor);
  return { evolved, durationPC: evolved ? 12 : skill.durationPC };
}
const combatRules = Object.freeze({ pcMs: 500, armorScale: 30, minimumDamage: 1 });
const damageColors = Object.freeze({ physical: "#ffe0a4", fire: "#ee5a45",
  lightning: "#e8bf42", poison: "#96d852", ice: "#8cdefb" });

// Re-evaluate at each hit: healing and changes to maximum Life alter the
// missing-Life proportion. Keep this before mitigation and its minimum damage.
function outgoingDamageMultiplier(actor, time = 0) {
  const weakness = actor?.weakness?.end > time && !isControlledAlly(actor,time) ? 1-actor.weakness.reduction : 1;
  if (actor?.characterClass !== "berserker") return weakness;
  const resource = livingResource(actor), maximum = actor[resource === "energy" ? "maxEnergy" : "maxHealth"];
  return weakness * (Number.isFinite(maximum) && maximum > 0 && Number.isFinite(actor[resource]) ? 1 + Math.min(.5, Math.max(0, 1 - actor[resource] / maximum)) : 1);
}

// Ability healing is independent of outgoing damage and natural regeneration.
function abilityHealingPower(actor, raw) {
  return Number.isFinite(raw) ? Math.max(0, raw) * (actor?.characterClass === "healer" ? 2 : 1) : 0;
}

function receiveAbilityHealing(actor, raw) {
  return recoverResource(actor, "health", abilityHealingPower(actor, raw));
}

function physicalDamageAfterArmor(raw, armor = 0) {
  return Math.max(combatRules.minimumDamage,
    Math.max(0, raw) * combatRules.armorScale / (combatRules.armorScale + Math.min(90, Math.max(0, armor))));
}

function elementalDamageAfterResistance(raw, resistance = 0) {
  // Negative percentage points are elemental weakness: -10 takes 110% damage.
  // Keep the upper cap and minimum damage shared by existing elemental hits.
  return Math.max(combatRules.minimumDamage,
    Math.max(0, raw) * (1 - Math.min(75, resistance) / 100));
}

const abilityCatalog = [
  {id:"double",name:"Golpe Duplo",mode:"direction",cost:12,cooldown:3,range:25,stat:"power",physical:true,factor:1,color:"#ffe2a0",description:"Dois cortes à frente, cada um com 100% da potência."},
  {id:"hook",name:"Gancho de Guerra",mode:"direction",cost:15,cooldown:5,range:100,stat:"power",physical:true,factor:1,color:"#dfbb88",description:"Projétil atinge o primeiro inimigo e o puxa. Dano igual à potência."},
  {id:"circle",name:"Ataque Circular",mode:"instant",cost:18,cooldown:4,range:30,stat:"power",physical:true,factor:1.5,color:"#ffdd89",description:"Atinge todos ao redor com 150% da potência."},
  {id:"iron",name:"Pele de Ferro",mode:"instant",cost:15,cooldown:8,range:0,color:"#bdccd0",description:"Reduz cada dano físico em 25% da potência por 4s, após a Armadura. Não acumula."},
  {id:"fire",name:"Sopro de Fogo",mode:"direction",cost:18,cooldown:4,range:65,stat:"power",factor:1.5,element:"fireResistance",color:"#ff8a32",description:"Cone de fogo causa 150% da potência em cada inimigo."},
  {id:"poison",name:"Frasco Venenoso",mode:"ground",cost:22,cooldown:6,range:null,radius:28,stat:"power",factor:.3,durationPC:8,element:"poisonResistance",color:"#96d852",description:"Sem limite de distância, exige visão direta. Poça de 8 pulsos (4 s), causando 30% da potência por pulso (0,5 s) dentro dela. Mínimo de 1 por pulso após a resistência."},
  {id:"ice",name:"Prisão de Gelo",mode:"target",cost:20,cooldown:7,range:100,stat:"power",factor:1,element:"iceResistance",color:"#8cdefb",description:"Prende um alvo por 3s. Próximo dano quebra o gelo e acrescenta dano igual à potência."},
  {id:"chain",name:"Corrente Elétrica",mode:"target",cost:20,cooldown:5,range:110,stat:"power",factor:2,element:"lightningResistance",color:"#8dbeff",description:`200%, 150%, 100% e 50% da potência em até 4 alvos, com saltos de até ${formatMapDistance(50)} unidades.`},
  {id:"snowball",name:"Bola de Neve",mode:"direction",cost:20,cooldown:6,range:120,stat:"power",factor:1,element:"iceResistance",color:"#b9e9fa",description:`Projétil de gelo cresce nas primeiras ${formatMapDistance(80)} unidades: de 100% até 300% da potência. Velocidade ${formatMapDistance(80)} unidades/s, alcance ${formatMapDistance(120)} unidades.`},
  {id:"aura",name:"Aura de Fogo",mode:"instant",cost:25,cooldown:12,range:0,stat:"power",factor:.2,element:"fireResistance",color:"#ff9b43",description:`Aura móvel de raio ${formatMapDistance(22)} unidade por 4s. Causa 20% da potência de fogo a cada 0,5s, em oito pulsos.`},
  {id:"weakness",name:"Veneno de Fraqueza",mode:"target",cost:20,cooldown:10,range:100,stat:"power",factor:1,element:"poisonResistance",color:"#b2ce73",description:"Causa 100% da potência de veneno uma vez. Reduz o dano causado pelo inimigo em 25% por 4s."},
  {id:"rage",name:"Raiva",mode:"instant",cost:15,cooldown:12,range:0,color:"#e68169",description:"Força adicional igual a 25% da potência por 4s. Autoveneno causa 2% do recurso vital máximo a cada 0,5s; pode matar."},
  {id:"mind",name:"Controle Mental",mode:"target",cost:30,cooldown:16,range:100,color:"#80d8c0",description:"Transforma um inimigo em aliado por 4s. Um controlado por vez; chefes imunes. Aliados não são alvos nem recebem fogo amigo."},
  {id:"decoy",name:"Isca Ilusória",mode:"ground",cost:16,cooldown:7,range:null,radius:9,color:"#78eadb",description:`Cópia do jogador com 50% de transparência por até 6s. Desaparece no segundo golpe. Clique direito move a isca. Atrai inimigos em até ${formatMapDistance(90)} unidades, sem causar dano.`},
  {id:"heal",name:"Cura",mode:"instant",cost:20,cooldown:6,range:0,stat:"power",factor:1,healing:true,color:"#8fe3b0",description:"Recupera imediatamente Vida igual à potência, sem ultrapassar o máximo. Curandeiro recebe o dobro da cura de habilidades."}
];

const abilityTooltipSummaries={
    double:"Desfere dois cortes rápidos à frente.",hook:"Puxa o primeiro inimigo atingido.",
    heal:"Recupera sua Vida imediatamente.",
    circle:"Golpeia todos os inimigos ao redor.",iron:"Reduz o dano físico recebido por 4 s.",
    fire:"Queima os inimigos em um cone à frente.",poison:"Cria uma poça venenosa por 8 pulsos (4 s).",
    ice:"Congela um alvo por até 3 s. O próximo golpe quebra o gelo.",
    chain:"Descarga que salta entre até 4 inimigos.",
    orbs:"Invoca 3 orbes que atacam inimigos próximos por até 10 s.",
    snowball:"Lança uma bola de neve que cresce e acumula dano de gelo.",
    aura:"Chamas acompanham você e queimam os inimigos próximos.",
    weakness:"Causa um impacto de veneno e enfraquece um inimigo por 4 s.",
    rage:"Ganha Força por 4 s e sofre autoveneno contínuo, que pode matar.",
    mind:"Um inimigo vira aliado, segue você e combate outros inimigos.",
    decoy:"Distrai inimigos por até 6 s e resiste a 2 golpes."
  };

// One read-only presentation model for live skills and saved ranking builds.
// Callers supply the actor/items explicitly; no state, clocks or resources mutate.
function describeAbilityTooltip(skill,p,{items=[],time=0,key=""}={}) {
  const view={};
  const summaries=abilityTooltipSummaries;

    const elements={fireResistance:"Fogo",poisonResistance:"Veneno",iceResistance:"Gelo",lightningResistance:"Elétrico"};
    view.icon=`assets/abilities/${skill.id}.webp`;
    view.type=elements[skill.element]||(skill.physical?"Físico":skill.stat?"Mágico":"Suporte");
    view.name=skill.name;view.description=summaries[skill.id];
    const cuts=skill.id==="double"?doubleAttackCuts(p):0;
    const circle=skill.id==="circle"?circularAttackValues(p,skill):null;
    const fire=skill.id==="fire"?fireBreathValues(p,skill):null;
    const chain=skill.id==="chain"?chainLightningValues(p,skill):null;
    const poison=skill.id==="poison"?poisonFlaskValues(p,skill):null;
    const ice=skill.id==="ice"&&icePrisonEvolved(p);
    const hook=skill.id==="hook"&&hookEvolved(p);
    const skin=skill.id==="iron"?ironSkinValues(p):null;
    const illusionHits=skill.id==="decoy"?decoyHitCount(p):0;
    const variant=newSkillVariants[skill.id]?newSkillValues(skill.id,p):null;
    const newEvolution={snowball:"Acumula mais dano ao crescer.",aura:"Chamas mais amplas e intensas.",weakness:"Reduz ainda mais o dano do inimigo.",rage:"Concede mais Força.",mind:"Controle mais duradouro."};
    const evolution=variant?.evolved?newEvolution[skill.id]:cuts===3?"Um golpe adicional.":circle?.evolved?"Corte ampliado e mais poderoso.":fire?.evolved?"Chamas mais longas e poderosas.":chain?.evolved?"Descargas mais poderosas.":poison?.evolved?"Poça duradoura e veneno persistente.":ice?"Gelo denso: golpes reduzem sua duração.":hook?"Atordoa por 1s após puxar.":skin?.evolved?"Proteção mais forte e duradoura.":illusionHits&&hasMastery(p)?"Resiste a "+illusionHits+" golpes.":"";

    view.evolution=skill.healing&&healingEvolved(p)?"Regeneração natural de Vida +50% por 5 s. Reutilizar renova, sem acumular.":evolution;
    view.cost=String(Math.floor(abilityEnergyCost(p,skill.cost)));view.cooldown=`${Math.floor(abilityCooldown(p,skill,items))} s`;
    view.key=key||"";
    const damageFor=factor=>Math.floor(Math.max(combatRules.minimumDamage,skillPower(p)*factor*abilityPotency(p,skill,items)*outgoingDamageMultiplier(p,time)));
    const damage=damageFor(circle?.factor??fire?.factor??skill.factor??0);
    const labels={double:`Dano · ${cuts} cortes`,poison:"Dano por pulso",ice:"Dano ao quebrar gelo",chain:"Dano por salto",orbs:"Dano por orbe"};
    view["power-label"]=labels[skill.id]||"Dano";
    view.power=chain?chain.factors.map(damageFor).join(" → "):skill.id==="double"?`${damage} × ${cuts}`:String(damage);
    view.note="Dano base, antes da defesa do alvo.";
    if(poison){
      view.description=`Cria uma poça venenosa por ${poison.durationPC} pulsos (${poison.durationPC/2} s).`;
      view.note=`1 pulso = 0,5 s. Até ${poison.durationPC} pulsos; mínimo de 1 após a resistência.`;
    }
    if(skill.id==="ice"){
      view.description=ice?"Congela um alvo por até 3 s.":summaries.ice;
      view.note="Estilhaça ao terminar. Reaplicar quebra a prisão anterior.";
    }
    if(skill.healing){
      view.type="Recuperação";view["power-label"]="Cura";
      view.power=String(p.race==="ghost"?0:Math.floor(abilityHealingPower(p,skillPower(p)*skill.factor*abilityPotency(p,skill,items))));
      view.note=p.race==="ghost"?"Fantasma não recupera Vida nem Energia com Cura.":"Limitada à Vida máxima. Curandeiro recebe o dobro.";
    }else if(skill.id==="iron"){
      view.type="Proteção";view["power-label"]="Redução física";
      view.description=`Reduz o dano físico recebido por ${skin.duration/1000} s.`;
      view.power=String(Math.floor(skin.reduction));view.note="Após a Armadura. Não acumula.";
    }else if(skill.id==="decoy"){
      view.description=`Distrai inimigos por até 6 s e resiste a ${illusionHits} golpes.`;
      view["power-label"]="Resistência da isca";view.power=`${illusionHits} golpes`;view.note="Não causa dano.";
    }else if(variant){
      if(skill.id==="snowball"){
        view["power-label"]="Dano de gelo";view.power=`${damageFor(1)} → ${damageFor(variant.maxFactor)}`;
        view.note=`Cresce até ${formatMapDistance(80)} unidades. Alcance ${formatMapDistance(skill.range)} unidades; atinge o primeiro inimigo.`;
      }else if(skill.id==="aura"){
        view["power-label"]="Dano por pulso";view.power=String(damageFor(variant.factor));
        view.note=`8 pulsos em 4 s. Raio ${formatMapDistance(variant.radius)} unidade. Não acumula.`;
      }else if(skill.id==="weakness"){
        view["power-label"]="Dano único";view.note=`Reduz o dano do inimigo em ${Math.round(variant.reduction*100)}% por 4 s.`;
      }else if(skill.id==="rage"){
        view.type="Fortalecimento";
        view["power-label"]="Força extra";view.power=`+${Math.floor(skillPower(p)*variant.factor*abilityPotency(p,skill,items))}`;
        view.note="Autoveneno: 2% do máximo vital por pulso. Pode matar.";
      }else if(skill.id==="mind"){
        view.type="Controle";
        view["power-label"]="Duração";view.power=`${variant.duration/1000} s`;
        view.note="Um aliado por vez. Chefes imunes; sem fogo amigo.";
      }
    }
    view.color=skill.color;
  return view;
}

function createAbilitySystem(api) {
  const summaries=abilityTooltipSummaries;
  const tr=liveAbilityText;
  const bar=document.getElementById("ability-slots"), picker=document.getElementById("ability-picker");
  const choices=document.getElementById("ability-choices");
  const tooltip=document.getElementById("ability-tooltip");
  const tip=Object.fromEntries(["icon","type","name","key","description","evolution","cost","cooldown","power-label","power","note"]
    .map(name=>[name,document.getElementById(`ability-tooltip-${name}`)]));
  let tooltipSource=null,tooltipSignature="";
  let slots=[], aiming=null, editing=null, cooldowns=new Map(), effects=[], missiles=[], scheduled=[];
  const casts = new Map();
  let fixedSlots = [];
  let equipmentSkills = [];
  let iron=null, orbs=[], decoy=null;
  let aura=null, rage=null, mind=null;
  const poisonTargets=new Map();
  const hookPulls=new Map(),hookStuns=new Map();
  const buttons=[];
  const choiceButtons=[];
  const now=()=>api.time();
  const slotCount=()=>api.player()?.characterClass==="scholar"?6:5;
  const potency=skill=>abilityPotency(api.player(),skill,api.equippedItems?.()||[]);
  const cooldown=skill=>abilityCooldown(api.player(),skill,api.equippedItems?.()||[]);
  // A cast owns its original duration even if Will, equipment or specialization changes.
  function castStatus(skill) {
    const player=api.player(), time=now(), last=casts.get(skill.id);
    const remaining=Math.max(0,(cooldowns.get(skill.id)||0)-time);
    const charging=remaining>0 && !!last && player?.specialization===specializationByAttribute.willpower;
    const cost=abilityEnergyCost(player, charging ? skill.cost*(1+1.5*Math.min(1,remaining/last.duration)) : skill.cost);
    const lock=Math.max(0,(last?.retryAt ?? 0)-time);
    const blocked=lock>0 || (remaining>0 && !charging);
    const enough=canSpendEnergy(player,cost);
    return {cost,remaining:Math.max(lock,remaining),blocked,enough,available:!blocked && enough};
  }
  // Project effects from the body while retaining foot coordinates for collision.
  const bodyOffset=10;
  const bodyOrigin=()=>({x:api.player().x,y:api.player().y-bodyOffset});
  function directionAngle(point){const origin=bodyOrigin();return Math.atan2(point.y-origin.y,point.x-origin.x);}
  let lastNotice=null;
  const say=(key,params={})=>{
    const text=tr.text(key,params);
    lastNotice={key,params,text};api.notice?.(text);
  };
  const lookup=id=>abilityCatalog.find(skill=>skill.id===id);
  const isFixed = index => index >= 0 && index < fixedSlots.length;
  const living=()=>api.enemies().filter(enemy=>enemy.health>0);
  const alive=()=>living().filter(enemy=>isHostileTarget(enemy,now()));
  const snapshot=skill=>({power:skillPower(api.player())*potency(skill),...newSkillValues(skill.id,api.player())});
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
    const cost=Math.floor(castStatus(skill).cost);
    const signature=[tr.locale(),skill.id,cost,p.specialization,p.race,p.strength,p.power,p.willpower,p.characterClass,p.health,p.maxHealth,p.energy,p.maxEnergy,api.equippedItems?.().map(i=>i.grantedAbility).join(","),tooltipSource.key].join("|");
    if(signature===tooltipSignature)return;
    tooltipSignature=signature;
    const view=tr.model(skill,describeAbilityTooltip(skill,p,{items:api.equippedItems?.()||[],time:now(),key:tooltipSource.key}));
    view.cost=String(cost);
    tooltip.dataset.ability=skill.id;
    tip.icon.src=view.icon;
    for(const name of ["type","name","key","description","evolution","cost","cooldown","power-label","power","note"])tip[name].textContent=view[name];
    tip.evolution.hidden=!view.evolution;tip.key.hidden=!view.key;
    tooltip.style.setProperty("--ability-color",view.color);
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
    const available=api.player()?.skillTestMode?abilityCatalog.map(skill=>skill.id):[...new Set(api.equipmentAbilities().filter(id=>lookup(id)))];
    const changed=available.join("|")!==equipmentSkills.join("|");
    equipmentSkills=available;
    if(aiming&&!fixedSlots.includes(aiming.id)&&!available.includes(aiming.id))aiming=null;
    if(changed)closePicker();
    for(let i=fixedSlots.length;i<slotCount();i++)if(!available.includes(slots[i]))slots[i]=null;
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
    bar.style.gridTemplateColumns=`repeat(${slotCount()}, var(--ability-size))`;
    bar.setAttribute("aria-label",tr.text("bar",{count:slotCount()}));
    buttons.forEach((button,index)=>{
      button.hidden=index>=slotCount();
      const skill=lookup(slots[index]),status=skill && castStatus(skill);
      const remaining=status?.remaining || 0;
      const fixed = isFixed(index);
      button.style.setProperty("--skill-image",skill?`url("assets/abilities/${skill.id}.webp")`:"none");
      button.dataset.aiming=String(!!aiming&&aiming.id===skill?.id);
      button.dataset.cooling=String(remaining>0);
      button.dataset.energyInsufficient=String(!!skill&&!status.enough);
      button.dataset.fixed = String(fixed);
      button.setAttribute("aria-haspopup", String(!fixed));
      if (fixed) button.removeAttribute("aria-controls");
      else button.setAttribute("aria-controls", "ability-picker");
      const instruction = tr.text(fixed ? "fixedInstruction" : skill ? "swap" : equipmentSkills.length ? "chooseEmpty" : "equip",{key:index+1});
      button.setAttribute("aria-label",tr.text("slot",{key:index+1,name:skill?tr.name(skill):tr.text("choose"),instruction}));
      button.removeAttribute("title");
      button.children[1].textContent=remaining>0?Math.ceil(remaining/1000):"";
    });
    refreshTooltip();
  }
  function assign(index,id){
    if(!lookup(id)||index<0||index>=slotCount())return;
    if (isFixed(index)) {
      say("fixed",{skillId:slots[index]});
      return;
    }
    if(!equipmentSkills.includes(id)){say("notEquipped");return;}
    slots[index]=id;aiming=null;closePicker();render();
    say("assigned",{key:index+1,skillId:id});
  }
  function chooseSlot(i) {
    hideTooltip();
    if (!usable() || i >= slotCount() || isFixed(i)) return;
    if (!equipmentSkills.length) { say("equipSlot"); return; }
    if (editing === i && !picker.hidden) { closePicker(); return; }
    aiming = null;
    editing = i;
    picker.hidden = false;
    buttons.forEach((button,index)=>button.setAttribute("aria-expanded",String(index===i)));
    document.getElementById("ability-picker-title").textContent = tr.text("picker",{key:i+1});
    render();
  }
  for(let i=0;i<6;i++){
    const button=document.createElement("button"),key=document.createElement("b"),timer=document.createElement("small");
    button.type="button";button.className="ability-slot";key.textContent=i+1;
    button.setAttribute("aria-haspopup","true");button.setAttribute("aria-controls","ability-picker");
    button.append(key,timer);bar.append(button);buttons.push(button);
    bindTooltip(button,()=>lookup(slots[i]),String(i+1));
    button.addEventListener("click",event=>{
      if (event.button != null && event.button !== 0) return;
      hideTooltip();
      if (slots[i]) activate(i);
      else chooseSlot(i);
    });
    button.addEventListener("pointerdown",event=>{
      if (event.button !== 2) return;
      event.preventDefault();
      chooseSlot(i);
    });
  }
  for(const skill of abilityCatalog){
    const choice=document.createElement("button"),icon=document.createElement("img"),text=document.createElement("span"),name=document.createElement("strong"),description=document.createElement("small");
    choice.type="button";choice.className="ability-choice";choice.dataset.ability=skill.id;
    icon.src=`assets/abilities/${skill.id}.webp`;icon.alt="";name.textContent=tr.name(skill);
    description.textContent=tr.body(summaries[skill.id]);
    text.append(name,description);choice.append(icon,text);choices.append(choice);
    choiceButtons.push(choice);
    bindTooltip(choice,()=>skill);
    choice.addEventListener("click",()=>{if(editing!==null && usable()){assign(editing,skill.id);api.focus();}});
  }
  document.getElementById("ability-picker-close").addEventListener("click",()=>{closePicker();api.focus();});
  function refreshLanguage(){
    for(const node of [document.getElementById("ability-panel"),tooltip])node.setAttribute("lang",tr.locale());
    document.getElementById("ability-picker-close").setAttribute("aria-label",tr.text("close"));
    document.getElementById("ability-picker-title").textContent=tr.text(editing===null?"choose":"picker",{key:editing+1});
    document.getElementById("ability-tooltip-cost-label").textContent=tr.text("energy");
    document.getElementById("ability-tooltip-cooldown-label").textContent=tr.text("cooldown");
    for(const choice of choiceButtons){
      const skill=lookup(choice.dataset.ability);
      choice.children[1].children[0].textContent=tr.name(skill);
      choice.children[1].children[1].textContent=tr.body(summaries[skill.id]);
    }
    const feedback=document.getElementById("game-feedback");
    if(lastNotice&&feedback.textContent===lastNotice.text){
      // Preserve visibility and expiry; never replay a notice or an ability.
      lastNotice.text=tr.text(lastNotice.key,lastNotice.params);feedback.textContent=lastNotice.text;
    }
    tooltipSignature="";render();
  }
  gameLanguage.subscribe(refreshLanguage);refreshLanguage();
  function flash(x,y,r,color,kind="ring",angle=0){effects.push({x,y,r,color,kind,angle,start:now(),end:now()+350});}
  function amount(skill,target,factor=skill.factor){
    const raw=skillPower(api.player())*factor*potency(skill)*outgoingDamageMultiplier(api.player(),now());
    return skill.physical?physicalDamageAfterArmor(raw,target.armor||0):
      elementalDamageAfterResistance(raw,target[skill.element]||0);
  }
  function shatterIce(target){
    if(!target.prison)return false;
    const prison=target.prison;target.prison=null;
    if(isHostileTarget(target,now())){
      const damage=elementalDamageAfterResistance(prison.power*outgoingDamageMultiplier(api.player(),now()),target.iceResistance||0);
      dealDamage(target,damage,damageColors.ice,{kind:"magic",element:"ice"});flash(target.x,target.y,12,"#adf0ff");
      return true;
    }
    return false;
  }
  function breakIce(target){
    if(!isHostileTarget(target,now()))return false;
    const prison=target.prison;if(!prison)return false;
    if(prison.evolved&&prison.until>now())prison.until=Math.max(now(),prison.until-1000);
    return !prison.evolved||prison.until<=now()?shatterIce(target):false;
  }
  function dealDamage(target,damage,color,component){
    if(!isHostileTarget(target,now()))return;
    const living=target.health>0;
    const before=target.health;
    const adjusted=api.modifyDamage?.(target,damage,component)??damage;
    if(api.damageEnemy){api.damageEnemy(target,adjusted,color);return;}
    target.health=Math.max(0,target.health-adjusted);
    api.enemyDamaged?.(target,before-target.health);
    api.damageNumber?.(target,before-target.health,color);
    if(living&&target.health===0)api.defeat(target);
  }
  function hurt(target,skill,factor,at=now()){
    if(!isHostileTarget(target,now())||!isHostileTarget(target,at))return;
    const damage=amount(skill,target,factor);if(damage>0)breakIce(target);
    if(target.health<=0)return;
    const color=skill.physical?damageColors.physical:
      damageColors[skill.element?.replace("Resistance","")]||skill.color;
    dealDamage(target,damage,color,{kind:skill.physical?"physical":"magic",
      element:skill.element?.replace("Resistance","")??null});target.flashUntil=now()+150;
  }
  function hurtCaptured(target,skill,power,factor=skill.factor,at=now()){
    if(!isHostileTarget(target,now())||!isHostileTarget(target,at))return;
    const raw=Math.max(0,power)*factor*outgoingDamageMultiplier(api.player(),now());
    const damage=elementalDamageAfterResistance(raw,effectiveResistance(target,skill.element));
    if(damage>0)breakIce(target);
    if(target.health<=0)return;
    dealDamage(target,damage,damageColors[skill.element.replace("Resistance","")],{kind:"magic",element:skill.element.replace("Resistance","")});
    target.flashUntil=now()+150;
  }
  function endRage(){
    if(rage){rage.actor.strength-=rage.bonus;rage=null;api.refresh();}
  }
  function releaseMind(time=now()){
    if(!mind)return;
    const enemy=mind.enemy;
    enemy.controlledUntil=Math.min(enemy.controlledUntil,time);
    mind=null;api.controlChanged?.(enemy);
  }
  function dominate(enemy,values){
    releaseMind();
    enemy.prison=null;hookPulls.delete(enemy);hookStuns.delete(enemy);
    enemy.controlledFrom=now();enemy.controlledUntil=now()+values.duration;
    mind={enemy,start:now(),end:enemy.controlledUntil,evolved:values.evolved};
    api.controlChanged?.(enemy);
  }
  function syncControl(){
    if(mind&&(mind.enemy.health<=0||mind.end<=now()||!api.enemies().includes(mind.enemy)))releaseMind();
  }
  // Run before orders/AI as well as in tick: expiring buffs cannot leak into
  // a basic attack, and the poison cost cannot be evaded by changing floors.
  function prepare(){
    if(api.paused?.())return;
    syncControl();
    if(!rage)return;
    const effect=rage,p=effect.actor;
    while(effect.next<=Math.min(now(),effect.end)&&actorAlive(p)){
      const at=effect.next;effect.next+=combatRules.pcMs;
      const damage=effect.vitalMaximum*.02*(1-effectiveResistance(p,"poisonResistance")/100);
      api.selfDamage?.(damage,at,damageColors.poison);
      if(p.finished||!actorAlive(p))return;
    }
    if(rage===effect&&now()>=effect.end)endRage();
  }
  function tickAura(){
    const effect=aura;if(!effect)return true;
    while(effect.next<=Math.min(now(),effect.end)){
      const at=effect.next;effect.next+=combatRules.pcMs;
      for(const enemy of alive())if(Math.hypot(enemy.x-api.player().x,enemy.y-api.player().y)<=effect.radius+enemy.radius&&api.line(api.player(),enemy,0))
        hurtCaptured(enemy,lookup("aura"),effect.power,effect.factor,at);
      if(api.paused?.())return false;
    }
    if(now()>=effect.end)aura=null;
    return true;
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
    return (skill.mode!=="target"||!!enemy)&&!(skill.id==="mind"&&enemy?.isBoss)&&(skill.mode==="ground"||Math.hypot(destination.x-p.x,destination.y-p.y)<=skill.range)&&
      api.floorClear(destination.x,destination.y,skill.mode==="ground"?(skill.id==="decoy"?api.decoyRadius:2):0)&&api.line(p,destination,0);
  }
  function targetAt(point){const target=api.targetAt(point);return isHostileTarget(target,now())?target:null;}
  function cast(skill,point){
    if(!usable())return false;
    const p=api.player(),status=castStatus(skill);
    if(!status.available){aiming=null;say(status.blocked?"cooling":"insufficient");render();return false;}
    if(!valid(skill,point)){cancel();say("cancelled");return false;}
    if(skill.healing&&p.race!=="ghost"&&(!actorAlive(p)||freeResource(p,"health")>=p.maxHealth)){
      say(p.health<=0?"cannotHealDead":"fullHealth");render();return false;
    }
    const start=now(),duration=cooldown(skill)*1000;
    if(!spendEnergy(p,status.cost,start))return false;
    const record={duration,retryAt:start+overchargeRetryMs};
    casts.set(skill.id,record);
    cooldowns.set(skill.id,start+duration);aiming=null;api.stop();
    const angle=skill.mode==="direction"?directionAngle(point):Math.atan2(point.y-p.y,point.x-p.x);if(skill.mode==="direction"||skill.mode==="target")api.face(angle);
    if(skill.healing){
      receiveAbilityHealing(p,skillPower(p)*skill.factor*potency(skill));
      if(p.race!=="ghost"&&healingEvolved(p)){
        if (!(p.healingRegenerationUntil >= start)) {
          p.previousHealingWindow = start - p.healingRegenerationUntil < combatRules.pcMs
            ? {from:p.healingRegenerationFrom, until:p.healingRegenerationUntil} : null;
          p.healingRegenerationFrom=start;
        }
        p.healingRegenerationUntil=start+5000;
      }
      effects.push({kind:"heal",start:now(),end:now()+600});
    }else if(skill.id==="double"){
      const cuts=doubleAttackCuts(p);
      record.retryAt=Math.max(record.retryAt,api.beginDouble(angle,cuts));
      // Lock only the number of cuts at cast time; damage keeps its existing
      // per-impact attribute/modifier lookup, including gear changes and Fury.
      for(let cut=1;cut<cuts;cut++)scheduled.push({at:now()+doubleCutDelayMs*cut,id:"double",angle});
      cone(skill,angle,25,.85);
    }else if(skill.id==="circle"){
      const {radius,factor}=circularAttackValues(p,skill);
      for(const enemy of alive())if(Math.hypot(enemy.x-p.x,enemy.y-p.y)<=radius+enemy.radius&&api.line(p,enemy,0))hurt(enemy,skill,factor);
      effects.push({kind:"circular",start:now(),end:now()+350,angle:api.heading(),radius});
    }else if(skill.id==="iron"){
      const {evolved,reduction,duration}=ironSkinValues(p);
      iron={evolved,reduction,start:now(),end:now()+duration};
    }else if(skill.id==="fire"){
      const {range,factor}=fireBreathValues(p,skill);
      cone(skill,angle,range,Math.PI/6,factor);
    }else if(skill.id==="hook")missiles.push({x:p.x,y:p.y,origin:{x:p.x,y:p.y},angle,traveled:0,skill,evolved:hookEvolved(p)});
    else if(skill.id==="poison")effects.push({x:p.x,y:p.y,to:{x:point.x,y:point.y},color:skill.color,kind:"flask",start:now(),end:now()+350,...poisonFlaskValues(p,skill)});
    else if(skill.id==="ice"){
      const enemy=targetAt(point),prison={start:now(),until:now()+3000,power:skillPower(p)*potency(skill),evolved:icePrisonEvolved(p)};
      shatterIce(enemy);
      if(enemy.health>0){enemy.prison=prison;enemy.state="idle";enemy.remaining=0;}
    }else if(skill.id==="chain"){
      const {factors}=chainLightningValues(p,skill);
      let target=targetAt(point),from=p;const hit=new Set();
      for(let i=0;i<4&&target;i++){
        hit.add(target);hurt(target,skill,factors[i]);effects.push({x:from.x,y:from.y,to:{x:target.x,y:target.y},kind:"bolt",color:skill.color,start:now(),end:now()+400});
        from=target;target=alive().filter(e=>!hit.has(e)&&Math.hypot(e.x-from.x,e.y-from.y)<=50&&api.line(from,e,0)).sort((a,b)=>Math.hypot(a.x-from.x,a.y-from.y)-Math.hypot(b.x-from.x,b.y-from.y))[0];
      }
    }else if(skill.id==="orbs")orbs=[0,1,2].map(i=>({phase:i*Math.PI*2/3,end:now()+10000}));
    else if(skill.id==="snowball")missiles.push({x:p.x,y:p.y,angle,traveled:0,skill,speed:80,...snapshot(skill)});
    else if(skill.id==="aura")aura={...snapshot(skill),start:now(),end:now()+4000,next:aura?.end>now()?aura.next:now()+combatRules.pcMs};
    else if(skill.id==="weakness"){
      const enemy=targetAt(point),values=snapshot(skill);
      hurtCaptured(enemy,skill,values.power);
      if(enemy.health>0)enemy.weakness={reduction:values.reduction,end:now()+4000};
    }else if(skill.id==="rage"){
      const next=rage?.end>now()?rage.next:now()+combatRules.pcMs,values=snapshot(skill);
      endRage();
      const bonus=values.power*values.factor;
      p.strength+=bonus;
      rage={...values,actor:p,bonus,vitalMaximum:p[livingResource(p)==="energy"?"maxEnergy":"maxHealth"],start:now(),end:now()+4000,next};
    }else if(skill.id==="mind")dominate(targetAt(point),snapshot(skill));
    else if(skill.id==="decoy")decoy={x:point.x,y:point.y,health:decoyHitCount(p),end:now()+6000,
      direction:api.heading(),moving:false,stride:0,order:null,appearance:api.decoyAppearance()};
    say("used",{skillId:skill.id});api.refresh();render();return true;
  }
  function activate(index){
    if(!usable() || index<0 || index>=slotCount())return;
    syncEquipment();
    const skill=lookup(slots[index]);if(!skill)return;
    closePicker();aiming=null;
    const status=castStatus(skill);
    if(!status.available){say(status.blocked?"cooling":"insufficient");render();return;}
    if(skill.mode==="instant")cast(skill,api.player());
    else{aiming=skill;say("aim",{skillId:skill.id,modeId:skill.mode});render();}
  }
  function reset(){
    endRage();releaseMind();aura=null;
    iron=null;orbs=[];decoy=null;effects=[];missiles=[];scheduled=[];cooldowns.clear();casts.clear();aiming=null;closePicker();
    poisonTargets.clear();
    hookPulls.clear();hookStuns.clear();
    fixedSlots = api.fixedAbilities();
    slots = Array.from({length:slotCount()},(_,index)=>fixedSlots[index]||null);
    syncEquipment();
  }
  function clearFloor(){
    releaseMind();
    if(api.player()?.finished){endRage();aura=null;}
    effects=[];missiles=[];scheduled=[];orbs=[];decoy=null;aiming=null;closePicker();
    poisonTargets.clear();
    hookPulls.clear();hookStuns.clear();
  }
  function beginHookPull(enemy,missile){
    const p=api.player(),distance=Math.hypot(p.x-enemy.x,p.y-enemy.y),length=Math.max(0,distance-14);
    const fraction=distance>0?length/distance:0;
    hookPulls.set(enemy,{from:{x:enemy.x,y:enemy.y},to:{x:enemy.x+(p.x-enemy.x)*fraction,y:enemy.y+(p.y-enemy.y)*fraction},
      anchor:{x:p.x,y:p.y},start:now(),end:now()+Math.min(1000,length/(missile.skill.range-14)*1000),evolved:missile.evolved});
    enemy.state="idle";enemy.remaining=0;enemy.moving=false;
  }
  function tickHooks(){
    const time=now(),enemies=alive();
    for(const [enemy,until]of hookStuns)if(!enemies.includes(enemy)||until<=time)hookStuns.delete(enemy);
    for(const [enemy,pull]of hookPulls){
      if(!enemies.includes(enemy)){hookPulls.delete(enemy);continue;}
      const progress=pull.end<=pull.start?1:Math.max(0,Math.min(1,(time-pull.start)/(pull.end-pull.start)));
      const desired={x:pull.from.x+(pull.to.x-pull.from.x)*progress,y:pull.from.y+(pull.to.y-pull.from.y)*progress};
      let blocked=false,remaining=Math.hypot(desired.x-enemy.x,desired.y-enemy.y);
      // Sweep the body's whole route even when a frame advances a large interval.
      while(remaining>1e-7){
        const step=Math.min(3,remaining),x=enemy.x+(desired.x-enemy.x)*step/remaining,y=enemy.y+(desired.y-enemy.y)*step/remaining;
        if(!api.enemyCanStand(enemy,x,y)){blocked=true;break;}
        enemy.x=x;enemy.y=y;remaining=Math.hypot(desired.x-enemy.x,desired.y-enemy.y);
      }
      if(blocked||progress>=1){
        hookPulls.delete(enemy);
        if(pull.evolved)hookStuns.set(enemy,Math.max(hookStuns.get(enemy)||0,time+1000));
      }
    }
  }
  const hookControlled=enemy=>enemy.health>0&&(hookPulls.has(enemy)||(hookStuns.get(enemy)||0)>now());
  function tickPoison(){
    const time=now(),pools=effects.filter(effect=>effect.kind==="poison"),enemies=living();
    const lastPoolEnd=Math.max(0,...pools.map(pool=>pool.end));
    const contacts=new Map();
    for(const enemy of poisonTargets.keys())if(!enemies.includes(enemy))poisonTargets.delete(enemy);
    for(const enemy of enemies){
      const touching=pools.filter(pool=>Math.hypot(enemy.x-pool.x,enemy.y-pool.y)<=pool.r&&api.line(pool,enemy,0));
      contacts.set(enemy,touching);
      let state=poisonTargets.get(enemy);
      if(!state){
        const pending=touching.filter(pool=>pool.tick<=pool.end);
        if(!pending.length)continue;
        state={next:Math.min(...pending.map(pool=>pool.tick)),evolvedUntil:0,residualUntil:0,evolvedInside:false};
        poisonTargets.set(enemy,state);
      }
      const evolved=touching.filter(pool=>pool.evolved&&pool.start<=time&&time<=pool.end);
      if(evolved.length)state.evolvedUntil=Math.max(state.evolvedUntil,...evolved.map(pool=>pool.end));
      else if(state.evolvedInside)state.residualUntil=Math.min(time+2000,state.evolvedUntil);
      state.evolvedInside=!!evolved.length;
    }
    function advancePools(through){
      for(const pool of pools){
        const end=Math.min(through,pool.end);
        if(pool.tick<=end)pool.tick+=(Math.floor((end-pool.tick)/combatRules.pcMs)+1)*combatRules.pcMs;
      }
    }
    // One clock per enemy preserves the cadence through overlap, exits and re-entry.
    // Pool clocks only seed newly exposed enemies; a second pool cannot add a pulse.
    for(;;){
      const at=Math.min(Infinity,...Array.from(poisonTargets.values(),state=>
        state.next<=Math.min(time,Math.max(lastPoolEnd,state.residualUntil))?state.next:Infinity));
      if(!Number.isFinite(at))break;
      for(const [enemy,state]of poisonTargets){
        if(state.next!==at)continue;
        state.next+=combatRules.pcMs;
        if(enemy.health<=0)continue;
        const inside=(contacts.get(enemy)||[]).filter(pool=>pool.start<at&&at<=pool.end);
        const evolved=inside.filter(pool=>pool.evolved);
        if(evolved.length)state.evolvedUntil=Math.max(state.evolvedUntil,...evolved.map(pool=>pool.end));
        const skill=lookup("poison");
        if(inside.length)hurt(enemy,skill,undefined,at);
        else if(at<=state.residualUntil)hurt(enemy,skill,skill.factor/2,at);
      }
      advancePools(at);
      // Finish this pulse for all exposed enemies before respecting the level-up pause.
      if(api.paused?.())return false;
    }
    advancePools(time);
    for(const [enemy,state]of poisonTargets)
      if(enemy.health<=0||(lastPoolEnd<=time&&state.residualUntil<=time))poisonTargets.delete(enemy);
    return true;
  }
  function tick(dt){
    const p=api.player();if(!p||p.finished||api.paused?.())return;
    prepare();if(p.finished)return;
    if(iron&&now()>=iron.end){iron=null;api.refresh();}
    for(const event of [...scheduled]){
      if(event.at>now())continue;
      scheduled.splice(scheduled.indexOf(event),1);
      cone(lookup("double"),event.angle,25,.85);
      if(api.paused?.()){render();return;}
    }
    for(const effect of effects){
      if(effect.kind==="flask"&&effect.end<=now()&&!effect.landed){
        const duration=effect.durationPC*combatRules.pcMs;
        effect.landed=true;effects.push({x:effect.to.x,y:effect.to.y,r:28,color:effect.color,kind:"poison",start:effect.end,end:effect.end+duration,tick:effect.end+combatRules.pcMs,evolved:effect.evolved});
      }
    }
    if(!tickPoison()){render();return;}
    if(!tickAura()){render();return;}
    effects=effects.filter(effect=>effect.end>now());
    for(const missile of missiles){
      let remaining=Math.min(dt*(missile.speed||220),missile.skill.range-missile.traveled);
      while(remaining>0&&!missile.done){
        const step=Math.min(remaining,3),x=missile.x+Math.cos(missile.angle)*step,y=missile.y+Math.sin(missile.angle)*step;
        remaining-=step;missile.traveled+=step;
        const snow=missile.skill.id==="snowball",growth=Math.min(1,missile.traveled/80),hitRadius=snow?3+6*growth:2;
        if(!api.floorClear(x,y,snow?hitRadius:1)){missile.done=true;break;}
        missile.x=x;missile.y=y;
        const enemy=alive().find(e=>Math.hypot(e.x-x,e.y-y)<=e.radius+hitRadius);
        if(enemy){
          if(snow)hurtCaptured(enemy,missile.skill,missile.power,1+(missile.maxFactor-1)*growth);
          else hurt(enemy,missile.skill);
          missile.done=true;
          if(!snow&&enemy.health)beginHookPull(enemy,missile);
        }
        if(missile.traveled>=missile.skill.range)missile.done=true;
      }
      if(api.paused?.()){
        missiles=missiles.filter(missile=>!missile.done);render();return;
      }
    }
    missiles=missiles.filter(missile=>!missile.done);
    tickHooks();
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
    for(const enemy of alive())if(enemy.prison?.until<=now()){
      shatterIce(enemy);
      if(api.paused?.()){render();return;}
    }
    render();
  }
  function ironTone(){
    return iron?Math.max(0,Math.min(1,(now()-iron.start)/100,(iron.end-now())/180)):0;
  }
  // Only the physical component enters here, after Armor and its offensive
  // minimum. This protection can reach zero; shield/debt/resource handling follows.
  function reducePhysicalDamage(damage){
    return Math.max(0,damage-(iron&&now()<iron.end?iron.reduction:0));
  }
  function circularPose(){
    const effect=effects.find(effect=>effect.kind==="circular"&&effect.start<=now()&&effect.end>now());
    if(!effect)return null;
    const phase=(now()-effect.start)/(effect.end-effect.start);
    const travel=Math.min(1,phase/.88),sweep=travel*travel*(3-2*travel);
    return {phase,sweep,angle:effect.angle-Math.PI/2+Math.PI*2*sweep,scale:(effect.radius??30)/30};
  }
  function drawCircular(ctx,layer){
    const pose=circularPose(),p=api.player();
    if(!pose||!p)return;
    const fade=Math.max(0,Math.min(1,pose.phase/.08,(1-pose.phase)/.18));
    const tail=Math.min(2.1,pose.sweep*Math.PI*2)*Math.min(1,(1-pose.phase)/.18);
    const front=angle=>Math.sin(angle)>=0;
    const belongs=angle=>(layer==="front")===front(angle);
    const scale=pose.scale;
    const point=(angle,r)=>({x:p.x+Math.cos(angle)*r,y:p.y-9+Math.sin(angle)*r*.56});
    if(fade<=0)return;
    ctx.save();
    ctx.beginPath();ctx.rect(p.x-40*scale,layer==="front"?p.y-9:p.y-9-40*scale,80*scale,40*scale);ctx.clip();
    const tip=point(pose.angle,25*scale),end=point(pose.angle-tail,25*scale);
    const fill=ctx.createLinearGradient(end.x,end.y,tip.x,tip.y);
    fill.addColorStop(0,"#c8dad300");fill.addColorStop(.45,"#c8dad35c");
    fill.addColorStop(.8,"#e7efe5bf");fill.addColorStop(1,"#fff1ce22");
    const outer=[],inner=[];
    for(let index=0;index<=36;index++){
      const fraction=index/36,angle=pose.angle-tail*fraction;
      const width=Math.pow(Math.sin(Math.PI*fraction),.7);
      outer.push(point(angle,(25+width)*scale));inner.push(point(angle,(25-5*width)*scale));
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
    if(aura&&aura.end>now())drawAura(ctx);
    ctx.restore();
  }
  function drawSnowball(ctx,missile){
    const r=3+6*Math.min(1,missile.traveled/80),x=missile.x,y=missile.y-9;
    ctx.save();ctx.fillStyle="#0a1d2666";ctx.beginPath();ctx.ellipse(x,y+9,r,r*.35,0,0,Math.PI*2);ctx.fill();
    const fill=ctx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);
    fill.addColorStop(0,"#ffffff");fill.addColorStop(.6,"#d8edf5");fill.addColorStop(1,"#6a9eb6");
    ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
    ctx.translate(x,y);ctx.rotate(missile.traveled/Math.max(3,r));ctx.strokeStyle="#91bed180";ctx.lineWidth=.6;
    for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,0,r*.7,r*(.25+i*.14),i,0,Math.PI);ctx.stroke();}
    ctx.fillStyle="#effcff99";for(let i=0;i<4;i++)ctx.fillRect(Math.sin(i*3)*r*.7,Math.cos(i*2)*r*.7,.7,.7);
    ctx.restore();
  }
  function drawAura(ctx){
    const p=api.player(),time=(now()-aura.start)/1000,fade=Math.min(1,time*7,(aura.end-now())/180);
    ctx.save();ctx.globalCompositeOperation="lighter";
    const glow=ctx.createRadialGradient(p.x,p.y,2,p.x,p.y,aura.radius);
    glow.addColorStop(0,"#f65d1510");glow.addColorStop(.8,"#f67b2320");glow.addColorStop(1,"#f67b2300");
    ctx.fillStyle=glow;ctx.globalAlpha=fade;ctx.fillRect(p.x-aura.radius,p.y-aura.radius,aura.radius*2,aura.radius*2);
    for(let i=0;i<18;i++){
      const a=i*Math.PI*2/18+time*.35,r=aura.radius*(.65+.2*Math.sin(i*7)),x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r*.7;
      const h=4+3*(.5+.5*Math.sin(time*12+i)),w=1.8;
      ctx.globalAlpha=fade*(.45+.2*Math.sin(time*8+i));ctx.fillStyle=i%3?"#ff7b27":"#ffdb81";
      ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x-3,y-h*.5,x+Math.sin(time*8+i)*2,y-h);
      ctx.quadraticCurveTo(x+3,y-h*.4,x+w,y);ctx.closePath();ctx.fill();
    }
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
    for(const missile of missiles)if(missile.skill.id==="snowball")drawSnowball(ctx,missile);else drawHookTether(ctx,{x:missile.x,y:missile.y-bodyOffset});
    for(const enemy of hookPulls.keys())if(enemy.health>0)drawHookTether(ctx,{x:enemy.x,y:enemy.y-bodyOffset});
    for(const enemy of alive())if(enemy.prison)drawIcePrison(ctx,enemy);
    for(const enemy of living()){
      const allied=isControlledAlly(enemy,now());
      if(!allied&&!(enemy.weakness?.end>now()))continue;
      const x=enemy.x,y=enemy.y-(api.enemyHeight?.(enemy)||24)-5;
      ctx.fillStyle=allied?"#83efd6":"#b8d473";ctx.beginPath();ctx.moveTo(x,y-3);ctx.lineTo(x+2,y);ctx.lineTo(x,y+3);ctx.lineTo(x-2,y);ctx.closePath();ctx.fill();
    }
    if(rage&&rage.end>now()){
      ctx.save();ctx.fillStyle="#d5747abb";
      for(let i=0;i<6;i++){const t=(now()/650+i/6)%1;ctx.globalAlpha=1-t;ctx.fillRect(p.x+Math.sin(i*3)*7,p.y-3-t*20,1,2);}
      ctx.restore();
    }
    for(const orb of orbs){const a=now()/450+orb.phase;ctx.fillStyle="#d09bff";ctx.shadowColor="#b77dff";ctx.shadowBlur=5;ctx.beginPath();ctx.arc(p.x+Math.cos(a)*19,p.y-7+Math.sin(a)*19,3,0,Math.PI*2);ctx.fill();}ctx.shadowBlur=0;
    if(aiming){
      const validPoint=valid(aiming,point);
      ctx.lineWidth=.65;ctx.strokeStyle=validPoint?aiming.color+"c0":"#ed847ec0";ctx.fillStyle=validPoint?aiming.color+"20":"#ed847e20";
      ctx.beginPath();
      if(aiming.mode==="ground")ctx.arc(point.x,point.y,aiming.radius,0,Math.PI*2);
      else if(aiming.mode==="target"){const enemy=targetAt(point);ctx.arc(enemy?.x??point.x,enemy?.y??point.y,enemy?enemy.radius+5:7,0,Math.PI*2);}
      else{
        const origin=bodyOrigin(),a=directionAngle(point);
        if(aiming.id==="hook"||aiming.id==="snowball"){
          let length=0;
          for(let d=2;d<=aiming.range;d+=2){if(!api.floorClear(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d,aiming.id==="snowball"?3+6*Math.min(1,d/80):1))break;length=d;}
          ctx.save();ctx.translate(origin.x,origin.y);ctx.rotate(a);
          ctx.beginPath();ctx.moveTo(0,-2);ctx.lineTo(length,-2);ctx.lineTo(length,2);ctx.lineTo(0,2);ctx.closePath();ctx.fill();ctx.stroke();
          ctx.globalAlpha=.65;ctx.translate(length,0);
          if(aiming.id==="hook")drawHook(ctx);else{ctx.fillStyle="#deeff5";ctx.beginPath();ctx.arc(0,0,3,0,Math.PI*2);ctx.fill();}
          ctx.restore();
          ctx.beginPath();
        }else{
          const half=aiming.id==="double"?.85:Math.PI/6;
          const range=aiming.id==="fire"?fireBreathValues(p,aiming).range:aiming.range;
          ctx.moveTo(origin.x,origin.y);ctx.arc(origin.x,origin.y,range,a-half,a+half);ctx.closePath();
        }
      }
      ctx.fill();ctx.stroke();
    }
    ctx.restore();
  }
  function drawHookTether(ctx,tip){
    const origin=bodyOrigin(),dx=tip.x-origin.x,dy=tip.y-origin.y,length=Math.hypot(dx,dy),angle=Math.atan2(dy,dx);
    ctx.save();ctx.translate(origin.x,origin.y);ctx.rotate(angle);
    // Alternating iron links, rather than a single straight beam.
    for(let d=2,index=0;d<length-4;d+=3.1,index++){
      ctx.beginPath();ctx.ellipse(d,Math.sin(d*.12+now()/130)*.35,2,index%2?.55:1,0,0,Math.PI*2);
      ctx.lineWidth=.9;ctx.strokeStyle="#182126";ctx.stroke();
      ctx.lineWidth=.45;ctx.strokeStyle=index%2?"#a5b2ad":"#d2c19a";ctx.stroke();
    }
    ctx.translate(length,0);drawHook(ctx);ctx.restore();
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
  return {activate,assign,reset,cancel,clearFloor,tick,prepare,syncControl,drawGround,draw,breakIce,targetAt,ironTone,reducePhysicalDamage,circularPose,drawCircular,getDecoy,syncEquipment,hookControlled,castStatus,
    confirm(point){return aiming?cast(aiming,point):false;},
    isAiming:()=>!!aiming,isPicking:()=>!picker.hidden,
    frozen:enemy=>!!enemy.prison&&enemy.prison.until>now(),
    lure(enemy){const illusion=getDecoy();return illusion&&Math.hypot(enemy.x-illusion.x,enemy.y-illusion.y)<=90&&api.line(enemy,illusion,0)?illusion:null;},
    hitDecoy(){if(getDecoy()&&--decoy.health===0)decoy=null;},
    commandDecoy(point){return !!(usable()&&!aiming&&picker.hidden&&getDecoy()&&api.commandDecoy(decoy,point));},
    refresh:render,
    inspect:()=>({slots:[...slots],fixedSlots:[...fixedSlots],equipmentSkills:[...equipmentSkills],aiming:aiming?.id,editing,iron,orbs:orbs.length,decoy,effects,missiles,cooldowns,scheduled,aura,
      rage:rage?{...rage,actor:undefined}:null,mind:mind?{start:mind.start,end:mind.end,evolved:mind.evolved,targetIndex:api.enemies().indexOf(mind.enemy)}:null,
      pulls:Array.from(hookPulls,([enemy,pull])=>({...pull,targetIndex:api.enemies().indexOf(enemy)})),stuns:Array.from(hookStuns,([enemy,until])=>({targetIndex:api.enemies().indexOf(enemy),until}))})};
}
