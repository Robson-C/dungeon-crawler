"use strict";

// Presentation only. The shared dictionaries use the original item/skill IDs.
// Column order follows creationLanguages: pt-BR, en, es, ru, zh-CN, de, fr.
const inventoryText = (() => {
  const labels = {
    inventory: ["Inventário","Inventory","Inventario","Инвентарь","物品栏","Inventar","Inventaire"],
    equipment: ["Equipamento","Equipment","Equipo","Снаряжение","装备","Ausrüstung","Équipement"],
    bag: ["Mochila","Backpack","Mochila","Рюкзак","背包","Rucksack","Sac à dos"],
    equipped: ["Equipado","Equipped","Equipado","Надето","已装备","Angelegt","Équipé"],
    organize: ["Organizar","Sort","Ordenar","Сортировать","整理","Sortieren","Trier"],
    sortMode: ["Modo de organização","Sort mode","Modo de ordenación","Режим сортировки","排序方式","Sortiermodus","Mode de tri"],
    general: ["Geral","General","General","Общий","通用","Allgemein","Général"],
    category: ["Categoria","Category","Categoría","Категория","类别","Kategorie","Catégorie"],
    name: ["Nome","Name","Nombre","Название","名称","Name","Nom"],
    ascending: ["Crescente","Ascending","Ascendente","По возрастанию","升序","Aufsteigend","Croissant"],
    descending: ["Decrescente","Descending","Descendente","По убыванию","降序","Absteigend","Décroissant"],
    protected: ["Protegido","Protected","Protegido","Под защитой","已保护","Geschützt","Protégé"],
    unprotected: ["Sem proteção","Unprotected","Sin protección","Без защиты","未保护","Ungeschützt","Non protégé"],
    onSwap: ["Ao trocar","On swap","Al cambiar","При замене","更换后","Beim Wechsel","Après échange"],
    equalStats: ["Atributos iguais","Same stats","Mismos atributos","Характеристики равны","属性相同","Gleiche Werte","Mêmes attributs"],
    extraSlot: ["Extra","Extra","Extra","Доп.","额外","Extra","Extra"],
    newSkill: ["Nova habilidade","New skill","Nueva habilidad","Новое умение","新技能","Neue Fähigkeit","Nouvelle compétence"],
    repeatSkill: ["Habilidade repetida","Duplicate skill","Habilidad repetida","Повтор умения","重复技能","Doppelte Fähigkeit","Compétence en double"],
    sameSkill: ["Habilidade mantida","Skill retained","Habilidad conservada","Умение сохранится","保留技能","Fähigkeit bleibt","Compétence conservée"],
    lostSkill: ["Habilidade perdida","Skill lost","Habilidad perdida","Умение исчезнет","失去技能","Fähigkeit entfällt","Compétence perdue"],
    accessory: ["Anel ou colar","Ring or necklace","Anillo o collar","Кольцо или ожерелье","戒指或项链","Ring oder Kette","Anneau ou collier"],
    empty: ["vazio","empty","vacío","пусто","空","leer","vide"],
    level: ["Nível","Level","Nivel","Уровень","等级","Stufe","Niveau"],
    xp: ["XP","XP","EXP","Опыт","经验","EP","XP"],
    spells: ["Feitiços","Spells","Hechizos","Умения","技能","Zauber","Sorts"],
    pearls: ["Pérolas de Mana","Mana Pearls","Perlas de maná","Жемчуг маны","法力珍珠","Manaperlen","Perles de mana"],
    pearl: ["Pérola de Mana","Mana Pearl","Perla de maná","жемчужина маны","法力珍珠","Manaperle","Perle de mana"],
    sell: ["Vender itens","Sell items","Vender objetos","Продать вещи","出售物品","Verkaufen","Vendre des objets"],
    drop: ["Arraste aqui","Drag here","Arrastra aquí","Перетащите сюда","拖入","Hier ablegen","Glissez ici"],
    sold: ["{item} vendido por {price}.","Sold {item} for {price}.","Se vendió {item} por {price}.","Продано: {item}. Получено: {price}.","已出售{item}，获得{price}。","{item} für {price} verkauft.","Vente de {item} pour {price}."],
    saleFailed: ["Venda indisponível.","Cannot sell right now.","No se puede vender ahora.","Продажа недоступна.","暂时无法出售。","Verkauf nicht möglich.","Vente indisponible."],
    picked: ["{item} recolhido.","Picked up {item}.","Has recogido {item}.","Подобрано: {item}.","已拾取{item}。","{item} aufgehoben.","Objet ramassé : {item}."],
    full: ["Mochila cheia.","Backpack full.","Mochila llena.","Рюкзак полон.","背包已满。","Rucksack voll.","Sac à dos plein."],
    cancel: ["Seleção cancelada.","Selection canceled.","Selección cancelada.","Выбор отменён.","已取消选择。","Auswahl aufgehoben.","Sélection annulée."],
    select: ["{item} selecionado. Escolha o destino.","Selected {item}. Choose a slot.","Selección: {item}. Elige el destino.","Выбрано: {item}. Выберите ячейку.","已选中{item}。请选择位置。","{item} ausgewählt. Ziel wählen.","Sélection : {item}. Choisissez une case."],
    moved: ["{item} no slot {slot}.","Moved {item} to {slot}.","{item} en {slot}.","{item} теперь в ячейке «{slot}».","已将{item}移至{slot}。","{item} nach {slot} verschoben.","{item} dans la case {slot}."],
    unequip: ["Use um espaço vazio na mochila para desequipar.","Drag to an empty backpack slot to unequip.","Usa un espacio vacío de la mochila para desequipar.","Чтобы снять предмет, перенесите его в пустую ячейку рюкзака.","请将装备拖到背包空位以卸下。","Zum Ablegen einen freien Platz im Rucksack wählen.","Glissez l’objet dans une case vide du sac pour le retirer."],
    incompatible: ["Este item não cabe nesse slot.","This item does not fit this slot.","Este objeto no encaja aquí.","Эта ячейка не подходит для предмета.","此位置无法放入该物品。","Dieser Gegenstand passt hier nicht hinein.","Cet objet ne convient pas à cette case."],
    reforge: ["Reforjar","Reforge","Reforjar","Перековать","重铸","Umschmieden","Reforger"],
    forgePanel: ["Reforjar atributo extra","Reforge bonus stat","Reforjar atributo extra","Перековка доп. свойства","重铸额外属性","Zusatzwert umschmieden","Reforger un bonus"],
    donorSlot: ["Arraste da mochila o equipamento de sacrifício","Drag the item to sacrifice from your backpack","Arrastra el equipo a sacrificar desde la mochila","Перетащите жертву из рюкзака","从背包拖入要消耗的装备","Opfergegenstand aus dem Rucksack hierher ziehen","Glissez l’objet à sacrifier depuis le sac"],
    donor: ["Sacrifício: {item}","Sacrifice: {item}","Sacrificio: {item}","Жертва: {item}","消耗：{item}","Opfer: {item}","Sacrifice : {item}"],
    dragDonor: ["Arraste um equipamento","Drag equipment here","Arrastra una pieza de equipo","Перетащите предмет","拖入装备","Ausrüstung hier ablegen","Glissez un équipement ici"],
    requirement: ["Mesma categoria e raridade igual ou superior. O equipamento será consumido.","Same type, same or higher rarity. The item will be consumed.","Misma categoría y rareza igual o superior. Se consumirá el objeto.","Та же категория, редкость не ниже. Предмет будет потрачен.","装备须同类且稀有度不低于目标。该装备将被消耗。","Gleiche Art, mindestens gleiche Seltenheit. Der Gegenstand wird verbraucht.","Même catégorie et rareté égale ou supérieure. L’objet sera consommé."],
    invalid: ["Use um item da mochila, da mesma categoria e de raridade igual ou superior.","Use a backpack item of the same type and equal or higher rarity.","Usa un objeto de la mochila de la misma categoría y rareza igual o superior.","Нужен предмет из рюкзака той же категории и не меньшей редкости.","请从背包选择同类且稀有度不低于目标的装备。","Wähle im Rucksack einen Gegenstand gleicher Art und mindestens gleicher Seltenheit.","Choisissez dans le sac un objet de même catégorie et de rareté égale ou supérieure."],
    confirm: ["Será consumido ao confirmar. O novo atributo pode repetir ou piorar.","Confirming consumes this item. The new stat may be the same or worse.","Se consumirá al confirmar. El atributo puede repetirse o empeorar.","При подтверждении предмет исчезнет. Свойство может остаться прежним или стать хуже.","确认后消耗该装备。新属性可能相同或更弱。","Bestätigen verbraucht den Gegenstand. Der Wert kann gleich bleiben oder schlechter werden.","Confirmer consomme cet objet. Le bonus peut rester identique ou diminuer."],
    forgeFailed: ["Reforja indisponível. Nenhum item foi consumido.","Cannot reforge. No items consumed.","No se pudo reforjar. No se consumió ningún objeto.","Перековка недоступна. Предметы сохранены.","无法重铸。未消耗任何物品。","Umschmieden fehlgeschlagen. Nichts verbraucht.","Reforge impossible. Aucun objet consommé."],
    forged: ["{item} reforjado. {donor} consumido.","Reforged {item}. Consumed {donor}.","Se reforjó {item}. Se consumió {donor}.","Перековано: {item}. Потрачено: {donor}.","已重铸{item}，消耗了{donor}。","{item} umgeschmiedet. {donor} verbraucht.","Objet reforgé : {item}. Objet consommé : {donor}."],
    outside: ["Clique fora para cancelar.","Click outside to cancel.","Haz clic fuera para cancelar.","Нажмите вне окна для отмены.","点击外部取消。","Zum Abbrechen daneben klicken.","Cliquez à côté pour annuler."]
  };
  const locale = () => gameLanguage.get();
  const names = () => rankingContentLocales[locale()];
  const t = (key, params = {}) => labels[key][creationLanguages.indexOf(locale())]
    .replace(/\{(\w+)\}/g, (_, id) => params[id]);
  function price(value) {
    const unit = locale() === "ru" && value !== 1 ? "жемчужины маны" : t(value === 1 ? "pearl" : "pearls");
    return value + (locale() === "zh-CN" ? "" : " ") + unit;
  }
  function stat(key, fallback) {
    if (key === "health" || key === "energy") return creationText.text(key);
    return names().stat[key.replace(/Resistance$/, "ResistDetail")] ?? fallback;
  }
  function applyLabels() {
    const el = id => document.getElementById(id);
    for (const id of ["inventory", "open-inventory", "item-tooltip"]) el(id).setAttribute("lang", locale());
    el("inventory").setAttribute("aria-label", t("inventory"));
    el("open-inventory").setAttribute("aria-label", t("inventory") + " (I)");
    el("item-reforge").setAttribute("aria-label", t("forgePanel"));
    const fields = {
      "inventory-button-label":"inventory", "equipment-title":"equipment", "bag-title":"bag",
      "inventory-label-level":"level", "inventory-label-xp":"xp", "inventory-label-spells":"spells",
      "inventory-pearls":"pearls", "inventory-sell":"sell", "reforge-title":"reforge",
      "reforge-confirm":"reforge", "reforge-cancel-hint":"outside"
    };
    for (const [id, key] of Object.entries(fields)) el(id).textContent = t(key);
    for (const key of ["health","energy","armor","strength","stamina","willpower","power",...resistanceKeys]) {
      const label = el("inventory-label-" + key);
      label.textContent = stat(key);
      if (resistanceKeys.includes(key)) {
        const short = el("inventory-abbr-" + key);
        short.textContent = names().stat[key];
        short.title = label.textContent;
      }
    }
  }
  return {
    t, stat, price, applyLabels,
    slot: key => key === "accessory" ? t("accessory") : names().slot[key],
    item: item => names().item[item.id] ?? item.name,
    skill: skill => names().skill[skill.id] ?? skill.name,
    level: n => rankingLocales[locale()].level.replace("{n}", String(n)),
    rarity: name => names().rarity[name] ?? name
  };
})();
