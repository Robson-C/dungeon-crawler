"use strict";
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const root=path.resolve(__dirname,".."),dir=path.join(root,"docs/integracoes/goblin-monitor-20261206"),logs=path.join(dir,"logs");fs.mkdirSync(logs,{recursive:true});
// The three initial checks were actually executed before this regression batch.
const initial=[
 {test:"goblin-personalidade",passed:true,evidence:"goblin-guardian-elementalist-alchemist-berserker-healer-blacksmith-scholar-monk-accumulator.json",details:"23,616 draws / 25 weapons + 21,600 pre-import reference poses"},
 {test:"goblin-personalidade-integridade",passed:true,evidence:"integridade.json",details:"1,406 protected files, 326 exact imports, 246 scripts"},
 {test:"performance-monitor",passed:true,evidence:"monitor-unit.json",details:"Deterministic correctness passed in this Principal before the regression batch; no benchmark"}
];
for(const e of initial)if(e.evidence){const result=JSON.parse(fs.readFileSync(path.join(dir,e.evidence)));if(!(result.passed||result.result==="passed"))throw Error(e.test+" not passed");}
const tests=process.argv.slice(2);if(!tests.length)tests.push("goblin-personalidade-fontes","performance-monitor-integracao","hud-retrato-camadas","inventario-acoes-continuas","isca-controlavel","render-recuperacao","catalogo-menu","curva-inimigos");
const results={task:"P-INTEGRACAO-GOBLIN-MONITOR-20261206",initialChecks:initial,tests:[],complete:false,nativeBrowser:false,benchmark:false};
for(const test of tests){
 const t=Date.now();let output="",passed=true,status=0;
 try{output=cp.execFileSync(process.execPath,["validation/"+test+".cjs"],{cwd:root,encoding:"utf8",maxBuffer:8e6,timeout:300000});}
 catch(e){passed=false;status=e.status;output=(e.stdout||"")+"\n"+(e.stderr||"")+"\n"+e.message;}
 fs.writeFileSync(path.join(logs,test+".log"),output);results.tests.push({test,passed,status,elapsedSeconds:Math.round((Date.now()-t)/100)/10,log:"logs/"+test+".log"});
 fs.writeFileSync(path.join(dir,"validacao.json"),JSON.stringify(results,null,2)+"\n");console.log(JSON.stringify(results.tests.at(-1)));
}
results.complete=true;results.passed=results.tests.every(e=>e.passed);fs.writeFileSync(path.join(dir,"validacao.json"),JSON.stringify(results,null,2)+"\n");if(!results.passed)process.exitCode=1;
