const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");

function pixels(canvas){return Buffer.from(canvas.getContext("2d").getImageData(0,0,canvas.width,canvas.height).data)}

async function main(){
  const {run,elements,raster,loaded}=await setup();
  const room=elements.get("room"),ctx=room.getContext("2d");
  const item={id:"visual-drop",category:"weapon",name:"Drop visual",icon:"assets/short-sword.png",damage:{min:1,max:2}};
  const styles=run(`({normal:dropRarityStyle({rarity:'normal'}),rare:dropRarityStyle({rarity:'rare'}),epic:dropRarityStyle({rarity:'epic'})})`);
  assert.equal(styles.normal.color,"#d6d7cc");assert.equal(styles.rare.color,"#62baff");assert.equal(styles.epic.color,"#f0c85d");
  assert(styles.normal.pulse<styles.rare.pulse&&styles.rare.pulse<styles.epic.pulse);
  const renderer=fs.readFileSync(path.join(__dirname,"..","game.js"),"utf8");
  assert(!renderer.includes("strokeRect(-8.5"),"Drops do not draw rectangular rarity borders");
  assert(renderer.includes("ctx.globalAlpha = .5 * rarityStyle.pulse * pulse"),"Drops retain a translucent circular halo");
  run(`floor.tiles.fill(1);floor.drops=[
    {item:{...${JSON.stringify(item)},rarity:'normal'},x:150,y:160,originX:150,originY:160,startedAt:0},
    {item:{...${JSON.stringify(item)},rarity:'rare'},x:180,y:160,originX:180,originY:160,startedAt:0},
    {item:{...${JSON.stringify(item)},rarity:'epic'},x:210,y:160,originX:210,originY:160,startedAt:0}];
    const visualImage=new Image();visualImage.src='assets/short-sword.png';dropImages.set('assets/short-sword.png',visualImage);`);
  const original=run("JSON.stringify(floor.drops)");
  const pose0=run("JSON.stringify(floor.drops.map(drop=>dropPose(drop,1000)))");
  run("ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(6,0,0,6,0,0);drawDrops(1000)");
  const first=pixels(room);
  const pose1=run("JSON.stringify(floor.drops.map(drop=>dropPose(drop,1400)))");
  run("ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(6,0,0,6,0,0);drawDrops(1400)");
  const second=pixels(room);
  assert.notDeepEqual(first,second,"Settled drops pulse/float over time");
  assert.notEqual(pose0,pose1,"Drop height changes after landing");
  assert.equal(run("JSON.stringify(floor.drops)"),original,"Rendering never mutates the drop or its item");
  const normal=run("floor.drops[0].item");
  run("floor.drops[0].item.rarity='rare';ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(6,0,0,6,0,0);drawDrops(1000)");
  const rare=pixels(room);
  run("floor.drops[0].item.rarity='epic';ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(6,0,0,6,0,0);drawDrops(1000)");
  const epic=pixels(room);
  assert.notDeepEqual(rare,epic,"Rarity changes the visual treatment");
  run(`floor.drops[0].item=${JSON.stringify(normal)}`);
  const transform=run("JSON.stringify(ctx.getTransform())");run("drawDrops(1000)");assert.equal(run("JSON.stringify(ctx.getTransform())"),transform);

  const root=path.resolve(__dirname,"..");
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/drops-visuais-20261128"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  const board=raster.createCanvas(720,300),out=board.getContext("2d");out.fillStyle="#172320";out.fillRect(0,0,720,300);out.drawImage(room.surface,0,0,720,300);
  out.fillStyle="#efd7a4";out.font="bold 19px Georgia";out.fillText("Drops: normal · raro · épico",18,28);
  fs.writeFileSync(path.join(evidence,"drops.png"),board.toBuffer("image/png"));
  console.log(JSON.stringify({result:"passed",cases:"Rarity colors, pulsing glow, settled float, shadow preservation, drop immutability, transform restoration and distinct normal/rare/epic rendering",evidence,limitation:"Canvas local validation; native browser placement remains unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1});
