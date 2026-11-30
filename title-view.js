"use strict";

function createTitleView({ progress, select, changed, canInspect }) {
  const grid = document.getElementById("title-slots");
  const tooltip = document.getElementById("title-tooltip");
  const selectedName = document.getElementById("title-trait-name");
  const selectedEffect = document.getElementById("title-trait-description");
  const reward = document.getElementById("end-title-reward");
  const rewardLabel = document.getElementById("end-title-label");
  const rewardName = document.getElementById("end-title-name");
  const rewardEffect = document.getElementById("end-title-effect");
  const rewardSave = document.getElementById("end-title-save");
  const buttons = new Map();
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
  function showTooltip(button, title) {
    hideTooltip();
    if (!canInspect() || !progress.getProfile().unlockedTitles.includes(title.id)) return;
    tooltipSource = button;
    // Requirements and locked/unlocked status never enter the tooltip content.
    tooltip.textContent = title.description;
    tooltip.hidden = false;
    button.setAttribute("aria-describedby", tooltip.id);
    positionTooltip();
  }
  function refresh() {
    hideTooltip();
    for (const title of progress.listTitles()) {
      const button = buttons.get(title.id);
      const unknown = title.group === "mission";
      button.dataset.unlocked = String(title.unlocked);
      button.dataset.state = title.unlocked ? "unlocked" : unknown ? "unknown" : "locked";
      button.textContent = title.unlocked ? title.name : unknown ? "?" : "";
      button.disabled = !title.unlocked;
      button.setAttribute("aria-disabled", String(!title.unlocked));
      button.setAttribute("aria-pressed", String(title.selected));
      button.setAttribute("aria-label", title.unlocked ? title.name : unknown ? "Título desconhecido" : "Título bloqueado");
    }
    const selected = getTitleDefinition(progress.getProfile().selectedTitle);
    selectedName.hidden = selectedEffect.hidden = !selected;
    selectedName.textContent = selected?.name ?? "";
    selectedEffect.textContent = selected?.description ?? "";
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
      const next = progress.getProfile().selectedTitle === title.id ? null : title.id;
      if (select(next)) changed();
    });
    for (const event of ["pointerenter", "focus"]) button.addEventListener(event, () => showTooltip(button, title));
    for (const event of ["pointerleave", "blur", "pointerdown"]) button.addEventListener(event, () => {
      if (tooltipSource === button) hideTooltip();
    });
    buttons.set(title.id, button);
    grid.append(button);
  }
  function showReward(receipt) {
    reward.hidden = !receipt || !["unlocked", "exhausted"].includes(receipt.status);
    if (reward.hidden) return;
    const title = getTitleDefinition(receipt.titleId);
    rewardLabel.textContent = title ? "Título liberado" : "Faixa de títulos completa";
    rewardName.hidden = !title;
    rewardName.textContent = title?.name ?? "";
    rewardEffect.textContent = title?.description ?? "Todos os títulos desta faixa já foram liberados.";
    rewardSave.hidden = receipt.saved;
    rewardSave.textContent = receipt.saved ? "" : "Não foi possível salvar o perfil. Os desbloqueios estão disponíveis nesta sessão.";
    refresh();
  }
  window.addEventListener("resize", positionTooltip);
  window.addEventListener("scroll", hideTooltip, true);
  window.addEventListener("blur", hideTooltip);
  window.addEventListener("keydown", event => { if (event.code === "Escape") hideTooltip(); });
  document.addEventListener("pointerdown", hideTooltip);
  refresh();
  return { refresh, hideTooltip, showReward };
}
