"use strict";

// Read the menu's applied language (including session-only choices). Never
// rewrite snapshots to translate them, and never recalculate historical stats.
function createRankingTranslation() {
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const locale = () => {
    const value = document.getElementById("menu").getAttribute("lang");
    return own(rankingLocales, value) ? value : "pt-BR";
  };
  const text = (key, params = {}) => (rankingLocales[locale()][key] ?? rankingLocales["pt-BR"][key] ?? key)
    .replace(/\{(\w+)\}/g, (all, k) => own(params, k) ? String(params[k]) : all);
  const name = (group, id, fallback) => {
    const names = rankingContentLocales[locale()][group];
    return own(names, id) ? names[id] : fallback;
  };
  const source = rankingContentLocales["pt-BR"];
  const itemIdByName = new Map(Object.entries(source.item).map(([id, value]) => [value, id]));
  const skillIdByName = new Map(Object.entries(source.skill).map(([id, value]) => [value, id]));
  const statsByLabel = new Map(Object.entries(source.stat).map(([id, value]) => [value, id]));
  const integer = value => String(Math.floor(value));
  function detail(line) {
    if (line.startsWith("Habilidade: ")) {
      const saved = line.slice(12), id = skillIdByName.get(saved);
      return text("ability", { name: id ? name("skill", id, saved) : saved });
    }
    // Only replace a known label plus the exact numeric suffix captured in the
    // snapshot. Keep unknown/older text verbatim; do not infer item stats.
    const match = /^(.*?) ([+−-]?\d+(?:[–-]\d+)?)$/.exec(line);
    const key = match && statsByLabel.get(match[1]);
    return key ? `${name("stat", key, match[1])} ${match[2]}` : line;
  }
  return {
    locale, text, name, integer, detail,
    savedAbility: item => {
      const line=item.details.find(line=>line.startsWith("Habilidade: "));
      return line ? skillIdByName.get(line.slice(12)) : null;
    },
    detailStat: line => {
      const match=/^(.*?) ([+−-]?\d+(?:[–-]\d+)?)$/.exec(line);
      return match ? statsByLabel.get(match[1]) : null;
    },
    itemName: item => name("item", itemIdByName.get(item.name), item.name),
    itemIcon: item => itemCatalog.find(definition => definition.id === itemIdByName.get(item.name))?.icon ?? null,
    skillIcon: id => abilityCatalog.some(skill => skill.id === id) ? `assets/abilities/${id}.webp` : null,
    date: (value, short = false) => new Intl.DateTimeFormat(locale(), short
      ? { year: "numeric", month: "2-digit", day: "2-digit" }
      : { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).format(new Date(value)),
    importError(error) {
      const known = {
        "Arquivo de ranking inválido ou incompatível.": "invalidFile",
        "Os dados locais não puderam ser lidos. Eles foram preservados.": "readOnly",
        "Há uma partida com o mesmo identificador e dados diferentes. Nada foi importado.": "conflict"
      };
      return text(error instanceof SyntaxError ? "invalidFile" : (own(known, error?.message) ? known[error.message] : "importError"));
    }
  };
}
