"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");
const root=path.resolve(__dirname,".."),evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/catalogo-menu-20261129"],{cwd:root,encoding:"utf8"}).trim();
fs.mkdirSync(path.resolve(root,evidence),{recursive:true});
async function main(){
  const {run,elements,document,inventory,loaded,raster}=await setup();
  run("drawRoom=()=>{};drawMinimap=()=>{}");
  // Check actual alpha, not a painted checkerboard or white center.
  const coverImage=await raster.loadImage(path.join(root,"assets/catalog/skills/reinforced-stone-frame.png"));
  assert.equal(coverImage.width,coverImage.height);
  const alphaCanvas=raster.createCanvas(coverImage.width,coverImage.height),alphaCtx=alphaCanvas.getContext("2d");alphaCtx.drawImage(coverImage,0,0);
  const cw=coverImage.width,ch=coverImage.height,pixels=alphaCtx.getImageData(0,0,cw,ch).data,alpha=(x,y)=>pixels[(y*cw+x)*4+3];
  for(const [x,y]of [[cw>>1,ch>>1],[2,2],[cw-3,2],[2,ch-3],[cw-3,ch-3]])assert.equal(alpha(x,y),0,"Center and four corner cutouts must be transparent");
  // Extraction can retain alpha1 quantization noise; reject any visible coverage.
  for(let y=Math.floor(ch*.15);y<ch*.85;y++)for(let x=Math.floor(cw*.15);x<cw*.85;x++)assert(alpha(x,y)<=1,"Interior must remain visually transparent");
  const get=id=>elements.get(id),click=id=>get(id).dispatch("click"),state=()=>run("gameCatalogView.state()");
  const markup=fs.readFileSync(path.join(root,"index.html"),"utf8");
  const label=id=>get(id).textContent||markup.match(new RegExp('id="'+id+'"[^>]*>([^<]*)<'))?.[1]||"";
  const data=id=>Object.fromEntries(get(id).children.map(row=>[row.children[0].children.at(-1).textContent,row.children[1].textContent]));
  const tabs=["items","enemies","skills"],view=id=>click("catalog-tab-"+id);
  const undead=["skeleton","skeleton-skull","skeleton-worn-armor","skeleton-full-armor"];
  const undeadNames=["Esqueleto Decapitado","Esqueleto Errante","Esqueleto Saqueador","Esqueleto Legionário"];
  const slimes=["slime-blue","slime","slime-fire","slime-ice","slime-lightning"];
  const slimeNames=["Slime Límpido","Slime Venenoso","Slime Incandescente","Slime Glacial","Slime Relâmpago"];
  const monsters=["rat","beetle","scorpion"];
  const monsterNames=["Rato Voraz","Besouro Couraçado","Escorpião Rubro"];
  const ghosts=["ghost","ghost-sword","armor","ghost-knight"];
  const ghostNames=["Alma Penada","Espectro Duelista","Armadura Assombrada","Cavaleiro Espectral"];
  const constructs=["golem-clay","golem-rock","golem-magma","golem-iron","gargoyle"];
  const constructNames=["Golem de Argila","Colosso Rochoso","Colosso de Magma","Sentinela de Ferro","Gárgula Vigilante"];
  const naturals=["mushroom","carnivorous-plant","ent"];
  const naturalNames=["Cogumelo Errante","Planta Devoradora","Druida"];
  const catalogEnemies=[...undead,...slimes,...monsters,...ghosts,...constructs,...naturals];
  const bookMembers=family=>Array.from(run(`enemyTypesForFamily(${JSON.stringify(family)})`)).slice(0,({undead:4,slimes:5,monsters:3,ghosts:4,constructs:5,naturals:3})[family]||1);
  function selectEnemy(type){
    assert(catalogEnemies.includes(type),"Only approved family pages are in the book");
    const family=run(`enemyTypes[${JSON.stringify(type)}].family`);
    const members=bookMembers(family);
    get("catalog-enemy-list").children.find(button=>button.dataset.family===family).dispatch("click");
    for(let i=0;i<members.indexOf(type);i++)click("catalog-enemy-next");
    assert.equal(state().enemy,type);
  }
  for(const kind of ["items","skills"]){
    assert(markup.includes(`id="catalog-${kind}-pagination" class="catalog-pagination"`));
    assert(markup.includes(`id="catalog-${kind}-page" class="catalog-page-count"`));
  }
  assert(/id="catalog-skill-portrait">\s*<img id="catalog-skill-art" class="catalog-skill-picture"/.test(markup));
  inventory.close();run("showMenu()");
  run("inventoryView.addItem(createItemInstance(createDroppedItem(1,()=>.3),()=>.3))");
  const snapshot=()=>run("JSON.stringify({player,enemies:floor.enemies,items:itemCatalog,skills:abilityCatalog,enemyBaseAttributes,enemyTypes,availableEnemyTypes,enemyPoolRows,equipped:Object.fromEntries(itemDropCategories.map(key=>[key,inventoryView.getEquipped(key)]))})")
    +JSON.stringify(get("bag-slots").children.map(button=>[button.attrs["aria-label"],button.children.map(icon=>icon.style.background)]));
  const before=snapshot();
  run("globalThis.catalogTestRandom=Math.random;Math.random=()=>{throw Error('The read-only catalog must not consume randomness')}");
  click("open-game-catalog");assert(!get("game-catalog").hidden&&get("menu").hidden&&get("game").hidden);
  assert.equal(get("catalog-item-name").textContent,"Espada de cristal");
  assert.equal(get("catalog-item-base").textContent,"Dano físico 1–5");
  assert.equal(get("catalog-item-grid").children.length,18);
  assert.equal(document.activeElement,get("catalog-tab-items"));
  assert(get("catalog-items-previous").disabled);click("catalog-items-previous");assert.equal(state().itemPage,0);
  // Every catalog item can be reached exactly once, with bounds on both ends.
  const seen=new Set();let pages=0;
  do {
    get("catalog-item-grid").children.forEach(button=>{seen.add(button.attrs["aria-label"]);button.dispatch("click");assert(get("catalog-item-base").textContent);assert(get("catalog-item-extras").textContent);assert.equal(button.children[0].src,`assets/catalog/items/tile-${state().item}.png`);});
    pages++;if(get("catalog-items-next").disabled)break;click("catalog-items-next");
  }while(pages<100);
  assert.equal(seen.size,run("itemCatalog.length"));
  const lastItemPage=state().itemPage;click("catalog-items-next");assert.equal(state().itemPage,lastItemPage);
  for(const button of get("catalog-item-filters").children.slice(1)){
    button.dispatch("click");assert.equal(state().itemPage,0);
    const category=state().itemFilter;
    assert(get("catalog-item-grid").children.every(b=>b.dataset.category===category));
    if(category==="ring"||category==="necklace")assert(get("catalog-item-base").textContent.includes("60%"));
    if(["head","armor","boots"].includes(category))assert.equal(get("catalog-item-base").textContent,"Armadura +1");
  }
  // Six complete families; the live pool is unchanged.
  view("enemies");assert(get("catalog-items").hidden&&!get("catalog-enemies").hidden);
  assert.equal(get("catalog-enemy-list").children.length,6,"All six families have live artwork");
  assert.equal(run("availableEnemyTypes.length"),24);
  assert.equal(run("enemyPoolRows.length"),50);
  assert.equal(get("catalog-enemy-list").style["--enemy-family-count"],6);
  for(const type of catalogEnemies){
    selectEnemy(type);
    assert.equal(get("catalog-enemy-name").textContent,run(`enemyTypes[${JSON.stringify(type)}].name`));
    if(undead.includes(type))assert.equal(get("catalog-enemy-name").textContent,undeadNames[undead.indexOf(type)]);
    if(slimes.includes(type))assert.equal(get("catalog-enemy-name").textContent,slimeNames[slimes.indexOf(type)]);
    if(monsters.includes(type))assert.equal(get("catalog-enemy-name").textContent,monsterNames[monsters.indexOf(type)]);
    if(ghosts.includes(type))assert.equal(get("catalog-enemy-name").textContent,ghostNames[ghosts.indexOf(type)]);
    if(constructs.includes(type))assert.equal(get("catalog-enemy-name").textContent,constructNames[constructs.indexOf(type)]);
    if(naturals.includes(type))assert.equal(get("catalog-enemy-name").textContent,naturalNames[naturals.indexOf(type)]);
    const members=bookMembers(run(`enemyTypes[${JSON.stringify(type)}].family`)),index=members.indexOf(type);
    for(const [arrow,disabled]of [["catalog-enemy-previous",index===0],["catalog-enemy-next",index===members.length-1]]){
      assert.equal(get(arrow).disabled,disabled);
      assert.equal(get(arrow).attrs["aria-disabled"],String(disabled));
      if(disabled){click(arrow);assert.equal(state().enemy,type,"Book arrows cannot leave their family");}
    }
    for(const level of [1,2,5,50,100]){
      get("catalog-enemy-level").value=String(level);get("catalog-enemy-level").dispatch("change");
      const expected=run(`enemyStatsAtLevel(${JSON.stringify(type)},${level})`),values=data("catalog-enemy-stats");
      for(const [label,key]of Object.entries({Vida:"maxHealth",Energia:"maxEnergy",Força:"strength",Vigor:"stamina",Vontade:"willpower",Poder:"power",Armadura:"armor"}))assert.equal(values[label],String(Math.floor(expected[key])));
      const res=data("catalog-enemy-resistances");for(const [label,key]of Object.entries({Fogo:"fireResistance",Gelo:"iceResistance",Veneno:"poisonResistance",Raio:"lightningResistance"}))assert.equal(res[label],expected[key]+"%");
    }
  }
  get("catalog-enemy-level").value="-9";get("catalog-enemy-level").dispatch("change");assert.equal(state().level,1);assert(get("catalog-level-down").disabled);
  click("catalog-level-down");assert.equal(state().level,1);click("catalog-level-up");assert.equal(state().level,2);
  get("catalog-enemy-level").value="5.9";get("catalog-enemy-level").dispatch("change");assert.equal(state().level,5);
  get("catalog-enemy-level").value="NaN";get("catalog-enemy-level").dispatch("change");assert.equal(get("catalog-enemy-level").value,"5");
  // Follow all complete families in both directions, including bounds and index reset.
  const preservedLevel=state().level;
  for(const [family,members]of [["undead",undead],["slimes",slimes],["monsters",monsters],["ghosts",ghosts],["constructs",constructs],["naturals",naturals]]){
    selectEnemy(members[0]);
    for(const type of members.slice(1)){click("catalog-enemy-next");assert.equal(state().enemy,type);assert.equal(state().level,preservedLevel);}
    assert(get("catalog-enemy-next").disabled);click("catalog-enemy-next");assert.equal(state().enemy,members.at(-1));
    for(const type of members.slice(0,-1).reverse()){click("catalog-enemy-previous");assert.equal(state().enemy,type);assert.equal(state().level,preservedLevel);}
    assert(get("catalog-enemy-previous").disabled);click("catalog-enemy-previous");assert.equal(state().enemy,members[0]);
    selectEnemy(members.at(-1));selectEnemy(family==="naturals"?"rat":"mushroom");
    get("catalog-enemy-list").children.find(button=>button.dataset.family===family).dispatch("click");
    assert.equal(state().enemy,members[0]);assert.equal(state().level,preservedLevel);
  }
  view("skills");assert.equal(get("catalog-skill-name").textContent,"Sopro de Fogo");
  assert(get("catalog-skills-previous").disabled);click("catalog-skills-previous");assert.equal(state().skillPage,0);
  const seenSkills=new Set();
  const expectedTargets={double:"Direção",hook:"Direção",circle:"Ao redor",iron:"Próprio",fire:"Direção",poison:"Local",ice:"Inimigo",chain:"Inimigo",snowball:"Direção",aura:"Próprio",weakness:"Inimigo",rage:"Próprio",mind:"Inimigo",decoy:"Local",heal:"Próprio"};
  assert.equal(run("JSON.stringify(Object.keys(catalogSkillTargets).sort())"),run("JSON.stringify(abilityCatalog.map(x=>x.id).sort())"),"Every skill must have catalog target metadata independent of cast mode");
  assert.equal(run("JSON.stringify(Object.keys(catalogSkillEvolutions).sort())"),run("JSON.stringify(abilityCatalog.map(x=>x.id).sort())"),"Every skill has a copy field");
  const skillPages=Math.ceil(run("abilityCatalog.length")/8);
  for(let i=0;i<skillPages;i++){
    for(const button of get("catalog-skill-grid").children){
      button.dispatch("click");const id=state().skill;seenSkills.add(id);
      const expected=run(`abilityCatalog.find(x=>x.id===${JSON.stringify(id)})`),values=data("catalog-skill-stats");
      assert.equal(values.Custo,expected.cost+" de Energia");assert.equal(values.Recarga,expected.cooldown+" s");
      assert.equal(values.Alvo,expectedTargets[id],"Approved target label: "+id);
      assert.equal(get("catalog-skill-name").textContent,expected.name);
      const body=run(`catalogSkillEvolutions[${JSON.stringify(id)}]`).trim();
      const hasEvolution=true,evolution=get("catalog-skill-evolution");
      assert.equal(Boolean(body),hasEvolution,"Every active skill has evolution copy (Cura is planned)");
      if(id==="heal")assert(body.startsWith("Planejada:"),"Pending mechanics must be identified");
      assert.equal(evolution.hidden,!hasEvolution);
      assert.equal(evolution.textContent,hasEvolution?`Evolução — 50 Poder\n${body}`:"");
      assert.equal(get("catalog-skill-copy").dataset.hasEvolution,String(hasEvolution));
      // Filling only the text must enable the common block for every skill.
      const savedCopy=run(`catalogSkillEvolutions[${JSON.stringify(id)}]`);
      run(`catalogSkillEvolutions[${JSON.stringify(id)}]="Descrição de evolução para teste."`);
      button.dispatch("click");
      assert.equal(get("catalog-skill-evolution").hidden,false);
      assert.equal(get("catalog-skill-evolution").textContent,"Evolução — 50 Poder\nDescrição de evolução para teste.");
      run(`catalogSkillEvolutions[${JSON.stringify(id)}]="   "`);
      button.dispatch("click");
      assert.equal(get("catalog-skill-evolution").hidden,true);
      assert.equal(get("catalog-skill-evolution").textContent,"");
      assert.equal(get("catalog-skill-copy").dataset.hasEvolution,"false");
      run(`catalogSkillEvolutions[${JSON.stringify(id)}]=${JSON.stringify(savedCopy)}`);
      button.dispatch("click");
      const original=["snowball","aura","weakness","rage","mind"].includes(id)?`assets/abilities/${id}.webp`:`assets/catalog/skills/${id}.webp`;
      assert.equal(button.children.length,4,"Gallery must have picture, cover, separate plate and live text");
      assert.equal(button.children[3].tagName.toLowerCase(),"span");
      assert.equal(button.children[3].className,"catalog-skill-label");
      assert.equal(button.children[3].textContent,expected.name);
      assert.equal(button.children[3].dataset.i18n,`skills.${id}.name`);
      assert.equal(button.children[2].src,"assets/catalog/skills/nameplate-stone-reinforced-matched.png");
      assert.equal(button.children[2].className,"catalog-skill-nameplate");
      assert.equal(button.children[1].src,"assets/catalog/skills/reinforced-stone-frame.png");
      assert.equal(button.children[1].className,"catalog-skill-cover");
      assert.equal(button.children[0].src,original);
      assert.equal(button.children[0].className,"catalog-skill-picture");
      assert.equal(button.attrs["aria-label"],expected.name);
      assert.equal(get("catalog-skill-art").src,original);
      if(id==="poison"){assert.equal(values["Dano por pulso"],"30% do Poder");assert(get("catalog-skill-description").textContent.includes("8 pulsos (4 s)"));}
      if(id==="snowball"){
        assert(get("catalog-skill-description").textContent.includes("primeiras 5 unidades"));
        assert(button.title.includes("Velocidade 5 unidades/s, alcance 7,5 unidades"));
      }
      if(id==="chain")assert(button.title.includes("saltos de até 3,125 unidades"));
      if(id==="decoy")assert(button.title.includes("até 5,625 unidades"));
      if(id==="aura"){
        assert.equal(values["Dano por pulso"],"20% do Poder");
        assert(get("catalog-skill-description").textContent.includes("raio de 1,375 unidade"));
        assert(get("catalog-skill-evolution").textContent.includes("raio de 1,875 unidade"));
      }
      assert(!/\bPC\b|\/PC/.test([get("catalog-skill-description").textContent,get("catalog-skill-summary").textContent,...Object.keys(values),...Object.values(values)].join(" ")),"Periodic damage uses pulso in visible catalog text");
    }
    click("catalog-skills-next");
  }
  assert.equal(seenSkills.size,run("abilityCatalog.length"));
  assert.equal(state().skillPage,skillPages-1);assert(get("catalog-skills-next").disabled);click("catalog-skills-next");assert.equal(state().skillPage,skillPages-1);
  for(let i=1;i<skillPages;i++)click("catalog-skills-previous");assert.equal(get("catalog-skills-page").textContent,`1 / ${skillPages}`);
  for(const button of get("catalog-skill-filters").children){button.dispatch("click");assert.equal(state().skillPage,0);assert(get("catalog-skill-grid").children.length);}
  get("catalog-tab-skills").dispatch("keydown",{key:"ArrowRight"});assert.equal(state().view,"skills");view("items");
  get("catalog-tab-items").dispatch("keydown",{key:"End"});assert.equal(state().view,"items");view("skills");
  get("catalog-tab-skills").dispatch("keydown",{key:"Home"});assert.equal(state().view,"skills");view("items");
  for(const id of tabs){view(id);for(const other of tabs)assert.equal(get("catalog-tab-"+other).attrs["aria-selected"],String(other===id));}
  document.dispatch("keydown",{code:"Escape"});assert(get("game-catalog").hidden&&!get("menu").hidden);assert.equal(document.activeElement,get("open-game-catalog"));
  click("open-game-catalog");click("catalog-back");assert(get("game-catalog").hidden&&!get("menu").hidden);
  assert.equal(snapshot(),before,"Browsing must preserve the run, inventory, loot definitions and combat rules");
  // Render the same artwork and DOM values locally for art/legibility review.
  // This is a Canvas composition check, not a screenshot or a CSS layout engine.
  raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Catalog Lora");
  const canvas=raster.createCanvas(1672,941),ctx=canvas.getContext("2d");
  const draw=(src,x,y,w,h)=>ctx.drawImage(loaded.get(src),x,y,w,h);
  function text(value,x,y,w,size=26,color="#ffe5b0",align="center",height=40){
    ctx.fillStyle=color;ctx.font=`600 ${size}px "Catalog Lora"`;ctx.textAlign=align;ctx.textBaseline="middle";
    const maxChars=Math.floor(w/(size*.51)),lines=[];
    for(const source of String(value).split("\n")){let line="";for(const word of source.split(" ")){if(line&&ctx.measureText(line+" "+word).width>w){lines.push(line);line=word;}else line+=(line?" ":"")+word;}lines.push(line);}
    assert(lines.length*size*1.15<=height+size,`Text overflow in local composition: ${value}`);
    lines.forEach((line,i)=>ctx.fillText(line,align==="left"?x:align==="right"?x+w:x+w/2,y+size*.55+i*size*1.15));
  }
  function plaque(label,x,y,w,h,size=25){draw("assets/catalog/plaque.png",x,y,w,h);text(label,x+10,y+(h-size)/2-1,w-20,size);}
  function contain(src,x,y,w,h,angle=0){const img=loaded.get(src),ratio=Math.min(w/img.width,h/img.height);ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(angle);ctx.drawImage(img,-img.width*ratio/2,-img.height*ratio/2,img.width*ratio,img.height*ratio);ctx.restore();}
  click("open-game-catalog");get("catalog-item-filters").children[0].dispatch("click");view("items");
  const crystal=get("catalog-item-grid").children.find(x=>x.attrs["aria-label"]==="Espada de cristal");crystal.dispatch("click");
  const itemEvidence=path.resolve(root,evidence,"../catalogo-itens-unificado-20261129");fs.mkdirSync(itemEvidence,{recursive:true});
  const measured=[];
  const skillEvidence=path.resolve(root,evidence,"../catalogo-habilidades-paginacao-20261129");fs.mkdirSync(skillEvidence,{recursive:true});
  const skillLayouts=[];
  function chamfer(x,y,w,h,c,bottom=true){
    ctx.beginPath();ctx.moveTo(x+c,y);ctx.lineTo(x+w-c,y);ctx.lineTo(x+w,y+c);
    ctx.lineTo(x+w,y+h-(bottom?c:0));if(bottom)ctx.lineTo(x+w-c,y+h);
    ctx.lineTo(x+(bottom?c:0),y+h);if(bottom)ctx.lineTo(x,y+h-c);ctx.lineTo(x,y+c);ctx.closePath();
  }
  function cover(src,x,y,w,h,c,bottom=true){
    const img=loaded.get(src),scale=Math.max(w/img.width,h/img.height);
    ctx.save();chamfer(x,y,w,h,c,bottom);ctx.clip();ctx.drawImage(img,x+w/2-img.width*scale/2,y+h/2-img.height*scale/2,img.width*scale,img.height*scale);ctx.restore();
  }
  function fitText(value,x,y,w,h,size,lineHeight=1,align="center",context="",center=true,color="#ffe5b0",weight=600){
    ctx.font=`${weight} ${size}px "Catalog Lora"`;ctx.textAlign=align;ctx.textBaseline="alphabetic";ctx.fillStyle=color;
    const lines=[];for(const source of String(value).split("\n")){let line="";for(const word of source.split(" ")){
      if(line&&ctx.measureText(line+" "+word).width>w){lines.push(line);line=word;}else line+=(line?" ":"")+word;
    }lines.push(line);}
    assert(lines.length*size*lineHeight<=h+1,`Skill/pager text exceeds height (${context}): ${value}`);
    for(const line of lines)assert(ctx.measureText(line).width<=w+1,`Skill/pager text exceeds width (${context}): ${line}`);
    const lineBox=size*lineHeight,top=y+(center?(h-lines.length*lineBox)/2:0);
    lines.forEach((line,i)=>{const m=ctx.measureText(line),baseline=top+i*lineBox+(lineBox-m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2+m.actualBoundingBoxAscent;
      ctx.fillText(line,align==="left"?x:align==="right"?x+w:x+w/2,baseline);
    });
    skillLayouts.push({skill:state().skill,context,value,lines:lines.length,height:lines.length*lineBox,available:h});
    return lines.length*lineBox;
  }
  function paintPager(kind){
    const x=1672*(kind==="items"?.336:.3645)-198,y=941*(kind==="items"?.925:.866);
    for(const [offset,id,sign]of [[0,`catalog-${kind}-previous`,-1],[308,`catalog-${kind}-next`,1]]){
      ctx.save();ctx.globalAlpha=get(id).disabled?.55:1;draw("assets/catalog/items/filter.png",x+offset,y,88,56);
      const cx=x+offset+44,cy=y+28;ctx.fillStyle="#e7ad46";ctx.beginPath();ctx.moveTo(cx+sign*11.5,cy);ctx.lineTo(cx-sign*11.5,cy-14);ctx.lineTo(cx-sign*11.5,cy+14);ctx.closePath();ctx.fill();ctx.restore();
    }
    draw("assets/catalog/items/badge.png",x+110,y,176,56);
    const counter=get(`catalog-${kind}-page`),parts=counter.children;
    assert.equal(parts.length,3);
    assert.equal(parts[1].textContent," / ");
    assert.equal(counter.textContent,`${parts[0].textContent} / ${parts[2].textContent}`);
    fitText(parts[0].textContent,x+138,y,45,56,32,1,"center","pager-current-"+kind);
    fitText(parts[2].textContent,x+213,y,45,56,32,1,"center","pager-total-"+kind);
    ctx.save();ctx.translate(x+198,y+28);ctx.rotate(25*Math.PI/180);ctx.fillStyle="#ffe5b0";ctx.fillRect(-1.5,-14,3,28);ctx.restore();
  }
  function itemText(value,x,y,w,h,size,lineHeight=1.08,context=""){
    ctx.font=`600 ${size}px "Catalog Lora"`;ctx.fillStyle="#ffe5b0";ctx.textAlign="center";ctx.textBaseline="middle";
    const lines=[];for(const source of String(value).split("\n")){let line="";for(const word of source.split(" ")){
      if(line&&ctx.measureText(line+" "+word).width>w){lines.push(line);line=word;}else line+=(line?" ":"")+word;
    }lines.push(line);}
    const height=lines.length*size*lineHeight;
    assert(height<=h+1,`Item text exceeds its vertical area (${context}): ${value}`);
    for(const line of lines)assert(ctx.measureText(line).width<=w+1,`Item text exceeds its width (${context}): ${line}`);
    lines.forEach((line,i)=>ctx.fillText(line,x+w/2,y+size*.55+i*size*lineHeight));
    measured.push({item:state().item,context,lines:lines.length,height,availableHeight:h});
  }
  function paintItems(){
    draw("assets/catalog/skills/items-background.png",0,0,1672,941);
    let offset=1672*.079;const unit=(1672*.513-48)/7.26;
    get("catalog-item-filters").children.forEach((b,i)=>{
      const width=unit*(i===3?1.26:1);draw("assets/catalog/items/filter.png",offset,941*.265,width,941*.061);
      itemText(b.textContent,offset+10,941*.265+16,width-20,30,23,1,"filter");offset+=width+8;
    });
    const gridWidth=(1672*.513-40)/6,gridHeight=(941*.463-16)/3;
    get("catalog-item-grid").children.forEach((b,i)=>draw(b.children[0].src,1672*.0795+i%6*(gridWidth+8),941*.356+Math.floor(i/6)*(gridHeight+8),gridWidth,gridHeight));
    const nameSize=Number(get("catalog-item-name").style["--name-size"]||40);
    itemText(get("catalog-item-name").textContent,1672*.628,941*.227,1672*.297,941*.055,nameSize,1.05,"name");
    draw("assets/catalog/items/badge.png",1672*.725,941*.28,1672*.093,941*.04);
    itemText(get("catalog-item-category").textContent,1672*.725+10,941*.28+7,1672*.093-20,30,24,1,"category");
    contain(get("catalog-item-art").src,1672*.67,941*.33,1672*.225,941*.138);
    itemText("Referência: nível 1",1672*.632,941*.474,1672*.286,32,25,1,"reference");
    for(const [key,titleTop,bodyTop,bodyHeight]of [["base",.532,.575,44],["extras",.629,.676,68],["ability",.771,.815,42]]){
      draw("assets/catalog/items/heading.png",1672*.675,941*titleTop,1672*.203,941*.0445);
      itemText(label(`catalog-item-${key}-title`),1672*.675+18,941*titleTop+8,1672*.203-36,32,25,1,"heading");
      const size=Number(get(`catalog-item-${key}`).style.fontSize?.match(/\d+/)?.[0]||23);
      itemText(label(`catalog-item-${key}`),1672*.63,941*bodyTop,1672*.292,bodyHeight,size,key==="base"?1.05:1.08,key);
    }
    paintPager("items");
  }
  paintItems();
  fs.writeFileSync(path.resolve(root,evidence,"itens-aplicado.png"),canvas.toBuffer("image/png"));
  for(const filter of get("catalog-item-filters").children){
    filter.dispatch("click");for(let index=0;index<10;index++){
      for(const button of get("catalog-item-grid").children){button.dispatch("click");paintItems();}
      const button=get("catalog-item-grid").children[0];button.dispatch("click");paintItems();
      fs.writeFileSync(path.join(itemEvidence,`${state().itemFilter}-${state().itemPage+1}.png`),canvas.toBuffer("image/png"));
      if(get("catalog-items-next").disabled)break;click("catalog-items-next");
    }
  }
  fs.writeFileSync(path.join(itemEvidence,"text-layout.json"),JSON.stringify({measured:measured.length,items:[...new Set(measured.map(x=>x.item))],checks:measured},null,2));
  const enemyEvidence=path.resolve(root,evidence,"../catalogo-inimigos-revisao-20261129");fs.mkdirSync(enemyEvidence,{recursive:true});
  const enemyLayouts=[];
  async function paintEnemy(){
    draw("assets/catalog/enemies/background.png",0,0,1672,941);
    get("catalog-enemy-list").children.forEach((b,i)=>{const n=get("catalog-enemy-list").children.length,y=941*.258+i*((941*.587-(n-1)*12)/n+12),h=(941*.587-(n-1)*12)/n;draw("assets/catalog/enemies/family.png",1672*.086,y,1672*.141,h);contain(b.children[0].src,152,y+8,70,h-16);text(b.children[1].textContent,223,y+25,142,25,"#ffe5b0","center",58);});
    const size=Number(get("catalog-enemy-name").style["--name-size"]);
    const title=get("catalog-enemy-name").textContent,titleX=1672*.268,titleWidth=1672*.274,titleLine=941*(.23+.07)-.5;
    ctx.font=`600 ${size}px "Catalog Lora"`;ctx.textBaseline="alphabetic";const titleBaseline=titleLine-8-ctx.measureText("Ágj").actualBoundingBoxDescent;
    ctx.fillStyle="#321607";ctx.textBaseline="alphabetic";ctx.textAlign="center";ctx.fillText(title,titleX+titleWidth/2,titleBaseline);
    const titleBottom=titleBaseline+ctx.measureText(title).actualBoundingBoxDescent;
    assert(titleBottom<titleLine,"The creature title underline must remain below descenders");
    enemyLayouts.push({family:state().enemy,level:state().level,label:"title",textBottom:titleBottom,lineY:titleLine});
    ctx.strokeStyle="#80532c";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(titleX,titleLine);ctx.lineTo(titleX+titleWidth,titleLine);ctx.stroke();
    text(label("catalog-enemy-kind"),1672*.278,941*.315,1672*.26,27,"#45220f");
    contain(get("catalog-enemy-art").src,1672*.28,941*.358,1672*.265,941*.483);
    draw("assets/catalog/enemies/level.png",1672*.632,941*.245,1672*.202,941*.054);
    text("Nível",1080,239,110,30);text(get("catalog-enemy-level").value,1243,239,80,29);
    ctx.fillStyle="#e7b64f";for(const[x,sign]of [[1216,-1],[1359,1]]){ctx.globalAlpha=sign===-1&&state().level===1?.4:1;ctx.beginPath();ctx.moveTo(x+sign*6,255);ctx.lineTo(x-sign*6,245);ctx.lineTo(x-sign*6,265);ctx.closePath();ctx.fill();}ctx.globalAlpha=1;
    for(const [id,top,height,font,padding]of [["catalog-enemy-stats",941*.311,941*.244,27,4],["catalog-enemy-resistances",941*.63,941*.15,28,3]]){
      const rows=get(id).children,rowHeight=height/rows.length;
      ctx.font=`600 ${font}px "Catalog Lora"`;ctx.textBaseline="alphabetic";const descent=ctx.measureText("Ágj").actualBoundingBoxDescent;
      for(const [i,row]of rows.entries()){
        const bottom=top+(i+1)*rowHeight,lineY=bottom-.5,baseline=bottom-padding-descent-1;
        const left=1672*(id==="catalog-enemy-stats"?.615:.616),width=1672*.241;
        const term=row.children[0],value=row.children[1].textContent,label=term.children.at(-1).textContent;
        if(id==="catalog-enemy-resistances"){
          const url=term.children[0].src,icon=await raster.loadImage(Buffer.from(decodeURIComponent(url.split(",")[1])));
          ctx.drawImage(icon,left,top+i*rowHeight+(rowHeight-padding-30)/2,33,30);
        }
        ctx.font=`600 ${font}px "Catalog Lora"`;ctx.fillStyle="#30190b";ctx.textBaseline="alphabetic";ctx.textAlign="left";
        ctx.fillText(label,left+(id==="catalog-enemy-resistances"?43:0),baseline);ctx.textAlign="right";ctx.fillText(value,left+width,baseline);
        const actualDescent=Math.max(ctx.measureText(label).actualBoundingBoxDescent,ctx.measureText(value).actualBoundingBoxDescent);
        assert(baseline+actualDescent<lineY,"Underline must remain below the glyphs");
        ctx.strokeStyle="#795a3888";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(left,lineY);ctx.lineTo(left+width,lineY);ctx.stroke();
        enemyLayouts.push({family:state().enemy,level:state().level,label,textBottom:baseline+actualDescent,lineY});
      }
    }
    text("Resistências",1672*.613,941*.578,1672*.25,38,"#3a190a");
    text(label("catalog-enemy-growth"),995,779,472,20,"#42230f");
    ctx.fillStyle="#713b19";for(const [x,sign,arrow]of [[456,-1,"previous"],[1472,1,"next"]]){ctx.globalAlpha=get("catalog-enemy-"+arrow).disabled?.28:1;ctx.beginPath();ctx.moveTo(x+sign*12.5,820);ctx.lineTo(x-sign*12.5,805.5);ctx.lineTo(x-sign*12.5,834.5);ctx.closePath();ctx.fill();}ctx.globalAlpha=1;
  }
  view("enemies");get("catalog-enemy-level").value="1";get("catalog-enemy-level").dispatch("change");
  for(const [i,id]of catalogEnemies.entries()){
    selectEnemy(id);await paintEnemy();
    fs.writeFileSync(path.join(enemyEvidence,id+".png"),canvas.toBuffer("image/png"));
    if(i===0)fs.writeFileSync(path.resolve(root,evidence,"inimigos-aplicado.png"),canvas.toBuffer("image/png"));
  }
  get("catalog-enemy-level").value="100";get("catalog-enemy-level").dispatch("change");await paintEnemy();
  fs.writeFileSync(path.join(enemyEvidence,"level-100.png"),canvas.toBuffer("image/png"));
  fs.writeFileSync(path.join(enemyEvidence,"underlines.json"),JSON.stringify(enemyLayouts,null,2));
  function paintSkills(){
    draw("assets/catalog/skills/background.png",0,0,1672,941);
    const fw=(1672*.489-54)/4;
    get("catalog-skill-filters").children.forEach((b,i)=>{const x=1672*.127+i*(fw+18),y=941*.2147,h=941*.0457;
      draw("assets/catalog/items/badge.png",x,y,fw,h);fitText(b.textContent,x+12,y,fw-24,h,27,1,"center","filter");
    });
    const gw=(1672*.605-54)/4,rowHeight=(941*.576-18)/2;
    get("catalog-skill-grid").children.forEach((b,i)=>{
      const x=1672*.062+i%4*(gw+18),y=941*.2678+Math.floor(i/4)*(rowHeight+18)+(rowHeight-gw)/2;
      ctx.save();chamfer(x,y,gw,gw,gw*.053);ctx.clip();
      ctx.fillStyle="#101a19";ctx.fillRect(x,y,gw,gw);
      const img=loaded.get(b.children[0].src);assert.equal(img.width,img.height);
      draw(b.children[0].src,x,y,gw,gw);
      draw(b.children[1].src,x,y,gw,gw);
      const plate=loaded.get(b.children[2].src),plateW=gw*.84,plateH=plateW*plate.height/plate.width;
      assert(plate.width/plate.height>4,"Blank card must retain its horizontal proportions");
      const plateX=x+(gw-plateW)/2,plateY=y+gw*0.902141-plateH;
      const plateStyle=fs.readFileSync(path.join(root,"catalog.css"),"utf8").match(/\.catalog-skill-nameplate \{([^}]+)\}/)[1];
      if(!plateStyle.includes("display:none"))draw(b.children[2].src,plateX,plateY,plateW,plateH);
      const label=b.children[3].textContent,safeWidth=plateW-gw*.16;
      ctx.font='600 18px "Catalog Lora"';
      const metrics=ctx.measureText(label);
      const labelStyle=fs.readFileSync(path.join(root,"catalog.css"),"utf8").match(/\.catalog-skill-label \{([^}]+)\}/)[1];
      if(!labelStyle.includes("display:none")){
        assert(metrics.width<=safeWidth,"Visible name must clear the plate corner braces: "+label);
        assert(metrics.actualBoundingBoxAscent+metrics.actualBoundingBoxDescent<=plateH*.75,"Visible name must clear top/bottom rim: "+label);
        fitText(label,plateX+gw*.08,plateY,safeWidth,plateH,18,1,"center","card-label");
      }
      ctx.restore();
    });
    // Derive the panel's geometry and typography from the applied CSS.
    const css=fs.readFileSync(path.join(root,"catalog.css"),"utf8");
    const rule=s=>{const at=css.indexOf("\n"+s+" {");assert(at>=0,s);return css.slice(at+1,css.indexOf("}",at));};
    const pct=(s,k,base)=>Number(rule(s).match(new RegExp(k+":([\\d.]+)%"))[1])*base/100;
    const cu=(s,k)=>Number(rule(s).match(new RegExp(k+":calc\\(([\\d.]+) \\* var\\(--cu\\)\\)"))[1]);
    const font=s=>cu(s,"font-size"),lh=s=>Number(rule(s).match(/line-height:([\d.]+)/)[1]);
    const px=pct("#catalog-skill-header","left",1672),py=pct("#catalog-skill-header","top",941),pw=cu("#catalog-skill-portrait","width"),headerWidth=pct("#catalog-skill-header","width",1672);
    ctx.save();chamfer(px,py,pw,pw,pw*.053);ctx.clip();
    ctx.fillStyle="#101a19";ctx.fillRect(px,py,pw,pw);
    contain(get("catalog-skill-art").src,px,py,pw,pw);
    draw("assets/catalog/skills/reinforced-stone-frame.png",px,py,pw,pw);ctx.restore();
    const nameSelector="#game-catalog #catalog-skill-name";
    const headingWidth=headerWidth-pw-20;
    ctx.font=`600 ${font(nameSelector)}px "Catalog Lora"`;let headingLines=1,headingLine="";
    for(const word of get("catalog-skill-name").textContent.split(" ")){const next=headingLine?headingLine+" "+word:word;if(headingLine&&ctx.measureText(next).width>headingWidth){headingLines++;headingLine=word;}else headingLine=next;}
    const nameHeight=headingLines*font(nameSelector)*lh(nameSelector);
    const typeSelector="#catalog-skill-element";
    const typeHeight=font(typeSelector)*lh(typeSelector),headingTop=py+(pw-nameHeight-8-typeHeight)/2;
    fitText(get("catalog-skill-name").textContent,px+pw+20,headingTop,headingWidth,nameHeight,font(nameSelector),lh(nameSelector),"left","name",false);
    fitText(get("catalog-skill-element").textContent,px+pw+20,headingTop+nameHeight+8,headingWidth,typeHeight,font(typeSelector),lh(typeSelector),"left","element",false);
    const divider=loaded.get("assets/catalog/skills/divider.png"),dividerHeight=headerWidth*divider.height/divider.width;
    draw("assets/catalog/skills/divider.png",px,py+pw+8,headerWidth,dividerHeight);
    assert(py+pw+8+dividerHeight+4<pct("#catalog-skill-copy","top",941),"Header separator must clear the body");
    const sx=pct("#catalog-skill-copy","left",1672),copyTop=pct("#catalog-skill-copy","top",941),sw=pct("#catalog-skill-copy","width",1672),copyHeight=pct("#catalog-skill-copy","height",941);
    const trackSizes=[...rule("#catalog-skill-copy").matchAll(/calc\(([\d.]+) \* var\(--cu\)\)/g)].map(x=>Number(x[1]));
    const [statsHeight,evolutionHeight,gap]=trackSizes,normalHeight=copyHeight-statsHeight-evolutionHeight-2*gap;
    const summaryHeight=fitText(get("catalog-skill-summary").textContent,sx,copyTop,sw,normalHeight,font("#catalog-skill-summary"),lh("#catalog-skill-summary"),"left","summary",false,"#f0e3ca");
    const descriptionTop=copyTop+summaryHeight+cu(".catalog-skill-normal","gap");
    fitText(get("catalog-skill-description").textContent,sx,descriptionTop,sw,copyTop+normalHeight-descriptionTop,font("#catalog-skill-description"),lh("#catalog-skill-description"),"left","description",false,"#f0e3ca");
    const statsSlotTop=copyTop+normalHeight+gap,statsOffset=Number(rule("#game-catalog #catalog-skill-stats").match(/top:calc\(([-\d.]+) \* var\(--cu\)\)/)[1]);
    const statsTop=statsSlotTop+statsOffset,statsWidths=[(sw-16)*1.1/2.1,(sw-16)/2.1],statsRowHeight=(statsHeight-4)/2;
    assert(descriptionTop+skillLayouts.at(-1).height+8<=statsTop,"Descriptions must leave room above the information group");
    assert(statsTop+statsHeight+12<=706,"Information group must clear the painted divider");
    ctx.strokeStyle="#b8945066";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(sx,statsTop-1);ctx.lineTo(sx+sw,statsTop-1);ctx.stroke();
    Object.entries(data("catalog-skill-stats")).forEach(([k,v],i)=>{
      const x=sx+(i%2)*(statsWidths[0]+16),y=statsTop+Math.floor(i/2)*(statsRowHeight+4),termHeight=font("#catalog-skill-stats dt")*lh("#catalog-skill-stats dt");
      fitText(k,x,y,statsWidths[i%2],termHeight,font("#catalog-skill-stats dt"),lh("#catalog-skill-stats dt"),"left","stat-term",false,"#e2b96d",700);
      fitText(v,x,y+termHeight+3,statsWidths[i%2],statsRowHeight-termHeight-3,font("#catalog-skill-stats dd"),lh("#catalog-skill-stats dd"),"left","stat-value",false,"#f0e1c1");
    });
    const evolution=get("catalog-skill-evolution"),evolutionTop=statsSlotTop+statsHeight+gap;
    assert(evolutionTop>=706,"Evolution must start after the original painted divider");
    if(!evolution.hidden)fitText(evolution.textContent,sx,evolutionTop+10,sw,evolutionHeight-10,font("#game-catalog #catalog-skill-evolution"),lh("#game-catalog #catalog-skill-evolution"),"left","evolution",false,"#ffad52",700);
    assert(evolutionTop+evolutionHeight<855,"Footer must clear the original bottom frame");
    paintPager("skills");
  }
  view("skills");get("catalog-skill-filters").children[0].dispatch("click");
  for(let page=0;page<2;page++){
    for(const [i,button]of get("catalog-skill-grid").children.entries()){
      button.dispatch("click");paintSkills();fs.writeFileSync(path.join(skillEvidence,state().skill+".png"),canvas.toBuffer("image/png"));
      if(page===0&&i===0)fs.writeFileSync(path.resolve(root,evidence,"habilidades-aplicado.png"),canvas.toBuffer("image/png"));
    }click("catalog-skills-next");
  }
  for(const button of get("catalog-skill-filters").children){button.dispatch("click");paintSkills();fs.writeFileSync(path.join(skillEvidence,"filtro-"+state().skillFilter+".png"),canvas.toBuffer("image/png"));}
  fs.writeFileSync(path.join(skillEvidence,"text-layout.json"),JSON.stringify(skillLayouts,null,2));
  // Keep a usable new game after browsing through the real menu.
  click("catalog-back");run("Math.random=globalThis.catalogTestRandom");click("play");assert(!get("character-create").hidden);click("start");assert(!get("game").hidden&&get("game-catalog").hidden);
  const html=fs.readFileSync(path.join(root,"index.html"),"utf8"),css=fs.readFileSync(path.join(root,"catalog.css"),"utf8");
  assert(html.indexOf('id="open-game-catalog"')>html.indexOf('id="help"'));
  assert(css.includes("aspect-ratio:1672/941")&&css.includes("overflow:hidden"));
  assert(!/#game-catalog\[data-view="skills"\] #catalog-(?:back|tab-)/.test(css),"All tabs must share header geometry");
  assert(css.includes(".catalog-page-count { display:grid;place-items:center"));
  assert(css.includes(".catalog-page-arrow:disabled")&&css.includes("cursor:var(--cursor-point)"));
  const copyMarkup=html.slice(html.indexOf('id="catalog-skill-copy"'),html.indexOf('id="catalog-skills-pagination"'));
  assert(copyMarkup.indexOf('id="catalog-skill-summary"')<copyMarkup.indexOf('id="catalog-skill-description"'));
  assert(copyMarkup.indexOf('id="catalog-skill-description"')<copyMarkup.indexOf('id="catalog-skill-stats"'));
  assert(copyMarkup.indexOf('id="catalog-skill-stats"')<copyMarkup.indexOf('id="catalog-skill-evolution"'),"Read normal skill, metrics, then upgrade");
  assert(!css.includes('#catalog-skill-copy[data-has-evolution="true"]'),"An upgrade must never shrink the normal description");
  assert(!css.includes('background:url("assets/catalog/items/slot.png")'),"No stretched rectangular frame behind the square skill art");
  assert(!css.includes('#catalog-skill-description { position:absolute'),"Paragraphs must not overlap by absolute positioning");
  for(const selector of [".catalog-skill-picture"]){
    const at=css.indexOf("\n"+selector+" {");assert(at>=0);
    const rule=css.slice(at,css.indexOf("}",at));
    assert(rule.includes("object-fit:contain"),"Full illustration must remain visible: "+selector);
  }
  assert(/\.catalog-skill-cover \{[^}]*z-index:2;inset:0;[^}]*width:100%;height:100%;/.test(css),"Cover must match base bounds above picture");
  assert(/\.catalog-skill-picture \{[^}]*inset:0;[^}]*width:100%;height:100%;/.test(css),"Picture must match the base bounds");
  assert(css.includes(".catalog-skill-button::before,#catalog-skill-portrait::before,.catalog-skill-picture,.catalog-skill-cover { clip-path:var(--skill-outline)"),"Gallery and portrait painted layers must share the corner cutout");
  const slotRule=css.slice(css.indexOf("#game-catalog .catalog-skill-button {"),css.indexOf("}",css.indexOf("#game-catalog .catalog-skill-button {")));
  assert(slotRule.includes("background:transparent")&&slotRule.includes("overflow:visible"),"Parent must cast an unclipped glow from child alpha, not an opaque square");
  assert(/\.catalog-skill-nameplate \{[^}]*z-index:3;left:50%;bottom:9.7859%;width:84%;height:auto;transform:translateX\(-50%\)/.test(css),"Card must be centered near bottom as independent layer, without stretching");
  assert(/\.catalog-skill-label \{[^}]*z-index:4;left:50%;bottom:9.7859%;width:84%;height:auto;aspect-ratio:2172 \/ 342/.test(css),"Text and plate must share the same bounds");
  assert(/\.catalog-skill-label \{[^}]*display:none/.test(css),"Slot names must be hidden for icon-only layout");
  assert(css.includes("grid-template-columns:minmax(0,1fr) calc(14 * var(--cu)) minmax(0,1fr)"),"Page numbers must flank a centered separator symmetrically");
  assert(css.includes(".catalog-page-divider::before")&&css.includes("rotate(25deg)"),"Separator must be centered independently of font baseline");
  assert(/\.catalog-skill-nameplate \{[^}]*display:none/.test(css),"Trial must hide only the nameplate while retaining live text");
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(ids).size,ids.length);
  for(const match of (html+css).matchAll(/(?:src|href)="([^"#]+)"|url\("([^"]+)"\)/g)){
    const file=match[1]||match[2];if(!file.startsWith("data:"))assert(fs.existsSync(path.join(root,file)),"Missing local asset: "+file);
  }
  console.log(JSON.stringify({result:"passed",items:seen.size,itemPages:pages,skills:seenSkills.size,enemyProfiles:catalogEnemies.length,activeEnemyTypes:run("availableEnemyTypes.length"),cases:"read-only browsing, all filters/pages, live skill values and enemy levels, keyboard tabs, Escape/back/focus, unchanged game state, menu-to-run regression",evidence,limitation:"Canvas artwork/text composition and simulated DOM events; native browser/CSS layout unavailable"},null,2));
  function familiesCount(){return run("Object.keys(enemyArtData).length");}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
