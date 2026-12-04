"use strict";

function createInventoryView(dialog, { getSaleValue, canSell, onSell, onChange, describeAbility, canReforge = () => false }) {
  const bagGrid = dialog.querySelector("#bag-slots");
  const feedback = dialog.querySelector("#inventory-feedback");
  const sellArea = dialog.querySelector("#sell-dropzone");
  const sellHint = dialog.querySelector("#sell-hint");
  const sellTarget = { button: sellArea };
  const defaultSellHint = sellHint.textContent || "Arraste aqui";
  const tooltip = document.getElementById("item-tooltip");
  const tooltipArt = document.getElementById("item-tooltip-art");
  const tooltipName = document.getElementById("item-tooltip-name");
  const tooltipMeta = document.getElementById("item-tooltip-meta");
  const tooltipLevel = document.getElementById("item-tooltip-level");
  const tooltipRarity = document.getElementById("item-tooltip-rarity");
  const tooltipStats = document.getElementById("item-tooltip-stats");
  const tooltipStatusList = document.getElementById("item-tooltip-status-list");
  const tooltipAbility = document.getElementById("item-tooltip-ability");
  const tooltipAbilityIcon = document.getElementById("item-tooltip-ability-icon");
  const tooltipAbilityName = document.getElementById("item-tooltip-ability-name");
  const slotsByButton = new WeakMap();
  let selected = null;
  let drag = null;
  let inspected = null;
  let forge = null;
  let hoverTimer = null;
  let ignoredDragClick = null;
  const forgePanel = document.getElementById("item-reforge");
  const forgeExtra = document.getElementById("reforge-extra");
  const forgeSlot = document.getElementById("reforge-sacrifice");
  const forgeName = document.getElementById("reforge-sacrifice-name");
  const forgeHint = document.getElementById("reforge-hint");
  const forgeConfirm = document.getElementById("reforge-confirm");
  const forgeTarget = { button: forgeSlot };

  function cancelForge() {
    forge?.donorSlot?.button.classList.remove("reforge-reserved");
    forge = null;
    forgePanel.hidden = true;
    forgeConfirm.disabled = true;
    forgeSlot.replaceChildren();
    forgeSlot.removeAttribute("data-occupied");
    forgeSlot.setAttribute("aria-label", "Arraste da mochila o equipamento de sacrifício");
    ignoredDragClick = null;
  }

  function hideTooltip() {
    clearTimeout(hoverTimer);
    hoverTimer = null;
    cancelForge();
    inspected?.button.removeAttribute("aria-describedby");
    inspected = null;
    tooltip.hidden = true;
  }

  function leaveTooltip() {
    if (forge) return;
    if (tooltip.dataset.reforge !== "true") { hideTooltip(); return; }
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => { if (!forge) hideTooltip(); }, 180);
  }

  function positionTooltip() {
    if (!inspected || tooltip.hidden) return;
    const slot = inspected.button.getBoundingClientRect();
    const popup = tooltip.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    const right = slot.right + 12;
    const left = right + popup.width <= width - 8 ? right : slot.left - popup.width - 12;
    tooltip.style.left = `${Math.max(8, Math.min(left, width - popup.width - 8))}px`;
    tooltip.style.top = `${Math.max(8, Math.min(slot.top, height - popup.height - 8))}px`;
  }

  // Small engraved icons share a metallic finish and do not depend on system emoji fonts.
  const statShapes = {
    damage: '<path d="m9 3 13 13-2 2L7 5Zm-3 4 13 13-2 2L4 9Z"/><path d="m3 16 5 5m-2-7 5 5m5-16 5 5m-7-2 5 5" fill="none"/>',
    armor: '<path d="m12 2 9 4-2 10-7 6-7-6L3 6Z"/><path d="m12 5 6 3-1.5 7L12 19.5 7.5 15 6 8Z" fill="#334448"/><path d="M12 5v14.5l4.5-4.5L18 8Z" fill="#8b9591"/>',
    power: '<path d="M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 0-5-2-10 0Z"/><path d="M12 6v14M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1" fill="none" stroke="#3b4442"/>',
    strength: '<path d="m5 17-2-6 3-1V5h3v5-7h3v7-7h3v7-5h3v8l-2 6H8Z"/><path d="M6 10h11M8 19v3h8v-3" fill="none"/>',
    stamina: '<path d="m3 16 4-9 4-1 1 4-3 2 4 2 4-5 4 2-2 8-6 3-8-2Z"/><path d="m7 7 1-4 4 1-1 4"/>',
    willpower: '<path d="m12 2 2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5Z"/><path d="m3 21 5-5m10-1 3 4" fill="none"/>',
    maxHealth: '<path d="M12 21C-4 11 3-3 12 5c9-8 16 6 0 16Z"/><path d="m5 11 4 1 2-4 2 7 2-3h4" fill="none" stroke="#46514c"/>',
    maxEnergy: '<path d="m12 2 8 8-3 10H7L4 10Z"/><path d="m12 2-4 8 4 10 4-10Z" fill="#a1c0c5"/><path d="M4 10h16" fill="none"/>',
    fire: '<path d="M13 2c1 6-7 7-5 13 1-3 4-3 4-6 7 5 8 12 1 13-12 0-12-10-7-15-1 5 2 5 3 2Z"/>',
    ice: '<path d="m12 2 6 9-3 11H9L6 11Z"/><path d="M12 2v20M6 11l6 3 6-3" fill="none" stroke="#566b70"/>',
    poison: '<path d="M12 2C9 7 4 11 4 15a8 8 0 0 0 16 0c0-4-5-8-8-13Z"/><circle cx="9" cy="15" r="1.5" fill="#405447"/><circle cx="15" cy="15" r="1.5" fill="#405447"/><path d="M10 19h4" fill="none" stroke="#405447"/>',
    lightning: '<path d="M13 1 4 14h7l-1 9 10-14h-7Z"/>'
  };
  const statIconUrls = new Map();
  function statIcon(stat) {
    if (!statIconUrls.has(stat)) {
      const element = stat.replace(/Damage|Resistance/g, "");
      const shape = statShapes[stat] || statShapes[element] || statShapes.armor;
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><linearGradient id="metal" x2=".7" y2="1"><stop stop-color="#fff3da"/><stop offset=".45" stop-color="#b9b8ac"/><stop offset=".6" stop-color="#757e7b"/><stop offset="1" stop-color="#e7dac1"/></linearGradient></defs><g fill="url(#metal)" stroke="#c4bba6" stroke-width=".8" stroke-linejoin="round" stroke-linecap="round">' + shape + '</g></svg>';
      statIconUrls.set(stat, "data:image/svg+xml," + encodeURIComponent(svg));
    }
    return statIconUrls.get(stat);
  }

  function showTooltip(slot) {
    if (forge) return;
    hideTooltip();
    if (!dialog.open || drag || !slot.item) return;
    const { item } = slot;
    const icon = slot.icon.cloneNode(true);
    icon.className = "item-tooltip-icon";
    icon.style.rotate = "";
    icon.style.maskImage = "none";
    icon.style.width = item.category === "weapon" ? "140px" : "86px";
    tooltipArt.replaceChildren(icon);
    tooltipName.textContent = item.name;
    const rows = [];
    const damageText = range => `${Math.floor(range.min)}–${Math.floor(range.max)}`;
    const rules = itemDropRulesByCategory[item.category];
    const rarity = item.rarity && rules?.rarities.find(option => option.id === item.rarity);
    tooltipLevel.textContent = item.level === undefined ? "" : `Nível ${Math.floor(item.level)}`;
    tooltipRarity.textContent = rarity?.name || "";
    tooltipRarity.dataset.rarity = item.rarity || "";
    tooltipMeta.hidden = !tooltipLevel.textContent && !tooltipRarity.textContent;
    if (item.damage) rows.push({stat: "damage", text: `Dano ${damageText(item.damage)}`});
    const stats = [...(item.baseStat ? [{extra:item.baseStat,index:null}] : []),
      ...(item.extras ?? []).map((extra,index) => ({extra,index}))];
    for (const {extra,index} of stats) {
      const definition = rules?.extraStats.find(option => option.stat === extra.stat) ||
        (rules?.baseStat?.stat === extra.stat ? rules.baseStat : null);
      if (!definition) continue;
      rows.push({stat: extra.stat, index, text: extra.damage ? `${definition.label} ${damageText(extra.damage)}`
        : `${definition.label} +${Math.floor(extra.value)}`});
    }
    tooltipStats.hidden = !rows.length;
    tooltipStats.textContent = rows.map(row => row.text).join("\n");
    tooltipStatusList.hidden = !rows.length;
    const reforging = canReforge();
    tooltip.dataset.reforge = String(reforging && rows.some(row => row.index != null && canReforgeExtra(item,row.index)));
    tooltipStatusList.setAttribute("aria-hidden", String(tooltip.dataset.reforge !== "true"));
    tooltipStats.setAttribute("aria-hidden", String(tooltip.dataset.reforge === "true"));
    tooltip.setAttribute("role", tooltip.dataset.reforge === "true" ? "group" : "tooltip");
    tooltipStatusList.replaceChildren(...rows.map(({stat, text, index}) => {
      const row = document.createElement("div");
      row.className = "item-tooltip-stat-row";
      const symbol = document.createElement("img");
      symbol.className = "item-tooltip-stat-icon";
      symbol.dataset.stat = stat;
      symbol.src = statIcon(stat);symbol.alt = "";
      symbol.setAttribute("width", "23");symbol.setAttribute("height", "23");
      symbol.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      label.textContent = text;
      row.append(symbol, label);
      if (reforging && index != null && canReforgeExtra(item,index)) {
        row.classList.add("reforgable");
        const die = document.createElement("button");
        die.type = "button";die.className = "reforge-die";die.dataset.extraIndex = String(index);
        die.setAttribute("aria-label", `Reforjar ${text}`);
        die.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><g fill="currentColor"><circle cx="7" cy="7" r="1.4"/><circle cx="17" cy="7" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="7" cy="17" r="1.4"/><circle cx="17" cy="17" r="1.4"/></g></svg>';
        die.addEventListener("click", () => openForge(slot,index,text,die));
        row.append(die);
      }
      return row;
    }));
    const skill = item.grantedAbility && describeAbility(item.grantedAbility);
    tooltipAbility.hidden = !skill;
    tooltipAbilityName.textContent = skill ? skill.name : "";
    if (skill) tooltipAbilityIcon.src = `assets/abilities/${skill.id}.webp`;
    else tooltipAbilityIcon.removeAttribute("src");
    inspected = slot;
    slot.button.setAttribute("aria-describedby", tooltip.id);
    tooltip.hidden = false;
    positionTooltip();
  }

  function openForge(slot, index, text, opener) {
    if (!dialog.open || drag || !canReforge() || !canReforgeExtra(slot.item,index)) return;
    cancelForge();clearTimeout(hoverTimer);select(null);
    forge = { slot, item:slot.item, index, opener, originalExtra:slot.item.extras[index], donorSlot:null, donorItem:null };
    forgeExtra.textContent = text;
    forgeName.textContent = "Arraste um equipamento";
    forgeHint.textContent = "Mesma categoria e raridade igual ou superior. O equipamento será consumido.";
    forgePanel.hidden = false;
    positionTooltip();
  }

  function validDonor(source) {
    return !!forge && canReforge() && bag.includes(source) && source.item !== forge.item &&
      canSacrificeForReforge(forge.item,source.item,forge.index);
  }

  function reserveDonor(source) {
    if (!validDonor(source)) {
      forgeHint.textContent = "Use um item da mochila, da mesma categoria e de raridade igual ou superior.";
      return false;
    }
    forge.donorSlot?.button.classList.remove("reforge-reserved");
    forge.donorSlot = source;forge.donorItem = source.item;
    source.button.classList.add("reforge-reserved");
    const icon = source.icon.cloneNode(true);icon.className = "inventory-icon";
    forgeSlot.replaceChildren(icon);forgeSlot.setAttribute("data-occupied", "");
    forgeSlot.setAttribute("aria-label", `Sacrifício: ${source.item.name}`);
    forgeName.textContent = source.item.name;
    forgeHint.textContent = "Será consumido ao confirmar. O novo atributo pode repetir ou piorar.";
    forgeConfirm.disabled = false;
    return true;
  }

  function confirmForge() {
    if (!forge || drag) return;
    const work = forge, item = work.item, donor = work.donorSlot;
    if (!dialog.open || !canReforge() || work.slot.item !== item ||
        item.extras?.[work.index] !== work.originalExtra || !validDonor(donor) || donor.item !== work.donorItem) {
      hideTooltip();return;
    }
    let replacement;
    try { replacement = rollReforgedExtra(item,work.index); }
    catch { forgeHint.textContent = "Reforja indisponível. Nenhum item foi consumido.";return; }
    if (!replacement) return;
    const previous = item.extras, sacrifice = donor.item;
    hideTooltip();
    donor.item = null;
    item.extras = previous.map((extra,index) => index === work.index ? replacement : extra);
    draw(donor);draw(work.slot);
    try { onChange(); }
    catch {
      item.extras = previous;donor.item = sacrifice;draw(donor);draw(work.slot);
      try { onChange(); } catch { /* Preserve both items even if the refresh remains unavailable. */ }
      feedback.textContent = "Reforja indisponível. Nenhum item foi consumido.";return;
    }
    feedback.textContent = `${item.name} reforjado. ${sacrifice.name} consumido.`;
    showTooltip(work.slot);
  }
  forgeConfirm.addEventListener("click", confirmForge);
  tooltip.addEventListener("pointerenter", () => { clearTimeout(hoverTimer); });
  tooltip.addEventListener("pointerleave", leaveTooltip);
  document.addEventListener("pointerdown", () => { ignoredDragClick = null; }, true);
  document.addEventListener("click", event => {
    if (!forge) return;
    if (ignoredDragClick != null && event.detail !== 0 &&
        (event.pointerId == null || event.pointerId === ignoredDragClick)) {
      ignoredDragClick = null;return;
    }
    if (!forgePanel.contains(event.target) && !forge.opener?.contains(event.target)) hideTooltip();
  });

  function register(button, label, category = null, initialItem = null) {
    const icon = document.createElement("span");
    icon.className = "inventory-icon";
    icon.setAttribute("aria-hidden", "true");
    const slot = { button, icon, label, category, initialItem, item: initialItem };
    slotsByButton.set(button, slot);
    button.addEventListener("click", event => {
      if (event.detail === 0) activate(slot);
    });
    button.addEventListener("pointerdown", event => beginDrag(event, slot));
    button.addEventListener("pointerenter", () => showTooltip(slot));
    button.addEventListener("pointerleave", () => {
      if (inspected === slot && document.activeElement !== button) leaveTooltip();
    });
    button.addEventListener("focus", () => showTooltip(slot));
    button.addEventListener("blur", () => {
      if (inspected === slot) leaveTooltip();
    });
    return slot;
  }

  const equipment = Array.from(dialog.querySelectorAll("[data-equipment]"), button =>
    register(button, button.textContent.trim(), button.dataset.equipment,
      button.dataset.equipment === "weapon" ? gameItems.shortSword : null)
  );
  const bag = Array.from({ length: 30 }, (_, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "bag-slot";
    bagGrid.append(button);
    return register(button, `Mochila ${index + 1}`);
  });

  function draw(slot) {
    const { button, icon, label, category, item } = slot;
    button.setAttribute("aria-label", `${label}: ${item ? item.name : "vazio"}`);
    button.setAttribute("aria-pressed", String(slot === selected));
    button.toggleAttribute("data-occupied", Boolean(item));
    if (item) button.removeAttribute("title");
    else button.title = label;
    if (item) {
      icon.className = "inventory-icon";
      icon.style.background = item.icon ? `url("${item.icon}") center / contain no-repeat` : "";
      icon.style.maskImage = item.icon ? "none" : "";
    icon.style.rotate = item.category === "weapon" ? "-45deg" : "";
      icon.style.setProperty("--painted-icon-position", item.iconPosition ?? "0% 0%");
      icon.style.setProperty("--reference-icon-position", item.referenceIconPosition ?? "0% 0%");
      button.replaceChildren(icon);
    } else if (category) {
      icon.className = "equipment-placeholder";
      icon.removeAttribute("style");
      button.replaceChildren(icon);
    } else {
      button.replaceChildren();
    }
  }

  function select(slot) {
    selected?.button.setAttribute("aria-pressed", "false");
    selected = slot;
    selected?.button.setAttribute("aria-pressed", "true");
  }

  function canMove(source, target) {
    if (!source.item || !target || source === target) return false;
    if (forge) return target === forgeTarget && validDonor(source);
    if (target === sellTarget) return canSell() && saleValue(source.item) > 0;
    if (target.button.hidden) return false;
    const accepts = (slot, item) => !item || !slot.category || slot.category === item.category ||
      (slot.category === "accessory" && ["ring","necklace"].includes(item.category));
    if (target.category) return accepts(target, source.item) && accepts(source, target.item);
    return !source.category || !target.item;
  }

  function moveItem(source, target) {
    if (!target || target === source) return false;
    if (forge && target === forgeTarget) return reserveDonor(source);
    if (target === sellTarget) return sellItem(source);
    if (!canMove(source, target)) {
      feedback.textContent = source.category
        ? "Use um espaço vazio na mochila para desequipar."
        : "Este item não cabe nesse slot.";
      return false;
    }
    const item = source.item;
    hideTooltip();
    // A swapped item goes back to the exact slot vacated by the moving item.
    source.item = target.item;
    target.item = item;
    draw(source);
    draw(target);
    if (source.category || target.category) onChange();
    feedback.textContent = `${item.name} no slot ${target.label}.`;
    return true;
  }

  function saleValue(item) {
    const value = getSaleValue(item);
    return Number.isSafeInteger(value) && value > 0 ? value : 0;
  }

  function sellItem(source) {
    if (!dialog.open || !source.item || !canSell()) return false;
    const item = source.item, value = saleValue(item);
    if (!value) return false;
    hideTooltip();select(null);
    // Remove first so even repeated or reentrant input cannot sell this item twice.
    source.item = null;
    draw(source);
    if (!onSell(item, value)) {
      source.item = item;
      draw(source);
      feedback.textContent = "Venda indisponível.";
      return false;
    }
    onChange();
    feedback.textContent = `${item.name} vendido por ${value} ${value === 1 ? "Pérola" : "Pérolas"} de Mana.`;
    return true;
  }

  function showSaleValue(item) {
    const value = item && saleValue(item);
    sellHint.textContent = value ? `${value} ${value === 1 ? "Pérola" : "Pérolas"} de Mana` : defaultSellHint;
  }

  function activate(target) {
    if (drag || forge) return;
    if (selected === target) {
      select(null);
      feedback.textContent = "Seleção cancelada.";
      return;
    }
    if (!selected) {
      if (!target.item) return;
      select(target);
      feedback.textContent = `${target.item.name} selecionado. Escolha o destino.`;
      return;
    }
    if (moveItem(selected, target)) select(null);
  }

  function beginDrag(event, source) {
    if (drag || !dialog.open || !source.item || !event.isPrimary || event.button !== 0) return;
    const { pointerId, clientX: x, clientY: y } = event;
    if (forge && source.category) return;
    if (!forge) hideTooltip();
    source.button.setPointerCapture(pointerId);
    drag = { source, pointerId, startX: x, startY: y, x, y, ghost: null, target: null };
    document.documentElement.classList.add("holding-item");
  }

  function slotAt(x, y) {
    const hit = document.elementFromPoint(x, y);
    if (forge && hit && forgeSlot.contains(hit)) return forgeTarget;
    if (hit && sellArea.contains(hit)) return sellTarget;
    const button = hit?.closest("button");
    return slotsByButton.get(button);
  }

  function highlightTarget() {
    const slot = slotAt(drag.x, drag.y);
    const target = canMove(drag.source, slot) ? slot : null;
    showSaleValue(target === sellTarget ? drag.source.item : null);
    if (target === drag.target) return;
    drag.target?.button.classList.remove("inventory-drop-target");
    drag.target = target;
    target?.button.classList.add("inventory-drop-target");
  }

  function moveDrag(event) {
    if (!drag || drag.pointerId !== event.pointerId) return;
    drag.x = event.clientX;
    drag.y = event.clientY;
    if (!drag.ghost) {
      if (Math.hypot(drag.x - drag.startX, drag.y - drag.startY) < 5) return;
      select(null);
      const { button, icon } = drag.source;
      const iconStyle = getComputedStyle(icon);
      drag.ghost = icon.cloneNode(true);
      drag.ghost.classList.add("inventory-drag-ghost");
      drag.ghost.style.width = iconStyle.width;
      drag.ghost.style.height = iconStyle.height;
      document.body.append(drag.ghost);
      button.classList.add("inventory-drag-source");
    }
    drag.ghost.style.left = `${drag.x}px`;
    drag.ghost.style.top = `${drag.y}px`;
    highlightTarget();
  }

  function clearDrag() {
    if (!drag) return;
    const { source, ghost, target, pointerId } = drag;
    drag = null;
    document.documentElement.classList.remove("holding-item");
    source.button.classList.remove("inventory-drag-source");
    target?.button.classList.remove("inventory-drop-target");
    showSaleValue(null);
    ghost?.remove();
    if (source.button.hasPointerCapture(pointerId)) source.button.releasePointerCapture(pointerId);
  }

  dialog.addEventListener("pointermove", moveDrag);
  dialog.addEventListener("pointerup", event => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    if (event.button != null && event.button !== 0) { clearDrag(); return; }
    const { source, ghost } = drag;
    const forgePointer = forge && ghost ? drag.pointerId : null;
    const target = ghost && dialog.open ? slotAt(event.clientX, event.clientY) : null;
    clearDrag();
    if (target) moveItem(source, target);
    // Pointer capture may synthesize the click on the source or the dialog.
    // First finish the drop and reserve its item; then ignore only that gesture's click.
    if (forgePointer != null && forge) ignoredDragClick = forgePointer;
  });
  for (const type of ["pointercancel", "lostpointercapture"]) {
    dialog.addEventListener(type, event => {
      if (drag?.pointerId === event.pointerId) clearDrag();
    });
  }
  window.addEventListener("blur", () => {
    clearDrag();
    hideTooltip();
  });
  window.addEventListener("resize", positionTooltip);
  window.addEventListener("scroll", event => {
    if (event.target === window || event.target === document || !tooltip.contains(event.target)) hideTooltip();
  }, true);
  dialog.addEventListener("close", () => {
    clearDrag();
    hideTooltip();
    select(null);
    feedback.textContent = "";
  });
  return {
    setExtraAccessory(enabled) {
      const slot = equipment.find(slot => slot.category === "accessory");
      slot.button.hidden = !enabled;
      dialog.dataset.extraAccessory = String(enabled);
    },
    clearBag() {
      clearDrag();
      hideTooltip();
      select(null);
      for (const slot of bag) {
        slot.item = null;
        draw(slot);
      }
    },
    addItem(item) {
      const slot = bag.find(slot => !slot.item);
      if (!slot) return false;
      slot.item = item;
      draw(slot);
      return true;
    },
    getEquipped(category) {
      return equipment.find(slot => slot.category === category)?.item ?? null;
    },
    getEquippedItems() { return equipment.map(slot => slot.item).filter(Boolean); },
    containsOverlayTarget(target) { return !tooltip.hidden && tooltip.contains(target); },
    reset() {
      clearDrag();
      hideTooltip();
      select(null);
      for (const slot of [...equipment, ...bag]) {
        slot.item = slot.initialItem;
        draw(slot);
      }
      feedback.textContent = "";
      onChange();
    }
  };
}
