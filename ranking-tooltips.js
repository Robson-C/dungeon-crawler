"use strict";

// Ranking owns separate read-only instances of the game's tooltip styles.
// Inventory reforging, live cooldowns, the player and saved records stay untouched.
function createRankingTooltips(tr){
  const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;};
  const image=(src,cls)=>{const img=make("img",cls);img.src=src;img.alt="";img.draggable=false;img.setAttribute("aria-hidden","true");return img;};
  const root=(id,cls)=>{const el=make("div",cls+" ranking-tooltip");el.id=id;el.hidden=true;el.setAttribute("role","tooltip");document.body.append(el);return el;};
  const itemTip=root("ranking-item-tooltip","game-item-tooltip");
  const skillTip=root("ranking-ability-tooltip","game-ability-tooltip");
  let active=null;
  function hide(){
    if(active)active.button.removeAttribute("aria-describedby");
    active=null;itemTip.hidden=true;skillTip.hidden=true;
  }
  function position(){
    if(!active)return;
    const {button,popup}=active,a=button.getBoundingClientRect(),b=popup.getBoundingClientRect();
    const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight;
    let left=a.left+a.width/2-b.width/2,top=a.top-b.height-10;
    if(top<8)top=a.bottom+10;
    popup.style.left=`${Math.max(8,Math.min(left,w-b.width-8))}px`;
    popup.style.top=`${Math.max(8,Math.min(top,h-b.height-8))}px`;
  }
  function bind(button,popup,render){
    const show=()=>{
      hide();render();popup.setAttribute("lang",tr.locale());popup.hidden=false;
      active={button,popup};button.setAttribute("aria-describedby",popup.id);position();
    };
    button.addEventListener("pointerenter",show);button.addEventListener("focus",show);
    for(const event of ["pointerleave","blur","pointerdown"])button.addEventListener(event,()=>{if(active?.button===button)hide();});
  }
  function equipment(button,item){
    bind(button,itemTip,()=>{
      const meta=make("div","item-tooltip-meta"),rarity=make("span","item-tooltip-rarity",tr.name("rarity",item.rarity,item.rarity));
      rarity.dataset.rarity=({Normal:"normal",Raro:"rare","Épico":"epic"})[item.rarity]||"";
      meta.append(make("span","item-tooltip-level",tr.text("level",{n:Math.floor(item.level)})),make("span","item-tooltip-divider"),rarity);
      const art=make("div","item-tooltip-art"),src=tr.itemIcon(item);
      if(src){const img=image(src,"ranking-tooltip-item-icon");if(item.slot==="weapon")img.dataset.weapon="true";art.append(img);}
      const name=make("strong","item-tooltip-name",tr.itemName(item)),rows=make("div","item-tooltip-status-list");
      for(const line of item.details.filter(line=>!line.startsWith("Habilidade: "))){
        const row=make("div","item-tooltip-stat-row"),stat=tr.detailStat(line);
        if(stat)row.append(image(inventoryStatIcon(stat),"item-tooltip-stat-icon"));
        else row.className+=" ranking-tooltip-unknown-stat";
        row.append(make("span",null,tr.detail(line)));rows.append(row);
      }
      rows.hidden=!rows.children.length;
      const ability=make("div","item-tooltip-ability"),id=tr.savedAbility(item);
      if(id)ability.append(image(tr.skillIcon(id),"item-tooltip-ability-icon"),make("span","item-tooltip-ability-name",tr.name("skill",id,id)));
      else for(const line of item.details.filter(line=>line.startsWith("Habilidade: ")))ability.append(make("span",null,tr.detail(line)));
      ability.hidden=!ability.children.length;
      itemTip.replaceChildren(meta,art,name,rows,make("div","item-tooltip-bottom item-tooltip-divider"),ability);
    });
  }
  function skill(button,saved,record,index){
    const definition=abilityCatalog.find(skill=>skill.id===saved.id);
    if(!definition)return;
    bind(button,skillTip,()=>{
      // Only recorded final attributes and recorded equipment grants participate.
      // The snapshot has no current HP/buffs: show base potency, not an invented
      // missing-Life Berserker bonus or the state of a different live run.
      const actor={...record.stats,race:record.race.id,characterClass:record.characterClass.id,
        legacySkillRules:typeof record.mastery!=="boolean",specialization:record.mastery?specializationByAttribute.power:null};
      const items=record.equipment.map(item=>({grantedAbility:tr.savedAbility(item)}));
      const model=describeAbilityTooltip(definition,actor,{items,key:String(index+1)});
      const local=text=>translateRankingTooltip(text,tr.locale());
      const heading=make("div","ability-tooltip-heading"),labels=make("div");
      labels.append(make("span","ability-tooltip-type",local(model.type)),make("strong","ability-tooltip-name",tr.name("skill",saved.id,saved.name)));
      heading.append(image(model.icon,"ability-tooltip-icon"),labels,make("span","ability-tooltip-key",model.key));
      const description=make("p","ability-tooltip-description",local(model.description)),evolution=make("p","ability-tooltip-evolution",local(model.evolution));evolution.hidden=!model.evolution;
      const resources=make("dl","ability-tooltip-resources");
      for(const [label,value,cls] of [[tr.text("energy"),model.cost,"ability-tooltip-cost"],[local("Recarga"),model.cooldown,"ability-tooltip-cooldown"]]){
        const row=make("div");row.append(make("dt",null,label),make("dd",cls,value));resources.append(row);
      }
      const power=make("div","ability-tooltip-power");power.append(make("span","ability-tooltip-power-label",local(model["power-label"])),make("strong","ability-tooltip-value",local(model.power)));
      skillTip.dataset.ability=definition.id;skillTip.style.setProperty("--ability-color",model.color);
      skillTip.replaceChildren(heading,description,evolution,resources,power,make("p","ability-tooltip-note",local(model.note)));
    });
  }
  window.addEventListener("resize",position);
  window.addEventListener("scroll",hide,true);window.addEventListener("blur",hide);
  window.addEventListener("keydown",event=>{if(event.code==="Escape")hide();});
  document.addEventListener("pointerdown",hide);
  return {equipment,skill,hide};
}
