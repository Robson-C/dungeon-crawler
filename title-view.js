"use strict";

function createTitleView({ progress, select, changed, canInspect }) {
  const grid = document.getElementById("title-slots");
  const tooltip = document.getElementById("title-tooltip");
  const selectedName = document.getElementById("title-trait-name");
  const selectedEffect = document.getElementById("title-trait-description");
  const buttons = new Map();
  // Real additions to titleCatalog consume these vacancies automatically.
  const displaySlots = 5 * 7;
  const vacancies = [];
  let tooltipSource = null;

  function hideTooltip() {
    tooltipSource?.removeAttribute("aria-describedby");
    tooltipSource = null;
    tooltip.hidden = true;
    tooltip.textContent = "";
  }
  function positionTooltip() {
    if (!tooltipSource || tooltip.hidden) return;
    const anchor = tooltipSource.getBoundingClientRect(), popup = tooltip.getBoundingClientRect();
    const width = document.documentElement.clientWidth, height = document.documentElement.clientHeight;
    const left = anchor.left + (anchor.width - popup.width) / 2;
    let top = anchor.top - popup.height - 8;
    if (top < 8) top = anchor.bottom + 8;
    tooltip.style.left = `${Math.max(8, Math.min(left, width - popup.width - 8))}px`;
    tooltip.style.top = `${Math.max(8, Math.min(top, height - popup.height - 8))}px`;
  }
  function showTooltip(button, text) {
    hideTooltip();
    if (!canInspect() || !text) return;
    tooltipSource = button;
    tooltip.textContent = text;
    tooltip.setAttribute("lang", globalThis.creationText?.locale() ?? "pt-BR");
    tooltip.hidden = false;
    if (text !== button.getAttribute("aria-label")) button.setAttribute("aria-describedby", tooltip.id);
    positionTooltip();
  }
  // A moving highlight does not change the selected title or its bonuses.
  let rollingButton = null;
  function highlightRoll(id) {
    rollingButton?.classList.remove("rolling-title");
    rollingButton = buttons.get(id) ?? null;
    if (rollingButton) {
      grid.classList.add("rolling-titles");
      rollingButton.classList.add("rolling-title");
    } else {
      grid.classList.remove("rolling-titles");
    }
  }
  function refresh() {
    hideTooltip();
    for (const slot of vacancies) slot.textContent = globalThis.creationText?.text("vacantTitle") ?? "Livre";
    for (const title of progress.listTitles()) {
      const button = buttons.get(title.id);
      const unknown = title.group === "mission";
      button.dataset.unlocked = String(title.unlocked);
      button.dataset.state = title.unlocked ? "unlocked" : unknown ? "unknown" : "locked";
      const displayed = globalThis.creationText?.title(title) ?? title;
      button.textContent = title.unlocked ? displayed.name : unknown ? "?" : "";
      button.disabled = !title.unlocked;
      button.setAttribute("aria-disabled", String(!title.unlocked));
      button.setAttribute("aria-pressed", String(title.selected));
      button.setAttribute("aria-label", title.unlocked ? displayed.name : globalThis.creationText?.text(unknown ? "unknown" : "locked") ?? (unknown ? "Título desconhecido" : "Título bloqueado"));
    }
    const selected = getTitleDefinition(progress.getProfile().selectedTitle);
    selectedName.hidden = selectedEffect.hidden = !selected;
    const displayed = selected ? globalThis.creationText?.title(selected) ?? selected : null;
    selectedName.textContent = displayed?.name ?? "";
    selectedEffect.textContent = displayed?.description ?? "";
  }
  function bindTooltip(button, getText, { pointerOnly = false } = {}) {
    const show = () => showTooltip(button, getText());
    button.addEventListener("pointerenter", event => {
      if (!pointerOnly || event.pointerType !== "touch") show();
    });
    if (!pointerOnly) button.addEventListener("focus", show);
    for (const event of ["pointerleave", "blur", "pointerdown", "pointercancel"]) button.addEventListener(event, () => {
      if (tooltipSource === button) hideTooltip();
    });
  }
  function bindControlTooltip(button) {
    // Read the current translation on hover. Click focus must never reopen this popup.
    bindTooltip(button, () => button.getAttribute("aria-label"), { pointerOnly: true });
  }
  for (const title of titleCatalog) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "title-slot";
    button.dataset.titleId = title.id;
    // Only unlocked titles reveal their name or effect, including to assistive technology.
    button.addEventListener("click", () => {
      hideTooltip();
      const unlocked = progress.getProfile().unlockedTitles.includes(title.id);
      if (!unlocked || !canInspect()) return;
      const next = !rollingButton && progress.getProfile().selectedTitle === title.id ? null : title.id;
      if (select(next)) changed();
    });
    bindTooltip(button, () => {
      if (!progress.getProfile().unlockedTitles.includes(title.id)) return "";
      return globalThis.creationText?.title(title).description ?? title.description;
    });
    buttons.set(title.id, button);
    grid.append(button);
  }
  for (let i = titleCatalog.length; i < displaySlots; i++) {
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = "title-slot";
    slot.dataset.state = "vacant";
    slot.disabled = true;
    slot.setAttribute("aria-disabled", "true");
    bindTooltip(slot, () => slot.textContent);
    vacancies.push(slot);
    grid.append(slot);
  }
  function showReward(receipt) {
    endScreen.reward(receipt);
    refresh();
  }
  window.addEventListener("resize", positionTooltip);
  window.addEventListener("scroll", hideTooltip, true);
  window.addEventListener("blur", hideTooltip);
  window.addEventListener("keydown", event => { if (event.code === "Escape") hideTooltip(); });
  document.addEventListener("pointerdown", hideTooltip);
  refresh();
  return { refresh, highlightRoll, hideTooltip, bindControlTooltip, showReward };
}
