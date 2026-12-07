"use strict";
const fs=require('fs'),path=require('path'),crypto=require('crypto'),cp=require('child_process'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..'),hash=f=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,f))).digest('hex');
const metadata=JSON.parse(fs.readFileSync(cp.execFileSync('git',['rev-parse','--git-path','codex-integration-base.json'],{cwd:root,encoding:'utf8'}).trim()));
const base=JSON.parse(fs.readFileSync(metadata.manifest)).sourceHashes;
const allowed=new Set(['STATUS_FRENTE.md','REVISAO_OPERACIONAL.md','DOCUMENTACAO.md','docs/referencia/13-arte-e-animacao.md','validation/README.md','validation/hud-retrato-camadas.cjs','gameplay-art.js','index.html']);
const changed=[],preserved=[];for(const[f,h]of Object.entries(base)){assert(fs.existsSync(path.join(root,f)),f+' missing');if(hash(f)===h)preserved.push(f);else{assert(allowed.has(f),'Unexpected baseline change: '+f);changed.push(f);}}
const fixture=JSON.parse(fs.readFileSync(path.join(root,'validation/fixtures/snowman-dez-preservacao.json')));
for(const[f,h]of Object.entries(fixture.files))if(!['gameplay-art.js','index.html'].includes(f))assert.equal(hash(f),h,f+' gameplay preserved');
let art=fs.readFileSync(path.join(root,'gameplay-art.js'),'utf8');const originalArt=art;
art=art.replace(/^  "snowman-[a-z]+": \{sheet:.*\r?\n/gm,'').replace(/^    "snowman-[a-z]+": typeof.*\r?\n/gm,'');
const appearanceStart=art.indexOf('  const snowmanReady'),appearanceEnd=art.indexOf('\n',art.indexOf('  const visualRace',appearanceStart));
assert(appearanceStart>=0&&appearanceEnd>appearanceStart);const originalExpression='  const visualRace = ["robot","anomaly","snowman"].includes(race) ? "human" : race;';
art=art.replace(/  const snowmanReady[^\n]*\n/,'').replace(/  const visualRace[^\r\n]*/,originalExpression);
// Preserve the original file's line endings while reverting only Snowman's records.
assert.equal(crypto.createHash('sha256').update(art).digest('hex'),base['gameplay-art.js'],'art only contains authorized Snowman entries/fallback');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),restored=html.replace(/^  <script src="assets\/characters\/snowman-[a-z]+\/(registration|renderer)\.js" defer><\/script>\r?\n/gm,'');
assert.equal(crypto.createHash('sha256').update(restored).digest('hex'),base['index.html'],'HTML only contains twenty Snowman script imports');
assert.equal((html.match(/assets\/characters\/snowman-[a-z]+\/renderer\.js/g)||[]).length,10);assert.equal((originalArt.match(/"snowman-[a-z]+": \{sheet:/g)||[]).length,10);
const delivery=JSON.parse(fs.readFileSync(path.join(root,'previews/races/snowman-dez-20261205/entrega.json')));assert.equal(delivery.classes.length,10);let files=0;for(const c of delivery.classes)for(const[f,h]of Object.entries(c.files)){assert.equal(hash(f),h,f+' delivery provenance');files++;}
const result={result:'passed',base:metadata.syncId,preservedBaseline:preserved.length,authorizedChanged:changed,deliveryFiles:files,gameplayRulesUnchanged:true,otherArtUnchanged:true};fs.writeFileSync(path.join(root,'previews/races/snowman-dez-20261205/integridade.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
