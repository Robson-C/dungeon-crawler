"use strict";
const assert = require("node:assert/strict");
const {setup} = require("./catalogo-idiomas.cjs");

async function main() {
  const {run, inventory} = await setup();
  inventory.close();
  run("stopGameClock(); characterLoading.stop(); drawMinimap=()=>{}; floor.tiles.fill(1); floor.chests=[]");
  const ids = Array.from(run("abilityCatalog.map(s=>s.id)"));
  assert.equal(ids.length,15);
  const close = (n,x,id) => assert(Math.abs(n-x)<1e-7,id+" expected "+x+", got "+n);
  const inspect = () => run("abilities.inspect()");
  for (const [power,want] of [[0,0],[9,9],[10,10],[10.25,10.5],[20,30],[50,90],[100,190]])
    close(run("skillPower({power:"+power+"})"),want,"power");
  // Real casts with and without intrinsic leadership. Added Power simulates equipment.
  let casts=0;
  for (const leader of [true,false]) for (const id of ids) {
    const P = leader?20:50, value = 2*P-10;
    run(`gameTime=0; abilities.reset(); clearSwings(); clearPlayerOrder(); doubleUntil=0;
      player=Object.assign({},initialCharacterStats("human","adventurer"),{
        race:"human",characterClass:"adventurer",skillTestMode:true,x:160,y:160,
        strength:10,stamina:10,willpower:10,power:${leader?11:10},
        energy:1000,maxEnergy:1000,health:100,maxHealth:1000,resourceDebt:[],finished:false});
      setIntrinsicAttributes(player); player.power=${P};
      floor.enemies=[{...enemySpawn,x:176,y:160,armor:0,fireResistance:0,lightningResistance:0,
        poisonResistance:0,iceResistance:0,health:1e6,maxHealth:1e6}];
      abilities.reset(); abilities.assign(0,"${id}");`);
    const model = () => run('describeAbilityTooltip(abilityCatalog.find(s=>s.id==="'+id+'"),player)');
    assert.equal(!!model().evolution,leader,id);
    run("abilities.activate(0)");
    if (run("abilities.isAiming()")) assert(run("abilities.confirm({x:176,y:150})"),id);
    assert(run("player.energy")<1000,id);
    casts++;
    // Move from leadership to a tie, or from a tie to leadership after launch.
    run("grantHeroAttribute(player,'"+(leader?"willpower":"power")+"')");
    assert.equal(!!model().evolution,!leader,id);
    const state = inspect(), target = run("floor.enemies[0]");
    const damage = x => close(1e6-target.health,x,id);
    switch(id) {
      case "double": damage(value);assert.equal(state.scheduled.length,leader?2:1);break;
      case "circle": case "fire": damage(value*(leader?1.8:1.5));break;
      case "chain": damage(value*(leader?2.5:2));break;
      case "hook": assert.equal(state.missiles[0].evolved,leader);break;
      case "snowball": assert.equal(state.missiles[0].maxFactor,leader?4:3);close(state.missiles[0].power,value,id);break;
      case "poison": assert.equal(state.effects.find(x=>x.kind==="flask").durationPC,leader?12:8);break;
      case "ice": assert.equal(target.prison.evolved,leader);close(target.prison.power,value,id);break;
      case "aura": close(state.aura.power*state.aura.factor,value*(leader?.25:.2),id);break;
      case "weakness": damage(value);close(target.weakness.reduction,leader?.4:.25,id);break;
      case "iron": close(state.iron.reduction,value*(leader?.4:.25),id);assert.equal(state.iron.end,leader?6000:4000);break;
      case "rage": close(state.rage.bonus,value*(leader?.5:.25),id);break;
      case "heal": close(run("player.health"),100+value,id);close(run("healingRegenerationMultiplier(player,1)"),leader?1.5:1,id);break;
      case "mind": assert.equal(state.mind.end,leader?6000:5000);break;
      case "decoy": assert.equal(state.decoy.health,leader?4:3);break;
      default: assert.fail(id);
    }
  }
  for(const [p,n] of [[10,0],[39.99,0],[40,1],[69.99,1],[70,2],[500,2]]) for(const mastery of [true,false]){
    const a=JSON.stringify({power:p,specialization:mastery?"mastery":null});
    assert.equal(run("decoyHitCount("+a+")"),(mastery?4:2)+n);
    assert.equal(run("newSkillValues('mind',"+a+").duration"),((mastery?6:4)+n)*1000);
  }
  // Leadership may change after aiming and before confirmation.
  for (const lead of [true,false]) {
    run("abilities.reset(); gameTime=0; player.energy=500; Object.assign(player,{strength:10,stamina:10,willpower:10,power:"+(lead?11:10)+"});setIntrinsicAttributes(player); abilities.assign(0,'fire'); floor.enemies=[{...enemySpawn,x:176,y:160,health:1000,maxHealth:1000,fireResistance:0}]; abilities.activate(0)");
    assert(run("abilities.isAiming()"));
    run("grantHeroAttribute(player,'"+(lead?"willpower":"power")+"')");
    assert(run("abilities.confirm({x:176,y:150})"));
    close(run("1000-floor.enemies[0].health"),12*(lead?1.5:1.8),"leadership on confirmation");
  }
  assert.equal(run("decoyHitCount({legacySkillRules:true,power:70})"),4);
  assert.equal(run("newSkillValues('mind',{legacySkillRules:true,power:70}).duration"),6000);
  console.log("PASS Maestria",casts,"casts, 15 skills, tie/lead transitions, scaling, controls and archived rules");
}
main().catch(error=>{console.error(error);process.exitCode=1;});
