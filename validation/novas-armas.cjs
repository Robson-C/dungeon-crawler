"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),crypto=require("node:crypto");
const {setup,itemName}=require("./harness.cjs");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,"..");
const production=JSON.parse(fs.readFileSync(path.join(root,"weapon-art-production.json"),"utf8"));
const standard=JSON.parse(fs.readFileSync(path.join(root,"item-art-standard.json"),"utf8"));
const definitions=[...production.weapons,...standard.weapons.filter(w=>!production.weapons.some(p=>p.id===w.id)).map(w=>({...w,spriteSha256:w.runtimeSha256}))];
const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
async function main(){
  const {run,elements,inventory,bag,weaponSlot,equipment,drag,calls,raster,loaded,races,classes}=await setup();
  inventory.close();
  const catalog=run("itemCatalog"),weapons=catalog.filter(item=>item.category==='weapon');
  assert.equal(catalog.length,75);assert.equal(weapons.length,25);assert.equal(production.weapons.length,10);
  assert.equal(new Set(catalog.map(item=>item.id)).size,75);
  for(const category of ['head','armor','boots','necklace','ring'])assert.equal(catalog.filter(item=>item.category===category).length,10);
  const room=elements.get('room'),ink=room.getContext('2d');
  let poses=0,grips=0,lootCases=0,transfers=0;
  const evidence=cp.execFileSync('git',['rev-parse','--git-path','codex-evidence/dez-armas-20261130'],{encoding:'utf8'}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  const overview=raster.createCanvas(1500,60+Math.ceil(definitions.length/5)*250),board=overview.getContext('2d');
  board.fillStyle='#172326';board.fillRect(0,0,overview.width,overview.height);board.fillStyle='#f3d79e';board.font='bold 28px Georgia';
  board.textAlign='center';board.fillText('CHAOS CRAWL — ARMAS REGISTRADAS NO RENDERER DO JOGO',750,37);
  const atlas=raster.createCanvas(1440,definitions.length*160),atlasInk=atlas.getContext('2d');
  atlasInk.fillStyle='#1b292c';atlasInk.fillRect(0,0,atlas.width,atlas.height);
  const states=[{moving:false,stride:0,blade:null},...[0,3.5,7,10.5].map(stride=>({moving:true,stride,blade:null})),
    ...[.1,.5,.9].map(sweep=>({moving:false,stride:0,blade:{phase:.5,sweep}}))];
  const angleFor=direction=>Math.atan2(Math.sin(direction*Math.PI/4),Math.cos(direction*Math.PI/4));
  for(const [index,definition]of definitions.entries()){
    const item=weapons.find(item=>item.id===definition.id);assert(item);assert.equal(item.name,definition.name);
    assert.equal(item.icon,item.weaponSprite);assert.deepEqual(Array.from(item.weaponGrip),definition.weaponGrip);
    assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,item.icon))).digest('hex'),definition.spriteSha256);
    const {data,info}=await sharp(path.join(root,item.icon)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    assert.equal(info.width,256);assert.equal(info.height,160);
    const alpha=(x,y)=>data[(Math.round(y)*256+Math.round(x))*4+3];
    assert(alpha(...item.weaponGrip)>100,definition.name+' grip lies on the solid handle/tail/stem');
    let visible=0,transparent=0;
    for(let pixel=3;pixel<data.length;pixel+=4){if(data[pixel]>100)visible++;if(data[pixel]===0)transparent++;}
    assert(visible>1000);assert(transparent>data.length/4*.2);
    for(let x=0;x<256;x++){assert.equal(alpha(x,0),0);assert.equal(alpha(x,159),0);}
    for(let y=0;y<160;y++){assert.equal(alpha(0,y),0);assert.equal(alpha(255,y),0);}

    // Every appearance can be rolled at several depths with identical generic loot rules.
    for(const level of [1,15,50])for(const rarity of [0,.6,.9]){
      const result=run(`(()=>{
        const extraCount=${rarity===0?1:rarity===.6?2:3};
        const sequence=[0,0,${rarity},.99,...Array(extraCount).fill(0),${(weapons.findIndex(w=>w.id===item.id)+.5)/25}];
        return createDroppedItem(${level},()=>{if(!sequence.length)throw Error('Unexpected loot RNG');return sequence.shift();});})()`);
      assert.equal(result.id,item.id);assert.equal(result.level,run(`itemLevelRange(${level}).min`));
      assert.deepEqual(JSON.parse(JSON.stringify(result.damage)),JSON.parse(JSON.stringify(run(`scaleWeaponDamage(${result.level})`))));
      assert.equal(result.extras.length,rarity===0?1:rarity===.6?2:3);lootCases++;
    }
    // Actual drag/equip and category rejection retain this generated instance and its stats.
    const itemKey=Object.keys(run('gameItems')).find(key=>run('gameItems')[key].id===item.id);
    run(`inventoryView.reset();globalThis.newWeapon=createItemInstance({...gameItems[${JSON.stringify(itemKey)}],
      level:15,rarity:'rare',damage:{min:3,max:11},extras:[{stat:'strength',value:2}]},()=>.99);
      inventoryView.addItem(newWeapon);floor.chests=[];floor.enemies=[];floor.drops=[];`);
    inventory.show();drag(bag[0],equipment.find(slot=>slot.dataset.equipment==='head'));
    assert.equal(itemName(bag[0]),item.name);drag(bag[0],weaponSlot);
    assert.equal(run("inventoryView.getEquipped('weapon')"),run('newWeapon'));
    const snapshot=run('JSON.stringify(newWeapon)');
    drag(weaponSlot,bag[1]);assert.equal(itemName(bag[1]),item.name);drag(bag[1],weaponSlot);inventory.close();
    assert.equal(run('JSON.stringify(newWeapon)'),snapshot);transfers++;

    for(const {value:race} of races)for(const {value:cls} of classes){
      for(let direction=0;direction<8;direction++)for(const state of states){
        calls.length=0;ink.resetTransform();ink.clearRect(0,0,room.width,room.height);
        const drawn=run(`gameplayArt.character(ctx,30,36,'${race}','${cls}',${angleFor(direction)},
          ${state.moving},${state.stride},false,${JSON.stringify(state.blade)},newWeapon)`);
        assert(drawn);const spriteCalls=calls.filter(call=>call.src===item.icon);assert.equal(spriteCalls.length,1);
        const call=spriteCalls[0];near(call.args[0]+item.weaponGrip[0]*9.8/256,0);near(call.args[1]+item.weaponGrip[1]*9.8/256,0);
        assert.equal(ink.getTransform().a,1);assert.equal(ink.getTransform().e,0);poses++;
      }
    }
    // Direct registration, flipping and rotation preserve the requested hand point.
    for(const facing of [-1,1])for(const angle of [0,Math.PI/4,Math.PI/2,Math.PI]){
      calls.length=0;run(`ctx.resetTransform();gameplayArt.equippedWeapon(ctx,newWeapon,20,30,${angle},false,${facing})`);
      const call=calls.find(call=>call.src===item.icon);near(call.matrix[4],20);near(call.matrix[5],30);grips++;
    }
    const column=index%5,row=Math.floor(index/5),x=column*300,y=60+row*250;
    board.fillStyle='#243236';board.fillRect(x+5,y+5,290,240);
    board.drawImage(loaded.get('assets/catalog/items/tile-'+item.id+'.png'),x+12,y+63,100,102);
    run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.setTransform(5,0,0,5,195-160*5,205-160*5);
      gameplayArt.character(ctx,160,160,'human','adventurer',0,false,0,false,null,newWeapon)`);
    board.drawImage(room.surface,0,0,300,220,x,y,300,220);board.font='bold 19px Georgia';board.fillStyle='#f3d79e';board.fillText(item.name,x+150,y+231);
    for(let direction=0;direction<8;direction++){
      run(`ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.setTransform(4,0,0,4,90-160*4,132-160*4);
        gameplayArt.character(ctx,160,160,'human','adventurer',${angleFor(direction)},true,7,false,{phase:.5,sweep:.5},newWeapon)`);
      atlasInk.drawImage(room.surface,0,0,180,160,direction*180,index*160,180,160);
    }
    // Unequipped weapons draw no ghost image; the next item immediately replaces it.
    calls.length=0;run("gameplayArt.character(ctx,30,36,'human','adventurer',0,false,0,false,null,null)");
    assert(!calls.some(call=>call.src===item.icon));
  }
  const old=weapons.filter(item=>!item.weaponGrip);
  for(const item of old){calls.length=0;run(`ctx.resetTransform();gameplayArt.equippedWeapon(ctx,gameItems['${Object.keys(run('gameItems')).find(key=>run(`gameItems[${JSON.stringify(key)}].id`)===item.id)}'],0,0,0)`);
    const call=calls.find(call=>call.src===item.icon);assert(call);near(call.args[0],-40*9.8/256);near(call.args[1],-80*9.8/256);}
  const catalogSources=JSON.parse(fs.readFileSync(path.join(root,'assets/catalog/items/sources.json'),'utf8'));
  assert.equal(catalogSources.length,75);
  for(const item of catalog){assert(fs.existsSync(path.join(root,'assets/catalog/items/tile-'+item.id+'.png')));assert(fs.existsSync(path.join(root,'assets/catalog/items/detail-'+item.id+'.webp')));}
  fs.writeFileSync(path.join(evidence,'armas-no-jogo.png'),overview.toBuffer('image/png'));
  fs.writeFileSync(path.join(evidence,'golpes-oito-direcoes.png'),atlas.toBuffer('image/png'));
  const result={result:'passed',items:catalog.length,weapons:weapons.length,newWeapons:10,registeredArtCases:definitions.length,approvedRevisions:standard.weapons.length,poses,grips,lootCases,transfers,
    legacyWeaponRegistrations:old.length,preview:path.resolve(evidence,'armas-no-jogo.png'),
    limitation:'Real Canvas renderer, simulated DOM/events; native browser not verified.'};
  fs.writeFileSync(path.join(evidence,'resultado.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
