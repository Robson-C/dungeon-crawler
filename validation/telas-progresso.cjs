const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,elements,inventory}=await setup();
  inventory.close();
  const level=elements.get("level-up"),end=elements.get("end");
  assert(level.hidden===false||level.open===false);
  assert(elements.get("level-up-title"));
  assert(elements.get("end-depth")&&elements.get("end-defeated"));
  assert(elements.has("end-score"),"The completed run includes its final score");
  const style=fs.readFileSync(path.join(__dirname,"..","style.css"),"utf8");
  const finalStyle=fs.readFileSync(path.join(__dirname,"..","end-screen.css"),"utf8");
  assert(style.includes("#level-up")&&finalStyle.includes("assets/end/hall.webp"));
  assert(style.includes('url("assets/inventory-frame.png")'));
  assert(finalStyle.includes(".run-summary"));

  run("gainExperience(experiencePerLevel)");
  assert(level.open,"Level-up panel opens at the threshold");
  assert.equal(elements.get("level-up-title").textContent,"Nível 2 alcançado");
  assert(elements.get("level-up-prompt").textContent.includes("pausada"));
  elements.get("level-up-strength").dispatch("click");
  assert(level.open,"The second point is still pending");
  elements.get("level-up-strength").dispatch("click");
  assert.equal(level.open,false,"Both points can be spent in the same attribute");

  run("Object.assign(runStats,{maxDepth:7,defeated:23,enemyPoints:390});depth=7;player.finished=false;finishRun()");
  assert.equal(end.hidden,false);
  assert.equal(elements.get("end-depth").textContent,"07");
  assert.equal(elements.get("end-defeated").textContent,"23");
  assert.equal(elements.get("end-score").textContent,"990");
  assert.equal(elements.get("end-depth-label").textContent,"Andar alcançado");
  const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
  assert(!html.includes("Desbloqueios permanentes são preservados"),"No claim of a persistence system that does not exist");
  assert(html.includes('id="reset">Jogar novamente'));
  assert(html.includes('id="back-menu">Menu principal'));
  assert(elements.get("open-inventory").disabled,"Inventory is disabled after death");

  elements.get("reset").dispatch("click");await run("startRunPending");
  assert.equal(end.hidden,true,"Restart closes the death screen");
  assert.equal(run("runStats.maxDepth"),1);assert.equal(run("runStats.defeated"),0);
  assert.equal(run("runStats.enemyPoints"),0);assert.equal(run("runStats.result"),null);
  assert.equal(run("player.finished"),false);assert.equal(elements.get("open-inventory").disabled,false);

  // Counters use the actual floor/death pipeline and remain idempotent.
  run("floor.enemies=[];enterFloor(3);globalThis.summaryEnemy={health:0,x:160,y:160};dropEnemyItem(summaryEnemy);dropEnemyItem(summaryEnemy)");
  assert.equal(run("runStats.maxDepth"),3);assert.equal(run("runStats.defeated"),1);
  assert.equal(run("player.xp"),run("summaryEnemy.experienceReward"));
  run("finishRun()");
  assert.equal(elements.get("end-depth").textContent,"03");
  assert.equal(elements.get("end-defeated").textContent,"1");
  assert.equal(elements.get("end-score").textContent,"230");
  elements.get("back-menu").dispatch("click");
  assert.equal(elements.get("game").hidden,true,"Menu button exits the run");
  assert.equal(elements.get("menu").hidden,false);

  const root=path.resolve(__dirname,"..");
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/telas-progresso-20261128"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  console.log(JSON.stringify({result:"passed",cases:"Level-up art with free + points, floor/kills summary and final score, unique counters, no persistence claim, reset/menu actions, button lock and results screen styling",evidence,limitation:"DOM/CSS local validation; native browser layout remains unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1});
