const { prepareCharacterAtlases } = require("./prepare-character-atlases.cjs");
prepareCharacterAtlases("vampire").catch(error => { console.error(error); process.exitCode = 1; });
