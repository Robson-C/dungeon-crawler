"use strict";

// Item values only. No equip/unequip, damage roll or hero recalculation on hover.
function inventoryCardData(item) {
  const rules = itemDropRulesByCategory[item.category];
  const rarity = rules?.rarities.find(option => option.id === item.rarity);
  const rows = [];
  function add(extra, index = null) {
    const {stat, damage, value} = extra;
    const definition = rules?.extraStats.find(option => option.stat === stat) ||
      (rules?.baseStat?.stat === stat ? rules.baseStat : null);
    if (!definition && stat !== "damage") return;
    const min = Math.floor(damage ? damage.min : value);
    const max = Math.floor(damage ? damage.max : value);
    rows.push({stat, index, min, max, fallback:definition?.label,
      value:damage ? min + "–" + max : "+" + min});
  }
  if (item.damage) add({stat:"damage", damage:item.damage});
  if (item.baseStat) add(item.baseStat);
  item.extras?.forEach(add);
  return {rows,rarity};
}

function inventoryStatChanges(candidate, equipped) {
  // One net difference per kind, even when base and extras rolled the same stat.
  // Keep the individual lines for the blacksmith's dice.
  const changes = new Map();
  function count(rows, sign) {
    for (const row of rows) {
      const change = changes.get(row.stat) || {min:0, max:0, entry:null};
      change.min += sign * row.min;
      change.max += sign * row.max;
      if (sign > 0) change.entry = row;
      changes.set(row.stat,change);
    }
  }
  count(equipped,-1);
  count(candidate,1);
  for (const [stat,change] of changes) {
    if (!change.min && !change.max) changes.delete(stat);
  }
  return changes;
}

function inventoryCardIcon(slot) {
  const icon = slot.icon.cloneNode(true);
  icon.className = "item-tooltip-icon";
  icon.style.rotate = "";
  icon.style.maskImage = "none";
  icon.style.width = slot.item.category === "weapon" ? "140px" : "86px";
  return icon;
}

function inventoryStatSymbol(stat) {
  const symbol = document.createElement("img");
  symbol.className = "item-tooltip-stat-icon";
  symbol.dataset.stat = stat;
  symbol.src = inventoryStatIcon(stat);
  symbol.alt = "";
  symbol.setAttribute("width","23");
  symbol.setAttribute("height","23");
  symbol.setAttribute("aria-hidden","true");
  return symbol;
}

function createInventoryComparison(tooltip, equipment, describeAbility) {
  const {t} = inventoryText;
  const cards = [document.getElementById("equipped-tooltip")];
  const heading = document.getElementById("item-comparison-heading");
  const losses = document.getElementById("item-comparison-losses");
  const skillStatus = document.getElementById("item-comparison-skill");
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  };

  function renderEquipped(current,slot, rows, rarity, abilityState) {
    const {item} = slot;
    const title = make("div","comparison-heading",t("equipped")+" · "+(slot.category === "accessory" ? t("extraSlot") : slot.label));
    const meta = make("div","item-tooltip-meta");
    const tier = make("span","item-tooltip-rarity",rarity ? inventoryText.rarity(rarity.name) : "");
    tier.dataset.rarity = item.rarity || "";
    meta.append(make("span","item-tooltip-level",item.level == null ? "" : inventoryText.level(Math.floor(item.level))),
      make("span","item-tooltip-divider"),tier);
    meta.hidden = !rarity && item.level == null;
    const art = make("div","item-tooltip-art");
    art.append(inventoryCardIcon(slot));
    const name = make("strong","item-tooltip-name",inventoryText.item(item));
    const stats = make("div","item-tooltip-status-list");
    stats.hidden = !rows.length;
    for (const row of rows) {
      const line = make("div","item-tooltip-stat-row");
      line.append(inventoryStatSymbol(row.stat),make("span","",inventoryText.stat(row.stat,row.fallback)+" "+row.value));
      stats.append(line);
    }
    current.replaceChildren(title,meta,art,name,stats,make("div","item-tooltip-bottom item-tooltip-divider"));
    const skill = item.grantedAbility && describeAbility(item.grantedAbility);
    if (skill) {
      const line = make("div","item-tooltip-ability");
      const icon = make("img","item-tooltip-ability-icon");
      icon.alt = "";
      icon.src = "assets/abilities/"+skill.id+".webp";
      line.append(icon,make("span","item-tooltip-ability-name",inventoryText.skill(skill)));
      current.append(line);
      if (abilityState) current.append(make("div","comparison-skill "+abilityState,t(abilityState)));
    }
    current.setAttribute("lang",gameLanguage.get());
    current.hidden = false;
  }

  function delta(change) {
    const el = make("span","comparison-delta");
    const number = n => make("span",n > 0 ? "gain" : n < 0 ? "loss" : "",n > 0 ? "+"+n : String(n));
    el.append(number(change.min));
    if (change.min !== change.max) el.append(make("span",""," / "),number(change.max));
    return el;
  }

  function close() {
    for (const card of cards) card.hidden = true;
    heading.hidden = losses.hidden = skillStatus.hidden = true;
    tooltip.removeAttribute("data-comparing");
    tooltip.removeAttribute("data-compact");
    tooltip.style.transform = "";
    losses.replaceChildren();
  }

  function reference(i) {
    if (!cards[i]) {
      const card = make("div","game-item-tooltip equipped-tooltip");
      card.id = "equipped-tooltip-"+(i+1);
      card.setAttribute("role","tooltip");
      document.body.append(card);
      cards.push(card);
    }
    return cards[i];
  }

  function render(slot, rows, forging) {
    close();
    slot.button.setAttribute("aria-describedby",tooltip.id);
    for (const row of rows) {
      row.delta.hidden = true;
      row.delta.replaceChildren();
    }
    if (slot.category || forging) return;
    const item = slot.item;
    const worn = equipment.filter(s => !s.button.hidden && s.item);
    const matches = worn.filter(s => s.item.category === item.category);
    const retained = (target,id) => worn.some(s => s !== target && s.item.grantedAbility === id);
    const skill = item.grantedAbility && describeAbility(item.grantedAbility);
    const skillState = target => retained(target,item.grantedAbility) ? "repeatSkill" :
      target?.item.grantedAbility === item.grantedAbility ? "sameSkill" : "newSkill";
    if (skill && matches.length <= 1) {
      const state = skillState(matches[0]);
      skillStatus.textContent = t(state);
      skillStatus.className = "comparison-skill "+state;
      skillStatus.hidden = false;
    }
    if (!matches.length) return;
    heading.hidden = false;
    heading.replaceChildren(make("span","",t("bag")));
    tooltip.setAttribute("data-comparing","true");
    const describedBy = [tooltip.id];
    matches.forEach((target,index) => {
      const card = reference(index);
      const old = target.item;
      const equipped = inventoryCardData(old);
      const removed = old.grantedAbility && old.grantedAbility !== item.grantedAbility;
      renderEquipped(card,target,equipped.rows,equipped.rarity,
        removed ? (retained(target,old.grantedAbility) ? "sameSkill" : "lostSkill") : null);
      describedBy.push(card.id);
      const changes = inventoryStatChanges(rows,equipped.rows);
      if (matches.length > 1) {
        // Each trade has a different result. Keep the bag card neutral.
        const summary = make("div","comparison-summary");
        summary.append(make("strong","",t("onSwap")));
        for (const [stat,change] of changes) {
          const line = make("div","comparison-difference");
          line.append(make("span","",inventoryText.stat(stat)),delta(change));
          summary.append(line);
        }
        if (!changes.size) summary.append(make("div","",t("equalStats")));
        if (skill) {
          const state = skillState(target);
          summary.append(make("div","comparison-skill "+state,inventoryText.skill(skill)+" · "+t(state)));
        }
        card.append(summary);
      } else {
        for (const [stat,change] of changes) {
          if (change.entry) {
            change.entry.delta.append(delta(change));
            change.entry.delta.hidden = false;
          } else {
            const line = make("div","item-tooltip-stat-row comparison-removed");
            line.append(inventoryStatSymbol(stat),make("span","",inventoryText.stat(stat)),delta(change));
            losses.append(line);
          }
        }
      }
    });
    losses.hidden = !losses.children.length;
    slot.button.setAttribute("aria-describedby",describedBy.join(" "));
  }

  function position(slot) {
    const w = document.documentElement.clientWidth, h = document.documentElement.clientHeight;
    const visible = [tooltip,...cards.filter(card=>!card.hidden)];
    if (visible.length === 1) {
      const box = tooltip.getBoundingClientRect();
      const x = slot.right+12+box.width <= w-8 ? slot.right+12 : slot.left-12-box.width;
      tooltip.style.left = Math.max(8,Math.min(x,w-box.width-8))+"px";
      tooltip.style.top = Math.max(8,Math.min(slot.top,h-box.height-8))+"px";
      return;
    }
    for (const card of visible) {
      card.style.transform = "";
      card.removeAttribute("data-compact");
    }
    const measure = () => {
      const boxes = visible.map(card=>card.getBoundingClientRect());
      return inventoryCardLayout(slot,w,h,visible.length,
        Math.max(...boxes.map(b=>b.width)),Math.max(...boxes.map(b=>b.height)));
    };
    let layout = measure();
    if (layout.scale < .95 || visible.some(el=>el.scrollHeight > el.clientHeight + 1)) {
      for (const card of visible) card.setAttribute("data-compact","true");
      layout = measure();
    }
    visible.forEach((card,i)=>{
      const {x,y} = layout.points[i];
      card.style.left = x+"px";
      card.style.top = y+"px";
      card.style.transform = layout.scale < 1 ? "scale("+layout.scale+")" : "";
    });
  }
  return {render,position,close};
}

// Reserve the hovered slot. Prefer a single row at full size, then use both
// sides or additional rows before reducing the scale. The bag is closest.
function inventoryCardLayout(slot,w,h,count,width,height) {
  const gap=6, margin=8, clearance=12;
  const sides = [
    {room:w-margin-slot.right-clearance,edge:slot.right+clearance,dir:1},
    {room:slot.left-clearance-margin,edge:slot.left-clearance,dir:-1}
  ].sort((a,b)=>b.room-a.room);
  let best;
  for (let cols=count;cols>=1;cols--) {
    const rows=Math.ceil(count/cols);
    const fit=(side,n)=>n ? (side.room-(n-1)*gap)/(n*width) : Infinity;
    for (let first=cols;first>=Math.ceil(cols/2);first--) {
      const scale=Math.min(1,fit(sides[0],first),fit(sides[1],cols-first),
        (h-2*margin-(rows-1)*gap)/(rows*height));
      if (!best || scale>best.scale) best={cols,rows,first,scale};
    }
  }
  const {cols,rows,first,scale}=best;
  const top=Math.max(margin,Math.min(slot.top,h-margin-rows*height*scale-(rows-1)*gap));
  const points=Array.from({length:count},(_,i)=>{
    const col=i%cols,side=sides[col<first?0:1],offset=col<first?col:col-first;
    const x=side.edge+side.dir*offset*(width*scale+gap)-(side.dir<0?width*scale:0);
    return {x,y:top+Math.floor(i/cols)*(height*scale+gap)};
  });
  return {points,scale};
}
