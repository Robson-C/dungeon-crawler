"use strict";
// Contrato do desenho de partida. A anatomia continua exigindo a revisão visual.
const assert = require("node:assert/strict");
const {setup} = require("./harness.cjs");
const manifest = require("../assets/characters/runtime-50/manifest.json");

async function main() {
  const {run, calls, elements} = await setup();
  const art = run("gameplayArt");
  const items = run('itemCatalog.filter(i=>i.category==="weapon")');
  const ctx = elements.get("room").getContext("2d");
  const profiles = Object.entries(manifest.characters);
  assert.equal(profiles.length, 100);
  assert.equal(items.length, 25);
  let draws = 0;
  for (const [id, spec] of profiles) {
    const [race, job] = id.split("-");
    // O início da partida carrega apenas a origem escolhida.
    await run(`characterResolution.activate(${JSON.stringify(id)}, url => url)`);
    const poses = new Map();
    for (const dir of [0,1,2,3,4,5,6,7]) {
      const angle = dir * Math.PI / 4;
      const {row, facing} = art.characterView(angle);
      const side = row === 0;
      const steps = side ? 8 : 4;
      const states = [
        {col:0},
        ...Array.from({length:steps}, (_,i)=>({col:side ? i : i+1, stride:i*36/steps})),
        ...[.1,.5,.9,1].map((sweep,i)=>({col:i+5, blade:{phase:i===3 ? .9 : .5,sweep}}))
      ];
      for (const {col, stride, blade} of states) {
        const moving = stride !== undefined, lateral = moving && side;
        const atlas = manifest.sources[lateral ? spec.lateral : spec.main].file;
        const atlasCol = id==="human-adventurer" && row===1 && moving ? 5-col : col;
        const key = (lateral ? 5 : row) + ":" + atlasCol;
        // No piloto o punho fica à frente do herói também na terceira passada NE.
        const behind = row === 2 || (row === 4 && (col !== 3 || id === "demon-scholar" || id === "human-adventurer"));
        const label = id + " dir=" + dir + " pose=" + key;
        for (const item of items) {
          calls.length = 0;
          ctx.clearRect(0,0,160,160);
          assert(art.character(ctx,80,120,race,job,angle,moving,stride ?? 0,false,blade ?? null,item),label);
          const body = calls.find(c=>c.src===atlas && c.args[2]===160);
          assert(body,label);
          assert.deepEqual(body.args.slice(0,4),[atlasCol*160,lateral ? 0 : row*144,160,144],label);
          const weapons = calls.filter(c=>c.src===item.weaponSprite);
          assert.equal(weapons.length,1,label+" "+item.id);
          const weapon = weapons[0];
          assert.equal(calls.indexOf(weapon)<calls.indexOf(body),behind,label);
          const [a,b,,,x,y] = weapon.matrix;
          const local = [facing*(x-80), y-120, facing*a, b];
          if (!poses.has(key)) poses.set(key,local);
          assert(local.every((v,i)=>Math.abs(v-poses.get(key)[i])<.001),label+" "+item.id);
          if (race==="demon" && row===2 && moving) assert(local[0]>0,label);
          if (id==="demon-scholar" && row===4 && col===5) assert(local[0]>0,label);
          if (id==="human-adventurer" && row===4 && moving) assert(local[0]>0,label);
          assert.equal(ctx.globalAlpha,1,label);
          assert.equal(ctx.getTransform().a,1,label);
          draws++;
        }
      }
    }
    assert.equal(poses.size,49,id);
  }
  assert.equal(draws,200000);
  console.log("100 origens, 25 armas, 80 estados direcionais, 49 poses por origem.", draws, "desenhos OK");
}
main().catch(error=>{ console.error(error); process.exitCode=1; });
