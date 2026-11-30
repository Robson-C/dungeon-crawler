const { prepareCharacterAtlases } = require("./prepare-character-atlases.cjs");
prepareCharacterAtlases("demon").catch(error => { console.error(error); process.exitCode = 1; });
