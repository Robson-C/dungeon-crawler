const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");

function colorPixels(canvas, predicate){
  const data=canvas.getContext("2d").getImageData(0,0,canvas.width,canvas.height).data;
  let count=0;for(let i=0;i<data.length;i+=4)if(data[i+3]>0&&predicate(data[i],data[i+1],data[i+2],data[i+3]))count++;
  return count;
}

async function main(){
  const {run,elements,inventory,equipAbility,raster}=await setup();
  const room=elements.get("room"),ctx=room.getContext("2d");
  inventory.close();
  run(`floor.tiles.fill(1);floor.enemies=[];floor.drops=[];gameTime=0;previous=null;
    Object.assign(player,{x:160,y:160,health:100,maxHealth:100,energy:100,maxEnergy:100,
      strength:20,intellect:20,armor:10,finished:false,flashUntil:0});
    damageNumbers.length=0;damageNumberSerial=0;clearPlayerOrder();clearSwings();`);

  const enemy={...run("enemySpawn"),type:"skeleton",x:200,y:180,health:25,maxHealth:25,armor:5,
    state:"idle",moving:false,direction:0,lookDirection:0,stride:0,flashUntil:0};
  run("globalThis.barTarget="+JSON.stringify(enemy));
  run("ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);drawEnemyHealth(barTarget,100,100)");
  const full=colorPixels(room, (r,g,b)=>r>130&&r>g*1.5&&g<130);
  run("barTarget.health=10;ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);drawEnemyHealth(barTarget,100,100)");
  const partial=colorPixels(room, (r,g,b)=>r>130&&r>g*1.5&&g<130);
  assert(full>partial&&partial>0,"The enemy bar follows current health");
  run("barTarget.health=0;ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);drawTarget(barTarget,0)");
  assert.equal(colorPixels(room,(r,g,b)=>r>130&&r>g*1.5&&g<130),0,"Dead enemies do not show a health bar");

  run(`floor.enemies=[{...barTarget,health:25,maxHealth:25,armor:0,x:178,y:160}];
    swing={direction:0,started:0,checked:0,hit:false,x:160,y:160};checkSwordHit(150);`);
  assert.equal(run("damageNumbers.length"),1,"Basic damage creates one floating number");
  assert.equal(run("damageNumbers[0].value"),run("25-floor.enemies[0].health"));
  assert.equal(run("damageNumbers[0].color"),"#ffe0a4");
  const before=run("JSON.stringify({health:floor.enemies[0].health,numbers:damageNumbers.length})");
  run("ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);drawDamageNumbers(150)");
  assert.equal(run("JSON.stringify({health:floor.enemies[0].health,numbers:damageNumbers.length})"),before);
  const visible=colorPixels(room,(r,g,b,a)=>a>40&&r>180&&g>100&&b<180);
  assert(visible>0,"Floating damage paints visible colored text");
  run("ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);drawDamageNumbers(851)");
  assert.equal(run("damageNumbers.length"),0,"Floating damage expires");

  run(`damageNumbers.length=0;damageNumberSerial=0;floor.enemies=[];Object.assign(player,{health:100,energy:100});`);
  equipAbility("fire");
  run(`floor.enemies=[{...enemySpawn,type:'skeleton',x:205,y:160,health:100,maxHealth:100,fireResistance:0}];
    abilities.assign(0,'fire');abilities.activate(0);abilities.confirm({x:220,y:160});`);
  assert.equal(run("damageNumbers.length"),1,"Ability damage creates a floating number");
  assert.equal(run("damageNumbers[0].color"),"#ee5a45");
  const abilityDamage=run("damageNumbers[0].value");assert.equal(abilityDamage,30);

  run(`damageNumbers.length=0;floor.enemies=[];Object.assign(player,{health:100,energy:100});
    globalThis.attackEnemy={...enemySpawn,type:'skeleton',x:142,y:160,state:'windup',remaining:.01,
      direction:0,lookDirection:0,moving:false,stride:0,health:25,maxHealth:25,strength:18};floor.enemies=[attackEnemy];
    updateEnemy(attackEnemy,100,.02);`);
  assert.equal(run("damageNumbers.length"),1,"Enemy damage creates a player feedback number");
  assert.equal(run("damageNumbers[0].color"),"#ff8270");
  assert.equal(run("damageNumbers[0].value"),13);

  // Numbers are cleared when a new floor begins, so stale feedback cannot
  // appear over the next room.
  run("damageNumbers.push({x:1,y:1,value:9,color:'#fff',start:0,end:9000});enterFloor(depth+1)");
  assert.equal(run("damageNumbers.length"),0);
  const root=path.resolve(__dirname,"..");
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/vida-dano-flutuante-20261128"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  run(`floor.tiles.fill(1);floor.enemies=[{...enemySpawn,type:'skeleton',x:180,y:160,health:14,maxHealth:25,armor:5,strength:18,state:'idle',moving:false,direction:0,lookDirection:0,stride:0,flashUntil:0}];
    damageNumbers.length=0;gameTime=360;ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#1b292a';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(6,0,0,6,160-180*6,220-160*6);drawTarget(floor.enemies[0],gameTime);addDamageNumber(floor.enemies[0],11,'#ee5a45');drawDamageNumbers(gameTime+180);`);
  const preview=raster.createCanvas(640,300),previewCtx=preview.getContext('2d');
  previewCtx.fillStyle='#172320';previewCtx.fillRect(0,0,640,300);
  previewCtx.drawImage(room.surface,0,0,320,210,0,50,640,250);
  previewCtx.fillStyle='#efd7a4';previewCtx.font='bold 19px Georgia';previewCtx.fillText('Barra de vida + dano flutuante',18,30);
  fs.writeFileSync(path.join(evidence,"vida-dano.png"),preview.toBuffer("image/png"));
  console.log(JSON.stringify({result:"passed",cases:"Unified enemy health bar, basic/ability/enemy damage numbers, colors, integer display, visible fade, expiry, death hiding and floor cleanup",evidence,limitation:"Canvas/DOM local validation; browser visual placement remains unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1});
