const assert = require("node:assert/strict");
const { setup } = require("./harness.cjs");

function reachable(tiles, columns, rows, start) {
  const seen = new Uint8Array(tiles.length), queue = [start];
  seen[start] = 1;
  for (let index = 0; index < queue.length; index++) {
    const id = queue[index], col = id % columns;
    for (const step of [-columns, 1, columns, -1]) {
      if ((step === -1 && col === 0) || (step === 1 && col === columns - 1)) continue;
      const next = id + step;
      if (next >= 0 && next < tiles.length && tiles[next] && !seen[next]) {
        seen[next] = 1;queue.push(next);
      }
    }
  }
  return seen;
}

function floorDistance(tiles, columns, rows, start) {
  const distance = new Int16Array(tiles.length).fill(-1), queue = [start];
  distance[start] = 0;
  for (let index = 0; index < queue.length; index++) {
    const id = queue[index], col = id % columns;
    for (const step of [-columns, 1, columns, -1]) {
      if ((step === -1 && col === 0) || (step === 1 && col === columns - 1)) continue;
      const next = id + step;
      if (next >= 0 && next < tiles.length && tiles[next] && distance[next] < 0) {
        distance[next] = distance[id] + 1;queue.push(next);
      }
    }
  }
  return distance;
}

async function main() {
  const { run } = await setup();
  assert.equal(run("columns"),56);assert.equal(run("rows"),56);
  const styles = new Set(), shapes = new Set(), materials = new Set();
  let maps = 0, connected = 0, varied = 0, centralSpawns = 0, longPaths = 0, southBiomes = 0, southSpawns = 0;
  for (let seed = 0; seed < 300; seed++) for (let depth = 1; depth <= 20; depth += 3) {
    const floor = run(`generateFloor(${seed},${depth})`);
    const tiles = floor.tiles, columns = run("columns"), rows = run("rows");
    assert.equal(tiles.length,3136);
    if(seed%30===0)assert.deepEqual(run(`generateFloor(${seed},${depth})`),floor,"Same seed/depth recreates the same floor and appearance");
    const spawn = run(`tileAt(${floor.spawn.x},${floor.spawn.y})`);
    const stair = run(`tileAt(${(floor.stairs.left+floor.stairs.right)/2},${(floor.stairs.top+floor.stairs.bottom)/2})`);
    assert(tiles[spawn] && tiles[stair], "Spawn and hole are walkable");
    const seen = reachable(tiles,columns,rows,spawn);
    assert.equal(tiles.reduce((sum,tile)=>sum+tile,0),seen.reduce((sum,tile)=>sum+tile,0),"Every room/corridor is connected");
    // Every broad area remains connected when traversing with a full 2x2-cell footprint.
    const broad = new Uint8Array(tiles.length);
    for(let row=1;row<rows-2;row++)for(let col=1;col<columns-2;col++) {
      const id=row*columns+col;
      broad[id]=tiles[id]&&tiles[id+1]&&tiles[id+columns]&&tiles[id+columns+1]?1:0;
    }
    const broadSeen=reachable(broad,columns,rows,broad.indexOf(1));
    assert.equal(broad.reduce((sum,tile)=>sum+tile,0),broadSeen.reduce((sum,tile)=>sum+tile,0),
      `No one-cell bottleneck connects larger areas (seed ${seed}, floor ${depth})`);
    assert([spawn,spawn-1,spawn-columns,spawn-columns-1].some(id=>broadSeen[id]),`Spawn belongs to a broad connected area (seed ${seed}, floor ${depth})`);
    assert([stair,stair-1,stair-columns,stair-columns-1].some(id=>broadSeen[id]),"Descent belongs to a broad connected area");
    const distances = floorDistance(tiles,columns,rows,spawn);
    assert(distances[stair] >= 0,"Hole is reachable");
    const sorted = distances.filter(distance=>distance>=0).sort((a,b)=>a-b);
    const protectedDistance = sorted[Math.ceil(sorted.length*.25)-1];
    assert(distances[stair] > protectedDistance,"Hole is outside the protected quarter near spawn");
    assert(floor.enemies.filter(enemy=>!enemy.isBoss).length>=8&&floor.enemies.filter(enemy=>!enemy.isBoss).length<=15);
    assert.equal(floor.enemies.filter(enemy=>enemy.isBoss).length,1);
    assert(floor.enemies.every(enemy=>tiles[run(`tileAt(${enemy.x},${enemy.y})`)]),"Enemies remain on floor");
    assert(floor.layoutStyle && floor.roomShapes.length>=3);
    styles.add(floor.layoutStyle);floor.roomShapes.forEach(shape=>shapes.add(shape));
    (floor.appearance.regions||[]).forEach(region=>{
      materials.add(region.material);assert(region.cx>=4&&region.cx<columns-4&&region.cy>=3&&region.cy<rows-4);
      if(region.cy>=32)southBiomes++;
    });
    if (floor.spawn.x > run("world.width")/3 && floor.spawn.x < run("world.width")*2/3 &&
      floor.spawn.y > run("world.height")/3 && floor.spawn.y < run("world.height")*2/3) centralSpawns++;
    if(floor.spawn.y>=512)southSpawns++;
    if (distances[stair] > 30) longPaths++;
    if (new Set(floor.roomShapes).size>=2 || floor.layoutStyle === "open") varied++;
    maps++;
  }
  assert(styles.size>=3,"Multiple floor structures are reachable");
  assert(shapes.size>=4,"Rounded, triangular and organic room masks appear");
  assert(materials.size>=3,"Floors receive multiple material regions");
  assert(centralSpawns>0,"Some floors start away from a corner");
  assert(varied/maps>.75,"Most floors vary room shapes");
  assert(longPaths>maps*.25,"Stair placement is not consistently adjacent");
  assert(southBiomes>0&&southSpawns>0,"New rows receive biome centers and player spawns");
  console.log(JSON.stringify({result:"passed",maps,styles:[...styles],shapes:[...shapes],materials:[...materials],
    centralSpawns,longPaths,varied,southBiomes,southSpawns,cases:"56x56 connected organic masks, safe spawn/hole, protected quarter, corridor width, enemy placement, seed reproduction and full-height mixed material regions",
    limitation:"Local generator/DOM validation; browser visual verification remains pending"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
