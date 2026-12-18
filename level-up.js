"use strict";

// Presentation only. The game owns the pending points, base values and pause.
function createLevelUpView(dialog, stats) {
  const labels = {
    title: ["Nível # alcançado", "Level # reached", "Nivel # alcanzado", "Достигнут уровень #", "达到 # 级", "Stufe # erreicht", "Niveau # atteint"],
    points: ["Pontos disponíveis:", "Available points:", "Puntos disponibles:", "Доступные очки:", "可用点数：", "Verfügbare Punkte:", "Points disponibles :"],
    paused: ["Partida pausada", "Game paused", "Partida en pausa", "Игра на паузе", "游戏暂停", "Spiel pausiert", "Partie en pause"],
    strength: ["Aumenta o dano dos ataques básicos.", "Increases basic attack damage.", "Aumenta el daño de los ataques básicos.", "Увеличивает урон обычных атак.", "提高普通攻击伤害。", "Erhöht den Schaden von Standardangriffen.", "Augmente les dégâts des attaques de base."],
    stamina: ["Aumenta a Vida e sua regeneração.", "Raises Health and its regeneration.", "Aumenta la Vida y su regeneración.", "Повышает здоровье и его восстановление.", "提高生命值和生命恢复速度。", "Erhöht Leben und Lebensregeneration.", "Augmente la vie et sa régénération."],
    ghost: ["Aumenta a Energia máxima.", "Raises maximum Energy.", "Aumenta la Energía máxima.", "Повышает максимум энергии.", "提高能量上限。", "Erhöht die maximale Energie.", "Augmente l’énergie maximale."],
    willpower: ["Aumenta a Energia e sua regeneração.", "Raises Energy and its regeneration.", "Aumenta la Energía y su regeneración.", "Повышает энергию и её восстановление.", "提高能量和能量恢复。", "Erhöht Energie und Energieregeneration.", "Augmente l’énergie et sa régénération."],
    power: ["Aumenta o dano das habilidades.", "Increases skill damage.", "Aumenta el daño de las habilidades.", "Увеличивает урон умений.", "提高技能伤害。", "Erhöht den Schaden von Fähigkeiten.", "Augmente les dégâts des compétences."]
  };
  const el = id => document.getElementById("level-up-" + id);
  const lines = [el("title"), ...stats.flatMap(key => ["name", "value", "tip"].map(part => el(key + "-" + part)))];
  let level, race;

  function fit() {
    if (!dialog.open || !dialog.clientWidth) return;
    for (const line of lines) line.style.removeProperty("font-size");
    const changes = [];
    for (const line of lines) {
      if (!line.clientWidth || line.scrollWidth <= line.clientWidth) continue;
      const size = parseFloat(getComputedStyle(line).fontSize);
      changes.push([line, size * line.clientWidth / line.scrollWidth * .98]);
    }
    for (const [line, size] of changes) line.style.fontSize = size + "px";
  }

  function update(number, origin) {
    level = number;
    race = origin;
    const locale = creationText.locale();
    const index = creationLanguages.indexOf(locale);
    dialog.setAttribute("lang", locale);
    el("title").textContent = labels.title[index].replace("#", level);
    el("counter").textContent = labels.points[index];
    el("prompt").textContent = labels.paused[index];
    for (const key of stats) {
      const name = creationText.stat(key);
      const tip = key === "stamina" && race === "ghost" ? "ghost" : key;
      el(key + "-name").textContent = name;
      el(key + "-tip").textContent = labels[tip][index];
      el(key).setAttribute("aria-label", "+1 " + name);
    }
    document.fonts?.ready.then(fit);
  }

  gameLanguage.subscribe(() => {
    if (!dialog.open) return;
    update(level, race);
    fit();
  });
  window.addEventListener("resize", fit);
  return { update, fit };
}
