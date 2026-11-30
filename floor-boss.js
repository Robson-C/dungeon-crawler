"use strict";

const floorBossRules = Object.freeze({ minTiles: 2, maxTiles: 6, healthMultiplier: 2,
  sizeMultiplier: 1.5, minItems: 1, maxItems: 3 });

function dominantEnemyFamily(enemies, random) {
  const counts = new Map();
  for (const enemy of enemies) if (!enemy.isBoss) counts.set(enemy.type, (counts.get(enemy.type) || 0) + 1);
  const maximum = Math.max(0, ...counts.values());
  const tied = [...counts].filter(([, count]) => count === maximum).map(([type]) => type).sort();
  return tied.length ? tied[Math.min(tied.length - 1, Math.floor(random() * tied.length))] : null;
}

function createFloorBoss(layout, seed, number) {
  // Independent stream: keep existing common enemies, chest positions and loot RNG intact.
  let state = (seed ^ Math.imul(number, 0xc2b2ae35) ^ 0x424f5353) >>> 0;
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const type = dominantEnemyFamily(layout.enemies, random);
  if (!type) return null;
  const bossRadius = enemySpawn.radius * floorBossRules.sizeMultiplier;
  const stairs = { x: (layout.stairs.left + layout.stairs.right) / 2,
    y: (layout.stairs.top + layout.stairs.bottom) / 2 };
  function floorFits(x, y, padding) {
    return floorFootprintFits(layout.tiles, x, y, padding);
  }
  function touchesChest(x,y,padding) {
    return (layout.chests || []).some(chest => {
      const box=chestCellBounds(chest);
      return x+padding>=box.left && x-padding<=box.right && y+padding>=box.top && y-padding<=box.bottom;
    });
  }
  // Verify a body-sized route to the stairs with this boss alive as an obstacle.
  function stairsRemainAccessible(point) {
    const usable = new Uint8Array(layout.tiles.length);
    for(let id=0;id<usable.length;id++){
      if(!layout.tiles[id])continue;
      const p=tileCenter(id);
      usable[id]=floorFits(p.x,p.y,radius) && !touchesChest(p.x,p.y,radius) &&
        Math.hypot(p.x-point.x,p.y-point.y)>radius+bossRadius ? 1 : 0;
    }
    const start=tileAt(layout.spawn.x,layout.spawn.y),end=tileAt(stairs.x,stairs.y);
    if (!usable[start] || !usable[end]) return false;
    function segmentFits(a,b) {
      const dx=b.x-a.x,dy=b.y-a.y,lengthSquared=dx*dx+dy*dy;
      const t=lengthSquared ? Math.max(0,Math.min(1,((point.x-a.x)*dx+(point.y-a.y)*dy)/lengthSquared)) : 0;
      if (Math.hypot(a.x+dx*t-point.x,a.y+dy*t-point.y)<radius+bossRadius) return false;
      const samples=Math.ceil(Math.hypot(dx,dy)/4);
      for (let index=0;index<=samples;index++) {
        const fraction=samples ? index/samples : 0;
        const x=a.x+dx*fraction,y=a.y+dy*fraction;
        if (!floorFits(x,y,radius) || touchesChest(x,y,radius)) return false;
      }
      return true;
    }
    const visited=new Uint8Array(usable.length),queue=[start];
    visited[start]=1;
    for (let index=0;index<queue.length;index++) {
      const id=queue[index],a=id===start ? layout.spawn : tileCenter(id);
      if (id===end && segmentFits(a,stairs)) return true;
      const col=id%columns,row=Math.floor(id/columns);
      for (const next of [row>0?id-columns:-1,col+1<columns?id+1:-1,
        row+1<rows?id+columns:-1,col>0?id-1:-1]) {
        if (next<0 || visited[next] || !usable[next] || !segmentFits(a,tileCenter(next))) continue;
        visited[next]=1;queue.push(next);
      }
    }
    return false;
  }
  const candidates=[];
  const startAngle=random()*Math.PI*2;
  for(let ring=floorBossRules.minTiles;ring<=floorBossRules.maxTiles;ring++)for(let index=0;index<48;index++){
    const angle=startAngle+index*Math.PI/24;
    const point={x:stairs.x+Math.cos(angle)*ring*tileSize,y:stairs.y+Math.sin(angle)*ring*tileSize};
    if(!floorFits(point.x,point.y,bossRadius) || touchesChest(point.x,point.y,tileSize*2) ||
      Math.hypot(point.x-layout.spawn.x,point.y-layout.spawn.y)<enemyRules.notice+tileSize ||
      layout.enemies.some(enemy=>Math.hypot(point.x-enemy.x,point.y-enemy.y)<bossRadius+enemy.radius+3))continue;
    // Do not occupy any of the stair rectangle, even with the enlarged collision.
    if(point.x+bossRadius>=layout.stairs.left && point.x-bossRadius<=layout.stairs.right &&
      point.y+bossRadius>=layout.stairs.top && point.y-bossRadius<=layout.stairs.bottom)continue;
    candidates.push(point);
  }
  while(candidates.length){
    const point=candidates.splice(Math.floor(random()*candidates.length),1)[0];
    if(!stairsRemainAccessible(point))continue;
    const stats=enemyStatsAtLevel(type,number);
    return {...enemySpawn,...stats,...point,type,family:enemyTypes[type].family,isBoss:true,visualScale:floorBossRules.sizeMultiplier,
      radius:bossRadius,health:stats.maxHealth*floorBossRules.healthMultiplier,
      maxHealth:stats.maxHealth*floorBossRules.healthMultiplier,moving:false,stride:0,
      lookDirection:Math.PI,recoveryDuration:enemyRules.recovery};
  }
  return null;
}

function addFloorBoss(layout, seed, number) {
  const boss=createFloorBoss(layout,seed,number);
  if(!boss)return false;
  layout.enemies.push(boss);
  return true;
}

function bossItemCount(random = Math.random) {
  return floorBossRules.minItems + Math.min(floorBossRules.maxItems-floorBossRules.minItems,
    Math.floor(random()*(floorBossRules.maxItems-floorBossRules.minItems+1)));
}
