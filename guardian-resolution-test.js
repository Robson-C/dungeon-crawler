"use strict";
// Optional visual comparison; no gameplay state, pause or persistent preference.
(() => {
  let panel, message, buttons = [], request = 0;
  const doc = document;
  function node(tag,text) { const el = doc.createElement(tag); if(text) el.textContent = text; return el; }
  async function choose(factor) {
    const ownRequest = ++request;
    message.textContent = "Carregando versão… A anterior continua visível.";
    try {
      const applied = await humanGuardianResolutionTest.select(factor);
      if (ownRequest !== request || !applied) return;
      buttons.forEach(([button,value]) => button.setAttribute("aria-pressed", String(value === factor)));
      message.textContent = "Ativa: " + (factor === 1 ? "Original" : factor*100+"%") + ". Tamanho na tela preservado.";
      // Portrait has a render cache. Invalidate only its visual key.
      if (typeof hudPortraitAppearance !== "undefined") hudPortraitAppearance = null;
    } catch (_) {
      if (ownRequest === request) message.textContent = "Não foi possível carregar. A versão anterior foi mantida; tente novamente.";
    }
  }
  function open() {
    if (!panel) {
      panel = node("aside"); panel.id = "guardian-resolution-test";
      panel.setAttribute("aria-label","Comparação de resolução do Humano Guardião");
      for (const event of ["keydown","keyup","pointerdown","pointerup","mousedown","mouseup","click","contextmenu"])
        panel.addEventListener(event,e => e.stopPropagation());
      panel.append(node("strong","Humano / Guardião · F7"));
      panel.append(node("p","Crie Humano + Guardião. Compare parado, correndo e atacando. Só esta combinação muda; armas mantêm a resolução original."));
      const controls = node("div");
      for (const [text,factor] of [["Original",1],["75%",.75],["50%",.5]]) {
        const button = node("button",text); button.type = "button";
        button.setAttribute("aria-pressed",String(factor === humanGuardianResolutionTest.factor));
        button.addEventListener("click",() => choose(factor));
        buttons.push([button,factor]); controls.append(button);
      }
      panel.append(controls);
      message = node("p","Ativa: Original. A criação usa a imagem original; o renderer da partida, inventário e retrato acompanha o teste.");
      message.setAttribute("role","status"); panel.append(message);
      const close = node("button","Ocultar"); close.type = "button";
      close.addEventListener("click",() => { panel.hidden = true; }); panel.append(close);
      doc.body.append(panel);
    } else panel.hidden = !panel.hidden;
  }
  doc.addEventListener("keydown",event => {
    if (event.code !== "F7" || event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
    event.preventDefault(); event.stopPropagation(); open();
  },true);
})();
