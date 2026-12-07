"use strict";
const fs=require('fs'),assert=require('assert/strict');
const p='previews/races/human-personalidade-20261206',jobs=['guardian','elementalist','alchemist','berserker','healer','blacksmith','scholar','monk','accumulator'];
const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read(f));
assert.equal(json(p+'/retomar-geracao.json').length,0);
assert(json(p+'/regressions.json').length===6&&json(p+'/regressions.json').every(t=>t.passed));
assert(json(p+'/sources-check-all.json').passed);
for(const j of jobs)assert(json('previews/races/human-'+j+'/validation.json').passed);
const summary='Humano concluído localmente nas nove classes não-Aventureiro: 63 fontes, 18 atlas, 477 poses/mãos revistas e 23.616 desenhos com 25 armas. Preservação das 91 outras origens, seis regressões finais e integridade das fontes aprovadas. Aventureiro, trajes e regras preservados. Dragão continua em produção na Principal; Goblin concluído na Frente 2 e ainda não importado. Sem playtest nativo, sincronização, commit ou publicação.';
let s=read('STATUS_FRENTE.md'),start=s.indexOf('## P-PERSONALIDADE-RACAS-20261206 — EM PRODUÇÃO'),end=s.indexOf('\n## ',start+5);assert(start>=0&&end>start);
s=s.slice(0,start)+'## P-HUMANO-PERSONALIDADE-20261206 — CONCLUÍDO LOCALMENTE\n\n'+summary+'\n\nEvidências: '+p+'/regressions.json, sources-check-all.json, pranchas e validação completa em .git/codex-evidence/human-personalidade-20261206. Fontes, recibos, mãos, registro e atlas em assets/characters/human-CLASSE. Fixtures históricas não regravadas. Reserva Humano encerrada; produção Dragão permanece autorizada.\n'+s.slice(end);fs.writeFileSync('STATUS_FRENTE.md',s);
for(const f of ['docs/arte/PERSONALIDADE_RACAS_20261206.md',p+'/README.md']){s=read(f).replace(/^> \*\*Continuidade vigente[^\n]*\n\n/m,'');fs.writeFileSync(f,'> **Humano concluído — 06/12/2026:** '+summary+'\n\n'+s);}
const status=json(p+'/generation-status.json');Object.assign(status,{status:'completed locally',completeClasses:9,generationBlocked:false,finalRegressionsPassed:6,nativeBrowser:false});fs.writeFileSync(p+'/generation-status.json',JSON.stringify(status,null,2));
console.log(summary);
