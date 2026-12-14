"use strict";
// Production creation screen, simulated DOM and disposable profile.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { setup } = require("./catalogo-idiomas.cjs");
const { createCanvas, GlobalFonts } = require(require.resolve("@napi-rs/canvas", { paths: [path.dirname(process.execPath)] }));

async function main() {
  const { run, elements, document, window, inventory } = await setup();
  const el = id => elements.get(id);
  const popup = el("title-tooltip");
  const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
  const html = read("index.html");
  const css = read("creation.css") + "\n" + read("style.css");
  const controls = {
    "hero-random":"heroRandom", "race-previous":"racePrevious", "race-next":"raceNext",
    "race-random":"raceRandom", "class-previous":"classPrevious",
    "class-next":"classNext", "class-random":"classRandom"
  };
  for (const id of Object.keys(controls)) {
    const tag = html.match(new RegExp('<button [^>]*id="' + id + '"[^>]*>'))[0];
    assert.match(tag, /tabindex="-1"/);
    assert.doesNotMatch(tag, /\stitle=/);
  }
  // The fixture cannot evaluate CSS pseudo-classes. Guard against the old shared focus rules.
  const focusRules = css.split(/[{}]/).filter(s=>s.includes(":focus-visible")).join("\n");
  assert.doesNotMatch(focusRules, /(?:#hero-random|\.hero-die|\.selector-arrow|\.selector-dice|\.customize button|\.selector-row button)[^,\n]*:focus-visible/);
  inventory.close();
  run("stopGameClock();characterLoading.stop();showMenu()");
  window.matchMedia = () => ({matches:true});
  el("play").dispatch("click");
  for (let i = 0; i < 4; i++) {
    GlobalFonts.registerFromPath(path.join(__dirname,"../assets/creation-localized/noto-serif-sc-"+i+".ttf"),"Creation Noto Serif SC");
  }
  const ctx = createCanvas(320,60).getContext("2d");
  const labels = new Set();
  let checks = 0, widest = 0;
  for (const locale of ["pt-BR","en","es","ru","zh-CN","de","fr"]) {
    run("gameLanguage.set(" + JSON.stringify(locale) + ")");
    assert(popup.hidden);
    ctx.font = "500 13px " + (locale === "zh-CN" ? "Creation Noto Serif SC" : "Lora");
    for (const [id,key] of Object.entries(controls)) {
      const button = el(id);
      const label = button.getAttribute("aria-label");
      assert(label && label === run("creationText.text(" + JSON.stringify(key) + ")"));
      assert.equal(button.getAttribute("title") ?? null, null);
      if (id === "hero-random") {
        if (locale === "pt-BR") assert.equal(label, "Sorteia Tudo");
        labels.add(label);
      }
      const width = Math.ceil(ctx.measureText(label).width) + 32;
      widest = Math.max(widest,width);
      assert(width <= 290, label);
      popup.bounds = {width, height:41};
      button.bounds = {left:1260,top:4,bottom:28,width:20};
      button.dispatch("pointerenter",{pointerType:"touch"});
      assert(popup.hidden);
      button.dispatch("pointerenter",{pointerType:"mouse"});
      assert(!popup.hidden);
      assert.equal(popup.textContent,label);
      assert.equal(popup.getAttribute("lang"),locale);
      assert.equal(parseFloat(popup.style.left) + width,1272);
      assert.equal(popup.style.top,"36px");
      button.bounds = {left:0,top:200,bottom:228,width:20};
      window.dispatch("resize");
      assert.equal(popup.style.left,"8px");
      assert.equal(popup.style.top,"151px");
      button.dispatch("pointerleave");
      assert(popup.hidden);
      button.dispatch("pointerenter");
      button.dispatch("pointerdown");
      button.focus();
      assert(popup.hidden);
      button.dispatch("click");
      button.dispatch("pointerleave");
      const before = run("JSON.stringify([characterSelection().race.value,characterSelection().characterClass.value,titleProgress.getProfile()])");
      for (const shiftKey of [false,true]) {
        let blocked = false;
        document.dispatch("keydown",{target:button,key:"Tab",code:"Tab",shiftKey,preventDefault(){blocked=true;}});
        assert(blocked);
        button.dispatch("focus");
        assert(popup.hidden);
      }
      assert.equal(run("JSON.stringify([characterSelection().race.value,characterSelection().characterClass.value,titleProgress.getProfile()])"),before);
      checks++;
    }
    el("hero-random").dispatch("pointerenter");
    assert(!popup.hidden);
  }
  assert.equal(labels.size,7);
  window.dispatch("blur");
  assert(popup.hidden);
  window.dispatch("focus");
  el("race-next").dispatch("pointerenter");
  el("class-next").dispatch("pointerenter");
  el("race-next").dispatch("pointerleave");
  assert.equal(popup.textContent, el("class-next").getAttribute("aria-label"));
  el("class-next").dispatch("pointercancel");
  assert(popup.hidden);
  el("hero-random").dispatch("pointerenter");
  window.dispatch("keydown",{code:"Escape"});
  assert(popup.hidden);
  assert(el("character-create").hidden);
  console.log(JSON.stringify({passed:true,checks,widest,tabAndShiftTab:true,nativeBrowser:false}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
