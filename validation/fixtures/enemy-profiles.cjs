"use strict";

// Keep the December 6 benchmark immutable. These are the expected bases at every level.
const original = require("./enemy-balance-20261206.json").after;
module.exports = {
  ...original,
  rat: { ...original.rat, strength: 26 },
  "slime-blue": { ...original["slime-blue"], stamina: 5, poisonResistance: 0 }
};
