"use strict";

// Common to the world and sprite viewer. Draw before mirroring or bobbing.
function drawGroundShadow(context,x,y) {
  context.save();
  context.translate(x,y);
  context.scale(9,3);
  const shade=context.createRadialGradient(0,0,0,0,0,1);
  shade.addColorStop(0,"#050b109c");
  shade.addColorStop(.38,"#050b1078");
  shade.addColorStop(.78,"#050b101f");
  shade.addColorStop(1,"#050b1000");
  context.fillStyle=shade;
  context.fillRect(-1,-1,2,2);
  context.restore();
}

function characterAppearance(race, characterClass) {
  const anomalyReady = race === "anomaly" && additionalCharacterProfiles[`anomaly-${characterClass}`] && typeof globalThis["createAnomaly" + characterClass[0].toUpperCase() + characterClass.slice(1) + "Art"] === "function";
  const snowmanReady = race === "snowman" && !!additionalCharacterProfiles[`snowman-${characterClass}`];
  const robotReady = race === "robot" && !!additionalCharacterProfiles[`robot-${characterClass}`];
  const visualRace = ((race === "robot" && !robotReady) || (race === "snowman" && !snowmanReady) || (race === "anomaly" && !anomalyReady)) ? "human" : race;
  return {race: visualRace,
    characterClass: visualRace !== "human" && ["scholar","monk","accumulator"].includes(characterClass) && !additionalCharacterProfiles[`${visualRace}-${characterClass}`] ? "adventurer" : characterClass};
}


// Imported complete art modules. Rules continue to use the real race/class IDs.
// Crops are measured in the same 160x144 portrait coordinates as legacy art.
const additionalCharacterProfiles = {
  "snowman-adventurer": {sheet:"assets/characters/snowman-adventurer/snowman-adventurer.webp",crop:[51,10,67]},
  "snowman-elementalist": {sheet:"assets/characters/snowman-elementalist/snowman-elementalist.webp",crop:[51,10,67]},
  "snowman-alchemist": {sheet:"assets/characters/snowman-alchemist/snowman-alchemist.webp",crop:[51,10,67]},
  "snowman-berserker": {sheet:"assets/characters/snowman-berserker/snowman-berserker.webp",crop:[51,10,67]},
  "snowman-scholar": {sheet:"assets/characters/snowman-scholar/snowman-scholar.webp",crop:[51,10,67]},
  "snowman-guardian": {sheet:"assets/characters/snowman-guardian/snowman-guardian.webp",crop:[51,10,67]},
  "snowman-healer": {sheet:"assets/characters/snowman-healer/snowman-healer.webp",crop:[51,10,67]},
  "snowman-blacksmith": {sheet:"assets/characters/snowman-blacksmith/snowman-blacksmith.webp",crop:[51,10,67]},
  "snowman-monk": {sheet:"assets/characters/snowman-monk/snowman-monk.webp",crop:[51,10,67]},
  "snowman-accumulator": {sheet:"assets/characters/snowman-accumulator/snowman-accumulator.webp",crop:[51,10,67]},
  "robot-elementalist": {sheet:"assets/characters/robot-elementalist/robot-elementalist.webp",crop:[51,10,67]},
  "robot-adventurer": {sheet:"assets/characters/robot-adventurer/robot-adventurer.webp",crop:[51,10,67]},
  "robot-monk": {sheet:"assets/characters/robot-monk/robot-monk.webp",crop:[51,10,67]},
  "robot-alchemist": {sheet:"assets/characters/robot-alchemist/robot-alchemist.webp",crop:[51,10,67]},
  "robot-blacksmith": {sheet:"assets/characters/robot-blacksmith/robot-blacksmith.webp",crop:[51,10,67]},
  "robot-guardian": {sheet:"assets/characters/robot-guardian/robot-guardian.webp",crop:[51,10,67]},
  "robot-berserker": {sheet:"assets/characters/robot-berserker/robot-berserker.webp",crop:[51,10,67]},
  "robot-healer": {sheet:"assets/characters/robot-healer/robot-healer.webp",crop:[51,10,67]},
  "robot-scholar": {sheet:"assets/characters/robot-scholar/robot-scholar.webp",crop:[51,10,67]},
  "robot-accumulator": {sheet:"assets/characters/robot-accumulator/robot-accumulator.webp",crop:[51,10,67]},
  "ghost-adventurer": {sheet:"assets/characters/ghost-adventurer/ghost-adventurer.webp",crop:[51,10,67]},
  "ghost-guardian": {sheet:"assets/characters/ghost-guardian/ghost-guardian.webp",crop:[51,10,67]},
  "ghost-elementalist": {sheet:"assets/characters/ghost-elementalist/ghost-elementalist.webp",crop:[51,10,67]},
  "ghost-alchemist": {sheet:"assets/characters/ghost-alchemist/ghost-alchemist.webp",crop:[51,10,67]},
  "ghost-berserker": {sheet:"assets/characters/ghost-berserker/ghost-berserker.webp",crop:[51,10,67]},
  "ghost-healer": {sheet:"assets/characters/ghost-healer/ghost-healer.webp",crop:[51,10,67]},
  "ghost-blacksmith": {sheet:"assets/characters/ghost-blacksmith/ghost-blacksmith.webp",crop:[51,10,67]},
  "ghost-scholar": {sheet:"assets/characters/ghost-scholar/ghost-scholar.webp",crop:[51,10,67]},
  "ghost-monk": {sheet:"assets/characters/ghost-monk/ghost-monk.webp",crop:[51,10,67]},
  "ghost-accumulator": {sheet:"assets/characters/ghost-accumulator/ghost-accumulator.webp",crop:[51,10,67]},
  "human-scholar": typeof createHumanScholarArt === "function" ? {sheet:"assets/characters/human-scholar/human-scholar.webp",crop:[51,10,67]} : {sheet:"assets/characters/scholar-librarian/human-scholar.webp",crop:[66,12,41]},
  "human-monk": typeof createHumanMonkArt === "function" ? {sheet:"assets/characters/human-monk/human-monk.webp",crop:[51,10,67]} : {sheet:"assets/characters/monk-ascetic/human-monk.webp",crop:[66,12,41]},
  "human-accumulator": typeof createHumanAccumulatorArt === "function" ? {sheet:"assets/characters/human-accumulator/human-accumulator.webp",crop:[51,10,67]} : {sheet:"assets/characters/accumulator-runestones/human-accumulator.webp",crop:[66,12,41]},
  "draconic-adventurer": {sheet:"assets/characters/draconic-adventurer/draconic-adventurer.webp",crop:[51,10,67]},
  "draconic-guardian": typeof createDraconicPersonalizedGuardianArt === "function" ? {sheet:"assets/characters/draconic-personalizado-guardian/draconic-personalizado-guardian.webp",crop:[51,10,67]} : {sheet:"assets/characters/draconic-guardian/draconic-guardian.webp",crop:[51,10,67]},
  "draconic-elementalist": typeof createDraconicPersonalizedElementalistArt === "function" ? {sheet:"assets/characters/draconic-personalizado-elementalist/draconic-personalizado-elementalist.webp",crop:[51,10,67]} : {sheet:"assets/characters/draconic-elementalist/draconic-elementalist.webp",crop:[51,10,67]},
  "draconic-alchemist": typeof createDraconicPersonalizedAlchemistArt === "function" ? {sheet:"assets/characters/draconic-personalizado-alchemist/draconic-personalizado-alchemist.webp",crop:[51,10,67]} : {sheet:"assets/characters/draconic-alchemist/draconic-alchemist.webp",crop:[51,10,67]},
  "draconic-healer": typeof createDraconicPersonalizedHealerArt === "function" ? {sheet:"assets/characters/draconic-personalizado-healer/draconic-personalizado-healer.webp",crop:[51,10,67]} : {sheet:"assets/characters/draconic-healer/draconic-healer.webp",crop:[51,10,67]},
  "draconic-berserker": typeof createDraconicPersonalizedBerserkerArt === "function" ? {sheet:"assets/characters/draconic-personalizado-berserker/draconic-personalizado-berserker.webp",crop:[51,10,67]} : {sheet:"assets/characters/draconic-berserker/draconic-berserker.webp",crop:[51,10,67]},
  "draconic-scholar": typeof createDraconicPersonalizedScholarArt === "function" ? {sheet:"assets/characters/draconic-personalizado-scholar/draconic-personalizado-scholar.webp",crop:[51,10,67]} : {sheet:"assets/characters/draconic-scholar/draconic-scholar.webp",crop:[51,10,67]},
  "draconic-accumulator": typeof createDraconicPersonalizedAccumulatorArt === "function" ? {sheet:"assets/characters/draconic-personalizado-accumulator/draconic-personalizado-accumulator.webp",crop:[51,10,67]} : {sheet:"assets/characters/draconic-accumulator/draconic-accumulator.webp",crop:[51,10,67]},
  "draconic-blacksmith": typeof createDraconicPersonalizedBlacksmithArt === "function" ? {sheet:"assets/characters/draconic-personalizado-blacksmith/draconic-personalizado-blacksmith.webp",crop:[51,10,67]} : {sheet:"assets/characters/draconic-blacksmith/draconic-blacksmith.webp",crop:[51,10,67]},
  "draconic-monk": typeof createDraconicPersonalizedMonkArt === "function" ? {sheet:"assets/characters/draconic-personalizado-monk/draconic-personalizado-monk.webp",crop:[51,10,67]} : {sheet:"assets/characters/draconic-monk/draconic-monk.webp",crop:[51,10,67]},
  "skeleton-berserker": {sheet:"assets/characters/skeleton-berserker/skeleton-berserker.webp",crop:[51,10,67]},
  "skeleton-guardian": {sheet:"assets/characters/skeleton-guardian/skeleton-guardian.webp",crop:[51,10,67]},
  "skeleton-adventurer": {sheet:"assets/characters/skeleton-adventurer/skeleton-adventurer.webp",crop:[51,10,67]},
  "skeleton-alchemist": {sheet:"assets/characters/skeleton-alchemist/skeleton-alchemist.webp",crop:[51,10,67]},
  "skeleton-scholar": {sheet:"assets/characters/skeleton-scholar/skeleton-scholar.webp",crop:[51,10,67]},
  "skeleton-healer": {sheet:"assets/characters/skeleton-healer/skeleton-healer.webp",crop:[51,10,67]},
  "skeleton-elementalist": {sheet:"assets/characters/skeleton-elementalist/skeleton-elementalist.webp",crop:[51,10,67]},
  "skeleton-blacksmith": {sheet:"assets/characters/skeleton-blacksmith/skeleton-blacksmith.webp",crop:[51,10,67]},
  "skeleton-monk": {sheet:"assets/characters/skeleton-monk/skeleton-monk.webp",crop:[51,10,67]},
  "skeleton-accumulator": {sheet:"assets/characters/skeleton-accumulator/skeleton-accumulator.webp",crop:[51,10,67]},
  "demon-adventurer": {sheet:"assets/characters/demon-adventurer/demon-adventurer.webp",crop:[51,10,67]},
  "demon-guardian": {sheet:"assets/characters/demon-guardian/demon-guardian.webp",crop:[51,10,67]},
  "demon-elementalist": {sheet:"assets/characters/demon-elementalist/demon-elementalist.webp",crop:[51,10,67]},
  "demon-alchemist": {sheet:"assets/characters/demon-alchemist/demon-alchemist.webp",crop:[51,10,67]},
  "demon-berserker": {sheet:"assets/characters/demon-berserker/demon-berserker.webp",crop:[51,10,67]},
  "demon-healer": {sheet:"assets/characters/demon-healer/demon-healer.webp",crop:[51,10,67]},
  "demon-blacksmith": {sheet:"assets/characters/demon-blacksmith/demon-blacksmith.webp",crop:[51,10,67]},
  "demon-scholar": {sheet:"assets/characters/demon-scholar/demon-scholar.webp",crop:[51,10,67]},
  "demon-monk": {sheet:"assets/characters/demon-monk/demon-monk.webp",crop:[51,10,67]},
  "demon-accumulator": {sheet:"assets/characters/demon-accumulator/demon-accumulator.webp",crop:[51,10,67]},
  "vampire-adventurer": {sheet:"assets/characters/vampire-adventurer/vampire-adventurer.webp",crop:[51,10,67]},
  "vampire-guardian": {sheet:"assets/characters/vampire-guardian/vampire-guardian.webp",crop:[51,10,67]},
  "vampire-elementalist": {sheet:"assets/characters/vampire-elementalist/vampire-elementalist.webp",crop:[51,10,67]},
  "vampire-alchemist": {sheet:"assets/characters/vampire-alchemist/vampire-alchemist.webp",crop:[51,10,67]},
  "vampire-berserker": {sheet:"assets/characters/vampire-berserker/vampire-berserker.webp",crop:[51,10,67]},
  "vampire-healer": {sheet:"assets/characters/vampire-healer/vampire-healer.webp",crop:[51,10,67]},
  "vampire-blacksmith": {sheet:"assets/characters/vampire-blacksmith/vampire-blacksmith.webp",crop:[51,10,67]},
  "vampire-scholar": {sheet:"assets/characters/vampire-scholar/vampire-scholar.webp",crop:[51,10,67]},
  "vampire-monk": {sheet:"assets/characters/vampire-monk/vampire-monk.webp",crop:[51,10,67]},
  "vampire-accumulator": {sheet:"assets/characters/vampire-accumulator/vampire-accumulator.webp",crop:[51,10,67]},
  "anomaly-adventurer": {sheet:"assets/characters/anomaly-adventurer/anomaly-adventurer.webp",crop:[51,10,67]},
  "anomaly-guardian": {sheet:"assets/characters/anomaly-guardian/anomaly-guardian.webp",crop:[51,10,67]},
  "anomaly-elementalist": {sheet:"assets/characters/anomaly-elementalist/anomaly-elementalist.webp",crop:[51,10,67]},
  "anomaly-alchemist": {sheet:"assets/characters/anomaly-alchemist/anomaly-alchemist.webp",crop:[51,10,67]},
  "anomaly-berserker": {sheet:"assets/characters/anomaly-berserker/anomaly-berserker.webp",crop:[51,10,67]},
  "anomaly-healer": {sheet:"assets/characters/anomaly-healer/anomaly-healer.webp",crop:[51,10,67]},
  "anomaly-blacksmith": {sheet:"assets/characters/anomaly-blacksmith/anomaly-blacksmith.webp",crop:[51,10,67]},
  "anomaly-scholar": {sheet:"assets/characters/anomaly-scholar/anomaly-scholar.webp",crop:[51,10,67]},
  "anomaly-monk": {sheet:"assets/characters/anomaly-monk/anomaly-monk.webp",crop:[51,10,67]},
  "anomaly-accumulator": {sheet:"assets/characters/anomaly-accumulator/anomaly-accumulator.webp",crop:[51,10,67]},
  "human-guardian": typeof createHumanGuardianArt === "function" ? {sheet:"assets/characters/human-guardian/human-guardian.webp",crop:[51,10,67]} : null,
  "human-elementalist": typeof createHumanElementalistArt === "function" ? {sheet:"assets/characters/human-elementalist/human-elementalist.webp",crop:[51,10,67]} : null,
  "human-alchemist": typeof createHumanAlchemistArt === "function" ? {sheet:"assets/characters/human-alchemist/human-alchemist.webp",crop:[51,10,67]} : null,
  "human-berserker": typeof createHumanBerserkerArt === "function" ? {sheet:"assets/characters/human-berserker/human-berserker.webp",crop:[51,10,67]} : null,
  "human-healer": typeof createHumanHealerArt === "function" ? {sheet:"assets/characters/human-healer/human-healer.webp",crop:[51,10,67]} : null,
  "human-blacksmith": typeof createHumanBlacksmithArt === "function" ? {sheet:"assets/characters/human-blacksmith/human-blacksmith.webp",crop:[51,10,67]} : null,
  "goblin-accumulator": {sheet:"assets/characters/goblin-personalizado-accumulator/goblin-personalizado-accumulator.webp",crop:[51,10,67]},
  "goblin-monk": {sheet:"assets/characters/goblin-personalizado-monk/goblin-personalizado-monk.webp",crop:[51,10,67]},
  "goblin-scholar": {sheet:"assets/characters/goblin-personalizado-scholar/goblin-personalizado-scholar.webp",crop:[51,10,67]},
  "goblin-blacksmith": {sheet:"assets/characters/goblin-personalizado-blacksmith/goblin-personalizado-blacksmith.webp",crop:[51,10,67]},
  "goblin-healer": {sheet:"assets/characters/goblin-personalizado-healer/goblin-personalizado-healer.webp",crop:[51,10,67]},
  "goblin-berserker": {sheet:"assets/characters/goblin-personalizado-berserker/goblin-personalizado-berserker.webp",crop:[51,10,67]},
  "goblin-alchemist": {sheet:"assets/characters/goblin-personalizado-alchemist/goblin-personalizado-alchemist.webp",crop:[51,10,67]},
  "goblin-elementalist": {sheet:"assets/characters/goblin-personalizado-elementalist/goblin-personalizado-elementalist.webp",crop:[51,10,67]},
  "goblin-guardian": {sheet:"assets/characters/goblin-personalizado-guardian/goblin-personalizado-guardian.webp",crop:[51,10,67]},
  "goblin-adventurer": {sheet:"assets/characters/goblin-explorer/goblin-adventurer.webp",crop:[51,10,67]}
};

// Crops and foot anchors measured from the transparent atlas (4 poses × 2 actors).
// A shared scale per actor preserves the crouch in the attack pose.
const gameplayActorHeights = [405, 345];
const gameplayActorFrames = [
  [
    { x: 82, y: 24, w: 239, h: 405, anchorX: 152.5 },
    { x: 469, y: 30, w: 314, h: 399, anchorX: 199 },
    { x: 951, y: 35, w: 267, h: 398, anchorX: 161 },
    { x: 1356, y: 48, w: 389, h: 382, anchorX: 195 }
  ],
  [
    { x: 122, y: 523, w: 193, h: 345, anchorX: 95 },
    { x: 527, y: 527, w: 227, h: 339, anchorX: 110 },
    { x: 976, y: 530, w: 221, h: 339, anchorX: 113.5 },
    { x: 1378, y: 545, w: 358, h: 321, anchorX: 141.5 }
  ]
];
const gameplayPropFrames = [
  { x: 21, y: 272, w: 681, h: 186, axisY: 93 },
  { x: 751, y: 323, w: 695, h: 171, axisY: 40 },
  { x: 1720, y: 48, w: 181, h: 612 }
];

// Edge-matching cuts measured offline on 256px samples of the atlas floor
// swatches. Each path follows similar colors in the overlap; no pixels from
// loaded images are read at runtime (including when running via file://).
// A character encodes a cut coordinate in the alphabet used by floorRepeat.
// Reproduce/check with tools/prepare-floor-seams.cjs after changing terrain art.
const gameplayFloorSeams = {
  slate: [
    { period: 220,
      x: "SSUUTTSSRSRRRRRPNOPPQRRRRRQQRQQQRTRQRRRSSTTTSSSRQQQSSSRSSTTUTTVVVVUSQONLJJKKMOQQQSSRSTTTTTSSSSSTSSSSSRSRRSSSSSSSUUSSSSSTTSSSRRSSTUUVXYZYXYaaaZYYWUTTUTTTTSRRQRSSSTTTTSRRRRSSSSSTTSSSUUUUUUSSSSTTTRRQRRRRSTSSSSSRSSSSSSSRSSSS",
      y: "STUWWVVVTTTTUUUUUWYYZZYXXXXXXXVUTRSRRRRRRQOOOMKKKKKLLKKMMMMMMMMMMMMNNONNNNNNNNNMOOQSSSSSUUUUUTTTSQOOOQQRQQQQSSQQSSRRRRSSSRSSSQQQOOOOOQQQQRRRQQQQQQQQRSSSQQQQQSRRRRSTTSSSSSSSSTSSSTTSSSRSUVVTSSSSSSSSSSSSSRRQPRSSRRRSRRRRSSSS" },
    { period: 210,
      x: "XVTSRSSSSUVVUTVWWWXYYYXWVXZYXXWYZaccbaaZXVWXVTRPONNOOPPRTTTVXXXWVVUUUVTTVWWXXXXYZacceeffffffgfffecbZZYYXYYYYYYYXXXXYXXXXXWXXXXXXXXXXXWWWWYXXXYYXYYYZabbbZZZZZXXXXXXXXXXXXXXXXXXXXXVXXXXXXXXXWWWXXXVVWUTSSQPOOQRTVX",
      y: "XWXXWWWVVVVTSSSRRQQSTTTRRSQRQPPRRRSUVXWWWVXXVXYYXWYYYYYYYXXYYXXWYYXYYYYXXVVWXXXYYYYXXXYaZZXWXXXWWWWWVTTTVVWWWWWXXXXXXXXXXXWWWXXXXYYXXXXXVUUVVVVVWWWXXXWWVVVVVWWWWWVVUTSTTTTTTTUUSSTUUUTTTTVXWWWYXYWWXXXWXXXXXXXXXX" }
  ],
  limestone: [
    { period: 194,
      x: "fffdcdbccdeeeefeedecccbdefgfhfffeeedcbdedfhhgfhffdccbaZZZaccdeefeeeecaacdfhjjkllkmlnmopqsrpppprpnmmmljiihfffffeedfhhgihffhggeefgggeeeedcdfhikjihhgggggfefffdfhfeecdcededbabdfgghhhihhhgggggfffffff",
      y: "fffgffhhhhjkjklllkkijkllnmljkkkiiiiihfffhhggeefghhhfgefgffffhffedecccccbbddccccdffggffgffedefffffffffggggfefefggefggffgghgffefffgggggffdcddddeeeedddeefffffefffhhhhhffhhjjkihghggffffggghhgggggfff" },
    { period: 224,
      x: "QQQQPONMLMMMOPRRTRQPOMMMMNPPRRQQQQQQQQQRRRRQQQRRRQRRRRRSUTTSSRQPPRTVWWWUTTTSTUUWYXVTSRPPPPQQQQPQRSTTTSTTSQQRRQQQQQQQRQQQQPQOOOOOOPRRSSQQQPNMMNNLLLLMMOPQQQOPQONNNNPPPPPPPQRTRQQPONOPPRRRQPQRSUSSQQRQONLKKMNNPOOOOQQPNPPQPQSRQQQQ",
      y: "QONLJLNOOPQQQQQRSRQQQQQRTVUSTUSQQPPQQSTUUTSSRQQRQQQRRQQQRTVUSUVUVTRTSUSTUUUUTSQRTUUWWVUUUTRRQSTTUUUWVVVWXWVVTSSSQQRPNNNPONMNNOQSSSRSTRRPRQQQQQQQSSTTUUTTTTRSRRRSTTTTVVVTTRSUUUVVWVTSRPQPPPQQQPNPPPNNOPOPQQPOOMMNNNPQRQPQQQQOOOQQ" }
  ],
  earth: [
    { period: 222,
      x: "RTUUUSRPOOQPRSQSTTTTTTTTSSSSRQQQQRRRQQQQPRRQQQQQSSRQQQQQRRSSRRQQQOMOQSSRRRRRQQQQSSSSSTTUVTRRRRRQQQRRRSSRQQRRRQQRSTTRRRSRRRRRRQQQQRRQQQRRRRRQPONNMMMMMOQSRRRRQQRRQQRRPPRQOMKKJKKKMOOQQQPOOPPPPPRRRRRRRRRRSSRRQQQQQQRRRRRQQQPQRR",
      y: "RPQSRTTSSRRQRQPQQQRRSRTTSQQQQQQQQQQSRQRRSSSSSSRRRTTTTTUUTRRRRRRRSSTTTTSSRRRRRRQRRSRRRSSQPPPPPPPRQQRRRQRRRRTSSRQQQQQSSSSSSSSSSRSSRRRRRRRRRRRRSSSSSQQQQQQQRRRSSQQQQQQQQQQQQRQQQQQRRRRRSRRRRRRPNLKKKKJJKKJLLKLNPPQPPNMMOPRSTTTTRR" },
    { period: 214,
      x: "VWWXYXXXWXXXXWWVVWWVVWVVUUSTVUUVVVVWWWWWWWYabaZXVVVWWVWVVVVUUUUVVVVWWWWWWWXVVVVVVVVVUVVVVUSSRPPOONLNNOPOONNNNNOQPPNNMLMNMOONNOQSSTTTUTRPPOPQQPPPQRSSSQOOONOOONNLKKKKKJIHJLMMOQSSTUUVVVWWXXXXZYYYYXYYZYYXWWWWWUVVXVWWWV",
      y: "VWWVVUUVXXVXXYZZYYYXYWWWUUVWVVVUUWVTVVVVUVVTTVVVUTUUUVVWVVVVWXYYYYYWVVVXXXZYZZZabaaYYYYYYXVUUUVWVVVVVVVVVTRRRRRTTTTTSTSTSSSTTTVVVVVWVVVVUUUVVVVUUUUUVVVVVVWWVVVVWWWWUUUUUUUUVTUVVVXWVVWYZaaZaZZZaaZZYZYYXVUUWVVTUUVVUV" }
  ],
  carved: [
    { period: 204,
      x: "aabdfhhjlmnpoonnmlkjkmnmmnpppoomnlnprtvvusqsqqoqppnljhgedffdcaZZbdfdfdcaYXYZaceghikkjihiiiighgfecbaaZYXXZYYZZZYYXWVUVUSRPNLMLLNONMLMKLMMMNNNMLLLNPQSUWWXWVVXZZZZbdbaaYZZaaYXVTSQPNLJJKJHHIKMNONOQSUVVXYXZZba",
      y: "aYWUTSSSRQRRPQSRQPPOOMMMLNONPQPONOQRTVWWUTSUWWWYYYacdbbZYYYXYaaZabbabbaYYXXZabdfdceeddedefhhhhjijhijhhfdbaabddccaZZZZZXYYXXWWUSTSUWUUWYYWWXZbbbaaaaacaaaZZYYXYYZZaaZaaaaaaceecbbbZXVUWYaZXXWXYZbbabZZYXZbbba" },
    { period: 212,
      x: "WYZXVTRPQOMMMLLKKKLLMLLLJIIKKKJHGEEFGHHHGIKJKMOQSUWYYaccccedcaYXWVXVXXZZZYaaaaccabdeggghggffdefdcbZXWWWWUVVXZbdfghhhfdcbbaaYYYYaacbbbaaZZZYZZZZbddcbaabbbbcbbbaaabdfhjjjikkljijlmlnnnmmkkkkkkiigedbaYXXYYZZXVVUUUUUW",
      y: "WUSQPOMKIIIGEFFHJKJJKKLNPRSSQOPRRRTRRRRPNMOQRQSUWVVVUTSSSTRRQQONNPRTSSSUWXVUTVVXXXXXXWVVVUSQSSUTSQPNONOQSUWYacdbbaaabbbbddffffhjjjhgfffghiighhihjjhhjjhfeffggffedddeeeeeddefegikkjihgikkkmmmmmnnmkiggfhfedecbbZZaYYW" }
  ]
};

// Illustration only: world coordinates and collision footprints remain in game.js.
function createGameplayArt() {
  // Pass only the shared weapon/view API: do not invoke the modules' default
  // createGameplayArt() argument recursively. Offline previews may load one only.
  const sharedArt = {characterView,equippedWeapon};
  const additionalArt = {    "snowman-adventurer": typeof createSnowmanAdventurerArt === "function" ? createSnowmanAdventurerArt(sharedArt) : null,
    "snowman-elementalist": typeof createSnowmanElementalistArt === "function" ? createSnowmanElementalistArt(sharedArt) : null,
    "snowman-alchemist": typeof createSnowmanAlchemistArt === "function" ? createSnowmanAlchemistArt(sharedArt) : null,
    "snowman-berserker": typeof createSnowmanBerserkerArt === "function" ? createSnowmanBerserkerArt(sharedArt) : null,
    "snowman-scholar": typeof createSnowmanScholarArt === "function" ? createSnowmanScholarArt(sharedArt) : null,
    "snowman-guardian": typeof createSnowmanGuardianArt === "function" ? createSnowmanGuardianArt(sharedArt) : null,
    "snowman-healer": typeof createSnowmanHealerArt === "function" ? createSnowmanHealerArt(sharedArt) : null,
    "snowman-blacksmith": typeof createSnowmanBlacksmithArt === "function" ? createSnowmanBlacksmithArt(sharedArt) : null,
    "snowman-monk": typeof createSnowmanMonkArt === "function" ? createSnowmanMonkArt(sharedArt) : null,
    "snowman-accumulator": typeof createSnowmanAccumulatorArt === "function" ? createSnowmanAccumulatorArt(sharedArt) : null,
    "robot-elementalist": typeof createRobotElementalistArt === "function" ? createRobotElementalistArt(sharedArt) : null,
    "robot-adventurer": typeof createRobotAdventurerArt === "function" ? createRobotAdventurerArt(sharedArt) : null,
    "robot-monk": typeof createRobotMonkArt === "function" ? createRobotMonkArt(sharedArt) : null,
    "robot-alchemist": typeof createRobotAlchemistArt === "function" ? createRobotAlchemistArt(sharedArt) : null,
    "robot-blacksmith": typeof createRobotBlacksmithArt === "function" ? createRobotBlacksmithArt(sharedArt) : null,
    "robot-guardian": typeof createRobotGuardianArt === "function" ? createRobotGuardianArt(sharedArt) : null,
    "robot-berserker": typeof createRobotBerserkerArt === "function" ? createRobotBerserkerArt(sharedArt) : null,
    "robot-healer": typeof createRobotHealerArt === "function" ? createRobotHealerArt(sharedArt) : null,
    "robot-scholar": typeof createRobotScholarArt === "function" ? createRobotScholarArt(sharedArt) : null,
    "robot-accumulator": typeof createRobotAccumulatorArt === "function" ? createRobotAccumulatorArt(sharedArt) : null,
    "ghost-adventurer": typeof createGhostAdventurerArt === "function" ? createGhostAdventurerArt(sharedArt) : null,
    "ghost-guardian": typeof createGhostGuardianArt === "function" ? createGhostGuardianArt(sharedArt) : null,
    "ghost-elementalist": typeof createGhostElementalistArt === "function" ? createGhostElementalistArt(sharedArt) : null,
    "ghost-alchemist": typeof createGhostAlchemistArt === "function" ? createGhostAlchemistArt(sharedArt) : null,
    "ghost-berserker": typeof createGhostBerserkerArt === "function" ? createGhostBerserkerArt(sharedArt) : null,
    "ghost-healer": typeof createGhostHealerArt === "function" ? createGhostHealerArt(sharedArt) : null,
    "ghost-blacksmith": typeof createGhostBlacksmithArt === "function" ? createGhostBlacksmithArt(sharedArt) : null,
    "ghost-scholar": typeof createGhostScholarArt === "function" ? createGhostScholarArt(sharedArt) : null,
    "ghost-monk": typeof createGhostMonkArt === "function" ? createGhostMonkArt(sharedArt) : null,
    "ghost-accumulator": typeof createGhostAccumulatorArt === "function" ? createGhostAccumulatorArt(sharedArt) : null,

    "human-scholar": typeof createHumanScholarArt === "function" ? createHumanScholarArt(sharedArt) : typeof createScholarLibrarianArt === "function" ? createScholarLibrarianArt(sharedArt) : null,
    "human-monk": typeof createHumanMonkArt === "function" ? createHumanMonkArt(sharedArt) : typeof createMonkAsceticArt === "function" ? createMonkAsceticArt(sharedArt) : null,
    "human-accumulator": typeof createHumanAccumulatorArt === "function" ? createHumanAccumulatorArt(sharedArt) : typeof createAccumulatorRunestonesArt === "function" ? createAccumulatorRunestonesArt(sharedArt) : null,
    "draconic-adventurer": typeof createDraconicAdventurerArt === "function" ? createDraconicAdventurerArt(sharedArt) : null,
    "draconic-guardian": typeof createDraconicPersonalizedGuardianArt === "function" ? createDraconicPersonalizedGuardianArt(sharedArt) : typeof createDraconicGuardianArt === "function" ? createDraconicGuardianArt(sharedArt) : null,
    "draconic-elementalist": typeof createDraconicPersonalizedElementalistArt === "function" ? createDraconicPersonalizedElementalistArt(sharedArt) : typeof createDraconicElementalistArt === "function" ? createDraconicElementalistArt(sharedArt) : null,
    "draconic-alchemist": typeof createDraconicPersonalizedAlchemistArt === "function" ? createDraconicPersonalizedAlchemistArt(sharedArt) : typeof createDraconicAlchemistArt === "function" ? createDraconicAlchemistArt(sharedArt) : null,
    "draconic-healer": typeof createDraconicPersonalizedHealerArt === "function" ? createDraconicPersonalizedHealerArt(sharedArt) : typeof createDraconicHealerArt === "function" ? createDraconicHealerArt(sharedArt) : null,
    "draconic-berserker": typeof createDraconicPersonalizedBerserkerArt === "function" ? createDraconicPersonalizedBerserkerArt(sharedArt) : typeof createDraconicBerserkerArt === "function" ? createDraconicBerserkerArt(sharedArt) : null,
    "draconic-scholar": typeof createDraconicPersonalizedScholarArt === "function" ? createDraconicPersonalizedScholarArt(sharedArt) : typeof createDraconicScholarArt === "function" ? createDraconicScholarArt(sharedArt) : null,
    "draconic-accumulator": typeof createDraconicPersonalizedAccumulatorArt === "function" ? createDraconicPersonalizedAccumulatorArt(sharedArt) : typeof createDraconicAccumulatorArt === "function" ? createDraconicAccumulatorArt(sharedArt) : null,
    "draconic-blacksmith": typeof createDraconicPersonalizedBlacksmithArt === "function" ? createDraconicPersonalizedBlacksmithArt(sharedArt) : typeof createDraconicBlacksmithArt === "function" ? createDraconicBlacksmithArt(sharedArt) : null,
    "draconic-monk": typeof createDraconicPersonalizedMonkArt === "function" ? createDraconicPersonalizedMonkArt(sharedArt) : typeof createDraconicMonkArt === "function" ? createDraconicMonkArt(sharedArt) : null,
    "skeleton-berserker": typeof createSkeletonBerserkerArt === "function" ? createSkeletonBerserkerArt(sharedArt) : null,
    "skeleton-guardian": typeof createSkeletonGuardianArt === "function" ? createSkeletonGuardianArt(sharedArt) : null,
    "skeleton-adventurer": typeof createSkeletonAdventurerArt === "function" ? createSkeletonAdventurerArt(sharedArt) : null,
    "skeleton-alchemist": typeof createSkeletonAlchemistArt === "function" ? createSkeletonAlchemistArt(sharedArt) : null,
    "skeleton-scholar": typeof createSkeletonScholarArt === "function" ? createSkeletonScholarArt(sharedArt) : null,
    "skeleton-healer": typeof createSkeletonHealerArt === "function" ? createSkeletonHealerArt(sharedArt) : null,
    "skeleton-elementalist": typeof createSkeletonElementalistArt === "function" ? createSkeletonElementalistArt(sharedArt) : null,
    "skeleton-blacksmith": typeof createSkeletonBlacksmithArt === "function" ? createSkeletonBlacksmithArt(sharedArt) : null,
    "skeleton-monk": typeof createSkeletonMonkArt === "function" ? createSkeletonMonkArt(sharedArt) : null,
    "skeleton-accumulator": typeof createSkeletonAccumulatorArt === "function" ? createSkeletonAccumulatorArt(sharedArt) : null,
    "demon-adventurer": typeof createDemonAdventurerArt === "function" ? createDemonAdventurerArt(sharedArt) : null,
    "demon-guardian": typeof createDemonGuardianArt === "function" ? createDemonGuardianArt(sharedArt) : null,
    "demon-elementalist": typeof createDemonElementalistArt === "function" ? createDemonElementalistArt(sharedArt) : null,
    "demon-alchemist": typeof createDemonAlchemistArt === "function" ? createDemonAlchemistArt(sharedArt) : null,
    "demon-berserker": typeof createDemonBerserkerArt === "function" ? createDemonBerserkerArt(sharedArt) : null,
    "demon-healer": typeof createDemonHealerArt === "function" ? createDemonHealerArt(sharedArt) : null,
    "demon-blacksmith": typeof createDemonBlacksmithArt === "function" ? createDemonBlacksmithArt(sharedArt) : null,
    "demon-scholar": typeof createDemonScholarArt === "function" ? createDemonScholarArt(sharedArt) : null,
    "demon-monk": typeof createDemonMonkArt === "function" ? createDemonMonkArt(sharedArt) : null,
    "demon-accumulator": typeof createDemonAccumulatorArt === "function" ? createDemonAccumulatorArt(sharedArt) : null,
    "vampire-adventurer": typeof createVampireAdventurerArt === "function" ? createVampireAdventurerArt(sharedArt) : null,
    "vampire-guardian": typeof createVampireGuardianArt === "function" ? createVampireGuardianArt(sharedArt) : null,
    "vampire-elementalist": typeof createVampireElementalistArt === "function" ? createVampireElementalistArt(sharedArt) : null,
    "vampire-alchemist": typeof createVampireAlchemistArt === "function" ? createVampireAlchemistArt(sharedArt) : null,
    "vampire-berserker": typeof createVampireBerserkerArt === "function" ? createVampireBerserkerArt(sharedArt) : null,
    "vampire-healer": typeof createVampireHealerArt === "function" ? createVampireHealerArt(sharedArt) : null,
    "vampire-blacksmith": typeof createVampireBlacksmithArt === "function" ? createVampireBlacksmithArt(sharedArt) : null,
    "vampire-scholar": typeof createVampireScholarArt === "function" ? createVampireScholarArt(sharedArt) : null,
    "vampire-monk": typeof createVampireMonkArt === "function" ? createVampireMonkArt(sharedArt) : null,
    "vampire-accumulator": typeof createVampireAccumulatorArt === "function" ? createVampireAccumulatorArt(sharedArt) : null,
    "anomaly-adventurer": typeof createAnomalyAdventurerArt === "function" ? createAnomalyAdventurerArt(sharedArt) : null,
    "anomaly-guardian": typeof createAnomalyGuardianArt === "function" ? createAnomalyGuardianArt(sharedArt) : null,
    "anomaly-elementalist": typeof createAnomalyElementalistArt === "function" ? createAnomalyElementalistArt(sharedArt) : null,
    "anomaly-alchemist": typeof createAnomalyAlchemistArt === "function" ? createAnomalyAlchemistArt(sharedArt) : null,
    "anomaly-berserker": typeof createAnomalyBerserkerArt === "function" ? createAnomalyBerserkerArt(sharedArt) : null,
    "anomaly-healer": typeof createAnomalyHealerArt === "function" ? createAnomalyHealerArt(sharedArt) : null,
    "anomaly-blacksmith": typeof createAnomalyBlacksmithArt === "function" ? createAnomalyBlacksmithArt(sharedArt) : null,
    "anomaly-scholar": typeof createAnomalyScholarArt === "function" ? createAnomalyScholarArt(sharedArt) : null,
    "anomaly-monk": typeof createAnomalyMonkArt === "function" ? createAnomalyMonkArt(sharedArt) : null,
    "anomaly-accumulator": typeof createAnomalyAccumulatorArt === "function" ? createAnomalyAccumulatorArt(sharedArt) : null,
    "human-guardian": typeof createHumanGuardianArt === "function" ? createHumanGuardianArt(sharedArt) : null,
    "human-elementalist": typeof createHumanElementalistArt === "function" ? createHumanElementalistArt(sharedArt) : null,
    "human-alchemist": typeof createHumanAlchemistArt === "function" ? createHumanAlchemistArt(sharedArt) : null,
    "human-berserker": typeof createHumanBerserkerArt === "function" ? createHumanBerserkerArt(sharedArt) : null,
    "human-healer": typeof createHumanHealerArt === "function" ? createHumanHealerArt(sharedArt) : null,
    "human-blacksmith": typeof createHumanBlacksmithArt === "function" ? createHumanBlacksmithArt(sharedArt) : null,
    "goblin-accumulator": typeof createGoblinPersonalizadoAccumulatorArt === "function" ? createGoblinPersonalizadoAccumulatorArt(sharedArt) : null,
    "goblin-monk": typeof createGoblinPersonalizadoMonkArt === "function" ? createGoblinPersonalizadoMonkArt(sharedArt) : null,
    "goblin-scholar": typeof createGoblinPersonalizadoScholarArt === "function" ? createGoblinPersonalizadoScholarArt(sharedArt) : null,
    "goblin-blacksmith": typeof createGoblinPersonalizadoBlacksmithArt === "function" ? createGoblinPersonalizadoBlacksmithArt(sharedArt) : null,
    "goblin-healer": typeof createGoblinPersonalizadoHealerArt === "function" ? createGoblinPersonalizadoHealerArt(sharedArt) : null,
    "goblin-berserker": typeof createGoblinPersonalizadoBerserkerArt === "function" ? createGoblinPersonalizadoBerserkerArt(sharedArt) : null,
    "goblin-alchemist": typeof createGoblinPersonalizadoAlchemistArt === "function" ? createGoblinPersonalizadoAlchemistArt(sharedArt) : null,
    "goblin-elementalist": typeof createGoblinPersonalizadoElementalistArt === "function" ? createGoblinPersonalizadoElementalistArt(sharedArt) : null,
    "goblin-guardian": typeof createGoblinPersonalizadoGuardianArt === "function" ? createGoblinPersonalizadoGuardianArt(sharedArt) : null,
    "goblin-adventurer": typeof createGoblinExplorerArt === "function" ? createGoblinExplorerArt(sharedArt) : null
  };
  const terrainThemes = [
    { id: "slate", source: "slate", patchTiles: 4, solid: "#0b12199e", light: "#aca99b73", shade: "#050c14b0", shadow: "#070e16", outsideBase: "#20282b", outsideLight: "#566064", outsideShade: "#11181b", outsideCrack: "#0c1012" },
    { id: "limestone", source: "limestone", patchTiles: 3, solid: "#27261fa6", light: "#d7cfb875", shade: "#171b15b0", shadow: "#242118", outsideBase: "#555046", outsideLight: "#817665", outsideShade: "#302c28", outsideCrack: "#25211e" },
    { id: "earth", source: "earth", patchTiles: 4, solid: "#131c16a6", light: "#aaa68a73", shade: "#07110ab0", shadow: "#15160f", outsideBase: "#39352a", outsideLight: "#665c45", outsideShade: "#211f1a", outsideCrack: "#191712" },
    { id: "volcanic", source: "carved", patchTiles: 3, solid: "#251313b0", light: "#bb765b73", shade: "#160807b0", shadow: "#1b0c0b", overlay: "#6b2519", overlayAlpha: .22, outsideBase: "#33201d", outsideLight: "#744333", outsideShade: "#180d0d", outsideCrack: "#100807" },
    { id: "frost", source: "limestone", patchTiles: 3, solid: "#15242db0", light: "#b8d7dc73", shade: "#0a151db0", shadow: "#10242d", overlay: "#5c91ad", overlayAlpha: .2, outsideBase: "#344953", outsideLight: "#718c94", outsideShade: "#17272e", outsideCrack: "#101d22" },
    { id: "moss", source: "earth", patchTiles: 4, solid: "#122014b0", light: "#a8bf8873", shade: "#081108b0", shadow: "#102315", overlay: "#426238", overlayAlpha: .2, outsideBase: "#2d3c2b", outsideLight: "#5d7650", outsideShade: "#182318", outsideCrack: "#111911" },
    { id: "ash", source: "slate", patchTiles: 5, solid: "#252326b0", light: "#b1a8b073", shade: "#111014b0", shadow: "#17151b", overlay: "#62526b", overlayAlpha: .16, outsideBase: "#38343b", outsideLight: "#716876", outsideShade: "#1d1a20", outsideCrack: "#141217" }
  ].map(theme => {
    const image = new Image();
    image.src = `assets/gameplay-terrain-${theme.source}.png`;
    return { ...theme, image };
  });
  let terrain = terrainThemes[0].image;
  const wallTorch = new Image();
  const actors = new Image();
  const runner = new Image();
  const verticalRunner = new Image();
  const diagonalRunner = new Image();
  const slasher = new Image();
  const guardianSheet = new Image();
  const adventurerSheet = new Image();
  const elementalistSheet = new Image();
  const elementalistLateralSheet = new Image();
  const alchemistSheet = new Image();
  const alchemistLateralSheet = new Image();
  const berserkerSheet = new Image();
  const berserkerLateralSheet = new Image();
  const hierophantSheet = new Image();
  const hierophantLateralSheet = new Image();
  const masterSmithSheet = new Image();
  const masterSmithLateralSheet = new Image();
  const lateralRunSheets = { adventurer: new Image(), guardian: new Image() };
  const itemSprites = new Map();
  const characterSheets = new Map();
  const enemySheets = new Map();
  const directionalSlasher = new Image();
  const props = new Image();
  let terrainCache = null;
  let cachedTiles = null;
  let cachedTheme = null;
  let cachedVisualSeed = null;
  let cachedRegions = null;
  let cachedMaterialsReady = "";
  const defaultAppearance = { theme: 0, seed: 0 };
  const cacheScale = 4;
  function invalidateTerrain() {
    cachedTiles = null;
  }
  const ready = image => image.complete && image.naturalWidth > 0;
  wallTorch.src = "assets/gameplay-wall-torch.png";
  actors.src = "assets/gameplay-actors.png";
  runner.src = "assets/player-run.png";
  verticalRunner.src = "assets/player-vertical.png";
  diagonalRunner.src = "assets/player-diagonal.png";
  slasher.src = "assets/player-slash.png";
  setCharacterImageSource(guardianSheet, "assets/characters/human-guardian/human-guardian.webp");
  setCharacterImageSource(adventurerSheet, "assets/characters/explorer/human-adventurer.webp");
  setCharacterImageSource(elementalistSheet, "assets/characters/human-elementalist/human-elementalist.webp");
  setCharacterImageSource(elementalistLateralSheet, "assets/characters/human-elementalist/elementalist.webp");
  setCharacterImageSource(alchemistSheet, "assets/characters/human-alchemist/human-alchemist.webp");
  setCharacterImageSource(alchemistLateralSheet, "assets/characters/human-alchemist/alchemist.webp");
  setCharacterImageSource(berserkerSheet, "assets/characters/human-berserker/human-berserker.webp");
  setCharacterImageSource(berserkerLateralSheet, "assets/characters/human-berserker/berserker.webp");
  setCharacterImageSource(hierophantSheet, "assets/characters/human-healer/human-healer.webp");
  setCharacterImageSource(hierophantLateralSheet, "assets/characters/human-healer/healer.webp");
  setCharacterImageSource(masterSmithSheet, "assets/characters/human-blacksmith/human-blacksmith.webp");
  setCharacterImageSource(masterSmithLateralSheet, "assets/characters/human-blacksmith/blacksmith.webp");
  for (const [job, image] of Object.entries(lateralRunSheets)) {
    setCharacterImageSource(image, job === "guardian" ? "assets/characters/human-guardian/guardian.webp" : "assets/characters/lateral-run-eight/adventurer.webp");
  }
  itemSprite(gameItems.shortSword);
  directionalSlasher.src = "assets/player-directional-slash.webp";
  props.src = "assets/gameplay-props.png";

  const sceneWaiters=new WeakMap();
  function prepareScene() {
    const sceneImages=[wallTorch,actors,runner,verticalRunner,diagonalRunner,slasher,directionalSlasher,props,
      ...terrainThemes.map(theme=>theme.image),...itemSprites.values()];
    for(const [type,definition] of Object.entries(enemyArtData)){
      if(!enemySheets.has(type)){const image=new Image();image.src=definition.image;enemySheets.set(type,image);}
      sceneImages.push(enemySheets.get(type));
    }
    return Promise.all(sceneImages.map(image=>{
      if(sceneWaiters.has(image))return sceneWaiters.get(image);
      const pending=new Promise((resolve,reject)=>{
      if(ready(image)){resolve();return;}
      let timer;
      const cleanup=()=>{clearTimeout(timer);image.onload=null;image.onerror=null;};
      image.onload=()=>{cleanup();resolve();};
      image.onerror=()=>{cleanup();reject(Error("Não foi possível carregar a masmorra."));};
      timer=setTimeout(()=>{cleanup();reject(Error("O carregamento demorou demais."));},20000);
      // A previous error must be retryable without recreating the game.
      if(image.complete && !image.naturalWidth)image.src=image.src;
      }).finally(()=>sceneWaiters.delete(image));
      sceneWaiters.set(image,pending);return pending;
    }));
  }

  function itemSprite(item) {
    if (!item) return null;
    const path = item.weaponSprite || gameItems.shortSword.weaponSprite;
    if (!itemSprites.has(path)) {
      const image = new Image();
      image.src = path;
      itemSprites.set(path, image);
    }
    return itemSprites.get(path);
  }

  function prepareCharacter(race, characterClass) {
    ({race, characterClass} = characterAppearance(race, characterClass));
    const key = `${race}-${characterClass}`;
    if (!characterSheets.has(key)) {
      const image = new Image();
      setCharacterImageSource(image, additionalCharacterProfiles[key]?.sheet || `assets/characters/${key}.webp`);
      characterSheets.set(key, image);
    }
    return characterSheets.get(key);
  }

  function characterView(direction) {
    // Nearest of eight visual directions; movement keeps its continuous angle.
    const sector = ((Math.round(direction / (Math.PI / 4)) % 8) + 8) % 8;
    const rows = [0, 3, 1, 3, 0, 4, 2, 4];
    return { row: rows[sector], facing: sector >= 3 && sector <= 5 ? -1 : 1 };
  }

  function enemyView(direction) {
    const octant = (Math.round(direction / (Math.PI / 4)) + 8) % 8;
    const rows = [0, 3, 1, 3, 0, 4, 2, 4];
    return { row: rows[octant], facing: octant >= 3 && octant <= 5 ? -1 : 1 };
  }

  function enemyPose(target) {
    if (target.state === "windup") return 5;
    if (target.state === "recovery") {
      const elapsed = Math.max(0, (target.recoveryDuration ?? .75) - target.remaining);
      if (elapsed < .18) return 6;
      if (elapsed < .5) return 7;
      return 0;
    }
    return target.moving ? 1 + Math.floor((target.stride ?? 0) / 3.5) % 4 : 0;
  }

  function enemyIdleBob(target, now) {
    if (target.moving || target.state === "windup" || target.state === "recovery" || !target.health) return 0;
    const phaseSeed = Math.floor(target.x * 3) + Math.floor(target.y * 5) + target.type.length * 17;
    const phase = (phaseSeed % 360) * Math.PI / 180;
    const period = 1700 + (target.type.length % 3) * 220;
    return Math.sin(now * Math.PI * 2 / period + phase) * .42;
  }

  function enemy(context, target, now) {
    const definition = enemyArtData[target.type];
    if (!definition) return false;
    if (!enemySheets.has(target.type)) {
      const image = new Image();
      image.src = definition.image;
      enemySheets.set(target.type, image);
    }
    const image = enemySheets.get(target.type);
    if (!ready(image)) return false;
    const direction = target.state === "windup" || target.state === "recovery"
      ? target.direction : target.lookDirection ?? target.direction;
    const view = enemyView(direction);
    let pose = enemyPose(target);
    if (!target.moving && target.state === "idle" &&
        (target.type === "slime-fire" || target.type === "slime-lightning")) {
      pose = [0,1,0,4][Math.floor(now/240)%4];
    }
    const frame = definition.frames[view.row * 8 + pose];
    const scale = definition.height / definition.referenceHeight;
    context.save();
    if (target.type === "golem-magma") context.filter = `brightness(${1+.12*(.5+.5*Math.sin(now*Math.PI*2/1200))})`;
    const drawn = drawFigure(context, image, frame, scale, frame.ground, target.x, target.y,
      view.facing, now < target.flashUntil, enemyIdleBob(target, now));
    context.restore();
    if (drawn && target.type === "ghost-knight" && !target.moving &&
        target.state !== "windup" && target.state !== "recovery") {
      // Same flame overlay used by the approved preview; body/helmet stay in idle.
      const idle=definition.frames[view.row*8],cut=[75,65,65,61,65][view.row];
      const fire=definition.frames[view.row*8+Math.floor(now/140)%5],solid=cut-14;
      context.save();context.translate(target.x,target.y+enemyIdleBob(target,now));context.scale(view.facing,1);
      context.drawImage(image,fire.x,fire.y,192,solid,-idle.anchorX*scale,-idle.ground*scale,192*scale,solid*scale);
      for (let band=0;band<14;band++) {
        context.globalAlpha*=(14-band)/15;
        context.drawImage(image,fire.x,fire.y+solid+band,192,1,
          -idle.anchorX*scale,(solid+band-idle.ground)*scale,192*scale,scale);
        context.globalAlpha/=(14-band)/15;
      }
      context.restore();
    }
    return drawn;
  }

  function terrainTile(context, image, index, x, y, width, height) {
    const source = ready(image) ? image : terrain;
    const size = source.naturalWidth / 2;
    // Exclude the atlas dividers from repeated floor swatches.
    const inset = size * .008;
    context.drawImage(source, (index % 2) * size + inset, Math.floor(index / 2) * size + inset,
      size - inset * 2, size - inset * 2, x, y, width, height);
  }

  function appearance(seed, number, columns = 56, rows = 32) {
    let state = seed >>> 0;
    let theme = state % terrainThemes.length;
    // The cosmetic sequence has its own state and can be rebuilt for any floor.
    // Each step selects one of the other materials.
    for (let floor = 1; floor < number; floor++) {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      theme = (theme + 1 + (state >>> 16) % (terrainThemes.length - 1)) % terrainThemes.length;
    }
    const visualSeed = (seed ^ Math.imul(number, 0x85ebca6b)) >>> 0;
    const regions = [];
    let regionState = visualSeed;
    const regionCount = 2 + visualSeed % 3;
    for (let index = 0; index < regionCount; index++) {
      regionState = (Math.imul(1664525, regionState) + 1013904223) >>> 0;
      const cx = 4 + (regionState % Math.max(1, columns - 8));
      regionState = (Math.imul(1664525, regionState) + 1013904223) >>> 0;
      const cy = 3 + (regionState % Math.max(1, rows - 7));
      regionState = (Math.imul(1664525, regionState) + 1013904223) >>> 0;
      const material = (theme + 1 + (regionState % (terrainThemes.length - 1))) % terrainThemes.length;
      regions.push({ cx, cy, material });
    }
    return { theme, seed: visualSeed, regions };
  }

  function materialAt(col, row, regions, fallback) {
    if (!regions?.length) return fallback;
    let best = fallback, distance = Infinity;
    for (const region of regions) {
      const current = Math.hypot(col - region.cx, row - region.cy);
      if (current < distance) {
        distance = current;
        best = terrainThemes[region.material] ?? fallback;
      }
    }
    return ready(best.image) ? best : fallback;
  }

  function outsideNoise(col, row, visualSeed) {
    let value = (Math.imul(col + 1, 374761393) ^ Math.imul(row + 1, 668265263) ^
      (visualSeed >>> 0)) >>> 0;
    value = Math.imul(value ^ (value >>> 13), 1274126177) >>> 0;
    return (value ^ (value >>> 16)) >>> 0;
  }

  function transitionNoise(x, y, seed) {
    const col = Math.floor(x), row = Math.floor(y);
    const fx = x - col, fy = y - row;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const value = (dx, dy) => outsideNoise(col + dx, row + dy, seed) / 4294967295;
    const north = value(0, 0) * (1 - u) + value(1, 0) * u;
    const south = value(0, 1) * (1 - u) + value(1, 1) * u;
    return (north * (1 - v) + south * v) * 2 - 1;
  }

  function createMaterialField(width, height, tileSize, theme, visualSeed, regions) {
    const sites = regions?.length ? regions.map(region => {
      const material = terrainThemes[region.material] ?? theme;
      return { x: region.cx * tileSize, y: region.cy * tileSize,
        material: ready(material.image) ? material : theme };
    }) : [{ x: width / 2, y: height / 2, material: theme }];
    const materials = [...new Set(sites.map(site => site.material))];
    const blendWidth = tileSize * 2.25;
    function weightsAt(x, y) {
      if (materials.length === 1) return [1];
      // Distort the boundary continuously rather than jittering individual tiles.
      const warpX = x + transitionNoise(x / 67, y / 67, visualSeed) * 23 +
        transitionNoise(x / 19, y / 19, visualSeed ^ 0x63d83595) * 7;
      const warpY = y + transitionNoise(x / 71, y / 71, visualSeed ^ 0x85ebca6b) * 23 +
        transitionNoise(x / 17, y / 17, visualSeed ^ 0x9e3779b1) * 7;
      const distances = materials.map(material => Math.min(...sites
        .filter(site => site.material === material).map(site => Math.hypot(warpX - site.x, warpY - site.y))));
      const nearest = Math.min(...distances);
      const weights = distances.map(distance => {
        const t = Math.max(0, 1 - (distance - nearest) / blendWidth);
        return t * t * (3 - 2 * t);
      });
      const total = weights.reduce((sum, weight) => sum + weight, 0);
      return weights.map(weight => weight / total);
    }
    // Soft masks affect coverage only; the painted texture itself stays sharp.
    const masks = [];
    if (materials.length > 1) {
      const maskWidth = Math.ceil(width / 2), maskHeight = Math.ceil(height / 2);
      const surfaces = materials.map(() => {
        const canvas = document.createElement("canvas");
        canvas.width = maskWidth; canvas.height = maskHeight;
        const context = canvas.getContext("2d");
        return { canvas, context, pixels: context.createImageData(maskWidth, maskHeight) };
      });
      for (let y = 0; y < maskHeight; y++) for (let x = 0; x < maskWidth; x++) {
        const weights = weightsAt((x + .5) * width / maskWidth, (y + .5) * height / maskHeight);
        const offset = (y * maskWidth + x) * 4;
        // Quantize together so masks add up to full opacity at junctions.
        let assigned = 0;
        weights.forEach((weight, index) => {
          const alpha = index + 1 === weights.length ? 255 - assigned : Math.min(255 - assigned, Math.round(weight * 255));
          surfaces[index].pixels.data[offset + 3] = alpha;
          assigned += alpha;
        });
      }
      for (const surface of surfaces) {
        surface.context.putImageData(surface.pixels, 0, 0);
        masks.push(surface.canvas);
      }
    }
    return { materials, masks, weightsAt };
  }

  function floorRepeat(material, patchSize, variant) {
    const seam = gameplayFloorSeams[material.source][variant];
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    const period = seam.period;
    // Wrap the original drawing across irregular, matched cuts. Stones retain
    // their orientation and sharpness; neither mirroring nor a blur is needed.
    function halfPath(encoded, vertical, low) {
      const points = Array.from(encoded, value => alphabet.indexOf(value));
      const path = new Path2D();
      path.moveTo(vertical ? (low ? 0 : period) : 0, vertical ? 0 : (low ? 0 : period));
      points.forEach((point, step) => path.lineTo(vertical ? point : step, vertical ? step : point));
      path.lineTo(vertical ? points[period - 1] : period, vertical ? period : points[period - 1]);
      path.lineTo(vertical ? (low ? 0 : period) : period, vertical ? period : (low ? 0 : period));
      path.closePath();
      return path;
    }
    const horizontal = [halfPath(seam.y, false, false), halfPath(seam.y, false, true)];
    const vertical = [halfPath(seam.x, true, false), halfPath(seam.x, true, true)];
    const repeat = document.createElement("canvas");
    repeat.width = repeat.height = Math.round(patchSize * period / 256 * cacheScale);
    const brush = repeat.getContext("2d");
    brush.scale(repeat.width / period, repeat.height / period);
    brush.imageSmoothingEnabled = true;
    brush.imageSmoothingQuality = "high";
    // The underlay keeps antialiased clip edges fully opaque.
    terrainTile(brush, material.image, variant, 0, 0, 256, 256);
    for (let row = 0; row < 2; row++) for (let col = 0; col < 2; col++) {
      brush.save();
      brush.clip(vertical[col]);
      brush.clip(horizontal[row]);
      terrainTile(brush, material.image, variant, -col * period, -row * period, 256, 256);
      brush.restore();
    }
    return repeat;
  }

  function drawFloorMaterial(ink, material, columns, rows, tileSize, theme, visualSeed) {
    const patchSize = tileSize * (theme.patchTiles + ((visualSeed >>> 20) & 1));
    const offsetX = (visualSeed >>> 4) % patchSize;
    const offsetY = (visualSeed >>> 12) % patchSize;
    const repeat = floorRepeat(material, patchSize, (visualSeed >>> 9) & 1);
    const pattern = ink.createPattern(repeat, "repeat");
    pattern.setTransform(new DOMMatrix().translate(-offsetX, -offsetY).scale(1 / cacheScale));
    ink.save();
    ink.fillStyle = pattern;
    ink.fillRect(0, 0, columns * tileSize, rows * tileSize);
    if (material.overlay) {
      ink.globalAlpha = material.overlayAlpha;
      ink.fillStyle = material.overlay;
      ink.fillRect(0, 0, columns * tileSize, rows * tileSize);
    }
    ink.restore();
    repeat.width = repeat.height = 1;
  }

  function drawOutsideSurface(ink, tiles, columns, rows, tileSize, theme, visualSeed, regions) {
    const width = columns * tileSize, height = rows * tileSize;
    const surface = new Path2D();
    for (let row = 0; row < rows; row++) for (let col = 0; col < columns; col++) {
      if (!tiles[row * columns + col]) surface.rect(col * tileSize, row * tileSize, tileSize, tileSize);
    }
    ink.save();
    ink.clip(surface);
    ink.fillStyle = theme.outsideBase;
    ink.fillRect(0, 0, width, height);

    // One continuous painted rock surface spans the mask. Its scale and offset
    // are independent of collision cells, so they never become outlined tiles.
    const source = terrainThemes[3].image;
    if (ready(source)) {
      const texture = document.createElement("canvas");
      const period = tileSize * (5 + (visualSeed % 3));
      texture.width = texture.height = period * cacheScale;
      const paint = texture.getContext("2d");
      const size = source.naturalWidth / 2, inset = size * .008;
      paint.drawImage(source, inset, inset, size - inset * 2, size - inset * 2,
        0, 0, texture.width, texture.height);
      const pattern = ink.createPattern(texture, "repeat");
      pattern.setTransform(new DOMMatrix().translate(-((visualSeed >>> 8) % period),
        -((visualSeed >>> 16) % period)).scale(1 / cacheScale));
      ink.fillStyle = pattern;
      ink.fillRect(0, 0, width, height);
    }

    // The regional tint is subdued to keep solid rock distinct from walkable
    // ground. Broad gradient patches hide cell and material boundaries.
    ink.fillStyle = theme.outsideBase;
    ink.globalAlpha = .3;
    ink.fillRect(0, 0, width, height);
    for (const region of regions ?? []) {
      const material = terrainThemes[region.material] ?? theme;
      const x = region.cx * tileSize, y = region.cy * tileSize;
      const gradient = ink.createRadialGradient(x, y, tileSize, x, y, tileSize * 19);
      gradient.addColorStop(0, material.outsideBase + "c4");
      gradient.addColorStop(.5, material.outsideBase + "80");
      gradient.addColorStop(1, material.outsideBase + "00");
      ink.globalAlpha = 1;
      ink.fillStyle = gradient;
      ink.fillRect(0, 0, width, height);
    }
    ink.globalAlpha = 1;
    // Wear varies at a broader scale than one tile and stays fixed per seed.
    for (let row = 0; row * 31 < height; row++) for (let col = 0; col * 37 < width; col++) {
      const noise = outsideNoise(col, row, visualSeed);
      const x = col * 37 + (noise % 29), y = row * 31 + ((noise >>> 8) % 23);
      const material = materialAt(x / tileSize, y / tileSize, regions, theme);
      const radius = 10 + (noise >>> 16) % 28;
      const wash = ink.createRadialGradient(x, y, 0, x, y, radius);
      wash.addColorStop(0, (noise % 3 ? material.outsideShade : material.outsideLight) + "70");
      wash.addColorStop(1, material.outsideShade + "00");
      ink.fillStyle = wash;
      ink.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      if (noise % 11 === 0) {
        ink.strokeStyle = material.outsideCrack + "b0";
        ink.lineWidth = .5;
        ink.lineCap = ink.lineJoin = "round";
        ink.beginPath();
        ink.moveTo(x - 5, y - 7);
        ink.lineTo(x + 2, y - 1);
        ink.lineTo(x, y + 4);
        ink.lineTo(x + 5, y + 9);
        ink.stroke();
      }
    }
    ink.restore();
  }

  function detailNoise(col, row, visualSeed, salt = 0) {
    let value = (Math.imul(col + 11, 374761393) ^ Math.imul(row + 17, 668265263) ^
      Math.imul(salt + 1, 1442695041) ^ (visualSeed >>> 0)) >>> 0;
    value = Math.imul(value ^ (value >>> 13), 1274126177) >>> 0;
    return (value ^ (value >>> 16)) >>> 0;
  }

  function drawSurfaceDetails(context, floor, columns, rows, tileSize, visualSeed, left, top, view) {
    const tiles = floor.tiles, appearance = floor.appearance ?? defaultAppearance;
    const theme = terrainThemes[appearance.theme] ?? terrainThemes[0];
    // One extra tile keeps edge details intact without repainting the whole floor.
    const firstRow = Math.max(0, Math.floor(top / tileSize) - 1);
    const lastRow = Math.min(rows - 1, Math.ceil((top + view.height) / tileSize) + 1);
    const firstCol = Math.max(0, Math.floor(left / tileSize) - 1);
    const lastCol = Math.min(columns, Math.ceil((left + view.width) / tileSize) + 1);
    const regions = appearance.regions;
    context.save();
    context.lineCap = "round";
    context.lineJoin = "round";
    context.globalAlpha = .48;
    for (let row = firstRow; row < lastRow; row++) {
      for (let col = firstCol; col < lastCol; col++) {
        const id = row * columns + col, noise = detailNoise(col, row, visualSeed);
        const x = col * tileSize, y = row * tileSize;
        if (tiles[id]) {
          const material = materialAt(col + .5, row + .5, regions, theme);
          const crackColor = material.id === "volcanic" ? "#1b1110" :
            material.id === "frost" ? "#27434b" : material.id === "earth" ? "#302619" : "#101b1c";
          if (noise % 17 === 0) {
            context.strokeStyle = crackColor;
            context.lineWidth = .55;
            context.beginPath();
            context.moveTo(x + 4 + (noise % 5), y + 4 + ((noise >>> 8) % 4));
            context.lineTo(x + 8 + ((noise >>> 12) % 4), y + 8 + ((noise >>> 16) % 4));
            context.lineTo(x + 6 + ((noise >>> 20) % 6), y + 12 + ((noise >>> 24) % 3));
            context.stroke();
          }
          if (noise % 23 === 0 && ["earth", "moss", "slate"].includes(material.id)) {
            context.fillStyle = material.id === "moss" ? "#7186537a" : "#171d1a72";
            context.beginPath();
            context.ellipse(x + 4 + (noise % 8), y + 11 + ((noise >>> 9) % 3),
              2.2 + (noise % 3), 1.1, (noise % 5) * .3, 0, Math.PI * 2);
            context.fill();
          }
          if (noise % 31 === 0) {
            context.fillStyle = material.id === "frost" ? "#b6d9d27c" : "#b3a27a5c";
            context.beginPath();
            context.arc(x + 11 + (noise % 4), y + 6 + ((noise >>> 11) % 7), .7, 0, Math.PI * 2);
            context.fill();
          }
          continue;
        }
        const north = row > 0 && tiles[id - columns], east = col + 1 < columns && tiles[id + 1];
        const south = row + 1 < rows && tiles[id + columns], west = col > 0 && tiles[id - 1];
        if (!(north || east || south || west) || noise % 13 !== 0) continue;
        context.strokeStyle = "#0e1719a6";
        context.lineWidth = .65;
        context.beginPath();
        if (south) {
          context.moveTo(x + 3 + (noise % 5), y + tileSize - 3);
          context.lineTo(x + 7 + ((noise >>> 9) % 4), y + tileSize - 8);
          context.lineTo(x + 13 + ((noise >>> 14) % 2), y + tileSize - 10);
        } else if (east) {
          context.moveTo(x + tileSize - 3, y + 4 + (noise % 4));
          context.lineTo(x + tileSize - 8, y + 9 + ((noise >>> 10) % 3));
          context.lineTo(x + tileSize - 10, y + 14 + ((noise >>> 15) % 2));
        } else if (north) {
          context.moveTo(x + 4 + (noise % 4), y + 3);
          context.lineTo(x + 9 + ((noise >>> 10) % 3), y + 7);
        } else {
          context.moveTo(x + 3, y + 5 + (noise % 4));
          context.lineTo(x + 8, y + 10 + ((noise >>> 12) % 3));
        }
        context.stroke();
      }
    }
    context.restore();
  }

  function drawWallCaps(ink, mask, columns, rows, cellSize, theme) {
    const texture = document.createElement("canvas");
    texture.width = cellSize * 12 * cacheScale;
    texture.height = cellSize * 3 * cacheScale;
    const size = terrain.naturalWidth / 2;
    texture.getContext("2d").drawImage(terrain, 0, size, size, size / 4,
      0, 0, texture.width, texture.height);
    const pattern = ink.createPattern(texture, "repeat");
    pattern.setTransform(new DOMMatrix().scale(1 / cacheScale));
    const surface = new Path2D();
    const light = new Path2D();
    const shade = new Path2D();
    const bevel = cellSize * .2;

    // Fill one joined surface. Only its exposed perimeter receives a bevel,
    // so cell boundaries never become seams between separate wall pieces.
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const id = row * columns + col;
        if (!mask[id]) continue;
        const north = row === 0 || !mask[id - columns];
        const east = col + 1 === columns || !mask[id + 1];
        const south = row + 1 === rows || !mask[id + columns];
        const west = col === 0 || !mask[id - 1];
        const nw = north && west ? bevel : 0;
        const ne = north && east ? bevel : 0;
        const se = south && east ? bevel : 0;
        const sw = south && west ? bevel : 0;
        const x = col * cellSize, y = row * cellSize;
        surface.moveTo(x + nw, y);
        surface.lineTo(x + cellSize - ne, y);
        surface.lineTo(x + cellSize, y + ne);
        surface.lineTo(x + cellSize, y + cellSize - se);
        surface.lineTo(x + cellSize - se, y + cellSize);
        surface.lineTo(x + sw, y + cellSize);
        surface.lineTo(x, y + cellSize - sw);
        surface.lineTo(x, y + nw);
        surface.closePath();
        if (north) {
          light.moveTo(x, y + nw);
          light.lineTo(x + nw, y);
          light.lineTo(x + cellSize - ne, y);
          light.lineTo(x + cellSize, y + ne);
        }
        if (west) {
          light.moveTo(x, y + nw);
          light.lineTo(x, y + cellSize - sw);
        }
        if (south) {
          shade.moveTo(x, y + cellSize - sw);
          shade.lineTo(x + sw, y + cellSize);
          shade.lineTo(x + cellSize - se, y + cellSize);
          shade.lineTo(x + cellSize, y + cellSize - se);
        }
        if (east) {
          shade.moveTo(x + cellSize, y + ne);
          shade.lineTo(x + cellSize, y + cellSize - se);
        }
      }
    }
    ink.save();
    ink.fillStyle = pattern;
    ink.fill(surface);
    ink.lineWidth = .55;
    ink.lineCap = "round";
    ink.lineJoin = "round";
    ink.strokeStyle = theme.light;
    ink.stroke(light);
    ink.strokeStyle = theme.shade;
    ink.stroke(shade);
    ink.restore();
  }

  function buildTerrain(tiles, columns, rows, tileSize, theme, visualSeed, regions) {
    if (!terrainCache) {
      terrainCache = document.createElement("canvas");
      terrainCache.addEventListener("contextrestored", invalidateTerrain);
    }
    terrainCache.width = columns * tileSize * cacheScale;
    terrainCache.height = rows * tileSize * cacheScale;
    const ink = terrainCache.getContext("2d");
    ink.scale(cacheScale, cacheScale);
    ink.imageSmoothingEnabled = true;
    ink.imageSmoothingQuality = "high";
    const width = columns * tileSize, height = rows * tileSize;
    const field = createMaterialField(width, height, tileSize, theme, visualSeed, regions);
    if (field.materials.length === 1) {
      drawFloorMaterial(ink, field.materials[0], columns, rows, tileSize, theme, visualSeed);
    } else {
      // Build one temporary material layer at a time, then discard it after the
      // cache build. Add weighted colors so three-way junctions never get dark.
      const layer = document.createElement("canvas");
      layer.width = terrainCache.width; layer.height = terrainCache.height;
      const paint = layer.getContext("2d");
      paint.imageSmoothingEnabled = true;
      paint.imageSmoothingQuality = "high";
      for (const [index, material] of field.materials.entries()) {
        paint.resetTransform();
        paint.globalCompositeOperation = "source-over";
        paint.clearRect(0, 0, layer.width, layer.height);
        paint.scale(cacheScale, cacheScale);
        drawFloorMaterial(paint, material, columns, rows, tileSize, theme, visualSeed);
        paint.globalCompositeOperation = "destination-in";
        paint.drawImage(field.masks[index], 0, 0, width, height);
        ink.save();
        ink.resetTransform();
        ink.imageSmoothingEnabled = false;
        ink.globalCompositeOperation = "lighter";
        ink.drawImage(layer, 0, 0);
        ink.restore();
      }
      ink.globalCompositeOperation = "destination-over";
      ink.fillStyle = theme.shadow;
      ink.fillRect(0, 0, width, height);
      ink.globalCompositeOperation = "source-over";
      // Release temporary native buffers immediately; repeated floor changes
      // must not wait for JavaScript's garbage collector to reclaim them.
      layer.width = layer.height = 1;
      for (const mask of field.masks) mask.width = mask.height = 1;
    }
    drawOutsideSurface(ink, tiles, columns, rows, tileSize, theme, visualSeed, regions);
    const wallOffset = (visualSeed >>> 24) % 3;
    const capColumns = columns * 4, capRows = rows * 4;
    const caps = new Uint8Array(capColumns * capRows);
    const markCap = (col, row, width, height) => {
      for (let y = row; y < row + height; y++) {
        caps.fill(1, y * capColumns + col, y * capColumns + col + width);
      }
    };
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const id = row * columns + col;
        const x = col * tileSize, y = row * tileSize;
        if (tiles[id]) {
          if (row > 0 && !tiles[id - columns]) {
            const shadow = ink.createLinearGradient(0, y, 0, y + 5);
            shadow.addColorStop(0, theme.shadow + "80");
            shadow.addColorStop(1, theme.shadow + "00");
            ink.fillStyle = shadow;
            ink.fillRect(x, y, tileSize, 5);
          }
          if (col > 0 && !tiles[id - 1]) {
            const shadow = ink.createLinearGradient(x, 0, x + 3, 0);
            shadow.addColorStop(0, theme.shadow + "40");
            shadow.addColorStop(1, theme.shadow + "00");
            ink.fillStyle = shadow;
            ink.fillRect(x, y, 3, tileSize);
          }
          continue;
        }
        // The continuous rock above already covers solid cells. Keep the wall
        // faces and joined coping aligned with the unchanged collision mask.
        const north = row > 0 && tiles[id - columns];
        const east = col + 1 < columns && tiles[id + 1];
        const south = row + 1 < rows && tiles[id + columns];
        const west = col > 0 && tiles[id - 1];
        if (south) {
          const weights = field.weightsAt(x + tileSize / 2, y + tileSize / 2);
          let accumulated = 0;
          for (const [index, material] of field.materials.entries()) {
            const weight = weights[index];
            if (!weight) continue;
            accumulated += weight;
            ink.globalAlpha = weight / accumulated;
            const wallImage = material.image, wallSize = wallImage.naturalWidth / 2;
            const wallSlice = wallSize / 3;
            ink.drawImage(wallImage, ((col + wallOffset) % 3) * wallSlice, wallSize, wallSlice, wallSize,
              x, y, tileSize, tileSize);
          }
          ink.globalAlpha = 1;
        }
        const cx = col * 4, cy = row * 4;
        if (north || south) markCap(cx, cy, 4, 1);
        // At a front face, the coping ends at its top. The masonry below
        // supplies the corner instead of extending the roof down as a post.
        const sideHeight = south ? 1 : 4;
        if (west) markCap(cx, cy, 1, sideHeight);
        if (east) markCap(cx + 3, cy, 1, sideHeight);

        // Diagonal floor cells join the coping through the solid corner.
        // Northern corners span the height of the front-facing wall.
        if (!south && !east && row + 1 < rows && col + 1 < columns && tiles[id + columns + 1]) {
          markCap(cx + 3, cy, 1, 4);
        }
        if (!south && !west && row + 1 < rows && col > 0 && tiles[id + columns - 1]) {
          markCap(cx, cy, 1, 4);
        }
        if (!north && !east && row > 0 && col + 1 < columns && tiles[id - columns + 1]) {
          markCap(cx + 3, cy, 1, 1);
        }
        if (!north && !west && row > 0 && col > 0 && tiles[id - columns - 1]) {
          markCap(cx, cy, 1, 1);
        }
      }
    }
    drawWallCaps(ink, caps, capColumns, capRows, tileSize / 4, theme);
    cachedTiles = tiles;
    cachedTheme = theme;
    cachedVisualSeed = visualSeed;
    cachedRegions = regions;
    cachedMaterialsReady = terrainThemes.map(material => Number(ready(material.image))).join("");
  }

  function torchMotion(now, col, row) {
    const phase = col * 1.71 + row * .93;
    const slow = Math.sin(now / 133 + phase);
    const fast = Math.sin(now / 61 + phase * 1.37);
    return { pulse: slow * .65 + fast * .35,
      sway: Math.sin(now / 181 + phase) * .55 + fast * .16,
      ripple: Math.sin(now / 89 + phase * .71) * .22 };
  }

  function drawTorchImage(context, image, frame, x, y, height, motion) {
    const width = height * frame.w / frame.h;
    const left = x - width / 2;
    // The top 448 rows of the 1448px torch contain only fire. Keep every
    // pixel below the lip fixed, and pin the flame's root to that lip.
    const split = Math.round(frame.h * (448 / 1448));
    const flameHeight = height * split / frame.h, rootY = y + flameHeight;
    const bands = 12;
    for (let band = 0; band < bands; band++) {
      const sourceTop = Math.floor(band * split / bands);
      const sourceEnd = Math.min(split, Math.ceil((band + 1) * split / bands) + 1);
      const lift = 1 - (sourceTop + sourceEnd) / 2 / split;
      const lean = motion.sway * lift * lift + motion.ripple * Math.sin(lift * 9) * lift;
      const stretch = 1 + motion.pulse * .12;
      context.drawImage(image, frame.x, frame.y + sourceTop, frame.w, sourceEnd - sourceTop,
        left + lean, rootY - (split - sourceTop) / split * flameHeight * stretch,
        width, (sourceEnd - sourceTop) / split * flameHeight * stretch);
    }
    context.drawImage(image, frame.x, frame.y + split, frame.w, frame.h - split,
      left, rootY, width, height - flameHeight);
  }

  function room(context, floor, view, left, top, now, columns, rows, tileSize) {
    const floorAppearance = floor.appearance ?? defaultAppearance;
    const theme = terrainThemes[floorAppearance.theme] ?? terrainThemes[0];
    if (!ready(theme.image)) return false;
    terrain = theme.image;
    const visualSeed = floorAppearance.seed >>> 0;
    const materialsReady = terrainThemes.map(material => Number(ready(material.image))).join("");
    if (cachedTiles !== floor.tiles || cachedTheme !== theme || cachedVisualSeed !== visualSeed ||
        cachedRegions !== floorAppearance.regions || cachedMaterialsReady !== materialsReady) {
      buildTerrain(floor.tiles, columns, rows, tileSize, theme, visualSeed, floorAppearance.regions);
    }
    context.drawImage(terrainCache, left * cacheScale, top * cacheScale,
      view.width * cacheScale, view.height * cacheScale, left, top, view.width, view.height);
    context.save();
    context.translate(-left, -top);
    drawSurfaceDetails(context, floor, columns, rows, tileSize, visualSeed, left, top, view);
    context.restore();
    const firstRow = Math.max(0, Math.floor(top / tileSize) - 2);
    const lastRow = Math.min(rows - 1, Math.ceil((top + view.height) / tileSize) + 1);
    const firstCol = Math.max(0, Math.floor(left / tileSize) - 2);
    const lastCol = Math.min(columns - 1, Math.ceil((left + view.width) / tileSize) + 1);
    for (let row = firstRow; row <= lastRow; row++) {
      for (let col = firstCol; col <= lastCol; col++) {
        const id = row * columns + col;
        if (floor.tiles[id] || !floor.tiles[id + columns] || (col + row) % 7 !== 0) continue;
        const x = col * tileSize + 8, y = row * tileSize + 10;
        const motion = torchMotion(now, col, row);
        const alpha = Math.round(94 + motion.pulse * 16).toString(16).padStart(2, "0");
        const glow = context.createRadialGradient(x + motion.sway * .4, y - 5, 1,
          x, y - 5, 30 + motion.pulse * 2);
        glow.addColorStop(0, "#ffc877" + alpha);
        glow.addColorStop(.4, "#eba23e24");
        glow.addColorStop(1, "#eea04400");
        context.fillStyle = glow;
        context.fillRect(x - 34, y - 39, 68, 68);
        if (ready(wallTorch)) {
          drawTorchImage(context, wallTorch,
            { x: 0, y: 0, w: wallTorch.naturalWidth, h: wallTorch.naturalHeight },
            x, y - 9, 17, motion);
          continue;
        }
        if (ready(props)) {
          const torch = gameplayPropFrames[2];
          drawTorchImage(context, props, torch, x, y - 6, 11, motion);
          continue;
        }
        context.fillStyle = "#68472d";
        context.fillRect(x - 1.5, y - 2, 3, 6);
        context.fillStyle = "#de8f3d";
        context.fillRect(x - 1.3, y - 5, 2.6, 5);
        context.fillStyle = "#ffe0a2";
        context.fillRect(x - .6 + motion.sway, y - 5 - motion.pulse * .5, 1.2, 3.5 + motion.pulse * .5);
      }
    }
    const { stairs } = floor;
    const size = terrain.naturalWidth / 2;
    context.drawImage(terrain, size * 1.06, size * 1.05, size * .88, size * .88,
      stairs.left - 3, stairs.top - 4, 38, 36);
    return true;
  }

  function actor(context, row, pose, x, y, facing, flashing) {
    if (!ready(actors)) return false;
    const frame = gameplayActorFrames[row][pose];
    return drawFigure(context, actors, frame, 21 / gameplayActorHeights[row], frame.h, x, y, facing, flashing);
  }

  // Register the pelvis horizontally. A common ground line preserves the airborne poses.
  const runFrames = [213, 212, 208, 204, 206, 203, 204, 213].map((anchorX, i) => ({
    x: Math.floor((i % 4) * 1774 / 4), y: i < 4 ? 0 : 443,
    w: i % 2 === 0 ? 443 : 444, h: i < 4 ? 443 : 444, anchorX
  }));
  function run(context, distance, x, y, facing, flashing) {
    if (!ready(runner)) return false;
    const frame = runFrames[Math.floor(distance / 4.5) % runFrames.length];
    return drawFigure(context, runner, frame, 21 / 405, 433, x, y, facing, flashing);
  }

  // Column zero holds the standing pose. Register at the hips so the flowing
  // cape and the sword do not shift the whole character sideways between steps.
  function directionalFrames(rows) {
    return rows.map((anchors, row) => anchors.map((anchorX, col) => {
      const left = Math.floor(col * 1983 / 5);
      return { x: left, y: row * 396, w: Math.floor((col + 1) * 1983 / 5) - left,
        h: 396 + row, anchorX };
    }));
  }
  const verticalFrames = directionalFrames([[233, 246, 234, 235, 231], [229, 245, 227, 226, 225]]);
  const diagonalFrames = directionalFrames([[226, 237, 225, 227, 222], [222, 235, 221, 215, 221]]);

  function directional(context, north, distance, x, y, flashing, diagonalFacing = 0) {
    const sheet = diagonalFacing ? diagonalRunner : verticalRunner;
    if (!ready(sheet)) return false;
    const pose = distance > 0 ? 1 + Math.floor(distance / 9) % 4 : 0;
    const frames = diagonalFacing ? diagonalFrames : verticalFrames;
    return drawFigure(context, sheet, frames[north ? 1 : 0][pose], 21 / 381, 389,
      x, y, diagonalFacing || 1, flashing);
  }

  function drawFigure(context, sheet, frame, scale, ground, x, y, facing, flashing, bob = 0) {
    const width = frame.w * scale, height = frame.h * scale;
    context.save();
    drawGroundShadow(context,x,y);
    context.translate(x, y + bob);
    context.scale(facing, 1);
    if (frame.clip) {
      const clip = new Path2D();
      clip.rect((frame.clip.left - frame.anchorX) * scale, (frame.clip.top - ground) * scale,
        frame.clip.width * scale, frame.clip.height * scale);
      context.clip(clip);
    }
    if (flashing) context.globalAlpha = .45;
    drawCharacterImage(context,sheet, frame.x, frame.y, frame.w, frame.h,
      -frame.anchorX * scale, -ground * scale, width, height);
    context.restore();
    return true;
  }

  function weapon(context, x, y, angle, reach, readyStrike = false, sword = false) {
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    if (ready(props)) {
      const prop = gameplayPropFrames[sword ? 0 : 1];
      const scale = Math.max(1, reach - 1) / prop.w;
      context.drawImage(props, prop.x, prop.y, prop.w, prop.h,
        2, -prop.axisY * scale, prop.w * scale, prop.h * scale);
      context.restore();
      return;
    }
    context.fillStyle = "#58402b";
    context.fillRect(2, -.6, sword ? 3 : Math.max(2, reach - 5), 1.2);
    if (sword) {
      context.fillStyle = "#c79c60";
      context.fillRect(4.5, -1.7, .8, 3.4);
      context.fillStyle = "#b3c6cc";
      context.fillRect(5, -.8, Math.max(1, reach - 5), 1.6);
      context.fillStyle = "#e0e8dc";
      context.fillRect(5, -.8, Math.max(1, reach - 5), .45);
      context.restore();
      return;
    }
    context.fillStyle = "#ba8c51";
    context.fillRect(3, -.4, Math.max(1, reach - 7), .4);
    context.beginPath();
    context.moveTo(reach + 1, 0);
    context.lineTo(reach - 4, -1.7);
    context.lineTo(reach - 3, 0);
    context.lineTo(reach - 4, 1.7);
    context.closePath();
    context.fillStyle = readyStrike ? "#ffe0a2" : "#becbd1";
    context.fill();
    context.restore();
  }

  // Hip registration and grip centers in the six whole-body drawings.
  // Columns: raised, extended, lowered. Rows: planted and running.
  const slashFrames = [
    [[258, 242, 113], [250, 430, 185], [239, 365, 265]],
    [[256, 248, 108], [253, 440, 168], [246, 358, 243]]
  ].map((row, r) => row.map(([anchorX, fistX, fistY], col) => ({
    x: col * 512, y: r * 512, w: 512, h: 512, anchorX, fistX, fistY
  })));

  // Each pair of rows is one view (south, north, southeast, northeast).
  // Each cell records the hip and the closed hand in its own 256px coordinates.
  const directionalSlashFrames = [
    [[134,168,67], [135,92,117], [137,54,142]],
    [[134,168,66], [136,88,114], [138,54,138]],
    [[134,164,32], [129,187,14], [136,218,73]],
    [[134,165,33], [129,189,15], [136,219,65]],
    [[140,146,62], [131,171,114], [128,145,149]],
    [[139,146,61], [132,173,113], [129,150,145]],
    [[140,176,32], [137,214,31], [137,217,113]],
    [[138,177,33], [134,218,29], [137,222,111]]
  ].map((row, r) => row.map(([anchorX, fistX, fistY], col) => ({
    x: col * 256, y: r * 256, w: 256, h: 256, anchorX, fistX, fistY
  })));

  function slash(context, x, y, sign, moving, flashing, blade, direction) {
    const heading = Math.abs(direction);
    const lateral = heading === 0 || heading === Math.PI;
    const sheet = lateral ? slasher : directionalSlasher;
    if (!ready(sheet) || !ready(props)) return false;
    const step = blade.sweep < .22 ? 0 : blade.sweep < .76 ? 1 : 2;
    const viewRow = direction === Math.PI / 2 ? 0 :
      direction === -Math.PI / 2 ? 2 : direction < 0 ? 6 : 4;
    const row = Number(moving) + (lateral ? 0 : viewRow);
    // Mirroring reverses the drawn cut. Reverse its phases to follow the physical arc.
    const frame = (lateral ? slashFrames : directionalSlashFrames)[row][sign > 0 ? step : 2 - step];
    const scale = lateral ? 21 / 470 : 21 / 232;
    const ground = lateral ? (moving ? 487 : 485) : (moving ? 246 : 240);
    drawArmedPose(context, sheet, frame, scale, ground, x, y, sign, flashing, blade, direction);
    return true;
  }

  // East, south, north, southeast, northeast. Grips and blade angles are
  // registered to each body drawing and shared by every equipped weapon.
  const guardianFrames = [
    [[144,174,10],[114,169,-35],[213,122,-50],[207,132,-50],[145,150,-35],[123,89,-125],[243,105,0],[232,160,55],[145,174,10]],
    [[135,177,70],[153,151,30],[160,149,-20],[133,154,80],[134,153,75],[116,91,-110],[215,106,10],[188,160,70],[134,177,70]],
    [[213,171,60],[219,151,-50],[219,118,-80],[228,129,-75],[226,117,-75],[214,81,-150],[244,90,-60],[245,147,20],[215,166,60]],
    [[147,174,25],[147,165,-35],[149,159,-50],[199,143,-50],[130,171,-35],[117,92,-125],[234,109,-5],[227,159,45],[148,175,25]],
    [[205,169,20],[227,116,-50],[225,118,-50],[145,149,-40],[229,107,-55],[123,83,-145],[239,85,-45],[242,137,10],[210,166,20]]
  ].map((row,r)=>row.map(([fistX,fistY,angle],c)=>({
    x:c*320,y:r*288,w:320,h:288,anchorX:160,fistX,fistY,
    weaponAngle:angle*Math.PI/180,weaponBehind:r===2||r===4,handCover:18
  })));

  // Explorer: intact drawings at twice the legacy source resolution. Only
  // Human/Adventurer uses these measured grips; world size and weapon size stay
  // unchanged. Rows E/S/N/SE/NE; idle, four steps, three swing poses, recovery.
  const explorerFrames = [
    [[145,174,10],[124,169,-35],[209,126,-50],[211,132,-50],[145,152,-35],[129,92,-125],[239,99,0],[227,159,55],[144,173,10]],
    [[132,178,70],[151,153,35],[163,151,29],[132,157,37],[130,153,49],[80,136,138],[125,187,86],[178,132,47],[124,161,66]],
    [[209,168,60],[216,143,-53],[212,150,-57],[210,134,-62],[219,148,-56],[235,125,-19],[173,131,-78],[144,131,-148],[211,135,-30]],
    [[145,173,25],[147,155,-38],[153,165,-42],[155,155,-38],[157,164,-34],[104,120,160],[189,133,50],[222,91,-35],[142,161,25]],
    [[202,169,20],[225,106,-48],[220,109,-52],[223,103,-56],[222,111,-52],[216,134,-76],[244,87,-45],[245,133,10],[206,161,20]]
  ].map((row,r)=>row.map(([fistX,fistY,angle],c)=>({
    x:c*320,y:r*288,w:320,h:288,anchorX:160,fistX,fistY,
    gripRadius:r===1 && c>=5 ? [9.5,9.5,10,9.5][c-5] :
      (r===1 || r===3) && c>=1 && c<=4 ? 9.5 : 0,
    weaponAngle:angle*Math.PI/180,weaponBehind:r===2||r===4,handCover:18
  })));
  // Measured only for the Human/Elementalist's split-coat whole-body art.
  const elementalistFrames = [
    [[143,171,10],[120,170,-35],[211,122,-50],[210,133,-50],[135,154,-35],[128,89,-125],[233,107,0],[238,164,55],[140,166,10]],
    [[134,174,70],[150,148,30],[157,146,-20],[140,153,80],[129,154,75],[122,91,-110],[216,108,10],[190,159,70],[137,170,70]],
    [[211,166,60],[221,152,-50],[219,115,-80],[226,129,-75],[223,114,-75],[215,82,-150],[245,86,-60],[244,139,20],[213,162,60]],
    [[135,168,25],[138,152,-35],[141,156,-50],[185,139,-50],[131,171,-35],[118,91,-125],[233,109,-5],[222,162,45],[133,168,25]],
    [[203,166,20],[217,118,-50],[218,118,-50],[146,155,-40],[225,109,-55],[123,83,-145],[239,89,-45],[239,152,10],[205,165,20]]
  ].map((row,r)=>row.map(([fistX,fistY,angle],c)=>({
    x:c*320,y:r*288,w:320,h:288,anchorX:160,fistX,fistY,
    weaponAngle:angle*Math.PI/180,weaponBehind:r===2||r===4,handCover:18
  })));
  const elementalistLateralHands = [[184,140],[183,140],[181,140],[168,147],[184,148],[181,151],[172,142],[174,144]];
  function elementalist(context, x, y, direction, moving, stride, flashing, blade, item) {
    if (!ready(elementalistSheet)) return false;
    const { row, facing: sign } = characterView(direction);
    if (row === 0 && moving && !blade && ready(elementalistLateralSheet)) {
      const pose = ((Math.floor(stride / 4.5) % 8) + 8) % 8;
      const [fistX, fistY] = elementalistLateralHands[pose];
      const frame = {x:pose*320,y:0,w:320,h:288,anchorX:160,fistX,fistY,
        weaponAngle:-35*Math.PI/180,handCover:18};
      drawEquippedPose(context,elementalistLateralSheet,frame,21/236,264,x,y,sign,flashing,item);
      return true;
    }
    let pose = moving ? 1 + Math.floor(stride / 9) % 4 : 0;
    if (blade) pose = blade.phase < .83 ? 5 + (blade.sweep < .22 ? 0 : blade.sweep < .76 ? 1 : 2) : 8;
    drawEquippedPose(context,elementalistSheet,elementalistFrames[row][pose],21/236,264,x,y,sign,flashing,item);
    return true;
  }
  // Human/Alchemist C: complete painted figures, with a separate equipped weapon.
  const alchemistFrames = [
    [[142,174,10],[119,166,-35],[211,122,-50],[208,130,-50],[137,158,-35],[125,89,-125],[235,100,0],[230,160,55],[140,173,10]],
    [[130,177,70],[147,150,30],[154,149,-20],[131,153,80],[125,151,75],[120,91,-110],[214,105,10],[194,155,70],[129,174,70]],
    [[210,167,60],[224,153,-50],[218,112,-80],[224,129,-75],[221,117,-75],[217,80,-150],[240,86,-60],[245,154,20],[211,168,60]],
    [[141,169,25],[137,152,-35],[143,148,-50],[192,135,-50],[125,161,-35],[125,84,-125],[232,95,-5],[224,153,45],[133,163,25]],
    [[204,173,20],[218,123,-50],[215,121,-50],[139,155,-40],[222,108,-55],[127,84,-145],[242,86,-45],[250,143,10],[208,168,20]]
  ].map((row,r)=>row.map(([fistX,fistY,angle],c)=>({
    x:c*320,y:r*288,w:320,h:288,anchorX:160,fistX,fistY,
    weaponAngle:angle*Math.PI/180,weaponBehind:r===2||r===4,handCover:18
  })));
  const alchemistLateralHands = [[183,139],[182,139],[183,131],[160,135],[180,140],[186,148],[172,131],[175,135]];
  function alchemist(context, x, y, direction, moving, stride, flashing, blade, item) {
    if (!ready(alchemistSheet)) return false;
    const { row, facing: sign } = characterView(direction);
    if (row === 0 && moving && !blade && ready(alchemistLateralSheet)) {
      const pose = ((Math.floor(stride / 4.5) % 8) + 8) % 8;
      const [fistX, fistY] = alchemistLateralHands[pose];
      const frame = {x:pose*320,y:0,w:320,h:288,anchorX:160,fistX,fistY,
        weaponAngle:-35*Math.PI/180,handCover:18};
      drawEquippedPose(context,alchemistLateralSheet,frame,21/236,264,x,y,sign,flashing,item);
      return true;
    }
    let pose = moving ? 1 + Math.floor(stride / 9) % 4 : 0;
    if (blade) pose = blade.phase < .83 ? 5 + (blade.sweep < .22 ? 0 : blade.sweep < .76 ? 1 : 2) : 8;
    drawEquippedPose(context,alchemistSheet,alchemistFrames[row][pose],21/236,264,x,y,sign,flashing,item);
    return true;
  }
  // Human/Berserker A: intact drawings with measured grips, not joint animation.
  const berserkerFrames = [
    [[146,180,10],[118,168,-35],[212,127,-50],[210,141,-50],[142,164,-35],[125,94,-125],[242,104,0],[230,167,55],[147,181,10]],
    [[130,175,70],[149,147,30],[154,146,-20],[132,154,80],[128,152,75],[120,89,-110],[220,100,10],[195,152,70],[131,172,70]],
    [[213,172,60],[224,157,-50],[218,116,-80],[225,113,-75],[225,116,-75],[216,80,-150],[244,84,-60],[240,159,20],[212,168,60]],
    [[142,174,25],[141,165,-35],[146,154,-50],[195,139,-50],[126,173,-35],[121,87,-125],[238,109,-5],[220,162,45],[138,176,25]],
    [[205,171,20],[221,119,-50],[220,119,-50],[144,160,-40],[223,112,-55],[126,83,-145],[244,86,-45],[244,145,10],[209,166,20]]
  ].map((row,r)=>row.map(([fistX,fistY,angle],c)=>({
    x:c*320,y:r*288,w:320,h:288,anchorX:160,fistX,fistY,
    weaponAngle:angle*Math.PI/180,weaponBehind:r===2||r===4,handCover:18
  })));
  const berserkerLateralHands = [[185,138],[184,139],[179,131],[167,141],[184,146],[181,151],[174,134],[180,135]];
  function berserker(context, x, y, direction, moving, stride, flashing, blade, item) {
    if (!ready(berserkerSheet)) return false;
    const { row, facing: sign } = characterView(direction);
    if (row === 0 && moving && !blade && ready(berserkerLateralSheet)) {
      const pose = ((Math.floor(stride / 4.5) % 8) + 8) % 8;
      const [fistX, fistY] = berserkerLateralHands[pose];
      const frame = {x:pose*320,y:0,w:320,h:288,anchorX:160,fistX,fistY,
        weaponAngle:-35*Math.PI/180,handCover:18};
      drawEquippedPose(context,berserkerLateralSheet,frame,21/236,264,x,y,sign,flashing,item);
      return true;
    }
    let pose = moving ? 1 + Math.floor(stride / 9) % 4 : 0;
    if (blade) pose = blade.phase < .83 ? 5 + (blade.sweep < .22 ? 0 : blade.sweep < .76 ? 1 : 2) : 8;
    drawEquippedPose(context,berserkerSheet,berserkerFrames[row][pose],21/236,264,x,y,sign,flashing,item);
    return true;
  }
  // Human/Healer Hierophant: whole-body poses with measured weapon grips.
  const hierophantFrames = [
    [[146,174,10],[122,168,-35],[213,122,-50],[205,133,-50],[147,159,-35],[126,92,-125],[238,100,0],[231,162,55],[148,168,10]],
    [[134,174,70],[152,150,30],[154,149,-20],[136,157,80],[128,155,75],[121,82,-110],[222,99,10],[193,158,70],[137,169,70]],
    [[211,166,60],[230,151,-50],[221,114,-80],[222,129,-75],[222,118,-75],[215,82,-150],[233,72,-60],[245,139,20],[213,157,60]],
    [[143,170,25],[138,154,-35],[143,152,-50],[195,141,-50],[121,162,-35],[121,92,-125],[231,100,-5],[225,158,45],[141,171,25]],
    [[202,169,20],[218,118,-50],[218,119,-50],[144,155,-40],[219,111,-55],[122,83,-145],[241,86,-45],[242,137,10],[208,166,20]]
  ].map((row,r)=>row.map(([fistX,fistY,angle],c)=>({
    x:c*320,y:r*288,w:320,h:288,anchorX:160,fistX,fistY,
    weaponAngle:angle*Math.PI/180,weaponBehind:r===2||r===4,handCover:18
  })));
  const hierophantLateralHands = [[184,136],[184,140],[176,130],[166,144],[178,146],[179,146],[172,129],[178,136]];
  function hierophant(context, x, y, direction, moving, stride, flashing, blade, item) {
    if (!ready(hierophantSheet)) return false;
    const { row, facing: sign } = characterView(direction);
    if (row === 0 && moving && !blade && ready(hierophantLateralSheet)) {
      const pose = ((Math.floor(stride / 4.5) % 8) + 8) % 8;
      const [fistX, fistY] = hierophantLateralHands[pose];
      const frame = {x:pose*320,y:0,w:320,h:288,anchorX:160,fistX,fistY,
        weaponAngle:-35*Math.PI/180,handCover:18};
      drawEquippedPose(context,hierophantLateralSheet,frame,21/236,264,x,y,sign,flashing,item);
      return true;
    }
    let pose = moving ? 1 + Math.floor(stride / 9) % 4 : 0;
    if (blade) pose = blade.phase < .83 ? 5 + (blade.sweep < .22 ? 0 : blade.sweep < .76 ? 1 : 2) : 8;
    drawEquippedPose(context,hierophantSheet,hierophantFrames[row][pose],21/236,264,x,y,sign,flashing,item);
    return true;
  }
  // Human/Master Blacksmith: tools stay on the belt, equipped weapon is separate.
  const masterSmithFrames = [
    [[137,172,10],[118,165,-35],[210,119,-50],[214,136,-50],[133,154,-35],[127,87,-125],[233,103,0],[230,163,55],[130,169,10]],
    [[126,171,70],[151,143,30],[161,143,-20],[128,151,80],[124,154,75],[120,91,-110],[215,100,10],[188,150,70],[127,167,70]],
    [[211,166,60],[227,155,-50],[220,114,-80],[222,115,-75],[224,114,-75],[218,80,-150],[238,76,-60],[245,140,20],[215,166,60]],
    [[132,172,25],[127,156,-35],[131,152,-50],[198,137,-50],[104,165,-35],[121,84,-125],[235,97,-5],[218,155,45],[132,167,25]],
    [[207,168,20],[222,118,-50],[220,119,-50],[146,155,-40],[221,108,-55],[128,82,-145],[239,92,-45],[240,139,10],[207,166,20]]
  ].map((row,r)=>row.map(([fistX,fistY,angle],c)=>({
    x:c*320,y:r*288,w:320,h:288,anchorX:160,fistX,fistY,
    weaponAngle:angle*Math.PI/180,weaponBehind:r===2||r===4,handCover:18
  })));
  const masterSmithLateralHands = [[183,136],[183,139],[177,132],[165,133],[183,146],[180,147],[169,134],[178,133]];
  function masterSmith(context, x, y, direction, moving, stride, flashing, blade, item) {
    if (!ready(masterSmithSheet)) return false;
    const { row, facing: sign } = characterView(direction);
    if (row === 0 && moving && !blade && ready(masterSmithLateralSheet)) {
      const pose = ((Math.floor(stride / 4.5) % 8) + 8) % 8;
      const [fistX, fistY] = masterSmithLateralHands[pose];
      const frame = {x:pose*320,y:0,w:320,h:288,anchorX:160,fistX,fistY,
        weaponAngle:-35*Math.PI/180,handCover:18};
      drawEquippedPose(context,masterSmithLateralSheet,frame,21/236,264,x,y,sign,flashing,item);
      return true;
    }
    let pose = moving ? 1 + Math.floor(stride / 9) % 4 : 0;
    if (blade) pose = blade.phase < .83 ? 5 + (blade.sweep < .22 ? 0 : blade.sweep < .76 ? 1 : 2) : 8;
    drawEquippedPose(context,masterSmithSheet,masterSmithFrames[row][pose],21/236,264,x,y,sign,flashing,item);
    return true;
  }
  // Eight independently drawn lateral phases. One cycle still spans the same
  // 36 world units as the old four poses; attack and other views use their
  // original atlases. The whole pose/weapon is mirrored together for west.
  const lateralRunHands = {
    adventurer: [[180,146,-35],[179,150,-32],[183,144,-34],[187,141,-38],[186,144,-39],[184,144,-36],[181,145,-34],[179,143,-35]],
    guardian: [[186,139],[180,146],[179,144],[170,143],[184,147],[182,155],[167,148],[170,140]]
  };
  function lateralRun(context, x, y, job, sign, stride, flashing, item) {
    const sheet = lateralRunSheets[job];
    if (!ready(sheet)) return false;
    const pose = ((Math.floor(stride / 4.5) % 8) + 8) % 8;
    const [fistX, fistY, angle = -35] = lateralRunHands[job][pose];
    const frame = { x: pose * 320, y: 0, w: 320, h: 288, anchorX: 160,
      fistX, fistY, weaponAngle: angle * Math.PI / 180, handCover: 18 };
    drawEquippedPose(context, sheet, frame, 21 / 236, 264, x, y, sign, flashing, item);
    return true;
  }
  function guardian(context, x, y, direction, moving, stride, flashing, blade, item = gameItems.shortSword) {
    if (!ready(guardianSheet)) return false;
    const { row, facing: sign } = characterView(direction);
    if (row === 0 && moving && !blade && lateralRun(context, x, y, "guardian", sign, stride, flashing, item)) return true;
    let pose = moving ? 1 + Math.floor(stride / 9) % 4 : 0;
    if (blade) pose = blade.phase < .83 ? 5 + (blade.sweep < .22 ? 0 : blade.sweep < .76 ? 1 : 2) : 8;
    drawEquippedPose(context, guardianSheet, guardianFrames[row][pose], 21 / 236, 264, x, y, sign, flashing, item);
    return true;
  }

  function adventurer(context, x, y, direction, moving, stride, flashing, blade, item = gameItems.shortSword) {
    if (!ready(adventurerSheet)) return false;
    const { row, facing: sign } = characterView(direction);
    if (row === 0 && moving && !blade && lateralRun(context, x, y, "adventurer", sign, stride, flashing, item)) return true;
    let pose = moving ? 1 + Math.floor(stride / 9) % 4 : 0;
    // Facing south, the raised knees (4, 2) precede the extended boots (3, 1).
    if (row === 1 && moving && !blade) pose = 5 - pose;
    if (blade) pose = blade.phase < .83 ? 5 + (blade.sweep < .22 ? 0 : blade.sweep < .76 ? 1 : 2) : 8;
    // Mirroring the complete pose also mirrors its blade: keep chronological
    // wind-up/contact/follow-through on both sides, without swapping hands.
    drawEquippedPose(context, adventurerSheet, explorerFrames[row][pose], 21 / 236, 264, x, y, sign, flashing, item);
    return true;
  }

  // Nine whole-body drawings per view. Columns 1–4 form the running loop.
  // Columns 5–7 are wind-up/contact/follow-through. Hands are registered locally.
  const characterGrips = [
    [[74,98],[108,88],[110,91],[112,95],[106,93],[75,84],[128,68],[130,68],[74,98]],
    [[61,101],[65,91],[62,83],[66,88],[64,100],[62,91],[61,97],[107,81],[61,101]],
    [[110,100],[110,85],[110,85],[110,85],[110,85],[116,71],[126,60],[129,60],[110,100]],
    [[70,100],[95,100],[95,90],[96,97],[86,103],[72,99],[126,79],[130,73],[70,100]],
    [[78,100],[88,102],[109,85],[115,83],[111,83],[87,83],[127,60],[130,60],[78,100]]
  ];
  const goblinFrontGrips = [[51,106],[62,91],[62,83],[65,89],[55,104],[63,91],[82,99],[115,80],[51,106]];
  // Registered against the new demon artwork, whose shoulders and hands do
  // not share the older races' atlas coordinates. Body/weapon scale is shared.
  const demonGrips = [
    [[78,100],[101,94],[103,91],[104,96],[99,98],[82,89],[124,75],[125,75],[78,100]],
    [[63,101],[65,96],[65,91],[65,94],[64,102],[63,95],[62,101],[103,84],[63,101]],
    [[109,109],[109,95],[109,91],[109,95],[109,95],[116,83],[127,75],[129,74],[109,109]],
    [[71,103],[91,99],[94,92],[95,98],[86,104],[81,98],[122,84],[124,82],[71,103]],
    [[79,103],[88,100],[104,90],[111,90],[105,91],[91,99],[129,75],[130,76],[79,103]]
  ];
  const vampireGrips = [
    [[78,100],[101,94],[103,91],[104,96],[99,98],[82,89],[124,75],[125,75],[78,100]],
    [[63,101],[65,96],[65,91],[65,94],[64,102],[63,95],[62,101],[103,84],[63,101]],
    [[109,109],[109,95],[109,91],[109,95],[109,95],[116,83],[127,75],[129,74],[109,109]],
    [[71,103],[91,99],[94,92],[95,98],[86,104],[81,98],[122,84],[124,82],[71,103]],
    [[79,103],[88,100],[104,90],[111,90],[105,91],[91,99],[129,75],[130,76],[79,103]]
  ];
  const ghostGrips = [
    [[78,100],[101,94],[103,91],[104,96],[99,98],[82,89],[124,75],[125,75],[78,100]],
    [[63,101],[65,96],[65,91],[65,94],[64,102],[63,95],[62,101],[103,84],[63,101]],
    [[109,109],[109,95],[109,91],[109,95],[109,95],[116,83],[127,75],[129,74],[109,109]],
    [[71,103],[91,99],[94,92],[95,98],[86,104],[81,98],[122,84],[124,82],[71,103]],
    [[79,103],[88,100],[104,90],[111,90],[105,91],[91,99],[129,75],[130,76],[79,103]]
  ];
  const ghostFrontContactGrips = {
    adventurer: [62,96], guardian: [58,80], elementalist: [61,100], alchemist: [65,87]
  };
  const characterAttackAngles = [
    [-55,0,35], [35,90,150], [-140,-95,-45], [-30,20,55], [-150,-35,10]
  ];

  // Whole-body Berserker drawings share their own hand registration, separate
  // from the older class outfits. Mirrored views keep the same wielding hand.
  const berserkerGrips = [
    [[75,103],[102,95],[105,92],[105,97],[101,99],[83,93],[123,78],[124,77],[75,103]],
    [[57,104],[61,94],[61,90],[61,94],[57,104],[61,96],[62,97],[104,84],[57,104]],
    [[109,105],[109,94],[109,90],[109,94],[109,97],[116,85],[127,76],[128,76],[109,105]],
    [[72,106],[93,100],[96,93],[97,99],[89,105],[80,100],[124,84],[126,83],[72,106]],
    [[78,105],[91,103],[106,94],[112,93],[107,94],[89,102],[128,78],[129,79],[78,105]]
  ];

  const healerGrips = [
    [[75,103],[102,95],[105,92],[105,97],[101,99],[83,93],[123,78],[124,77],[75,103]],
    [[57,104],[61,94],[61,90],[61,94],[57,104],[61,96],[62,97],[104,84],[57,104]],
    [[109,105],[109,94],[109,90],[109,94],[109,97],[116,85],[127,76],[128,76],[109,105]],
    [[72,106],[93,100],[96,93],[97,99],[89,105],[80,100],[124,84],[126,83],[72,106]],
    [[78,105],[91,103],[106,94],[112,93],[107,94],[89,102],[128,78],[129,79],[78,105]]
  ];

  const blacksmithGrips = [
    [[75,103],[102,95],[105,92],[105,97],[101,99],[83,93],[123,78],[124,77],[75,103]],
    [[57,104],[61,94],[61,90],[61,94],[57,104],[61,96],[62,97],[104,84],[57,104]],
    [[109,105],[109,94],[109,90],[109,94],[109,97],[116,85],[127,76],[128,76],[109,105]],
    [[72,106],[93,100],[96,93],[97,99],[89,105],[80,100],[124,84],[126,83],[72,106]],
    [[78,105],[91,103],[106,94],[112,93],[107,94],[89,102],[128,78],[129,79],[78,105]]
  ];

  function character(context, x, y, race, characterClass, direction, moving, stride, flashing, blade, item) {
    ({race, characterClass} = characterAppearance(race, characterClass));
    const key = `${race}-${characterClass}`;
    if (additionalArt[key]) return additionalArt[key].character(context,x,y,race,characterClass,direction,moving,stride,flashing,blade,item);
    // Keep legacy offline previews usable when they omit the optional modules.
    if (race === "human" && additionalCharacterProfiles[key]) characterClass = "adventurer";
    if (race === "human" && characterClass === "adventurer") {
      return adventurer(context, x, y, direction, moving, stride, flashing, blade, item);
    }
    if (race === "human" && characterClass === "guardian") {
      return guardian(context, x, y, direction, moving, stride, flashing, blade, item);
    }
    if (race === "human" && characterClass === "elementalist") {
      return elementalist(context, x, y, direction, moving, stride, flashing, blade, item);
    }
    if (race === "human" && characterClass === "alchemist") {
      return alchemist(context, x, y, direction, moving, stride, flashing, blade, item);
    }
    if (race === "human" && characterClass === "berserker") {
      return berserker(context, x, y, direction, moving, stride, flashing, blade, item);
    }
    if (race === "human" && characterClass === "healer") {
      return hierophant(context, x, y, direction, moving, stride, flashing, blade, item);
    }
    if (race === "human" && characterClass === "blacksmith") {
      return masterSmith(context, x, y, direction, moving, stride, flashing, blade, item);
    }
    const sheet = prepareCharacter(race, characterClass);
    if (!ready(sheet)) return false;
    const { row, facing: sign } = characterView(direction);
    let col = moving ? 1 + Math.floor(stride / 9) % 4 : 0;
    let angle = -Math.PI / 4;
    if (blade && blade.phase < .83) {
      const phase = blade.sweep < .22 ? 0 : blade.sweep < .76 ? 1 : 2;
      const pose = sign > 0 ? phase : 2 - phase;
      col = 5 + pose;
      angle = characterAttackAngles[row][pose] * Math.PI / 180;
    }
    const [fistX, fistY] = characterClass === "blacksmith" ? blacksmithGrips[row][col] :
      characterClass === "healer" ? healerGrips[row][col] :
      characterClass === "berserker" ? berserkerGrips[row][col] : race === "ghost" ?
      (row === 1 && col === 6 ? ghostFrontContactGrips[characterClass] : ghostGrips[row][col]) :
      race === "vampire" ? vampireGrips[row][col] :
      race === "demon" ? demonGrips[row][col] :
      race === "goblin" && row === 1 ? goblinFrontGrips[col] : characterGrips[row][col];
    const frame = {x:col*160,y:row*144,w:160,h:144,anchorX:80,fistX,fistY,
      weaponAngle:angle,weaponBehind:row===2||row===4};
    drawEquippedPose(context,sheet,frame,21/118,132,x,y,sign,flashing,item);
    return true;
  }

  function drawEquippedPose(context, sheet, frame, scale, ground, x, y, sign, flashing, item) {
    const weapon = itemSprite(item);
    const showWeapon = weapon && ready(weapon);
    if (!frame.weaponBehind || !showWeapon) drawFigure(context, sheet, frame, scale, ground, x, y, sign, flashing);
    if (!showWeapon) return;
    equippedWeapon(context, item, x + sign * (frame.fistX - frame.anchorX) * scale,
      y + (frame.fistY - ground) * scale, frame.weaponAngle, flashing, sign);
    if (frame.weaponBehind) {
      drawFigure(context, sheet, frame, scale, ground, x, y, sign, flashing);
      return;
    }
    // Fingers cover the grip, preserving the appearance of a held item.
    context.save();
    if (flashing) context.globalAlpha = .45;
    context.translate(x, y);
    context.scale(sign, 1);
    // Round the finger overlay for the front run so the corners cannot hide the guard.
    const cover = frame.gripRadius ? 2*Math.ceil(frame.gripRadius) : frame.handCover || 10;
    const half = cover / 2;
    if (frame.gripRadius) {
      context.beginPath();
      context.arc((frame.fistX-frame.anchorX)*scale,(frame.fistY-ground)*scale,
        frame.gripRadius*scale,0,2*Math.PI);
      context.clip();
      context.beginPath();
    }
    drawCharacterImage(context,sheet, frame.x + frame.fistX - half, frame.y + frame.fistY - half, cover, cover,
      (frame.fistX - half - frame.anchorX) * scale, (frame.fistY - half - ground) * scale, cover * scale, cover * scale);
    context.restore();
  }

  function equippedWeapon(context, item, x, y, angle, flashing = false, facing = 1) {
    const image = itemSprite(item);
    if (!image || !ready(image)) return false;
    context.save();
    if (flashing) context.globalAlpha = .45;
    context.translate(x, y);
    context.scale(facing, 1);
    context.rotate(angle);
    const scale = 9.8 / 256;
    const [gripX, gripY] = item.weaponGrip || [40, 80];
    context.drawImage(image, -gripX * scale, -gripY * scale, 256 * scale, 160 * scale);
    context.restore();
    return true;
  }

  function drawArmedPose(context, sheet, frame, scale, ground, x, y, sign, flashing, blade, direction) {
    const bladeBehind = direction < 0;
    if (!bladeBehind) drawFigure(context, sheet, frame, scale, ground, x, y, sign, flashing);
    const handX = x + sign * (frame.fistX - frame.anchorX) * scale;
    const handY = y + (frame.fistY - ground) * scale;
    // During a cut the tip follows the same arc sampled by the hit test.
    const restAngle = (sign > 0 ? 45 : 115) * Math.PI / 180;
    const dx = blade ? blade.cx + Math.cos(blade.angle) * blade.reach - handX : 8.75 * Math.cos(restAngle);
    const dy = blade ? blade.cy + Math.sin(blade.angle) * blade.reach - handY : -8.75 * Math.sin(restAngle);
    const sword = gameplayPropFrames[0];
    const gripFraction = .145;
    const length = Math.hypot(dx, dy) / (1 - gripFraction);
    context.save();
    if (flashing) context.globalAlpha = .45;
    context.translate(handX, handY);
    context.rotate(Math.atan2(dy, dx));
    context.drawImage(props, sword.x, sword.y, sword.w, sword.h,
      -gripFraction * length, -sword.axisY * .018, length, sword.h * .018);
    context.restore();
    if (bladeBehind) drawFigure(context, sheet, frame, scale, ground, x, y, sign, flashing);
  }

  return { appearance, room, invalidateTerrain, actor, weapon, run, directional, slash, guardian, adventurer,
    character, characterView, prepareCharacter, prepareScene, equippedWeapon, enemy, enemyView, enemyPose, enemyIdleBob };
}
