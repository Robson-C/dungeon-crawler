const assert=require("node:assert/strict");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,inventory,bag,equipment,equipAbility,elements,drag}=await setup();
  assert.equal(bag.length,30);
  const head=equipment.find(button=>button.dataset.equipment==="head");
  run(`globalThis.integratedHelmet=createDroppedItem(20,(()=>{
    const rolls=[.25,1.5/21,.95,.9,0,0,.4,0];return ()=>rolls.shift();})());
    inventoryView.addItem(integratedHelmet);player.health=40;player.energy=35;`);
  drag(bag[0],head);
  assert.equal(run("integratedHelmet.level"),11);
  assert.equal(run("player.armor"),13);
  assert.equal(run("player.intellect"),17);
  assert.equal(run("player.maxEnergy"),105);
  assert.equal(run("player.energy"),35,"Equipment maxima do not recharge the player");
  head.dispatch("pointerenter");
  assert.equal(elements.get("item-tooltip-stats").textContent,
    "Armadura +3\nIntelecto +3\nIntelecto +3\nEnergia máxima +15");

  equipAbility("fire");inventory.close();
  const fireButton=elements.get("ability-slots").children[0];
  fireButton.dispatch("pointerenter");
  assert.equal(elements.get("ability-tooltip-power").textContent,"25",
    "The new skill tooltip uses effective equipment attributes and floors only its presentation");
  run("drawRoom=()=>{};drawPlayer=()=>{};drawTarget=()=>{};drawMinimap=()=>{};floor.tiles.fill(1);floor.enemies=[];floor.drops=[];player.x=160;player.y=160;gameTime=1000;previous=null;");
  run("addDamageNumber(player,7.8);gainExperience(experiencePerLevel);frame(0);frame(4000)");
  assert.equal(run("gameTime"),1000);
  assert.equal(run("damageNumbers.length"),1,"Floating feedback freezes with the level-up world");
  elements.get("level-up-intellect").dispatch("click");
  assert(run("levelUpDialog.open"));
  elements.get("level-up-intellect").dispatch("click");
  assert.equal(run("player.intellect"),19);
  assert(!run("levelUpDialog.open"));
  inventory.show();drag(head,elements.get("sell-dropzone"));inventory.close();
  assert.equal(run("player.intellect"),13,"Sale removes gear while retaining both level points");
  assert.equal(run("player.maxEnergy"),90);
  assert.equal(run("player.energy"),35);
  fireButton.dispatch("pointerenter");
  assert.equal(elements.get("ability-tooltip-power").textContent,"19");

  // The basic hit combines the current elemental equipment pipeline with the
  // new feedback. High armor retains physical minimum one, while resistance halves fire.
  run(`player.equipmentBonuses.elementalDamage.fire={min:4,max:4};
    floor.enemies=[{...enemySpawn,type:'skeleton',health:10,maxHealth:10,armor:1000,fireResistance:50,x:178,y:160}];
    damageNumbers.length=0;swing={direction:0,started:gameTime,checked:0,hit:false,x:160,y:160};checkSwordHit(gameTime+150)`);
  assert.equal(run("floor.enemies[0].health"),7);
  assert.equal(run("damageNumbers[0].value"),1);
  assert.equal(run("damageNumbers[1].value"),2);
  assert.equal(run("damageNumbers[0].color"),"#ffe0a4");assert.equal(run("damageNumbers[1].color"),"#ee5a45");
  run(`floor.enemies[0].health=1;damageNumbers.length=0;
    swing={direction:0,started:gameTime,checked:0,hit:false,x:160,y:160};checkSwordHit(gameTime+150)`);
  assert.equal(run("damageNumbers[0].value"),1,"Overkill displays only actual health removed");
  assert.equal(run("runStats.defeated"),1);
  run("dropEnemyItem(floor.enemies[0]);enterFloor(4);finishRun()");
  assert.equal(run("runStats.defeated"),1);
  assert.equal(elements.get("end-depth").textContent,"04");
  assert.equal(elements.get("end-defeated").textContent,"1");
  assert.equal(elements.get("end-floor-score").textContent,"300");
  assert.equal(elements.get("end-enemy-score").textContent,"10");
  assert.equal(elements.get("end-sale-score").textContent,"3");
  assert.equal(elements.get("end-score").textContent,"313");
  console.log(JSON.stringify({result:"passed",cases:"Level-scaled equipment, 30 slots, live item/skill tooltips, paused feedback, repeated + allocation, sale, mixed elemental/basic feedback, overkill, unique counters and death summary"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
