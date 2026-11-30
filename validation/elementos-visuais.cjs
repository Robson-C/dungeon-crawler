const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,elements,window,raster,equipAbility}=await setup();
  const room=elements.get("room"),ctx=room.getContext("2d");
  const preview=raster.createCanvas(1200,430),ink=preview.getContext("2d");
  const calls=[];
  for(const name of ["bezierCurveTo","lineTo","createLinearGradient","arc","stroke","fill"]){
    const original=ctx[name].bind(ctx);ctx[name]=(...args)=>{calls.push(name);return original(...args);};
  }
  function fresh(){run(`abilities.reset();floor.tiles.fill(1);floor.enemies=[];gameTime=0;previous=null;
    Object.assign(player,{x:160,y:160,health:100,maxHealth:100,energy:100,maxEnergy:100,strength:20,intellect:20,armor:10,finished:false});
    inventory.close();game.hidden=false;clearPlayerOrder();clearSwings();doubleUntil=0;regenerationElapsedMs=0;updateCamera();`);}
  function render(title,time,point){
    run(`gameTime=${time};ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.setTransform(5,0,0,5,120-player.x*5,180-player.y*5);drawRoom(${time},player.x-24,player.y-30);drawPlayer(${time});abilities.draw(ctx,${JSON.stringify(point)});`);
    const x=title==="Fogo"?0:title==="Raio"?400:800;ink.fillStyle="#14242b";ink.fillRect(x,0,400,430);ink.drawImage(room.surface,0,0,896,512,x,40,400,228);ink.fillStyle="#f0d9ac";ink.font="bold 20px Georgia";ink.fillText(title,x+14,28);
  }

  fresh();equipAbility("fire");run(`floor.enemies=[{...enemySpawn,x:215,y:160,health:100,fireResistance:0}];abilities.assign(0,'fire');abilities.activate(0);abilities.confirm({x:240,y:150});`);
  assert.equal(run("floor.enemies[0].health"),70,"Fire damage remains unchanged");
  calls.length=0;render("Fogo",100,{x:240,y:150});
  assert(calls.includes("bezierCurveTo"),"Fire has layered curved flame tongues");
  assert(calls.includes("arc"),"Fire has embers and a glow");

  fresh();equipAbility("chain");run(`floor.enemies=[{...enemySpawn,x:190,y:160,health:100},{...enemySpawn,x:220,y:160,health:100},{...enemySpawn,x:250,y:160,health:100},{...enemySpawn,x:280,y:160,health:100}];abilities.assign(0,'chain');abilities.activate(0);abilities.confirm({x:190,y:160});`);
  assert.equal(run("abilities.inspect().effects.filter(e=>e.kind==='bolt').length"),4,"Chain still reaches four targets");
  calls.length=0;render("Raio",120,{x:190,y:160});
  assert(calls.filter(name=>name==="lineTo").length>=20,"Lightning has jagged segments and branches");

  fresh();equipAbility("ice");run(`floor.enemies=[{...enemySpawn,x:200,y:160,health:100}];abilities.assign(0,'ice');abilities.activate(0);abilities.confirm({x:200,y:160});`);
  assert(run("floor.enemies[0].prison.start")===0,"Ice keeps its cast start for the entrance animation");
  calls.length=0;render("Gelo",140,{x:200,y:160});
  assert(calls.filter(name=>name==="createLinearGradient").length>=7,"Ice uses facet gradients for its crystals");
  assert(calls.filter(name=>name==="lineTo").length>=20,"Ice draws multiple crystal facets");
  run("abilities.breakIce(floor.enemies[0])");assert.equal(run("floor.enemies[0].prison"),null,"Ice still breaks normally");

  const evidence=path.join(__dirname,"..",".git","codex-evidence","elementos-visuais-20261127");fs.mkdirSync(evidence,{recursive:true});fs.writeFileSync(path.join(evidence,"elementos-visuais.png"),preview.toBuffer("image/png"));
  console.log(JSON.stringify({result:"passed",effects:["fire","lightning","ice"],damageRules:"unchanged",preview:path.relative(path.join(__dirname,".."),path.join(evidence,"elementos-visuais.png"))},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
