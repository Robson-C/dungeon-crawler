const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { setup } = require("./harness.cjs");

function colorCount(canvas, color) {
  const data = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
  let count = 0;
  for (let index = 0; index < data.length; index += 4) {
    if (data[index] === color[0] && data[index + 1] === color[1] &&
        data[index + 2] === color[2] && data[index + 3] === color[3]) count++;
  }
  return count;
}

async function main() {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const playerHud = html.indexOf('id="player-hud"');
  const abilities = html.indexOf('class="game-hud"');
  assert(playerHud >= 0 && playerHud < abilities, "Player HUD precedes the lower ability HUD");
  assert.equal((html.match(/id="health"/g) || []).length, 1);
  assert.equal((html.match(/id="energy"/g) || []).length, 1);
  assert(html.indexOf('id="health"') < html.indexOf('id="energy"'), "Energy is below Health in the HUD markup");
  assert(html.includes('id="hud-player-portrait"'));
  assert(html.includes('id="minimap-canvas"'));

  const { run, elements, races, classes } = await setup();
  assert.equal(run("hudPortrait.dataset.appearance"), "human-adventurer");
  assert.equal(run("document.getElementById('hud-player-portrait').getAttribute('aria-label')"),
    "Raça Humano, classe Aventureiro");
  run("Object.assign(player,{health:47.9,maxHealth:100,energy:23.4,maxEnergy:100});showHealth()");
  assert.equal(run("healthDisplay.getAttribute('aria-valuenow')"), "47.9");
  assert.equal(run("energyDisplay.getAttribute('aria-valuenow')"), "23.4");
  assert.equal(run("healthFill.style.transform"), "scaleX(0.479)");
  assert(Math.abs(Number(run("energyFill.style.transform").match(/scaleX\(([^)]+)\)/)[1]) - .234) < 1e-12);

  run("floor.tiles.fill(1);for(let col=0;col<columns;col++)floor.tiles[col]=0;floor.stairs={left:32,right:64,top:32,bottom:64};Object.assign(player,{x:800,y:400});drawMinimap()");
  const minimap = elements.get("minimap-canvas");
  assert.equal(minimap.width, 224);assert.equal(minimap.height, 128);
  assert(colorCount(minimap, [16,12,12,255]) > 0, "Minimap shows the dark descent hole");
  assert(colorCount(minimap, [255,245,212,255]) > 0, "Minimap shows the player marker");
  const mapPixels = minimap.getContext("2d").getImageData(0,0,minimap.width,minimap.height).data;
  assert(mapPixels.some((value,index)=>index%4===3&&value===0), "Non-walkable area stays transparent");
  assert(mapPixels.some((value,index)=>index%4===3&&value===255), "Walkable area receives textured pixels");
  // The square world must fit without stretching inside the existing HUD footprint.
  const scale=Math.min(minimap.width/run("columns"),minimap.height/run("rows"));
  const offsetX=(minimap.width-run("columns")*scale)/2;
  const offsetY=(minimap.height-run("rows")*scale)/2;
  function markerAt(x,y){
    const px=Math.round(offsetX+x/run("tileSize")*scale),py=Math.round(offsetY+y/run("tileSize")*scale);
    const data=minimap.getContext("2d").getImageData(px,py,1,1).data;
    assert.deepEqual([...data],[255,245,212,255],"Marker uses the same centered, uniform projection as the floor");
  }
  markerAt(800,400);
  assert.equal(minimap.getContext("2d").getImageData(5,64,1,1).data[3],0,"Side margins remain transparent");
  const firstMap = Buffer.from(minimap.getContext("2d").getImageData(0,0,minimap.width,minimap.height).data);
  run("player.x=48;player.y=400;drawMinimap()");
  const secondMap = Buffer.from(minimap.getContext("2d").getImageData(0,0,minimap.width,minimap.height).data);
  assert.notDeepEqual(firstMap, secondMap, "Player marker moves without regenerating the map");
  run("Object.assign(player,{x:800,y:800});drawMinimap()");markerAt(800,800);

  races.forEach(option => { option.checked = option.value === "goblin"; });
  classes.forEach(option => { option.checked = option.value === "alchemist"; });
  run("updateCharacter()");
  assert.equal(run("hudPortrait.dataset.appearance"), "goblin-alchemist");
  assert.equal(run("hudPortraitAppearance"), "goblin-alchemist", "The selected portrait is painted, rather than exposing a full-body sprite");
  const oldFloor = run("floor");
  run("enterFloor(depth+1)");
  assert.notEqual(run("floor"), oldFloor, "Changing floor creates a new minimap source");
  assert(colorCount(minimap, [16,12,12,255]) > 0, "New floor redraws its descent hole");
  assert(colorCount(minimap, [255,245,212,255]) > 0, "New floor redraws the player marker");

  console.log(JSON.stringify({result:"passed",hud:"portrait plus stacked health/energy at top-left",
    minimap:"full floor, stairs and player marker at bottom-right",
    cases:"Markup order, unique resources, fractional bar ratios, portrait selection, map colors, marker movement and floor redraw",
    limitation:"DOM/events and Canvas local; browser layout and native pointer rendering remain unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
