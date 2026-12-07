"use strict";

// Family describes the creature's nature; type identifies an individual enemy.
// All approved types participate in the 1–50 pool and have their own combat profile.
const enemyFamilies = Object.freeze(Object.fromEntries([
  ["undead", "Mortos-vivos"], ["slimes", "Slimes"], ["monsters", "Monstros"],
  ["ghosts", "Fantasmas"], ["constructs", "Constructos"], ["naturals", "Naturais"]
].map(([id, name]) => [id, Object.freeze({ id, name })])));

const enemyTypes = Object.freeze(Object.fromEntries([
  ["skeleton", "Esqueleto Decapitado", "undead", 1, true, "Esqueleto simples atual, sem cabeça."],
  ["skeleton-skull", "Esqueleto Errante", "undead", 2, false, "Esqueleto simples com crânio."],
  ["skeleton-worn-armor", "Esqueleto Saqueador", "undead", 3, false, "Elmo quebrado e armadura desgastada."],
  ["skeleton-full-armor", "Esqueleto Legionário", "undead", 4, false, "Elmo e armadura bem conservados."],
  ["slime-blue", "Slime Límpido", "slimes", 1, false, "Forma azul básica e inicial da família."],
  ["slime", "Slime Venenoso", "slimes", 2, true, "Gosma verde atual; identidade de veneno planejada, sem novo efeito nesta etapa."],
  ["slime-fire", "Slime Incandescente", "slimes", 3, false, "Variante de fogo."],
  ["slime-ice", "Slime Glacial", "slimes", 4, false, "Variante de gelo."],
  ["slime-lightning", "Slime Relâmpago", "slimes", 5, false, "Variante de raio."],
  ["rat", "Rato Voraz", "monsters", 1, true, "Rato atual, primeira criatura da família."],
  ["beetle", "Besouro Couraçado", "monsters", 2, true, "Besouro atual, anteriormente chamado Carapaça."],
  ["scorpion", "Escorpião Rubro", "monsters", 3, false, "Escorpião com pinças e cauda."],
  ["ghost", "Alma Penada", "ghosts", 1, false, "Forma espectral sem equipamento, mais vulnerável."],
  ["ghost-sword", "Espectro Duelista", "ghosts", 2, false, "Forma espectral empunhando espada."],
  ["armor", "Armadura Assombrada", "ghosts", 3, true, "Armadura completa atual, possuída por um espírito."],
  ["ghost-knight", "Cavaleiro Espectral", "ghosts", 4, false, "Cavaleiro com machado gigante e fogo saindo de dentro do elmo."],
  ["golem-clay", "Golem de Argila", "constructs", 1, false, "Pequeno, feito de barro."],
  ["golem-rock", "Colosso Rochoso", "constructs", 2, false, "Grande, feito de rocha."],
  ["golem-magma", "Colosso de Magma", "constructs", 3, false, "Rocha com magma."],
  ["golem-iron", "Sentinela de Ferro", "constructs", 4, false, "Corpo de ferro."],
  ["gargoyle", "Gárgula Vigilante", "constructs", 5, false, "Com asas apenas visuais; não voa."],
  ["mushroom", "Cogumelo Errante", "naturals", 1, false, "Cogumelo simples."],
  ["carnivorous-plant", "Planta Devoradora", "naturals", 2, false, "Planta carnívora."],
  ["ent", "Druida", "naturals", 3, false, "Criatura com corpo de árvore."]
].map(([id, name, family, order, available, description]) =>
  [id, Object.freeze({ id, name, family, order, available:true, description })])));

// Keep the original five first for legacy consumers; the planned roster follows.
const availableEnemyTypes = Object.freeze(["skeleton", "slime", "rat", "beetle", "armor",
  ...Object.keys(enemyTypes).filter(type=>!["skeleton","slime","rat","beetle","armor"].includes(type))]);

function enemyTypesForFamily(family) {
  return availableEnemyTypes.filter(type => enemyTypes[type].family === family)
    .sort((a, b) => enemyTypes[a].order - enemyTypes[b].order);
}
