const { prepareCharacterAtlases } = require("./prepare-character-atlases.cjs");
prepareCharacterAtlases("ghost").catch(error => { console.error(error); process.exitCode = 1; });
