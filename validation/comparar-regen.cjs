"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = require("node:child_process").execFileSync("git", [
  "rev-parse","--path-format=absolute","--git-path","codex-evidence/P-REGEN-20261214"
], {cwd:__dirname,encoding:"utf8"}).trim();
const load = name => ["before","after"].map(side => require(path.join(root,side,name+".json")));
const [old, current] = load("dados");
const historical = require("../docs/balanceamento/diagnostico-20261213/dados.json");
// Disregard the old hypothetical 60% column and the newly measured damage column.
function comparable(data) {
  return JSON.parse(JSON.stringify(data,(key,value)=>
    ["coversAt60PctLifeOnly","damageTakenWon"].includes(key) ? undefined : value));
}
assert.deepEqual(comparable(old), comparable(historical));
const [before,after] = load("raw");
const [first,last] = load("series").map(x=>x.series);
assert.deepEqual(before.progress,after.progress);
assert.deepEqual(old.routes,current.routes);
assert.equal(first.length,last.length);
assert.equal(before.rows.length,after.rows.length);
for (const [a,b] of [[before.rows,after.rows],[first,last]]) {
  for (const [i,r] of a.entries()) {
    const s=b[i];
    for (const k of ["route","seed","d","race","job","build","level","type","boss","enemyHP","hp","hit","armor","str","power"]) {
      assert.equal(s[k],r[k],k+" at "+i);
    }
    if (r.race==="ghost") assert.deepEqual(s,r);
    else if (r.regen) assert(Math.abs(r.regen*.5-s.regen)<1e-8);
  }
}
const count = (a,f) => a.filter(f).length;
const average = (a,f) => a.length ? +(a.reduce((sum,r)=>sum+f(r),0)/a.length).toFixed(3) : null;
const totals = (rows,series) => ({
  basicWins:count(rows,r=>r.basic.won), mixedWins:count(rows,r=>r.mixed.won),
  alive60:count(rows,r=>r.capped), seriesWins:count(series,r=>r.kills===5)
});
const pairs=first.map((r,i)=>[r,last[i]]).filter(pair=>pair.every(r=>r.kills===5));
const groups=old.groups.flatMap((g,i)=>{
  if(!g.series) return [];
  const {route,d,build}=g;
  const both=pairs.filter(([r])=>r.route===route&&r.d===d&&r.build===build);
  const summary=(group,j)=>({
    commonWins:group.common.mixed.wins,bossWins:group.boss.mixed.wins,
    commonSurvivalSecondsCapped60:group.common.survival60,
    commonCoveragePct:group.common.regenCoversPct,series:group.series,
    sameWinningSeries:{n:both.length,seconds:average(both,p=>p[j].seconds),
      damage:average(both,p=>p[j].damageTaken),remainingPct:average(both,p=>100*p[j].left)}
  });
  return [{route,d,build,before:summary(g,0),after:summary(current.groups[i],1)}];
});
const result={seeds:old.seeds,origins:old.origins,duels:old.duels,pressure:old.pressure,series:old.series,
  before:totals(before.rows,first),after:totals(after.rows,last),groups};
fs.writeFileSync(path.join(root,"comparacao.json"),JSON.stringify(result,null,2)+"\n");
console.log("PASS historical control, matched scenarios, Ghost unchanged, half health regeneration",result.before,result.after);
