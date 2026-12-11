"use strict";
// Real production scripts, simulated DOM/Canvas, no image decode or benchmark.
// Avoid the several-GiB art preload: this test targets transparent instrumentation,
// not artwork. The shared harness is adapted in memory, never rewritten.
const fs=require('fs'),path=require('path'),Module=require('module'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..'),file=path.join(__dirname,'harness.cjs'),src=fs.readFileSync(file,'utf8');
const marker='for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {';assert(src.includes(marker));
async function isolated(){const m=new Module(file,module);m.filename=file;m.paths=module.paths;m._compile(src.replace(marker,'for (const file of []) {').replace('elements.get("start").dispatch("click");','run("gameplayArt.prepareScene=async()=>{}; characterLoading.prepare=async()=>{};newRankingRunId=()=>String(42)"); elements.get("start").dispatch("click");'),file);return m.exports.setup();}
async function main(){const control=await isolated(),measured=await isolated();
 // Read the actual available equipment API without demanding a second API.
 const snapshot=h=>h.run('JSON.stringify({player,floor,depth,gameTime,stride,runStats,slots:abilities.inspect().slots})');
 const initial=snapshot(measured);assert.equal(initial,snapshot(control));assert.equal(measured.run('chaosPerformance.active'),false);const original=measured.run('frame');
 assert(measured.run('chaosPerformance.start("integracao-simulada")'));assert.equal(snapshot(measured),initial);assert.notEqual(measured.run('frame'),original);
 for(const t of [0,16.667,33.334,50.001,100.002,150.003]){for(const h of [control,measured]){h.backgroundClock.set(t);h.run(`frame(${t})`);}assert.equal(snapshot(measured),snapshot(control),'Same actual run state with diagnostics on/off at '+t);}
 const data=measured.run('chaosPerformance.snapshot()');assert.equal(data.schema,'chaos-crawl-performance');assert(data.frames.submittedGameFrames>=5);assert(data.flows.inventario.phases.minimapa.samples>=5);assert.equal(data.memory.available,false);assert.equal(data.gpu.available,false);
 for(const h of [control,measured])h.inventory.close();for(const t of [200,216.667,233.334])for(const h of [control,measured]){h.backgroundClock.set(t);h.run(`frame(${t})`);}assert.equal(snapshot(measured),snapshot(control));assert(measured.run('chaosPerformance.snapshot().flows.partida.frameIntervals.samples')>0);
 measured.run('chaosPerformance.stop()');assert.equal(measured.run('frame'),original);assert.equal(snapshot(measured),snapshot(control));assert.equal(measured.run('chaosPerformance.active'),false);
 for(const h of [control,measured])h.run('stopGameClock();characterLoading.stop()');
 console.log(JSON.stringify({passed:true,kind:'real game scripts with simulated DOM/Canvas; no artwork decode; not benchmark',identicalRunState:true,frames:9,monitorRestoresOriginals:true,memoryAndGPUUnavailableExplicit:true,nativeBrowser:false}));
}
main().catch(e=>{console.error(e);process.exitCode=1});
