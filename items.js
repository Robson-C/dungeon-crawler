"use strict";

// Weapon art uses a 256 × 160 canvas, pointing right. The default grip is (40, 80).
// Optional weaponGrip metadata registers irregular handles/tails without changing
// the shared animation, canvas scale, damage or attack range.
const gameItems = {
  shortSword: {
    id: "short-sword",
    category: "weapon",
    name: "Espada de guarda reta",
    damage: { min: 1, max: 5 },
    icon: "assets/short-sword.png",
    weaponSprite: "assets/short-sword.png",
    weaponGrip: [41.2, 80.275]
  },
  curvedSabre: {
    id: "curved-sabre",
    category: "weapon",
    name: "Sabre de lâmina curva",
    damage: { min: 1, max: 2 },
    icon: "assets/sabre-curved.png",
    weaponSprite: "assets/sabre-curved.png"
  },
  crystalSword: {
    id: "crystal-sword",
    category: "weapon",
    name: "Espada de cristal",
    damage: { min: 1, max: 2 },
    icon: "assets/crystal-sword.png",
    weaponSprite: "assets/crystal-sword.png"
  },
  spear: {
    id: "spear",
    category: "weapon",
    name: "Lança",
    damage: { min: 1, max: 2 },
    icon: "assets/spear-cartoon.png",
    weaponSprite: "assets/spear-cartoon.png"
  },
  "adaga-de-osso": {
    "id": "adaga-de-osso",
    "category": "weapon",
    "name": "Adaga de osso",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/adaga-de-osso.png",
    "weaponSprite": "assets/items/adaga-de-osso.png"
  },
  "machado-de-ferro": {
    "id": "machado-de-ferro",
    "category": "weapon",
    "name": "Machado de ferro",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/machado-de-ferro.png",
    "weaponSprite": "assets/items/machado-de-ferro.png"
  },
  "machado-draconico": {
    "id": "machado-draconico",
    "category": "weapon",
    "name": "Machado dracônico",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/machado-draconico.png",
    "weaponSprite": "assets/items/machado-draconico.png"
  },
  "maca-de-bronze": {
    "id": "maca-de-bronze",
    "category": "weapon",
    "name": "Maça de bronze",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/maca-de-bronze.png",
    "weaponSprite": "assets/items/maca-de-bronze.png"
  },
  "martelo-de-pedra": {
    "id": "martelo-de-pedra",
    "category": "weapon",
    "name": "Martelo de pedra",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/martelo-de-pedra.png",
    "weaponSprite": "assets/items/martelo-de-pedra.png"
  },
  "espada-serrilhada": {
    "id": "espada-serrilhada",
    "category": "weapon",
    "name": "Espada serrilhada",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/espada-serrilhada.png",
    "weaponSprite": "assets/items/espada-serrilhada.png"
  },
  "lamina-de-obsidiana": {
    "id": "lamina-de-obsidiana",
    "category": "weapon",
    "name": "Lâmina de obsidiana",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/lamina-de-obsidiana.png",
    "weaponSprite": "assets/items/lamina-de-obsidiana.png"
  },
  "foice-curta": {
    "id": "foice-curta",
    "category": "weapon",
    "name": "Foice curta",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/foice-curta.png",
    "weaponSprite": "assets/items/foice-curta.png"
  },
  "tridente-de-cobre": {
    "id": "tridente-de-cobre",
    "category": "weapon",
    "name": "Tridente de cobre",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/tridente-de-cobre.png",
    "weaponSprite": "assets/items/tridente-de-cobre.png"
  },
  "lanca-de-osso": {
    "id": "lanca-de-osso",
    "category": "weapon",
    "name": "Lança de osso",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/lanca-de-osso.png",
    "weaponSprite": "assets/items/lanca-de-osso.png"
  },
  "cutelo-do-alquimista": {
    "id": "cutelo-do-alquimista",
    "category": "weapon",
    "name": "Cutelo do alquimista",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/cutelo-do-alquimista.png",
    "weaponSprite": "assets/items/cutelo-do-alquimista.png"
  },
  "peixe-parrudo": {
    "id": "peixe-parrudo",
    "category": "weapon",
    "name": "Peixe parrudo",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/peixe-parrudo.png",
    "weaponSprite": "assets/items/peixe-parrudo.png",
    "weaponGrip": [
      50.836,
      81.491
    ]
  },
  "cenoura-gigante": {
    "id": "cenoura-gigante",
    "category": "weapon",
    "name": "Cenoura gigante",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/cenoura-gigante.png",
    "weaponSprite": "assets/items/cenoura-gigante.png",
    "weaponGrip": [
      56.508,
      81.294
    ]
  },
  "pa-de-coveiro": {
    "id": "pa-de-coveiro",
    "category": "weapon",
    "name": "Pá de coveiro",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/pa-de-coveiro.png",
    "weaponSprite": "assets/items/pa-de-coveiro.png",
    "weaponGrip": [
      11.87,
      80.614
    ]
  },
  "frigideira-de-ferro": {
    "id": "frigideira-de-ferro",
    "category": "weapon",
    "name": "Frigideira de ferro",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/frigideira-de-ferro.png",
    "weaponSprite": "assets/items/frigideira-de-ferro.png",
    "weaponGrip": [
      51.742,
      82.157
    ]
  },
  "ancora-partida": {
    "id": "ancora-partida",
    "category": "weapon",
    "name": "Âncora partida",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/ancora-partida.png",
    "weaponSprite": "assets/items/ancora-partida.png",
    "weaponGrip": [
      88.733,
      82.859
    ]
  },
  "espada-montante": {
    "id": "espada-montante",
    "category": "weapon",
    "name": "Espada montante",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/espada-montante.png",
    "weaponSprite": "assets/items/espada-montante.png",
    "weaponGrip": [
      42.233,
      79.371
    ]
  },
  "machado-de-batalha": {
    "id": "machado-de-batalha",
    "category": "weapon",
    "name": "Machado de batalha",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/machado-de-batalha.png",
    "weaponSprite": "assets/items/machado-de-batalha.png",
    "weaponGrip": [
      47.4,
      81.032
    ]
  },
  "martelo-de-guerra": {
    "id": "martelo-de-guerra",
    "category": "weapon",
    "name": "Martelo de guerra",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/martelo-de-guerra.png",
    "weaponSprite": "assets/items/martelo-de-guerra.png",
    "weaponGrip": [
      41.2,
      73.19
    ]
  },
  "alabarda": {
    "id": "alabarda",
    "category": "weapon",
    "name": "Alabarda",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/alabarda.png",
    "weaponSprite": "assets/items/alabarda.png",
    "weaponGrip": [
      29.317,
      76.906
    ]
  },
  "florete": {
    "id": "florete",
    "category": "weapon",
    "name": "Florete",
    "damage": {
      "min": 1,
      "max": 2
    },
    "icon": "assets/items/florete.png",
    "weaponSprite": "assets/items/florete.png",
    "weaponGrip": [
      41.2,
      80.257
    ]
  }
};

const equipmentItems = [
  {
    "id": "elmo-com-viseira",
    "category": "head",
    "name": "Elmo com viseira",
    "icon": "assets/items/elmo-com-viseira.webp"
  },
  {
    "id": "elmo-de-chifres",
    "category": "head",
    "name": "Elmo de chifres",
    "icon": "assets/items/elmo-de-chifres.webp"
  },
  {
    "id": "capuz-em-runas",
    "category": "head",
    "name": "Capuz em runas",
    "icon": "assets/items/capuz-em-runas.webp"
  },
  {
    "id": "diadema-de-ambar",
    "category": "head",
    "name": "Diadema de âmbar",
    "icon": "assets/items/diadema-de-ambar.webp"
  },
  {
    "id": "mascara-de-ossos",
    "category": "head",
    "name": "Máscara de ossos",
    "icon": "assets/items/mascara-de-ossos.webp"
  },
  {
    "id": "elmo-draconico",
    "category": "head",
    "name": "Elmo dracônico",
    "icon": "assets/items/elmo-draconico.webp"
  },
  {
    "id": "capuz-do-explorador",
    "category": "head",
    "name": "Capuz do explorador",
    "icon": "assets/items/capuz-do-explorador.webp"
  },
  {
    "id": "capuz-elemental",
    "category": "head",
    "name": "Capuz elemental",
    "icon": "assets/items/capuz-elemental.webp"
  },
  {
    "id": "touca-do-alquimista",
    "category": "head",
    "name": "Touca do alquimista",
    "icon": "assets/items/touca-do-alquimista.webp"
  },
  {
    "id": "mascara-solar",
    "category": "head",
    "name": "Máscara solar",
    "icon": "assets/items/mascara-solar.webp"
  },
  {
    "id": "peitoral-de-placas",
    "category": "armor",
    "name": "Peitoral de placas",
    "icon": "assets/items/peitoral-de-placas.webp"
  },
  {
    "id": "gibao-de-couro",
    "category": "armor",
    "name": "Gibão de couro",
    "icon": "assets/items/gibao-de-couro.webp"
  },
  {
    "id": "couraca-laminada",
    "category": "armor",
    "name": "Couraça laminada",
    "icon": "assets/items/couraca-laminada.webp"
  },
  {
    "id": "cota-de-malha",
    "category": "armor",
    "name": "Cota de malha",
    "icon": "assets/items/cota-de-malha.webp"
  },
  {
    "id": "peitoral-de-escamas",
    "category": "armor",
    "name": "Peitoral de escamas",
    "icon": "assets/items/peitoral-de-escamas.webp"
  },
  {
    "id": "brigantina-negra",
    "category": "armor",
    "name": "Brigantina negra",
    "icon": "assets/items/brigantina-negra.webp"
  },
  {
    "id": "colete-carmesim",
    "category": "armor",
    "name": "Colete carmesim",
    "icon": "assets/items/colete-carmesim.webp"
  },
  {
    "id": "armadura-de-ossos",
    "category": "armor",
    "name": "Armadura de ossos",
    "icon": "assets/items/armadura-de-ossos.webp"
  },
  {
    "id": "manto-elemental",
    "category": "armor",
    "name": "Manto elemental",
    "icon": "assets/items/manto-elemental.webp"
  },
  {
    "id": "avental-do-alquimista",
    "category": "armor",
    "name": "Avental do alquimista",
    "icon": "assets/items/avental-do-alquimista.webp"
  },
  {
    "id": "botas-de-montaria",
    "category": "boots",
    "name": "Botas de montaria",
    "icon": "assets/items/botas-de-montaria.webp"
  },
  {
    "id": "botas-de-placas",
    "category": "boots",
    "name": "Botas de placas",
    "icon": "assets/items/botas-de-placas.webp"
  },
  {
    "id": "botas-de-tecido",
    "category": "boots",
    "name": "Botas de tecido",
    "icon": "assets/items/botas-de-tecido.webp"
  },
  {
    "id": "botas-de-malha",
    "category": "boots",
    "name": "Botas de malha",
    "icon": "assets/items/botas-de-malha.webp"
  },
  {
    "id": "botas-draconicas",
    "category": "boots",
    "name": "Botas dracônicas",
    "icon": "assets/items/botas-draconicas.webp"
  },
  {
    "id": "sandalias-do-andarilho",
    "category": "boots",
    "name": "Sandálias do andarilho",
    "icon": "assets/items/sandalias-do-andarilho.webp"
  },
  {
    "id": "botas-do-vigia",
    "category": "boots",
    "name": "Botas do vigia",
    "icon": "assets/items/botas-do-vigia.webp"
  },
  {
    "id": "grevas-de-ossos",
    "category": "boots",
    "name": "Grevas de ossos",
    "icon": "assets/items/grevas-de-ossos.webp"
  },
  {
    "id": "botas-de-pele",
    "category": "boots",
    "name": "Botas de pele",
    "icon": "assets/items/botas-de-pele.webp"
  },
  {
    "id": "botas-do-alquimista",
    "category": "boots",
    "name": "Botas do alquimista",
    "icon": "assets/items/botas-do-alquimista.webp"
  },
  {
    "id": "presa-em-cordao",
    "category": "necklace",
    "name": "Presa em cordão",
    "icon": "assets/items/presa-em-cordao.webp"
  },
  {
    "id": "medalhao-solar",
    "category": "necklace",
    "name": "Medalhão solar",
    "icon": "assets/items/medalhao-solar.webp"
  },
  {
    "id": "pingente-de-jade",
    "category": "necklace",
    "name": "Pingente de jade",
    "icon": "assets/items/pingente-de-jade.webp"
  },
  {
    "id": "colar-de-vertebras",
    "category": "necklace",
    "name": "Colar de vértebras",
    "icon": "assets/items/colar-de-vertebras.webp"
  },
  {
    "id": "dente-draconico",
    "category": "necklace",
    "name": "Dente dracônico",
    "icon": "assets/items/dente-draconico.webp"
  },
  {
    "id": "medalhao-lunar",
    "category": "necklace",
    "name": "Medalhão lunar",
    "icon": "assets/items/medalhao-lunar.webp"
  },
  {
    "id": "frasco-de-esmeralda",
    "category": "necklace",
    "name": "Frasco de esmeralda",
    "icon": "assets/items/frasco-de-esmeralda.webp"
  },
  {
    "id": "coracao-de-brasa",
    "category": "necklace",
    "name": "Coração de brasa",
    "icon": "assets/items/coracao-de-brasa.webp"
  },
  {
    "id": "amuleto-dos-quatro-ventos",
    "category": "necklace",
    "name": "Amuleto dos quatro ventos",
    "icon": "assets/items/amuleto-dos-quatro-ventos.webp"
  },
  {
    "id": "bussola-antiga",
    "category": "necklace",
    "name": "Bússola antiga",
    "icon": "assets/items/bussola-antiga.webp"
  },
  {
    "id": "sinete-de-bronze",
    "category": "ring",
    "name": "Sinete de bronze",
    "icon": "assets/items/sinete-de-bronze.webp"
  },
  {
    "id": "aro-de-espinhos",
    "category": "ring",
    "name": "Aro de espinhos",
    "icon": "assets/items/aro-de-espinhos.webp"
  },
  {
    "id": "anel-de-jade",
    "category": "ring",
    "name": "Anel de jade",
    "icon": "assets/items/anel-de-jade.webp"
  },
  {
    "id": "garra-de-ambar",
    "category": "ring",
    "name": "Garra de âmbar",
    "icon": "assets/items/garra-de-ambar.webp"
  },
  {
    "id": "anel-de-ossos",
    "category": "ring",
    "name": "Anel de ossos",
    "icon": "assets/items/anel-de-ossos.webp"
  },
  {
    "id": "aro-lunar",
    "category": "ring",
    "name": "Aro lunar",
    "icon": "assets/items/aro-lunar.webp"
  },
  {
    "id": "serpente-de-cobre",
    "category": "ring",
    "name": "Serpente de cobre",
    "icon": "assets/items/serpente-de-cobre.webp"
  },
  {
    "id": "selo-da-brasa",
    "category": "ring",
    "name": "Selo da brasa",
    "icon": "assets/items/selo-da-brasa.webp"
  },
  {
    "id": "anel-prismatico",
    "category": "ring",
    "name": "Anel prismático",
    "icon": "assets/items/anel-prismatico.webp"
  },
  {
    "id": "selo-do-alquimista",
    "category": "ring",
    "name": "Selo do alquimista",
    "icon": "assets/items/selo-do-alquimista.webp"
  }
];
const itemCatalog = [...Object.values(gameItems), ...equipmentItems];

const itemAbilityChance = .20;

// Roll once when generating loot, never while moving or equipping the instance.
function createItemInstance(template, random = Math.random) {
  const item = { ...template };
  if (template.damage) item.damage = { ...template.damage };
  if (random() < itemAbilityChance) {
    item.grantedAbility = abilityCatalog[Math.floor(random() * abilityCatalog.length)].id;
  }
  return item;
}

// Each category has the same chance, regardless of its number of drawings.
const itemDropCategories = ["weapon", "head", "armor", "boots", "necklace", "ring"];
const itemRarityRules = [
  { id: "normal", name: "Normal", weight: 60,
    extraCounts: [{ count: 0, weight: 50 }, { count: 1, weight: 50 }] },
  { id: "rare", name: "Raro", weight: 30,
    extraCounts: [{ count: 0, weight: 20 }, { count: 1, weight: 50 }, { count: 2, weight: 30 }] },
  { id: "epic", name: "Épico", weight: 10,
    extraCounts: [{ count: 1, weight: 30 }, { count: 2, weight: 50 }, { count: 3, weight: 20 }] }
];
const weaponDropRules = {
  // Level 1 starts at the same physical range as the starting sword.
  damage: { min: 1, max: 5 },
  rarities: itemRarityRules,
  // Weapon-only pool. Every entry is equally likely, with replacement.
  extraStats: [
    { stat: "fireDamage", label: "Dano de fogo", damage: { min: 1, max: 1 } },
    { stat: "iceDamage", label: "Dano de gelo", damage: { min: 1, max: 1 } },
    { stat: "poisonDamage", label: "Dano de veneno", damage: { min: 1, max: 1 } },
    { stat: "lightningDamage", label: "Dano elétrico", damage: { min: 1, max: 1 } },
    { stat: "strength", label: "Força", value: 1 },
    { stat: "stamina", label: "Vigor", value: 1 },
    { stat: "willpower", label: "Vontade", value: 1 },
    { stat: "power", label: "Poder", value: 1 },
    { stat: "armor", label: "Armadura", value: 1 }
  ]
};

const accessoryDropRules = {
  baseChance: 0.6,
  rarities: itemRarityRules,
  // Stat rarity belongs to this category; it is independent of item rarity.
  statRarities: {
    common: { name: "Comum", group: "Atributos secundários" },
    uncommon: { name: "Incomum", group: "Resistências" },
    rare: { name: "Raro", group: "Dano elemental" }
  },
  // Weight per individual stat. The base uses the first extra's table.
  weightsByExtra: [
    { common: 20, uncommon: 4, rare: 1 },
    { common: 15, uncommon: 8, rare: 2 },
    { common: 10, uncommon: 10, rare: 5 }
  ],
  extraStats: [
    { stat: "strength", label: "Força", statRarity: "common", value: 1 },
    { stat: "stamina", label: "Vigor", statRarity: "common", value: 1 },
    { stat: "willpower", label: "Vontade", statRarity: "common", value: 1 },
    { stat: "power", label: "Poder", statRarity: "common", value: 1 },
    { stat: "fireResistance", label: "Resistência a fogo", statRarity: "uncommon", value: 1 },
    { stat: "iceResistance", label: "Resistência a gelo", statRarity: "uncommon", value: 1 },
    { stat: "poisonResistance", label: "Resistência a veneno", statRarity: "uncommon", value: 1 },
    { stat: "lightningResistance", label: "Resistência elétrica", statRarity: "uncommon", value: 1 },
    { stat: "fireDamage", label: "Dano de fogo", statRarity: "rare", damage: { min: 1, max: 1 } },
    { stat: "iceDamage", label: "Dano de gelo", statRarity: "rare", damage: { min: 1, max: 1 } },
    { stat: "poisonDamage", label: "Dano de veneno", statRarity: "rare", damage: { min: 1, max: 1 } },
    { stat: "lightningDamage", label: "Dano elétrico", statRarity: "rare", damage: { min: 1, max: 1 } }
  ]
};
const helmetDropRules = {
  baseStat: { stat: "armor", label: "Armadura", value: 1 },
  rarities: itemRarityRules,
  extraStats: [
    { stat: "power", label: "Poder", value: 1, weight: 20 },
    { stat: "willpower", label: "Vontade", value: 1, weight: 15 },
    { stat: "maxEnergy", label: "Energia máxima", value: 1, weight: 15 },
    { stat: "fireResistance", label: "Resistência a fogo", value: 1, weight: 10 },
    { stat: "iceResistance", label: "Resistência a gelo", value: 1, weight: 10 },
    { stat: "poisonResistance", label: "Resistência a veneno", value: 1, weight: 10 },
    { stat: "lightningResistance", label: "Resistência elétrica", value: 1, weight: 10 },
    { stat: "strength", label: "Força", value: 1, weight: 5 },
    { stat: "stamina", label: "Vigor", value: 1, weight: 5 }
  ]
};
const armorDropRules = {
  baseStat: { stat: "armor", label: "Armadura", value: 1 },
  rarities: itemRarityRules,
  extraStats: [
    { stat: "maxHealth", label: "Vida máxima", value: 1, weight: 20 },
    { stat: "maxEnergy", label: "Energia máxima", value: 1, weight: 20 },
    { stat: "fireResistance", label: "Resistência a fogo", value: 1, weight: 10 },
    { stat: "iceResistance", label: "Resistência a gelo", value: 1, weight: 10 },
    { stat: "poisonResistance", label: "Resistência a veneno", value: 1, weight: 10 },
    { stat: "lightningResistance", label: "Resistência elétrica", value: 1, weight: 10 },
    { stat: "strength", label: "Força", value: 1, weight: 5 },
    { stat: "stamina", label: "Vigor", value: 1, weight: 5 },
    { stat: "willpower", label: "Vontade", value: 1, weight: 5 },
    { stat: "power", label: "Poder", value: 1, weight: 5 }
  ]
};
const bootsDropRules = {
  baseStat: { stat: "armor", label: "Armadura", value: 1 },
  rarities: itemRarityRules,
  extraStats: [
    { stat: "stamina", label: "Vigor", value: 1, weight: 20 },
    { stat: "strength", label: "Força", value: 1, weight: 10 },
    { stat: "willpower", label: "Vontade", value: 1, weight: 10 },
    { stat: "power", label: "Poder", value: 1, weight: 5 },
    { stat: "maxHealth", label: "Vida máxima", value: 1, weight: 10 },
    { stat: "maxEnergy", label: "Energia máxima", value: 1, weight: 5 },
    { stat: "fireResistance", label: "Resistência a fogo", value: 1, weight: 10 },
    { stat: "iceResistance", label: "Resistência a gelo", value: 1, weight: 10 },
    { stat: "poisonResistance", label: "Resistência a veneno", value: 1, weight: 10 },
    { stat: "lightningResistance", label: "Resistência elétrica", value: 1, weight: 10 }
  ]
};
const itemDropRulesByCategory = {
  weapon: weaponDropRules, head: helmetDropRules, armor: armorDropRules, boots: bootsDropRules,
  necklace: accessoryDropRules, ring: accessoryDropRules
};

function itemLevelRange(floorNumber) {
  const number = Math.max(1, Math.floor(floorNumber));
  return number <= 20
    ? { min: Math.max(1, Math.round(number / 2)), max: Math.round(number * 1.5) }
    : { min: number - 10, max: number + 10 };
}

function rollLootChoice(options, random) {
  return options[Math.floor(random() * options.length)];
}

function rollWeightedLoot(options, random) {
  let roll = random() * options.reduce((sum, option) => sum + option.weight, 0);
  for (const option of options) {
    if (roll < option.weight) return option;
    roll -= option.weight;
  }
  return options[options.length - 1];
}

function itemStatScale(level) {
  const itemLevel = Math.max(1, Math.floor(Number(level) || 1));
  return 1 + Math.floor((itemLevel - 1) / 5);
}

function scaleWeaponDamage(level) {
  const scale = itemStatScale(level);
  return { min: scale, max: scale * 3 + 2 };
}

function copyItemStat(definition, level = 1) {
  const scale = itemStatScale(level);
  const resourceStat = definition.stat === "maxHealth" || definition.stat === "maxEnergy";
  const resistanceStat = ["fireResistance", "iceResistance", "poisonResistance",
    "lightningResistance"].includes(definition.stat);
  return definition.damage
    ? { stat: definition.stat, damage: { min: scale, max: scale } }
    : { stat: definition.stat, value: definition.value * scale * (resourceStat || resistanceStat ? 5 : 1) };
}

function rollAccessoryStat(extraIndex, random, level) {
  const weights = accessoryDropRules.weightsByExtra[extraIndex];
  const options = accessoryDropRules.extraStats.map(definition =>
    ({ definition, weight: weights[definition.statRarity] }));
  return copyItemStat(rollWeightedLoot(options, random).definition, level);
}

function rollCategoryStat(rules, random, level) {
  const options = rules.extraStats.map(definition => ({ definition, weight: definition.weight }));
  return copyItemStat(rollWeightedLoot(options, random).definition, level);
}

function canReforgeExtra(item, index) {
  const rules = itemDropRulesByCategory[item?.category];
  const level = item?.level ?? 1;
  return !!rules && Number.isSafeInteger(index) && index >= 0 &&
    Array.isArray(item.extras) && index < item.extras.length &&
    Number.isSafeInteger(level) && level > 0 &&
    itemRarityRules.some(rarity => rarity.id === (item.rarity ?? "normal")) &&
    rules.extraStats.some(definition => definition.stat === item.extras[index]?.stat) &&
    (rules !== accessoryDropRules || !!rules.weightsByExtra[index]);
}

function canSacrificeForReforge(item, sacrifice, index) {
  if (!canReforgeExtra(item, index) || !sacrifice || sacrifice === item ||
      sacrifice.category !== item.category) return false;
  const rank = candidate => itemRarityRules.findIndex(rarity => rarity.id === (candidate.rarity ?? "normal"));
  return rank(sacrifice) >= rank(item);
}

function rollReforgedExtra(item, index, random = Math.random) {
  if (!canReforgeExtra(item, index)) return null;
  const roll = random();
  if (!Number.isFinite(roll) || roll < 0 || roll >= 1) return null;
  const rules = itemDropRulesByCategory[item.category], level = item.level ?? 1;
  if (rules === accessoryDropRules) return rollAccessoryStat(index, () => roll, level);
  return item.category === "weapon"
    ? copyItemStat(rollLootChoice(rules.extraStats, () => roll), level)
    : rollCategoryStat(rules, () => roll, level);
}

function createDroppedItem(floorNumber, random = Math.random) {
  const category = rollLootChoice(itemDropCategories, random);
  const rules = itemDropRulesByCategory[category];
  let generatedStats = null;
  if (rules) {
    const range = itemLevelRange(floorNumber);
    const level = range.min + Math.floor(random() * (range.max - range.min + 1));
    const rarity = rollWeightedLoot(rules.rarities, random);
    const count = rollWeightedLoot(rarity.extraCounts, random).count;
    if (category === "weapon") {
      const extras = Array.from({ length: count }, () =>
        copyItemStat(rollLootChoice(rules.extraStats, random), level));
      generatedStats = { level, rarity: rarity.id, damage: scaleWeaponDamage(level), extras };
    } else if (category === "necklace" || category === "ring") {
      // A missing base never reduces the extra count or shifts its tables.
      const baseStat = random() < rules.baseChance ? rollAccessoryStat(0, random, level) : null;
      const extras = Array.from({ length: count }, (_, index) => rollAccessoryStat(index, random, level));
      generatedStats = { level, rarity: rarity.id, baseStat, extras };
    } else {
      const baseStat = copyItemStat(rules.baseStat, level);
      const extras = Array.from({ length: count }, () => rollCategoryStat(rules, random, level));
      generatedStats = { level, rarity: rarity.id, baseStat, extras };
    }
  }
  // Draw the appearance last; catalog entries and the starting sword stay intact.
  const template = rollLootChoice(itemCatalog.filter(item => item.category === category), random);
  return { ...template, ...generatedStats };
}
