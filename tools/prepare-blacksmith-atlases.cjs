const { prepareCharacterAtlases } = require("./prepare-character-atlases.cjs");

(async () => {
  for (const race of ["human", "goblin", "skeleton", "draconic", "demon", "vampire", "ghost"]) {
    await prepareCharacterAtlases(race, ["blacksmith"]);
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
