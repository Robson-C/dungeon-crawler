'use strict';
// Reuse the existing catalog behavior checks without decoding unrelated hero atlases
// or regenerating historical picture fixtures. Header raster checks have their own script.
const fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const root=path.resolve(__dirname,'..'),read=name=>fs.readFileSync(path.join(root,name),'utf8');
const harnessFile=path.join(__dirname,'harness.cjs'),harness=new Module(harnessFile,module);
harness.filename=harnessFile;harness.paths=Module._nodeModulePaths(__dirname);
harness._compile(read('validation/harness.cjs')
  .replace('for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {','for (const file of []) {')
  .replace('elements.get("start").dispatch("click");','run("gameplayArt.prepareScene=async()=>{};characterLoading.prepare=async()=>{};drawRoom=()=>{}");elements.get("start").dispatch("click");'),harnessFile);
const filename=path.join(__dirname,'catalogo-menu.cjs'),test=new Module(filename,module);
test.filename=filename;test.paths=Module._nodeModulePaths(__dirname);
const prefix=read('validation/catalogo-menu.cjs').split('  // Render the same artwork and DOM values locally')[0];
const content=prefix.replace('const {setup}=require("./harness.cjs");','const {setup}=module.headerHarness;')
  .replace('codex-evidence/catalogo-menu-20261129','codex-evidence/tipografia-cabecalhos-a-20261211');
test.headerHarness=harness.exports;
test._compile(content+`
  run("Math.random=globalThis.catalogTestRandom;stopGameClock();characterLoading.stop()");
  const report={passed:true,items:seen.size,skills:seenSkills.size,enemyProfiles:catalogEnemies.length,
    browsingFiltersPages:true,liveValues:true,keyboardTabsEscapeBack:true,immutableGameState:true,
    unrelatedAtlasDecoding:false,historicalPicturesRegenerated:false,nativeBrowser:false};
  fs.writeFileSync(path.join(root,"docs/interface/tipografia-cabecalhos-a-20261211/catalog-regression.json"),JSON.stringify(report,null,2));
  console.log(JSON.stringify(report));
}
main().catch(error=>{console.error(error);process.exitCode=1});
`,filename);
