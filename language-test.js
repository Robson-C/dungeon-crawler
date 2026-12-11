"use strict";

// Temporary developer strip. Remove its HTML/imports to hide it for release;
// the normal gear remains the player's language control.
(() => {
  const select=document.getElementById("language-test-select");
  const warning=document.getElementById("language-test-warning");
  function sync(){
    const locale=gameLanguage.get();
    select.value=locale;
    warning.textContent=menuLocales[locale]["settings.saveError"];
    warning.setAttribute("lang",locale);
    warning.hidden=gameLanguage.saved();
  }
  select.addEventListener("change",()=>{gameLanguage.set(select.value);sync();});
  gameLanguage.subscribe(sync);
  sync();
})();
