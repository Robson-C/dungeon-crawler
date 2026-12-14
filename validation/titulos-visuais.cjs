const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), cp = require("node:child_process");
const { setup } = require("./harness.cjs");

async function main() {
  const initialProfile={version:1,unlockedTitles:["quebra-ossos","tenaz","piromante"],selectedTitle:"quebra-ossos",unlockedRaces:[],unlockedClasses:[]};
  const {run,elements,inventory,races,classes,window,document,profileStorage,raster,loaded}=await setup({profile:initialProfile});
  const grid=elements.get("title-slots"),tip=elements.get("title-tooltip");
  const buttons=Array.from(grid.children).filter(b=>b.dataset.titleId),button=id=>buttons.find(entry=>entry.dataset.titleId===id);
  const title=id=>run(`getTitleDefinition('${id}')`);
  const selected=()=>run("titleProgress.getProfile().selectedTitle");
  function createScreen(){inventory.close();run("showMenu()");elements.get("play").dispatch("click");run("settleCharacterRolls()");races.forEach(option=>option.checked=option.value==="human");classes.forEach(option=>option.checked=option.value==="adventurer");run("updateCharacter()");}
  createScreen();assert.equal(grid.children.length,35);assert.equal(buttons.length,30);assert.equal(button("quebra-ossos").getAttribute("aria-pressed"),"true");
  const catalog=run("titleCatalog");
  for(const slot of Array.from(grid.children).slice(30)){assert(slot.disabled);assert.equal(slot.textContent,"Livre");assert.equal(slot.dataset.state,"vacant");assert(!slot.dataset.titleId);}
  for(const [index,entry]of buttons.entries()) {
    const definition=catalog[index],unlocked=initialProfile.unlockedTitles.includes(definition.id);
    assert.equal(entry.textContent,unlocked?definition.name:"");assert.equal(entry.children.length,0);
    assert.equal(entry.dataset.state,unlocked?"unlocked":"locked");
    assert(!entry.title,"No native browser title tooltip");
    assert.equal(entry.disabled,!unlocked);
    assert.equal(entry.getAttribute("aria-label"),unlocked?definition.name:"Título bloqueado");
    for(const event of ["pointerenter","focus"]){
      entry.dispatch(event);assert.equal(tip.hidden,!unlocked);
      assert.equal(tip.textContent,unlocked?definition.description:"");
      assert.equal(entry.getAttribute("aria-describedby"),unlocked?"title-tooltip":undefined);
    }
    entry.dispatch("pointerleave");assert(tip.hidden);
  }
  button("quebra-ossos").dispatch("pointerenter");assert(!tip.hidden);
  button("glacial").dispatch("pointerenter");assert(tip.hidden);assert.equal(tip.textContent,"");
  const saved=profileStorage.getItem("chaos-crawl.profile"),hero=run("JSON.stringify(player)");
  button("glacial").dispatch("click");assert.equal(selected(),"quebra-ossos");
  assert(!buttons.some(entry=>entry.dataset.titleId.startsWith("missao-")||entry.textContent==="?"),"Mission reserves are absent from the actual grid");
  assert.equal(profileStorage.getItem("chaos-crawl.profile"),saved);assert.equal(run("JSON.stringify(player)"),hero);
  assert(!elements.get("title-trait-name").hidden);assert.equal(elements.get("title-trait-name").textContent,"Quebra-ossos");
  assert.equal(elements.get("title-trait-description").textContent,title("quebra-ossos").description);

  tip.bounds={width:280,height:66};
  for(const bounds of [
    {left:1,right:71,top:640,bottom:664,width:70,height:24},
    {left:1209,right:1279,top:640,bottom:664,width:70,height:24},
    {left:450,right:520,top:1,bottom:25,width:70,height:24}
  ]) {
    button("tenaz").bounds=bounds;button("tenaz").focus();
    assert(!tip.hidden);assert.equal(button("tenaz").getAttribute("aria-describedby"),"title-tooltip");
    const x=parseFloat(tip.style.left),y=parseFloat(tip.style.top);assert(x>=8&&x+280<=1272);assert(y>=8&&y+66<=712);
    button("tenaz").dispatch("blur");assert(tip.hidden);
  }
  for(const [source,event,values]of [[window,"scroll",{}],[window,"blur",{}],[window,"keydown",{code:"Escape"}],[document,"pointerdown",{}]]) {
    button("tenaz").dispatch("pointerenter");source.dispatch(event,values);assert(tip.hidden,event+" hides the tooltip");
    if(source===window&&event==="blur")window.dispatch("focus");
    if(values.code==="Escape"){
      assert(elements.get("character-create").hidden);
      assert(!elements.get("menu").hidden);
      createScreen();
      assert(!elements.get("character-create").hidden);
    }
  }
  button("tenaz").dispatch("click");assert.equal(selected(),"tenaz");
  assert.equal(button("quebra-ossos").getAttribute("aria-pressed"),"false");assert.equal(button("tenaz").getAttribute("aria-pressed"),"true");
  // Human adventurer has 11 Vigor before the +1 from Tenaz.
  assert.equal(elements.get("creation-health").textContent,"120");
  button("tenaz").dispatch("click");assert.equal(selected(),null);assert(elements.get("title-trait-name").hidden);assert(elements.get("title-trait-description").hidden);
  assert.equal(elements.get("creation-health").textContent,"110");assert.equal(profileStorage.getItem("chaos-crawl.profile"),saved,"Selection/inspection do not save an unfinished attempt");

  let previewChecks=0;
  for(const race of races)for(const job of classes) {
    races.forEach(option=>option.checked=option===race);classes.forEach(option=>option.checked=option===job);
    run("updateCharacter()");button("tenaz").dispatch("click");
    const stats=run(`initialCharacterStats('${race.value}','${job.value}','tenaz')`);
    for(const stat of Object.keys(run("baseCharacterStats")))assert.equal(elements.get("creation-"+stat).textContent,String(Math.floor(stats[stat])));
    button("tenaz").dispatch("click");previewChecks++;
  }
  races.forEach(o=>o.checked=o.value==="human");classes.forEach(o=>o.checked=o.value==="adventurer");
  run("updateCharacter();titleProgress.completeRun(Object.freeze({total:3001}));titleView.refresh()");
  button("berserker").dispatch("click");assert.equal(elements.get("creation-strength").textContent,run("String(initialCharacterStats(characterSelection().race.value,characterSelection().characterClass.value,'berserker').strength)"));
  button("tenaz").dispatch("click");elements.get("start").dispatch("click");await run("startRunPending");
  assert.equal(run("player.titleId"),"tenaz");assert.equal(run("player.health"),120);assert(tip.hidden);
  button("quebra-ossos").dispatch("click");button("quebra-ossos").dispatch("pointerenter");
  assert.equal(selected(),"tenaz");assert(tip.hidden,"Hidden creation controls cannot change/inspect a live hero");
  run("finishRun()");const reward=run("runStats.titleReward"),rewardName=title(reward.titleId).name;
  assert.equal(elements.get("end-title-name").textContent,rewardName);assert.equal(elements.get("end-title-effect").textContent,title(reward.titleId).description);
  assert(!elements.get("end-title-reward").hidden);assert(elements.get("end-title-save").hidden);
  const afterDeath=profileStorage.getItem("chaos-crawl.profile");run("finishRun()");assert.equal(profileStorage.getItem("chaos-crawl.profile"),afterDeath);
  assert.equal(run("createTitleProgress().getProfile().selectedTitle"),"tenaz");
  createScreen();assert.equal(button(reward.titleId).getAttribute("aria-disabled"),"false");assert.equal(button("tenaz").getAttribute("aria-pressed"),"true");
  assert.equal(button(reward.titleId).disabled,false);assert.equal(button(reward.titleId).textContent,rewardName);
  button(reward.titleId).dispatch("pointerenter");assert.equal(tip.textContent,title(reward.titleId).description);
  assert.equal(buttons.length,30);assert(!buttons.some(entry=>entry.dataset.state==="unknown"),"Refreshing rewards cannot recreate removed mission reserves");
  await run("for(let count=0;count<10;count++)titleProgress.completeRun(Object.freeze({total:0}));titleView.refresh();startRun()");
  run("finishRun();stopGameClock();characterLoading.stop()");
  assert.equal(elements.get("end-title-label").textContent,"Faixa de títulos completa");assert(elements.get("end-title-name").hidden);
  run("titleView.showReward({status:'unlocked',titleId:'quebra-ossos',saved:false})");assert(!elements.get("end-title-save").hidden);
  assert(elements.get("end-title-save").textContent.includes("Não foi possível salvar"));
  run("titleView.showReward({status:'exhausted',titleId:null,saved:true})");assert(elements.get("end-title-save").hidden);assert.equal(elements.get("end-title-name").textContent,"");

  const root=path.resolve(__dirname,".."),css=fs.readFileSync(path.join(root,"titles.css"),"utf8"),html=fs.readFileSync(path.join(root,"index.html"),"utf8");
  const {rect,titleGeometry}=require("./criacao-alinhamento.cjs");
  assert(css.includes("grid-template-columns:repeat(7")&&css.includes("grid-template-rows:repeat(5"));
  const creation=fs.readFileSync(path.join(root,"creation.css"),"utf8");
  assert(creation.includes("display:flex;flex-direction:column;gap:"));
  assert.match(creation,/#character-create \.trait-title \{[^}]+justify-content:flex-start;text-align:left;/);
  assert(!css.includes("overflow-y: auto"));assert(css.includes("pointer-events: none"));
  assert(html.indexOf('id="race-trait-description"')<html.indexOf('id="title-trait-name"'));
  assert(html.indexOf('id="title-trait-description"')<html.indexOf('id="class-trait-name"'));
  assert(html.includes('src="assets/creation-localized/background-v2.webp"'));
  assert(!html.includes('class="titles-frame-side'),"The title panel no longer uses pasted frame strips");
  assert.equal(title("tenaz").description,"+1 Vigor.");assert.equal(title("resoluto").description,"+1 Vontade.");
  assert(!/regeneração|com \+5/.test(catalog.map(entry=>entry.description).join(" ")));

  // Contact-sheet layout uses CSS dimensions, real text/font and real assets.
  // This is a local render, NOT a native browser screenshot.
  raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Title Lora");
  const measure=raster.createCanvas(1,1).getContext("2d");
  function wrap(text,width){const lines=[];let line="";for(const word of text.split(/(?<=-)|\s+/)){const joined=line+(line&&!line.endsWith("-")?" ":"")+word;if(line&&measure.measureText(joined).width>width){lines.push(line);line=word;}else line=joined;}if(line)lines.push(line);return lines;}
  const layouts=[];
  let traitChecks=0;
  for(const width of [800,925,1160]) {
    const height=(width-12)*4/7+12,unit=width/100;
    const panel=rect(".creation-titles",width,height),cells=titleGeometry(width,height);
    const {w:cellWidth,h:cellHeight,y:firstRow}=cells[0],headingBottom=panel.y+panel.h*.17;
    assert.equal(cells.length,35);assert(firstRow>headingBottom+width*.002);
    const font=20*width/1659;measure.font=`600 ${font}px "Title Lora"`;
    for(const title of catalog){assert(measure.measureText(title.name).width<cellWidth-width*.009);assert(font*1.1<=cellHeight-2);}
    assert(Math.max(10,Math.min(width*.0135,16))<=cellHeight-2,"Lock icons must fit the title rows");
    const raceTop=367/948,classTop=426/948,startTop=.91;
    assert(panel.y>height*(classTop+43/948));assert(panel.y+panel.h<height*startTop);
    assert(startTop+.07<=.995);assert(panel.h>height*.351);
    assert(raceTop+43/948<classTop);
    assert(panel.x<width*.05 && panel.x+panel.w<width);
    const traitFont=18*width/1659;
    measure.font=`500 ${traitFont}px "Title Lora"`;
    for(const race of run("Object.values(raceDefinitions)"))for(const job of run("Object.values(classDefinitions)"))for(const title of catalog.filter(entry=>entry.available)) {
      const lines=[race.description,title.description,job.description].reduce((sum,text)=>sum+wrap(text,width*.33-2).length,0);
      const traitHeight=3*(traitFont*1.1*1.1+.14*unit)+lines*traitFont*1.18+2*(.56*unit+1);
      const traitCenter=height*(.1108+.2616/2);
      assert(traitCenter-traitHeight/2>height*.095,`${width}px: descriptions must clear the upper heading`);
      assert(traitCenter+traitHeight/2<height*raceTop,`${width}px: descriptions must clear the race selector`);
      traitChecks++;
    }
    // Conservative flow budget with the longest effect and a persistence warning.
    measure.font='500 11px "Title Lora"';
    const rewardWidth=480-20-40-22;
    const effectLines=Math.max(...catalog.filter(entry=>entry.available).map(entry=>wrap(entry.description,rewardWidth).length));
    const warningLines=wrap(elements.get("end-title-save").textContent || "Não foi possível salvar o perfil. Os desbloqueios estão disponíveis nesta sessão.",rewardWidth).length;
    const endHeight=46+13+33.5+23+54+110+32.8+14+16.8+4+effectLines*13.75+8+4+warningLines*13.75;
    assert(endHeight<height-28,`${width}px: completed-run reward must leave room for the actions`);
    layouts.push({width,height,panel,cellWidth,cellHeight,font,firstRow,headingBottom});
  }
  const board=raster.createCanvas(1200,500),out=board.getContext("2d");out.fillStyle="#101918";out.fillRect(0,0,1200,500);
  // Preview selection, unlocked and locked states; no hidden title text.
  const lockSvg=decodeURIComponent(css.match(/mask: url\("data:image\/svg\+xml,([^\"]+)"\)/)[1]);
  const lock=await raster.loadImage(Buffer.from(lockSvg.replace("stroke='white'","stroke='#b89a65'")));
  for(const [index,[id,state]]of [["quebra-ossos","selected"],["tenaz","unlocked"],["glacial","locked"]].entries()){
    const x=20+index*295,y=42,w=275,h=116;
    out.drawImage(loaded.get("assets/creation-title-slot.png"),12,194,2149,334,x,y,w,h);
    if(state==="selected"){out.strokeStyle="#ffd27b";out.lineWidth=2;out.strokeRect(x+4,y+4,w-8,h-8);}
    out.fillStyle="#f5e7ca";out.font='500 25px "Title Lora"';out.textAlign="center";
    if(state==="locked")out.drawImage(lock,x+w/2-18,y+40,36,36);
    else out.fillText(title(id).name,x+w/2,y+68);
    if(state==="selected"||state==="unlocked"){
      out.textAlign="left";out.fillStyle="#ead7b5";out.font='16px "Title Lora"';out.fillText(title(id).description,x,y+155,w);
    }
  }
  out.textAlign="left";out.fillStyle="#ddc79d";out.font='18px "Title Lora"';out.fillText("7 colunas × 5 linhas · 30 títulos de pontuação · 5 vagas livres",30,260);
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/criacao-faixa-continua-20261212"],{cwd:root,encoding:"utf8"}).trim();fs.mkdirSync(evidence,{recursive:true});
  fs.writeFileSync(path.join(evidence,"estados.png"),board.toBuffer("image/png"));fs.writeFileSync(path.join(evidence,"layout.json"),JSON.stringify(layouts,null,2));
  console.log(JSON.stringify({result:"passed",buttons:30,previewChecks,traitChecks,pcLayouts:layouts.map(value=>value.width),evidence,
    cases:"7x5 grid with five vacancies, 30 score titles without mission reserves, reserved heading, left-aligned title, hidden locked names/effects/accessibility, disabled selection, unlocked effect-only hover/focus, unlock transition, edges/closing, unique/deselect selection, all origin previews, actual hero, completed reward/profile, exhaustion/failure message and PC font/space checks",
    limitation:"DOM/events, font metrics and local Canvas; native browser layout remains unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
