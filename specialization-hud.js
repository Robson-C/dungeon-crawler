// Same language order as the character sheet. No HUD timers or extra combat state.
function createSpecializationHud(canvas, available) {
  const labels = {
    momentum: ["Ímpeto", "Momentum", "Ímpetu", "Импульс", "势如破竹", "Schwung", "Élan"],
    vitality: ["Vitalidade", "Vitality", "Vitalidad", "Живучесть", "活力", "Vitalität", "Vitalité"],
    overcharge: ["Sobrecarga", "Overcharge", "Sobrecarga", "Перегрузка", "超载", "Überladung", "Surcharge"],
    mastery: ["Maestria", "Mastery", "Maestría", "Мастерство", "精通", "Meisterschaft", "Maîtrise"],
    none: ["Sem especialização", "No specialization", "Sin especialización", "Нет специализации", "无专精", "Keine Spezialisierung", "Aucune spécialisation"],
    tie: ["Empate no topo", "Tied attributes", "Empate en cabeza", "Равные характеристики", "最高属性并列", "Gleichstand", "Égalité en tête"]
  };
  const effects = {
    momentum: [
      "Cada acerto básico dá +10% de dano aos próximos ataques básicos e renova os 5 s de duração.",
      "Each basic hit adds 10% damage to subsequent basic attacks and refreshes the 5 s duration.",
      "Cada golpe básico acertado añade un 10% de daño a los siguientes ataques básicos y renueva los 5 s.",
      "Каждое обычное попадание усиливает следующие обычные атаки на 10% и обновляет время действия до 5 с.",
      "每次普通攻击命中后，后续普攻伤害提高10%，持续时间刷新为5秒。",
      "Jeder Standardtreffer erhöht den Schaden der nächsten Standardangriffe um 10 % und erneuert die Dauer von 5 s.",
      "Chaque coup de base réussi ajoute 10 % de dégâts aux attaques de base suivantes et renouvelle la durée de 5 s."
    ],
    vitality: [
      "A Vida se regenera mais rápido. O limite natural sobe de 3% para 5% por segundo.",
      "Health regenerates faster. The natural cap rises from 3% to 5% per second.",
      "La Vida se regenera más rápido. El límite natural sube del 3% al 5% por segundo.",
      "Здоровье восстанавливается быстрее. Предел естественного восстановления растёт с 3% до 5% в секунду.",
      "生命恢复加快，自然恢复上限从每秒3%提高至5%。",
      "Leben regeneriert sich schneller. Die natürliche Obergrenze steigt von 3 % auf 5 % pro Sekunde.",
      "La Vie se régénère plus vite. Le plafond naturel passe de 3 % à 5 % par seconde."
    ],
    ghost: [
      "O Fantasma usa Vigor no lugar de Vontade para regenerar Energia. O limite continua em 3% por segundo.",
      "The Ghost uses Vigor instead of Will to regenerate Energy. The cap stays at 3% per second.",
      "El Fantasma usa Vigor en vez de Voluntad para regenerar Energía. El límite sigue en un 3% por segundo.",
      "У призрака восстановление энергии зависит от стойкости вместо воли. Предел остаётся 3% в секунду.",
      "幽灵改用体魄而非意志来恢复能量，上限仍为每秒3%。",
      "Beim Geist bestimmt Vitalität statt Wille die Energieregeneration. Die Grenze bleibt bei 3 % pro Sekunde.",
      "Le Fantôme régénère son Énergie grâce à la Vigueur plutôt qu’à la Volonté. Le plafond reste à 3 % par seconde."
    ],
    overcharge: [
      "Use habilidades antes do fim da recarga. Quanto mais tempo faltar, maior o custo, até 250% da Energia habitual.",
      "Use skills before their cooldown ends. The more time left, the higher the cost, up to 250% of the usual Energy cost.",
      "Usa habilidades antes de que termine la recarga. Cuanto más tiempo falte, mayor será el coste, hasta un 250% del normal.",
      "Применяйте умения до конца перезарядки. Чем больше времени осталось, тем выше расход энергии, вплоть до 250% от обычного.",
      "可提前使用冷却中的技能。剩余冷却时间越长，能量消耗越高，最高为正常消耗的250%。",
      "Nutze Fähigkeiten vor Ende der Abklingzeit. Je länger die Restzeit, desto höher die Kosten, bis zu 250 % des normalen Energiebedarfs.",
      "Utilisez vos compétences avant la fin de la recharge. Plus il reste de temps, plus le coût augmente, jusqu’à 250 % du coût normal en Énergie."
    ],
    mastery: [
      "Ao usar uma habilidade, você ativa também o efeito destacado em laranja na descrição.",
      "Using a skill also triggers the upgrade shown in orange in its description.",
      "Al usar una habilidad, también activas la mejora resaltada en naranja en su descripción.",
      "При применении умения срабатывает и улучшение, выделенное оранжевым в описании.",
      "使用技能时，同时触发说明中以橙色标出的强化效果。",
      "Beim Einsatz einer Fähigkeit wird auch die orange markierte Verbesserung aus ihrer Beschreibung aktiv.",
      "Chaque compétence utilisée déclenche aussi l’amélioration indiquée en orange dans sa description."
    ],
    none: [
      "Dois ou mais atributos dividem o primeiro lugar. Para ativar uma especialização, um deles precisa liderar sozinho, sem contar equipamentos e efeitos temporários.",
      "Your highest attributes are tied. One must lead on its own, excluding equipment and temporary effects.",
      "Hay un empate entre tus atributos más altos. Uno debe superar a los demás sin contar equipo ni efectos temporales.",
      "Несколько характеристик делят первое место. Одна должна быть выше остальных без учёта снаряжения и временных эффектов.",
      "多项属性并列最高。只有单项属性最高时才能激活专精，不计装备和临时效果。",
      "Deine höchsten Attribute liegen gleichauf. Ein Attribut muss ohne Ausrüstung und vorübergehende Effekte allein führen.",
      "Vos meilleurs attributs sont à égalité. Un seul doit dominer, hors équipement et effets temporaires."
    ]
  };

  const hud = document.getElementById("player-hud");
  const badge = document.getElementById("specialization-badge");
  const tip = document.getElementById("specialization-tooltip");
  const stat = document.getElementById("specialization-stat");
  const name = document.getElementById("specialization-name");
  const effect = document.getElementById("specialization-effect");
  const bonus = document.getElementById("specialization-bonus");
  let lastKey, lastLocale, lastLevel;
  function hide() { if (!tip.hidden) tip.hidden = true; }
  function update(hero, now) {
    if (!tip.hidden && !available()) hide();
    const mode = hero.specialization || "none";
    const key = mode === "vitality" && hero.race === "ghost" ? "ghost" : mode;
    const level = momentumLevel(hero, now);
    const locale = creationText.locale();
    if (key === lastKey && locale === lastLocale && level === lastLevel) return;
    lastKey = key;
    lastLocale = locale;
    lastLevel = level;
    const i = creationLanguages.indexOf(locale);
    const attr = specializationAttributes.find(a => specializationByAttribute[a] === mode);
    tip.setAttribute("lang", locale);
    hud.dataset.specialization = mode;
    badge.dataset.level = String(level);
    stat.textContent = attr ? creationText.stat(attr) : labels.tie[i];
    name.textContent = labels[mode][i];
    effect.textContent = effects[key][i];
    bonus.hidden = mode !== "momentum";
    bonus.textContent = bonus.hidden ? "" :
      level + " / " + momentumRules.maxLevel + "   ·   +" + Math.round(level * momentumRules.bonusPerLevel * 100) + "%";
    badge.setAttribute("aria-label", name.textContent + (bonus.hidden ? "" : " " + bonus.textContent));
  }

  // Keep the entire HUD transparent to world commands, even over the emblem.
  canvas.addEventListener("pointermove", event => {
    if (!available() || event.pointerType === "touch" || event.buttons) return hide();
    const r = badge.getBoundingClientRect();
    const outside = event.clientX < r.left || event.clientX >= r.left + r.width ||
      event.clientY < r.top || event.clientY >= r.top + r.height;
    if (tip.hidden !== outside) tip.hidden = outside;
  });
  canvas.addEventListener("pointerleave", hide);
  canvas.addEventListener("pointerdown", hide);
  badge.addEventListener("focus", () => { if (available()) tip.hidden = false; });
  badge.addEventListener("blur", hide);
  document.addEventListener("keydown", event => { if (event.key === "Escape") hide(); });
  window.addEventListener("blur", hide);
  window.addEventListener("resize", hide);
  return { update, hide };
}
