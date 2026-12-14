"use strict";

// Live skill controls and the floor caption. Descriptions/evolutions and names
// reuse ranking-tooltip-locales.js and ranking-content-locales.js by stable ID.
// Values in braces are presentation parameters, never gameplay inputs.
const abilityLocales = {
  "pt-BR": {
    floor:"Andar", energy:"Energia", cooldown:"Recarga",
    choose:"Escolher habilidade", close:"Fechar seleção de habilidade",
    picker:"Escolher habilidade · Slot {key}", bar:"Habilidades, teclas de 1 a {count}",
    fixedInstruction:"Habilidade fixa. Clique para usar.", swap:"Clique para usar. Botão direito para trocar.", chooseEmpty:"Clique para escolher.",
    equip:"Equipe um item com habilidade.", slot:"{key}. {name}. {instruction}",
    fixed:"{name} é uma habilidade fixa.",
    notEquipped:"Esta habilidade não está nos equipamentos atuais.",
    assigned:"{name} no espaço {key}. Clique ou pressione {key} para usar.", equipSlot:"Equipe um item com habilidade para usar este slot.",
    cooling:"Habilidade em recarga.", cancelled:"Mira cancelada.", insufficient:"Energia insuficiente.",
    cannotHealDead:"Não é possível curar após a morte.", fullHealth:"Vida já está cheia.", used:"{name} utilizada.",
    aim:"{name} — {mode}. Clique para usar. Clique inválido, botão direito ou Esc cancelam.",
    instant:"Imediata", direction:"Direção", ground:"Local", target:"Alvo"
  },
  en: {
    floor:"Floor", energy:"Energy", cooldown:"Cooldown",
    choose:"Choose ability", close:"Close ability selection",
    picker:"Choose ability · Slot {key}", bar:"Abilities, keys 1 to {count}",
    fixedInstruction:"Fixed ability. Click to use.", swap:"Click to use. Right-click to change.", chooseEmpty:"Click to choose.",
    equip:"Equip an item that grants an ability.", slot:"{key}. {name}. {instruction}",
    fixed:"{name} is a fixed ability.",
    notEquipped:"Your current equipment does not grant this ability.",
    assigned:"{name} in slot {key}. Click or press {key} to use.", equipSlot:"Equip an item that grants an ability to use this slot.",
    cooling:"Ability is on cooldown.", cancelled:"Aiming cancelled.", insufficient:"Not enough Energy.",
    cannotHealDead:"Cannot heal after death.", fullHealth:"Health is already full.", used:"{name} used.",
    aim:"{name} — {mode}. Click to use. An invalid click, right-click or Esc cancels.",
    instant:"Instant", direction:"Direction", ground:"Location", target:"Target"
  },
  es: {
    floor:"Piso", energy:"Energía", cooldown:"Recarga",
    choose:"Elegir habilidad", close:"Cerrar selección de habilidad",
    picker:"Elegir habilidad · Casilla {key}", bar:"Habilidades, teclas del 1 al {count}",
    fixedInstruction:"Habilidad fija. Haz clic para usar.", swap:"Haz clic para usar. Clic derecho para cambiar.", chooseEmpty:"Haz clic para elegir.",
    equip:"Equipa un objeto que otorgue una habilidad.", slot:"{key}. {name}. {instruction}",
    fixed:"{name} es una habilidad fija.",
    notEquipped:"El equipo actual no otorga esta habilidad.",
    assigned:"{name} en la casilla {key}. Haz clic o pulsa {key} para usar.", equipSlot:"Equipa un objeto que otorgue una habilidad para usar esta casilla.",
    cooling:"Habilidad en recarga.", cancelled:"Puntería cancelada.", insufficient:"Energía insuficiente.",
    cannotHealDead:"No puedes curarte después de morir.", fullHealth:"La Vida ya está al máximo.", used:"{name} utilizada.",
    aim:"{name} — {mode}. Haz clic para usar. Un clic inválido, clic derecho o Esc cancela.",
    instant:"Inmediata", direction:"Dirección", ground:"Ubicación", target:"Objetivo"
  },
  ru: {
    floor:"Этаж", energy:"Энергия", cooldown:"Перезарядка",
    choose:"Выбрать умение", close:"Закрыть выбор умения",
    picker:"Выбрать умение · Ячейка {key}", bar:"Умения, клавиши от 1 до {count}",
    fixedInstruction:"Закреплённое умение. Нажмите для применения.", swap:"Левая кнопка — применить, правая — заменить.", chooseEmpty:"Нажмите для выбора.",
    equip:"Наденьте предмет, дающий умение.", slot:"{key}. {name}. {instruction}",
    fixed:"{name} — закреплённое умение.",
    notEquipped:"Текущее снаряжение не даёт этого умения.",
    assigned:"{name} в ячейке {key}. Щёлкните по ней или нажмите {key} для применения.", equipSlot:"Наденьте предмет, дающий умение, чтобы использовать эту ячейку.",
    cooling:"Умение перезаряжается.", cancelled:"Прицеливание отменено.", insufficient:"Недостаточно Энергии.",
    cannotHealDead:"Нельзя исцелиться после смерти.", fullHealth:"Здоровье уже полное.", used:"Использовано: {name}.",
    aim:"{name} — {mode}. Нажмите, чтобы применить. Неверный щелчок, правая кнопка или Esc отменяют прицеливание.",
    instant:"Мгновенно", direction:"Направление", ground:"Место", target:"Цель"
  },
  "zh-CN": {
    floor:"楼层", energy:"能量", cooldown:"冷却",
    choose:"选择技能", close:"关闭技能选择",
    picker:"选择技能 · 栏位 {key}", bar:"技能，按键1至{count}",
    fixedInstruction:"固定技能。点击使用。", swap:"左键使用，右键更换。", chooseEmpty:"点击选择。",
    equip:"装备可赋予技能的物品。", slot:"{key}。{name}。{instruction}",
    fixed:"{name}是固定技能。",
    notEquipped:"当前装备未赋予此技能。",
    assigned:"{name}已放入第{key}栏。点击或按{key}使用。", equipSlot:"装备可赋予技能的物品后才能使用此栏位。",
    cooling:"技能正在冷却。", cancelled:"已取消瞄准。", insufficient:"能量不足。",
    cannotHealDead:"死亡后无法治疗。", fullHealth:"生命已满。", used:"已使用{name}。",
    aim:"{name} — {mode}。点击使用。无效点击、右键或Esc可取消。",
    instant:"即时", direction:"方向", ground:"位置", target:"目标"
  },
  de: {
    floor:"Ebene", energy:"Energie", cooldown:"Abklingzeit",
    choose:"Fähigkeit wählen", close:"Fähigkeitsauswahl schließen",
    picker:"Fähigkeit wählen · Platz {key}", bar:"Fähigkeiten, Tasten 1 bis {count}",
    fixedInstruction:"Feste Fähigkeit. Zum Einsetzen klicken.", swap:"Klicken zum Einsetzen. Rechtsklick zum Wechseln.", chooseEmpty:"Zum Auswählen klicken.",
    equip:"Rüste einen Gegenstand mit einer Fähigkeit aus.", slot:"{key}. {name}. {instruction}",
    fixed:"{name} ist eine feste Fähigkeit.",
    notEquipped:"Die aktuelle Ausrüstung gewährt diese Fähigkeit nicht.",
    assigned:"{name} auf Platz {key}. Zum Einsetzen klicken oder {key} drücken.", equipSlot:"Rüste einen Gegenstand mit einer Fähigkeit aus, um diesen Platz zu nutzen.",
    cooling:"Fähigkeit klingt noch ab.", cancelled:"Zielen abgebrochen.", insufficient:"Nicht genug Energie.",
    cannotHealDead:"Heilung nach dem Tod ist nicht möglich.", fullHealth:"Leben ist bereits voll.", used:"{name} eingesetzt.",
    aim:"{name} — {mode}. Zum Einsetzen klicken. Ein ungültiger Klick, Rechtsklick oder Esc bricht ab.",
    instant:"Sofort", direction:"Richtung", ground:"Position", target:"Ziel"
  },
  fr: {
    floor:"Étage", energy:"Énergie", cooldown:"Recharge",
    choose:"Choisir une compétence", close:"Fermer la sélection de compétence",
    picker:"Choisir une compétence · Emplacement {key}", bar:"Compétences, touches de 1 à {count}",
    fixedInstruction:"Compétence fixe. Cliquez pour l’utiliser.", swap:"Cliquez pour utiliser. Clic droit pour changer.", chooseEmpty:"Cliquez pour choisir.",
    equip:"Équipez un objet qui accorde une compétence.", slot:"{key}. {name}. {instruction}",
    fixed:"{name} est une compétence fixe.",
    notEquipped:"L’équipement actuel n’accorde pas cette compétence.",
    assigned:"{name} dans la case {key}. Cliquez ou appuyez sur {key} pour l’utiliser.", equipSlot:"Équipez un objet qui accorde une compétence pour utiliser cet emplacement.",
    cooling:"Compétence en recharge.", cancelled:"Visée annulée.", insufficient:"Énergie insuffisante.",
    cannotHealDead:"Impossible de se soigner après la mort.", fullHealth:"La Vie est déjà au maximum.", used:"{name} utilisée.",
    aim:"{name} — {mode}. Cliquez pour utiliser. Un clic invalide, un clic droit ou Échap annule.",
    instant:"Immédiate", direction:"Direction", ground:"Position", target:"Cible"
  }
};
