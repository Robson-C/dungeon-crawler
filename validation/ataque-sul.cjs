"use strict";
const assert=require("node:assert/strict"), path=require("node:path"),fs=require("node:fs");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const {review}=require("../.agents/skills/chaos-crawl-revisao-sprites/scripts/arco.cjs");
const docs=path.resolve(__dirname,"../docs/arte/revisao-sprites");
const read=id=>JSON.parse(fs.readFileSync(path.join(docs,id,"human-adventurer/medidas.json"),"utf8"));
const {inspectSouth}=require("../.agents/skills/chaos-crawl-revisao-sprites/scripts/ombro.cjs");
const before=read("ataque-sul-01"),after=read("ataque-sul-02");
const poses=new Set(["1:5","1:6","1:7","1:8"]);
async function test(){
  assert.deepEqual(after.sequences,before.sequences);
  assert.deepEqual(after.alerts,before.alerts);
  assert.equal(before.hashes["game.js"],after.hashes["game.js"]);
  assert.equal(inspectSouth(before).flags.length,3);
  assert.deepEqual(inspectSouth(after),after.ombroSul);
  assert.deepEqual(after.ombroSul.flags,[]);
  assert.deepEqual(review(after),after.arcos);
  assert.deepEqual(after.arcos.S.flags,[]);
  const [prep,hit,exit,recover]=after.sequences.S.ataque.slice(1).map(([i])=>after.frames[i]);
  const [start,contact,follow,rest]=after.ombroSul.poses;
  // O punho desce sob o ombro armado e volta após a saída.
  assert(Math.abs(contact.relative[0])<12 && contact.relative[1]>0);
  assert(start.relative[0]<0 && follow.relative[0]>0 && rest.relative[0]<0);
  assert(contact.tip[1]>start.tip[1] && contact.tip[1]>follow.tip[1]);
  assert(contact.tip[0]>start.tip[0] && contact.tip[0]<follow.tip[0]);
  assert(prep.grip[0]<hit.grip[0]&&exit.grip[0]>hit.grip[0]);
  const idle=after.frames[after.sequences.S.ataque[0][0]];
  const gap=f=>Math.hypot(...f.grip.map((v,i)=>v-idle.grip[i]));
  assert(gap(recover)<gap(exit)/2);
  for(const f of after.frames){
    if(!poses.has(f.pose))assert.deepEqual(f,before.frames[f.index]);
    else assert(!f.behind&&f.contact>40&&f.visible>78&&f.foot===199);
  }
  for(const [scale,file] of [[1,"explorer/human-adventurer.webp"],[2,"runtime-50/human-adventurer-main.webp"]]){
    const pixels=file=>sharp(file).ensureAlpha().raw().toBuffer();
    const old=await pixels(path.join(docs,"ataque-sul-02/base",path.basename(file)));
    // A entrada do golpe norte preserva a folha completa após o golpe sul.
    const active=await pixels(path.join(docs,"ataque-norte-01/base",path.basename(file)));
    const current=await pixels(path.resolve(__dirname,"../assets/characters",file));
    assert.equal(active.length,current.length);
    for(let i=4*(2880/scale)*(288/scale);i<4*(2880/scale)*(576/scale);i+=4){
      if(current[i+3]||active[i+3])assert.equal(current.readUInt32LE(i),active.readUInt32LE(i));
    }
    assert.equal(old.length,active.length);
    const changed=new Set(),w=2880/scale;
    for(let i=0;i<old.length;i+=4){
      if(!(old[i+3]||active[i+3])||active.readUInt32LE(i)===old.readUInt32LE(i))continue;
      const p=i/4;
      changed.add(Math.floor(p/w/(288/scale))+":"+Math.floor((p%w)/(320/scale)));
    }
    assert.deepEqual(changed,poses);
  }
  console.log("Ataque sul OK. Arco, pegada, durações, duas resoluções e demais células preservadas.");
}
test().catch(error=>{console.error(error);process.exitCode=1;});
