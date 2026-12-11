"use strict";

// Catalog-facing target semantics, separate from technical casting modes.
// Stable keys let future translations replace labels without changing skills.
const catalogSkillTargetLabels = Object.freeze({
  self:"Próprio",enemy:"Inimigo",direction:"Direção",ground:"Local",around:"Ao redor"
});
const catalogSkillTargets = Object.freeze({
  double:"direction",hook:"direction",circle:"around",iron:"self",fire:"direction",
  poison:"ground",ice:"enemy",chain:"enemy",snowball:"direction",aura:"self",
  weakness:"enemy",rage:"self",mind:"enemy",decoy:"ground",heal:"self"
});

// Catalog-only copy. Fill the body for a skill to show its evolution block;
// an empty string hides it. No gameplay rules are defined here.
const catalogSkillEvolutions = {
  double:"Um golpe adicional, com o mesmo dano por corte.",
  hook:"Atordoa por 1 segundo após terminar o puxão.",
  circle:"Raio 50% maior e dano 20% maior.",
  iron:"Reduz o dano físico após a Armadura em 40% do Poder por 6 s.",
  fire:"Alcance 30% maior e dano 20% maior.",
  poison:"Poça por 6 s. Ao sair, metade do dano por até 2 s, limitada ao fim da poça que atingiu o alvo.",
  ice:"Os golpes causam dano normalmente e reduzem a prisão em 1 segundo, sem quebrá-la imediatamente.",
  chain:"Dano por salto: 250%, 200%, 150% e 100% do Poder.",
  snowball:"Acumula mais dano ao crescer: até 400% do Poder.",
  aura:`Chamas mais amplas e intensas: raio de ${formatMapDistance(30)} unidade e 25% do Poder por pulso.`,
  weakness:"Reduz ainda mais o dano do inimigo:40%.",
  rage:"Concede mais Força:50% do Poder.",
  mind:"Controle mais duradouro:6s.",
  decoy:"A isca suporta quatro golpes antes de desaparecer.",
  heal:"Planejada: regeneração natural de Vida +50% por 5 s após curar. Reutilizar renova, sem acumular."
};

// Read-only catalog: it never rolls loot, grants items, starts runs or mutates
// combat definitions. Values come from the same rules used by the game.
function createGameCatalog(api) {
  const doc = api.document, el = id => doc.getElementById(id);
  const page = el("game-catalog"), menu = el("menu"), opener = el("open-game-catalog");
  const views = ["items","enemies","skills"];
  const typography=createCatalogTypography(doc);
  const tr=createCatalogTranslation(api.language||gameLanguage),t=tr.text;
  const categories = {head:"Elmos",armor:"Armaduras",boots:"Botas",weapon:"Armas",necklace:"Colares",ring:"Anéis"};
  const singular = {head:"Elmo",armor:"Armadura",boots:"Botas",weapon:"Arma",necklace:"Colar",ring:"Anel"};
  const skillTypes = {fireResistance:"Fogo",iceResistance:"Gelo",poisonResistance:"Veneno",lightningResistance:"Raio"};
  const state = {view:"items",itemFilter:"all",itemPage:0,item:"crystal-sword",skillFilter:"all",skillPage:0,skill:"fire",enemy:"skeleton",level:1};
  let itemButtons = [], skillButtons = [], enemyButtons = [];
  const filters = {items:[],skills:[]};
  // Completed families have extra pages; the live pool stays complete.
  const enemyMembers = family => api.enemyMembers(family).slice(0,({undead:4,slimes:5,monsters:3,ghosts:4,constructs:5,naturals:3})[family]||1);
  const families = Object.keys(api.enemyFamilies).filter(id=>enemyMembers(id).length);
  // Keep the initial composition close to the approved examples while making
  // every other drawing reachable through the same filters and pagination.
  const itemOrder = [
    ...api.items.filter(x=>x.category==="head").slice(0,3),
    ...api.items.filter(x=>x.category==="armor").slice(0,3),
    ...api.items.filter(x=>x.category==="boots").slice(0,3),
    ...["short-sword","curved-sabre","crystal-sword"].map(id=>api.items.find(x=>x.id===id)),
    ...api.items.filter(x=>x.category==="necklace").slice(0,3),
    ...api.items.filter(x=>x.category==="ring").slice(0,3),...api.items
  ].filter((x,i,all)=>x&&all.findIndex(y=>y?.id===x.id)===i);
  const skillOrder = ["fire","ice","chain","poison","double","decoy","circle","hook","iron","orbs"]
    .map(id=>api.skills.find(x=>x.id===id)).filter(Boolean);
  for(const skill of api.skills) if(!skillOrder.includes(skill)) skillOrder.push(skill);
  const skillArt=skill=>["snowball","aura","weakness","rage","mind"].includes(skill.id)
    ?`assets/abilities/${skill.id}.webp`:`assets/catalog/skills/${skill.id}.webp`;
  const make = (tag,text,className) => {
    const node=doc.createElement(tag); if(text!==undefined)node.textContent=t(text);
    if(className)node.className=className;return node;
  };
  const image = (src,alt="") => { const img=make("img");img.src=src;img.alt=t(alt);img.draggable=false;return img; };
  function choose(button,selected) {
    button.setAttribute("aria-pressed",String(selected));
    button.classList[selected?"add":"remove"]("catalog-chosen");
  }
  const nameSize = (target,name,normal) => target.style.setProperty("--name-size",String(Math.min(normal,Math.floor(720/Math.max(1,name.length)))));
  function rows(target,entries) {
    target.replaceChildren(...entries.map(([label,value,icon])=>{
      const row=make("div"),term=make("dt");
      if(icon)term.append(image(icon));term.append(make("span",label));
      row.append(term,make("dd",String(value)));return row;
    }));
  }
  function filteredItems() { return itemOrder.filter(x=>state.itemFilter==="all"||x.category===state.itemFilter); }
  function skillCategory(skill) { return skill.element?"elemental":skill.physical?"physical":"utility"; }
  function filteredSkills() { return skillOrder.filter(x=>state.skillFilter==="all"||skillCategory(x)===state.skillFilter); }
  function updatePager(kind,total,size) {
    const count=Math.max(1,Math.ceil(total/size)),index=state[kind==="items"?"itemPage":"skillPage"];
    el(`catalog-${kind}-previous`).disabled=index===0;
    el(`catalog-${kind}-next`).disabled=index===count-1;
    el(`catalog-${kind}-page`).textContent=t(`${index+1} / ${count}`);
    el(`catalog-${kind}-page`).replaceChildren(
      make("span",String(index+1),"catalog-page-number"),
      make("span"," / ","catalog-page-divider"),
      make("span",String(count),"catalog-page-number")
    );
    el(`catalog-${kind}-page`).setAttribute("aria-label",t(`Página ${index+1} de ${count}`));
  }
  function extraLabels(rules) {
    const stats=rules.extraStats.map(x=>x.stat), labels=[];
    for(const stat of ["maxHealth","maxEnergy","strength","stamina","willpower","power","armor"]){
      const option=rules.extraStats.find(x=>x.stat===stat);
      if(option)labels.push(t({maxHealth:"Vida",maxEnergy:"Energia",willpower:"Vontade"}[stat]||option.label));
    }
    if(stats.some(x=>x.endsWith("Damage")))labels.push(t("Dano elemental"));
    if(stats.some(x=>x.endsWith("Resistance")))labels.push(t("Resistências elementais"));
    // Two/three short lines fit the approved detail section without a scrollbar.
    const lines=[];let line="";
    for(const label of labels){if(line.length+label.length>37){lines.push(line);line="";}line+=(line?" · ":"")+label;}
    if(line)lines.push(line);return lines.join("\n");
  }
  function selectItem(item) {
    state.item=item.id;
    for(const [button,id]of itemButtons)choose(button,id===state.item);
    const rules=api.itemRules[item.category];
    el("catalog-item-name").textContent=t(item.name);
    el("catalog-item-name").style.setProperty("--name-size",String(Math.max(28,Math.min(40,Math.floor(720/Math.max(1,t(item.name).length))))));
    el("catalog-item-category").textContent=t(singular[item.category]);
    el("catalog-item-art").src=`assets/catalog/items/detail-${item.id}.webp`;
    el("catalog-item-art").alt=t(item.name);
    const accessory=item.category==="necklace"||item.category==="ring";
    el("catalog-item-base").style.fontSize=`calc(${accessory?20:23} * var(--cu))`;
    el("catalog-item-base-title").textContent=t(accessory?"Base sorteada":"Base obrigatória");
    if(item.category==="weapon"){
      const damage=api.weaponDamage(1);
      el("catalog-item-base").textContent=t(`Dano físico ${Math.floor(damage.min)}–${Math.floor(damage.max)}`);
    } else if(accessory) el("catalog-item-base").textContent=t(`Chance de atributo base: ${Math.floor(rules.baseChance*100)}%\nPode vir sem atributo base`);
    else {
      const base=api.itemStat(rules.baseStat,1);
      el("catalog-item-base").textContent=t(`${rules.baseStat.label} +${Math.floor(base.value)}`);
    }
    const extras=extraLabels(rules);
    el("catalog-item-extras").textContent=extras;
    el("catalog-item-extras").style.fontSize=`calc(${extras.split("\n").length>2?20:23} * var(--cu))`;
    typography.refresh();
  }
  function renderItems() {
    const all=filteredItems();state.itemPage=Math.max(0,Math.min(state.itemPage,Math.ceil(all.length/18)-1));
    const visible=all.slice(state.itemPage*18,(state.itemPage+1)*18);
    if(!visible.some(x=>x.id===state.item))state.item=visible[0]?.id;
    itemButtons=[];
    el("catalog-item-grid").replaceChildren(...visible.map(item=>{
      const button=make("button",undefined,"catalog-item-button");button.type="button";
      button.dataset.category=item.category;button.dataset.itemId=item.id;button.setAttribute("aria-label",t(item.name));button.title=t(item.name);
      button.append(image(`assets/catalog/items/tile-${item.id}.png`));button.addEventListener("click",()=>selectItem(item));
      itemButtons.push([button,item.id]);return button;
    }));
    filters.items.forEach(([button,key])=>choose(button,key===state.itemFilter));
    if(visible.length)selectItem(visible.find(x=>x.id===state.item)||visible[0]);
    updatePager("items",all.length,18);
    typography.refresh();
  }
  function selectSkill(skill) {
    state.skill=skill.id;
    for(const [button,id]of skillButtons)choose(button,id===state.skill);
    el("catalog-skill-name").textContent=t(skill.name);
    el("catalog-skill-art").src=skillArt(skill);
    el("catalog-skill-art").alt=t(skill.name);
    el("catalog-skill-element").textContent=t(skill.healing?"Cura":skillTypes[skill.element]||(skill.physical?"Físico":skill.stat?"Mágico":"Suporte"));
    el("catalog-skill-element").dataset.element=skill.element||"";
    let damage=skill.factor?`${Math.floor(skill.factor*100)}% do Poder`:"";
    if(skill.id==="double")damage="2 × "+damage;
    if(skill.id==="iron")damage="25% do Poder";
    if(skill.id==="decoy")damage="2 golpes";
    const newer=typeof newSkillVariants!=="undefined"&&newSkillVariants[skill.id];
    const base=newer?newSkillValues(skill.id,{power:0}):null;
    let powerLabel=skill.healing?"Cura":skill.id==="iron"?"Redução física":skill.id==="decoy"?"Resiste":"Dano";
    if(skill.id==="snowball")damage=`100–${base.maxFactor*100}% do Poder`;
    if(skill.id==="aura")damage=`${base.factor*100}% do Poder`;
    if(skill.durationPC||skill.id==="aura")powerLabel="Dano por pulso";
    if(skill.id==="rage"){powerLabel="Força extra";damage=`${base.factor*100}% do Poder`;}
    if(skill.id==="mind"){powerLabel="Controle";damage=`${base.duration/1000} s`;}
    rows(el("catalog-skill-stats"),[
      ["Custo",`${Math.floor(skill.cost)} de Energia`],["Recarga",`${Math.floor(skill.cooldown)} s`],
      [powerLabel,damage],
      ["Alvo",catalogSkillTargetLabels[catalogSkillTargets[skill.id]]||"—"]
    ]);
    // Catalog copy explains the normal skill first. Upgrades stay in their own
    // subdued footer; this table never changes a combat definition.
    const copy={
      fire:["Um cone de fogo atinge os inimigos à frente.","Causa o dano indicado em cada inimigo dentro do sopro."],
      ice:["Prende um inimigo no gelo.","Dura até 3 s. Estilhaça ao terminar, ao quebrar por dano ou ao reaplicar."],
      chain:["Uma descarga salta entre os inimigos.","Até 4 alvos. Dano por salto: 200%, 150%, 100% e 50% do Poder."],
      poison:["Deixa uma poça de veneno no chão.",`Dura ${skill.durationPC||8} pulsos (${(skill.durationPC||8)*api.pcMs/1000} s). Dano a cada pulso (0,5 s), somente dentro da área.`],
      double:["Dois cortes atingem os inimigos à frente.","Cada corte causa o dano físico indicado."],
      circle:["Um golpe atinge todos os inimigos ao redor.","Causa o dano físico indicado em cada alvo na área."],
      hook:["Atinge um inimigo e o puxa para perto.","O projétil para no primeiro alvo. O puxão respeita obstáculos."],
      iron:["Protege contra golpes físicos.","Por 4 s, reduz cada dano em 25% do Poder após a Armadura. Não acumula."],
      decoy:["Cria uma cópia do herói que atrai os inimigos.","A isca suporta 2 golpes e dura até 6 s, com 50% de transparência. Use o botão direito para movê-la."],
      heal:["Recupera Vida imediatamente.","Limitada à Vida máxima. Curandeiro recebe o dobro da cura de habilidades."]
    };
    if(newer){
      const descriptions={
        snowball:["Um projétil de gelo cresce enquanto avança.",`O dano aumenta até ${base.maxFactor*100}% do Poder nas primeiras ${formatMapDistance(80)} unidades. Para no primeiro inimigo ou obstáculo.`],
        aura:["Chamas acompanham o herói e queimam ao redor.",`Dura 4 s: 8 pulsos de fogo em raio de ${formatMapDistance(base.radius)} unidade, um a cada 0,5 s.`],
        weakness:["Envenena e enfraquece um inimigo.",`Causa o dano indicado uma vez. Reduz o dano causado pelo alvo em ${base.reduction*100}% por 4 s.`],
        rage:["Concede Força extra, mas envenena o herói.","Dura 4 s. O autoveneno causa 2% do máximo vital a cada 0,5 s e pode matar."],
        mind:["Transforma um inimigo em aliado.",`Um aliado por ${base.duration/1000} s, sem fogo amigo. Chefes são imunes. Só um controlado por vez.`]
      };
      Object.assign(copy,descriptions);
    }
    const [summary,description]=copy[skill.id]||[skill.name,skill.description];
    el("catalog-skill-summary").textContent=t(summary);
    const desc=el("catalog-skill-description");desc.textContent=t(description);
    const evolutionBody=(catalogSkillEvolutions[skill.id]||"").trim();
    const hasEvolution=Boolean(evolutionBody);
    desc.title=t(skill.description);
    const evolution=el("catalog-skill-evolution");
    evolution.hidden=!hasEvolution;
    evolution.textContent=t(hasEvolution?`Evolução — 50 Poder\n${evolutionBody}`:"");
    el("catalog-skill-copy").dataset.hasEvolution=String(hasEvolution);
    typography.refresh();
  }
  const skillPageSize=8;
  function renderSkills() {
    const all=filteredSkills();state.skillPage=Math.max(0,Math.min(state.skillPage,Math.ceil(all.length/skillPageSize)-1));
    const visible=all.slice(state.skillPage*skillPageSize,(state.skillPage+1)*skillPageSize);
    if(!visible.some(x=>x.id===state.skill))state.skill=visible[0]?.id;
    skillButtons=[];
    el("catalog-skill-grid").replaceChildren(...visible.map(skill=>{
      const button=make("button",undefined,"catalog-skill-button");button.type="button";
      button.dataset.skillId=skill.id;button.setAttribute("aria-label",t(skill.name));button.title=t(skill.description);
      const picture=image(skillArt(skill));picture.className="catalog-skill-picture";
      const cover=image("assets/catalog/skills/reinforced-stone-frame.png");cover.className="catalog-skill-cover";
      const card=image("assets/catalog/skills/nameplate-stone-reinforced-matched.png");card.className="catalog-skill-nameplate";
      const label=make("span",skill.name,"catalog-skill-label");
      label.dataset.i18n=`skills.${skill.id}.name`;
      button.append(picture,cover,card,label);
      button.addEventListener("click",()=>selectSkill(skill));skillButtons.push([button,skill.id]);return button;
    }));
    filters.skills.forEach(([button,key])=>choose(button,key===state.skillFilter));
    if(visible.length)selectSkill(visible.find(x=>x.id===state.skill)||visible[0]);
    updatePager("skills",all.length,skillPageSize);
  }
  const iconPaths={
    fire:'<path fill="#ef7926" d="M24 2c4 12-8 12-4 23 4-3 4-7 5-10 15 12 17 26 1 30C5 47 0 29 11 16c-1 9 6 10 6 3Z"/><path fill="#ffe471" d="M23 25c12 11 8 18 1 18-10-1-10-9-1-18Z"/>',
    ice:'<g fill="none" stroke="#72d9ef" stroke-width="5"><path d="M24 2v44M5 13l38 22M5 35l38-22M15 7l9 8 9-8M15 41l9-8 9 8M5 24l12-4-2-12M43 24l-12-4 2-12M5 24l12 4-2 12M43 24l-12 4 2 12"/></g>',
    poison:'<path fill="#8cc750" d="M7 21C5-4 43-4 41 21l-5 13h-5v10H17V34h-5Z"/><path fill="#20371a" d="m10 19 10 2-3 9h-6Zm28 0-10 2 3 9h6ZM24 27l-4 8h8Z"/><path d="M21 37v7m7-7v7" fill="none"/>',
    lightning:'<path fill="#f5c83d" d="M28 1 5 28h17l-4 19 26-31H27Z"/>'
  };
  function elementIcon(key) {
    return "data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><g stroke="#432b12" stroke-width="2" stroke-linejoin="round">'+iconPaths[key]+'</g></svg>');
  }
  function renderEnemy() {
    const stats=api.enemyStats(state.enemy,state.level);
    const family=api.enemyTypes[state.enemy].family,members=enemyMembers(family),index=members.indexOf(state.enemy);
    el("catalog-enemy-name").textContent=t(api.enemyTypes[state.enemy].name);
    nameSize(el("catalog-enemy-name"),el("catalog-enemy-name").textContent,53);
    // Long type names retain the same fitting rule as the other book titles.
    el("catalog-enemy-name").style.fontSize=`calc(var(--name-size) * var(--cu))`;
    el("catalog-enemy-art").src=`assets/catalog/enemy-${state.enemy}.webp`;
    el("catalog-enemy-art").alt=t(api.enemyTypes[state.enemy].name);
    el("catalog-enemy-level").value=String(state.level);
    el("catalog-level-down").disabled=state.level===1;
    for(const [id,disabled] of [["catalog-enemy-previous",index===0],["catalog-enemy-next",index===members.length-1]]){
      el(id).disabled=disabled;el(id).setAttribute("aria-disabled",String(disabled));
      el(id).title=t(members.length===1?"Um representante desta família no catálogo por enquanto.":"Navegar entre os membros desta família.");
    }
    rows(el("catalog-enemy-stats"),[["Vida",stats.maxHealth],["Energia",stats.maxEnergy],
      ["Força",stats.strength],["Vigor",stats.stamina],["Vontade",stats.willpower],
      ["Poder",stats.power],["Armadura",stats.armor]].map(([key,value])=>[key,Math.floor(value)]));
    rows(el("catalog-enemy-resistances"),Object.entries(skillTypes).map(([key,label])=>
      [label,`${Math.floor(stats[key])}%`,elementIcon(key.replace("Resistance",""))]));
    enemyButtons.forEach(([button,id])=>choose(button,id===family));
    typography.refresh();
  }
  function setLevel(value) {
    const level=Math.floor(Number(value));
    if(Number.isSafeInteger(level))state.level=Math.max(1,level);
    renderEnemy();
  }
  function showView(view) {
    if(!views.includes(view))return;
    state.view=view;page.dataset.view=view;
    el("catalog-backdrop").src=view==="enemies"?"assets/catalog/enemies/background-localized.webp":`assets/catalog/skills/${view==="items"?"items-background":"background"}-localized.webp`;
    for(const key of views){
      el(`catalog-${key}`).hidden=key!==view;
      const tab=el(`catalog-tab-${key}`);tab.setAttribute("aria-selected",String(key===view));tab.tabIndex=key===view?0:-1;
    }
    if(view==="items")renderItems();else if(view==="enemies")renderEnemy();else renderSkills();
  }
  function open() {
    if(menu.hidden)return;
    menu.hidden=true;page.hidden=false;refreshLanguage();showView(state.view);el(`catalog-tab-${state.view}`).focus();
  }
  function close() {
    if(page.hidden)return;
    page.hidden=true;menu.hidden=false;opener.focus();
  }
  function createFilters(kind,entries) {
    const target=el(kind==="items"?"catalog-item-filters":"catalog-skill-filters");
    target.replaceChildren(...entries.map(([key,label])=>{
      const button=make("button",label,"catalog-plaque");button.type="button";
      button.addEventListener("click",()=>{
        if(kind==="items"){state.itemFilter=key;state.itemPage=0;renderItems();}
        else {state.skillFilter=key;state.skillPage=0;renderSkills();}
      });filters[kind].push([button,key]);return button;
    }));
  }
  createFilters("items",[["all","Todos"],["weapon","Armas"],["head","Elmos"],["armor","Armaduras"],["boots","Botas"],["necklace","Colares"],["ring","Anéis"]]);
  createFilters("skills",[["all","Todas"],["physical","Físicas"],["elemental","Elementais"],["utility","Utilidade"]]);
  el("catalog-enemy-list").style.setProperty("--enemy-family-count",families.length);
  el("catalog-enemy-list").replaceChildren(...families.map(id=>{
    const button=make("button",undefined,"catalog-plaque");button.type="button";
    button.dataset.family=id;
    button.append(image(`assets/catalog/enemy-${enemyMembers(id)[0]}.webp`),make("span",api.enemyFamilies[id].name));
    button.addEventListener("click",()=>{state.enemy=enemyMembers(id)[0];renderEnemy();});enemyButtons.push([button,id]);return button;
  }));
  for(const view of views) {
    const tab=el(`catalog-tab-${view}`);tab.addEventListener("click",()=>showView(view));
    tab.addEventListener("keydown",event=>{
      let index=views.indexOf(view);
      if(event.key==="ArrowRight")index=(index+1)%views.length;
      else if(event.key==="ArrowLeft")index=(index+views.length-1)%views.length;
      else if(event.key==="Home")index=0;else if(event.key==="End")index=views.length-1;else return;
      event.preventDefault();showView(views[index]);el(`catalog-tab-${views[index]}`).focus();
    });
  }
  for(const kind of ["items","skills"]) for(const [suffix,direction]of [["previous",-1],["next",1]]) {
    el(`catalog-${kind}-${suffix}`).addEventListener("click",()=>{
      const key=kind==="items"?"itemPage":"skillPage",all=kind==="items"?filteredItems():filteredSkills(),size=kind==="items"?18:6;
      state[key]=Math.max(0,Math.min(Math.ceil(all.length/size)-1,state[key]+direction));
      if(kind==="items")renderItems();else renderSkills();
    });
  }
  el("catalog-level-down").addEventListener("click",()=>setLevel(state.level-1));
  el("catalog-level-up").addEventListener("click",()=>setLevel(state.level+1));
  el("catalog-enemy-level").addEventListener("change",()=>setLevel(el("catalog-enemy-level").value));
  for(const [suffix,direction]of [["previous",-1],["next",1]]){
    el(`catalog-enemy-${suffix}`).addEventListener("click",()=>{
      const members=enemyMembers(api.enemyTypes[state.enemy].family),index=members.indexOf(state.enemy)+direction;
      if(index<0||index>=members.length)return;
      state.enemy=members[index];renderEnemy();
    });
  }
  opener.addEventListener("click",open);el("catalog-back").addEventListener("click",close);
  doc.addEventListener("keydown",event=>{if(!page.hidden&&event.code==="Escape"){event.preventDefault();close();}});
  const staticText={
    'catalog-items-previous':'Anterior','catalog-items-next':'Próxima','catalog-skills-previous':'Anterior','catalog-skills-next':'Próxima',
    'catalog-enemy-previous':'Anterior','catalog-enemy-next':'Próximo',
    'catalog-back':'Voltar ao menu','catalog-tab-items':'Itens','catalog-tab-enemies':'Inimigos','catalog-tab-skills':'Habilidades',
    'catalog-item-reference':'Referência: nível 1','catalog-item-extras-title':'Extras possíveis','catalog-item-ability-title':'Habilidade aleatória',
    'catalog-item-ability':'Qualquer habilidade pode aparecer','catalog-enemy-kind':'Combate corpo a corpo',
    'catalog-enemy-level-label':'Nível','catalog-enemy-resistance-title':'Resistências',
    'catalog-enemy-growth':'Por nível sobre a base: Força/Poder +12%, Vigor/Vontade +6%, Armadura +2%.'
  };
  const accessible={
    'catalog-tabs':'Seções do catálogo','catalog-item-filters':'Categorias de equipamentos','catalog-item-grid':'Itens disponíveis',
    'catalog-skill-filters':'Categorias de habilidades','catalog-skill-grid':'Habilidades disponíveis','catalog-enemy-list':'Famílias de inimigos',
    'catalog-items-pagination':'Paginação de itens','catalog-skills-pagination':'Paginação de habilidades',
    'catalog-items-previous':'Página anterior de itens','catalog-items-next':'Próxima página de itens',
    'catalog-skills-previous':'Página anterior de habilidades','catalog-skills-next':'Próxima página de habilidades',
    'catalog-level-down':'Diminuir nível do inimigo','catalog-level-up':'Aumentar nível do inimigo',
    'catalog-enemy-level':'Nível consultado do inimigo','catalog-enemy-previous':'Membro anterior da família','catalog-enemy-next':'Próximo membro da família'
  };
  function refreshLanguage(){
    const focus=doc.activeElement;
    const focusedItem=focus?.dataset?.itemId,focusedSkill=focus?.dataset?.skillId;
    page.setAttribute('lang',tr.locale());
    for(const [id,source]of Object.entries(staticText))el(id).textContent=t(source);
    for(const [id,source]of Object.entries(accessible))el(id).setAttribute('aria-label',t(source));
    for(const [kind,entries]of Object.entries(filters))for(const [button,key]of entries){
      const source=kind==='items'?(key==='all'?'Todos':categories[key]):({all:'Todas',physical:'Físicas',elemental:'Elementais',utility:'Utilidade'})[key];
      button.textContent=t(source);
    }
    for(const [button,id]of enemyButtons)button.children[1].textContent=t(api.enemyFamilies[id].name);
    renderItems();renderSkills();renderEnemy();
    if(focusedItem)itemButtons.find(([,id])=>id===focusedItem)?.[0].focus();
    else if(focusedSkill)skillButtons.find(([,id])=>id===focusedSkill)?.[0].focus();
  }
  (api.language||gameLanguage).subscribe(refreshLanguage);
  refreshLanguage();
  if(doc.fonts?.load)Promise.all([
    doc.fonts.load('600 25px Lora'),doc.fonts.load('600 25px "Catalog Noto Serif SC"')
  ]).then(()=>typography.refresh()).catch(()=>typography.refresh());
  return {open,close,state:()=>({...state}),refresh:refreshLanguage,translation:tr};
}

const gameCatalogView = createGameCatalog({document,items:itemCatalog,skills:abilityCatalog,
  enemies:enemyArtData,enemyTypes,enemyFamilies,enemyMembers:enemyTypesForFamily,
  enemyStats:enemyStatsAtLevel,itemRules:itemDropRulesByCategory,
  weaponDamage:scaleWeaponDamage,itemStat:copyItemStat,pcMs:combatRules.pcMs});
