"use strict";

// Family describes the creature's nature; type identifies an individual enemy.
// Unavailable types are approved plans, not spawnable enemies or placeholder art.
const enemyFamilies = Object.freeze(Object.fromEntries([
  ["undead", "Mortos-vivos"], ["slimes", "Slimes"], ["monsters", "Monstros"],
  ["ghosts", "Fantasmas"], ["constructs", "Constructos"], ["naturals", "Naturais"]
].map(([id, name]) => [id, Object.freeze({ id, name })])));

const enemyTypes = Object.freeze(Object.fromEntries([
  ["skeleton", "Esqueleto sem cabeça", "undead", 1, true, "Esqueleto simples atual, sem cabeça."],
  ["skeleton-skull", "Esqueleto com crânio", "undead", 2, false, "Esqueleto simples com crânio."],
  ["skeleton-worn-armor", "Esqueleto com armadura desgastada", "undead", 3, false, "Elmo quebrado e armadura desgastada."],
  ["skeleton-full-armor", "Esqueleto com armadura conservada", "undead", 4, false, "Elmo e armadura bem conservados."],
  ["slime-blue", "Slime azul", "slimes", 1, false, "Forma azul básica e inicial da família."],
  ["slime", "Slime de veneno", "slimes", 2, true, "Gosma verde atual; identidade de veneno planejada, sem novo efeito nesta etapa."],
  ["slime-fire", "Slime de fogo", "slimes", 3, false, "Variante de fogo."],
  ["slime-ice", "Slime de gelo", "slimes", 4, false, "Variante de gelo."],
  ["slime-lightning", "Slime de raio", "slimes", 5, false, "Variante de raio."],
  ["rat", "Rato", "monsters", 1, true, "Rato atual, primeira criatura da família."],
  ["beetle", "Besouro", "monsters", 2, true, "Besouro atual, anteriormente chamado Carapaça."],
  ["scorpion", "Escorpião", "monsters", 3, false, "Escorpião com pinças e cauda."],
  ["ghost", "Fantasma simples", "ghosts", 1, false, "Forma espectral sem equipamento, mais vulnerável."],
  ["ghost-sword", "Fantasma com espada", "ghosts", 2, false, "Forma espectral empunhando espada."],
  ["armor", "Armadura possuída", "ghosts", 3, true, "Armadura completa atual, possuída por um espírito."],
  ["ghost-knight", "Cavaleiro espectral", "ghosts", 4, false, "Cavaleiro com machado gigante e fogo saindo de dentro do elmo."],
  ["golem-clay", "Golem de barro", "constructs", 1, false, "Pequeno, feito de barro."],
  ["golem-rock", "Golem de rocha", "constructs", 2, false, "Grande, feito de rocha."],
  ["golem-magma", "Golem de magma", "constructs", 3, false, "Rocha com magma."],
  ["golem-iron", "Golem de ferro", "constructs", 4, false, "Corpo de ferro."],
  ["gargoyle", "Gárgula", "constructs", 5, false, "Com asas apenas visuais; não voa."],
  ["mushroom", "Cogumelo", "naturals", 1, false, "Cogumelo simples."],
  ["carnivorous-plant", "Planta carnívora", "naturals", 2, false, "Planta carnívora."],
  ["ent", "Ent", "naturals", 3, false, "Criatura com corpo de árvore."]
].map(([id, name, family, order, available, description]) =>
  [id, Object.freeze({ id, name, family, order, available, description })])));

// Preserve the existing type order as well as IDs and seeded spawn weights.
const availableEnemyTypes = Object.freeze(["skeleton", "slime", "rat", "beetle", "armor"]);

function enemyTypesForFamily(family) {
  return availableEnemyTypes.filter(type => enemyTypes[type].family === family)
    .sort((a, b) => enemyTypes[a].order - enemyTypes[b].order);
}
