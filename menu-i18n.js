"use strict";

// This first namespace translates only the main menu. Add other screens when
// their layout and copy are reviewed; never mutate profile/ranking storage.
const gameLanguage = (() => {
  const locales = menuLocales;
  const el = id => document.getElementById(id), menu = el("menu");
  const toggle = el("menu-settings-toggle"), panel = el("menu-settings-panel");
  const select = el("menu-language"), warning = el("menu-language-warning");
  const storageKey = "chaos-crawl.language";
  let locale = "pt-BR", saveFailed = false;
  const listeners = new Set();
  const supported = value => Object.prototype.hasOwnProperty.call(locales, value);
  try { const stored = localStorage.getItem(storageKey); if (supported(stored)) locale = stored; } catch { /* Still usable for this session. */ }

  function apply() {
    const text = locales[locale];
    for (const key of ["play", "help", "catalog", "ranking"]) el(`menu-label-${key}`).textContent = text[`menu.${key}`];
    el("menu-settings-title").textContent = text["settings.title"];
    el("menu-language-label").textContent = text["settings.language"];
    toggle.setAttribute("aria-label", text["settings.title"]);
    toggle.setAttribute("title", text["settings.title"]);
    panel.setAttribute("lang", locale);
    el("menu-settings-close").setAttribute("aria-label", text["settings.close"]);
    el("main-menu-navigation").setAttribute("aria-label", text["menu.navigation"]);
    menu.setAttribute("lang", locale); // Translated screens read this; the document stays pt-BR.
    select.value = locale;
    warning.textContent = text["settings.saveError"];
    warning.hidden = !saveFailed;
  }
  function close(restoreFocus = false) {
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    if (restoreFocus && !menu.hidden) toggle.focus();
  }
  toggle.addEventListener("click", () => {
    if (menu.hidden) return;
    if (!panel.hidden) { close(true); return; }
    panel.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    select.focus();
  });
  el("menu-settings-close").addEventListener("click", () => close(true));
  function setLanguage(value) {
    if (!supported(value)) { select.value = locale; return false; }
    locale = value;
    try { localStorage.setItem(storageKey, locale); saveFailed = false; } catch { saveFailed = true; }
    apply();
    for (const listener of listeners) listener(locale);
    return true;
  }
  select.addEventListener("change", () => setLanguage(select.value));
  document.addEventListener("pointerdown", event => {
    if (!panel.hidden && !panel.contains(event.target) && !toggle.contains(event.target)) close();
  });
  // Close before navigating, preserving each existing destination's own focus.
  for (const id of ["play", "help", "open-game-catalog", "open-ranking"]) el(id).addEventListener("click", () => close());
  window.addEventListener("keydown", event => {
    if (!menu.hidden && !panel.hidden && event.code === "Escape") {
      event.preventDefault(); close(true);
    }
  });
  // This is a nonmodal popover: tabbing to another menu control closes it.
  document.addEventListener("focusin", event => {
    if (!panel.hidden && !panel.contains(event.target) && !toggle.contains(event.target)) close();
  });
  apply();
  return Object.freeze({
    get: () => locale,
    set: setLanguage,
    saved: () => !saveFailed,
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); }
  });
})();
