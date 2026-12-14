"use strict";

// Read-only presentation. Keep the last receipts to repaint after a locale change
// or an asynchronous ranking update without awarding or saving a run twice.
const endScreen = (() => {
  const el = id => document.getElementById(id);
  const screen = el("end");
  const text = key => endLabels[key][creationLanguages.indexOf(creationText.locale())];
  const rankingText = key => rankingLocales[creationText.locale()][key];
  let summary, lastReward, lastRecords;

  function fit() {
    if (screen.hidden || !screen.clientWidth) return;
    const lines = screen.querySelectorAll("h2,button,dt,dd,#end-origin,#end-equipped-title,#end-score,#end-total-label,#end-records p,#end-title-name,#end-title-label,#end-title-effect,#end-title-save");
    for (const line of lines) line.style.removeProperty("font-size");
    const sizes = [];
    for (const line of lines) {
      if (!line.clientWidth || !line.clientHeight) continue;
      if (line.scrollWidth <= line.clientWidth && line.scrollHeight <= line.clientHeight) continue;
      const style = getComputedStyle(line);
      const padding = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
      const ratio = Math.min((line.clientWidth - padding) / (line.scrollWidth - padding), line.clientHeight / line.scrollHeight);
      if (ratio > 0 && ratio < 1) sizes.push([line, parseFloat(style.fontSize) * ratio * .98]);
    }
    for (const [line, size] of sizes) line.style.fontSize = size + "px";
  }

  function reward(receipt) {
    lastReward = receipt;
    const title = getTitleDefinition(receipt?.titleId);
    const unlocked = receipt?.status === "unlocked" && title;
    const translated = unlocked && creationText.title(title);
    el("end-title-label").textContent = text(unlocked ? "unlock" : "complete");
    el("end-title-name").hidden = !unlocked;
    el("end-title-name").textContent = translated?.name ?? "";
    el("end-title-effect").textContent = translated?.description ?? text("exhausted");
    const warning = el("end-title-save");
    warning.hidden = receipt?.saved !== false;
    warning.textContent = warning.hidden ? "" : text("unsaved");
  }

  function records(result) {
    lastRecords = result;
    const target = el("end-records");
    target.replaceChildren();
    const add = (label, className) => {
      const node = document.createElement("p");
      node.textContent = label;
      node.className = className;
      target.append(node);
    };
    if (result.excluded) {
      add(text("test"), "end-notice");
    } else {
      // A global record also beats this combination. Announce each metric once.
      const {newScore, newDepth, newCombinationScore, newCombinationDepth} = result;
      if (newScore && newDepth) add(text("both"), "end-best");
      else if (newScore) add(text("personal"), "end-best");
      else if (newDepth) add(text("bestDepth"), "end-best");
      if (newCombinationScore && !newScore && newCombinationDepth && !newDepth) add(text("comboBoth"), "end-best");
      else if (newCombinationScore && !newScore) add(text("combination"), "end-best");
      else if (newCombinationDepth && !newDepth) add(text("bestComboDepth"), "end-best");
      if (result.pending) add(rankingText("savingRecords"), "end-notice");
      else if (!result.saved) add(text("session"), "end-notice");
    }
    target.hidden = !target.children.length;
    target.dataset.lines = String(target.children.length);
    fit();
  }

  function render() {
    const { score, race, characterClass, titleId, level } = summary;
    const locale = creationText.locale();
    const names = rankingContentLocales[locale];
    const numbers = new Intl.NumberFormat(locale, {maximumFractionDigits:0});
    const title = getTitleDefinition(titleId);
    screen.setAttribute("lang", locale);
    el("end-title").textContent = text("title");
    el("end-origin").textContent = names.race[race] + " · " + names.class[characterClass];
    el("end-equipped-title").textContent = title ? creationText.title(title).name : rankingText("noTitle");
    el("end-level").textContent = rankingText("level").replace("{n}", numbers.format(level));
    for (const key of ["total","depth","defeated","floor","enemy","sale"]) {
      el("end-" + key + "-label").textContent = text(key);
    }
    el("end-score").textContent = numbers.format(score.total);
    el("end-depth").textContent = numbers.format(score.maxDepth).padStart(2, "0");
    el("end-defeated").textContent = numbers.format(score.defeated);
    el("end-floor-score").textContent = numbers.format(score.floorPoints);
    el("end-enemy-score").textContent = numbers.format(score.enemyPoints);
    el("end-sale-score").textContent = numbers.format(score.salePoints);
    el("back-menu").textContent = text("menu");
    el("reset").textContent = text("retry");
    fit();
  }

  function show(score, {race, characterClass, titleId, level}) {
    summary = {score, race, characterClass, titleId, level};
    const visual = characterAppearance(race, characterClass);
    const id = visual.race + "-" + visual.characterClass;
    const hero = el("end-hero");
    hero.dataset.appearance = id;
    hero.style.backgroundImage = 'url("' + characterResolution.preview(id) + '")';
    render();
    document.fonts?.ready.then(fit);
  }

  gameLanguage.subscribe(() => {
    if (screen.hidden || !summary) return;
    if (lastReward) reward(lastReward);
    if (lastRecords) records(lastRecords);
    render();
  });
  window.addEventListener("resize", fit);
  return {show, records, reward};
})();
