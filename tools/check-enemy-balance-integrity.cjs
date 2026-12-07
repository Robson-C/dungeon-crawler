"use strict";
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');process.chdir(root);
const read=f=>fs.readFileSync(f,'utf8'),hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const before=JSON.parse(read('.git/codex-evidence/balanceamento-inimigos-20261206/before.json')),checks=[];
const contentMatches=(text,sha)=>[text,text.replace(/\r?\n/g,'\n'),text.replace(/\r?\n/g,'\r\n')].some(x=>hash(x)===sha);
for(const [f,sha]of Object.entries(before)){
  if(['game.js','gameOutsideProfiles','index.html','enemy-definitions.js'].includes(f))continue;
  assert.equal(hash(fs.readFileSync(f)),sha,f+' outside scope');checks.push(f);
}
const game=read('game.js'),start=game.indexOf('const enemyBaseAttributes ='),end=game.indexOf('const enemyBaseStats =',start);assert(start>=0&&end>start);assert(contentMatches(game.slice(0,start)+game.slice(end),before.gameOutsideProfiles),'Only enemy profiles and scaling changed in game.js');
const html=read('index.html'),normalized=html.replace('Por nível sobre a base: Força/Poder +12%, Vigor/Vontade +6%, Armadura +2%.','A cada nível: +1 nos quatro atributos e na Armadura.');assert.notEqual(normalized,html);assert(contentMatches(normalized,before['index.html']),'Only catalog growth note changed in HTML');
const definitions=read('enemy-definitions.js').replace('All approved types participate in the 1–50 pool and have their own combat profile.','All approved types now participate in the 1–50 pool. New stats are provisional.');assert(contentMatches(definitions,before['enemy-definitions.js']),'Definitions only comment change');
let scripts=0;for(const m of html.matchAll(/<script\b[^>]*src="([^"]+)"/g)){assert(fs.existsSync(m[1]),m[1]);new vm.Script(read(m[1]),{filename:m[1]});scripts++;}
for(const f of ['validation/curva-inimigos.cjs','validation/simular-balanceamento-inimigos.cjs','validation/progressao-inimigos.cjs','validation/perfis-inimigos.cjs','validation/pool-50.cjs','tools/check-enemy-balance.cjs','tools/check-enemy-balance-integrity.cjs'])new vm.Script(read(f),{filename:f});
const report={passed:true,unchangedFiles:checks,gameOutsideProfiles:true,htmlOnlyGrowthNote:true,definitionsOnlyComment:true,scripts,scope:'Hero/items/abilities/AI/loot/XP/boss/pool/art code preserved; no source-front edit or publication'};fs.writeFileSync('docs/inimigos/balanceamento-20261206/integridade.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
