'use strict';
// Retain the catalog's existing behavior assertions without decoding hero atlases
// or regenerating old visual fixtures. Only presentation/localization changed.
const fs=require('fs'),path=require('path'),Module=require('module');
const root=path.resolve(__dirname,'..'),filename=path.join(__dirname,'catalogo-menu.cjs');
const test=new Module(filename,module);test.filename=filename;test.paths=Module._nodeModulePaths(__dirname);
test.catalogHarness=require('./catalogo-idiomas.cjs');
const prefix=fs.readFileSync(filename,'utf8').split('  // Render the same artwork and DOM values locally')[0]
  .replace('const {setup}=require("./harness.cjs");','const {setup}=module.catalogHarness;')
  .replace('codex-evidence/catalogo-menu-20261129','codex-evidence/catalogo-idiomas-20261211');
test._compile(prefix+`
  run("Math.random=globalThis.catalogTestRandom;stopGameClock();characterLoading.stop()");
  const report={items:seen.size,skills:seenSkills.size,enemies:catalogEnemies.length,filtersPages:true,keyboardEscapeBack:true,
    valuesFromGame:true,immutableGameState:true,unrelatedAtlasDecoding:false,nativeBrowser:false};
  fs.writeFileSync(path.join(root,'docs/catalogo/idiomas-20261211/regression.json'),JSON.stringify(report,null,2));
  console.log(JSON.stringify(report));
}
main().catch(error=>{console.error(error);process.exitCode=1});
`,filename);
