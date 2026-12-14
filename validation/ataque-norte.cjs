"use strict";
const assert=require("node:assert/strict"), path=require("node:path"), fs=require("node:fs");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const {review}=require("../.agents/skills/chaos-crawl-revisao-sprites/scripts/arco.cjs");
const {inspectNorth}=require("../.agents/skills/chaos-crawl-revisao-sprites/scripts/ombro.cjs");
const docs=path.resolve(__dirname,"../docs/arte/revisao-sprites");
const read=id=>JSON.parse(fs.readFileSync(path.join(docs,id,"human-adventurer/medidas.json"),"utf8"));
const before=read("ataque-norte-01"),after=read("ataque-norte-02");
const poses=new Set(["2:5","2:6","2:7","2:8"]);
async function test(){
  assert.deepEqual(after.sequences,before.sequences);
  assert.deepEqual(after.alerts,before.alerts);
  assert.equal(after.hashes["game.js"],before.hashes["game.js"]);
  assert.deepEqual(after.ombroSul,before.ombroSul);
  assert(inspectNorth(before).flags.includes("conferir golpe sobre a cabeça"));
  assert.deepEqual(after.arcos,review(after));
  assert.equal(after.arcos.N.hand,"direita");
  assert.deepEqual(after.arcos.N.flags,[]);
  const stats=inspectNorth(after);
  assert.deepEqual(after.ombroNorte,stats);
  assert.deepEqual(stats.flags,[]);
  const [prep,contact,exit,recovery]=stats.poses;
  assert(prep.tipRelative[0]>0 && exit.tipRelative[0]<0);
  assert(Math.abs(contact.tipRelative[0])<15 && contact.tipRelative[1]<0);
  // A mão oculta passa à frente do peito. A orientação da lâmina no plano do
  // mapa é independente da altura do punho em relação ao ombro.
  assert([prep,contact,exit,recovery].every(p=>p.relative[1]>=0&&p.relative[1]<55));
  assert(prep.grip[0]>contact.grip[0] && contact.grip[0]>exit.grip[0]);
  assert(recovery.grip[1]>exit.grip[1] && recovery.grip[1]<after.frames[after.sequences.N.ataque[0][0]].grip[1]);
  assert(stats.links.slice(1).every(l=>l.entry<45&&l.resume<35));
  const states=after.sequences.N.ataque.slice(1).map(([id])=>after.frames[id]);
  const [open,hit,follow,back]=states;
  assert(open.visible>70&&back.visible>70);
  assert(hit.visible>0&&hit.visible<follow.visible&&follow.visible<open.visible);
  const placement=JSON.parse(fs.readFileSync(path.resolve(__dirname,"../assets/characters/explorer/placements.json")));
  const records=states.map(s=>placement.placements.find(p=>p.row===2&&p.pose===Number(s.pose.split(":")[1])));
  assert.deepEqual(records.map(r=>r.gripReference),["visible","projected","projected","visible"]);
  for(const f of after.frames){
    if(!poses.has(f.pose))assert.deepEqual(f,before.frames[f.index]);
    else assert(f.behind&&f.contact>=40&&f.foot===199);
  }
  for(const [scale,file] of [[1,"explorer/human-adventurer.webp"],[2,"runtime-50/human-adventurer-main.webp"]]){
    const pixels=file=>sharp(file).ensureAlpha().raw().toBuffer();
    const old=await pixels(path.join(docs,"ataque-norte-02/base",path.basename(file)));
    const active=await pixels(path.resolve(__dirname,"../assets/characters",file));
    assert.equal(old.length,active.length);
    const changed=new Set(),w=2880/scale;
    for(let i=0;i<old.length;i+=4){
      if(!(old[i+3]||active[i+3])||active.readUInt32LE(i)===old.readUInt32LE(i))continue;
      const p=i/4;
      changed.add(Math.floor(p/w/(288/scale))+":"+Math.floor((p%w)/(320/scale)));
    }
    assert.deepEqual(changed,poses);
  }
  console.log("Ataque norte OK. Ombro, giro, visibilidade, durações, demais poses e duas resoluções.");
}
test().catch(error=>{console.error(error);process.exitCode=1;});
