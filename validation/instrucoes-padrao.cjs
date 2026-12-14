"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),cp=require("node:child_process"),crypto=require("node:crypto"),Module=require("node:module");
const root=path.resolve(__dirname,".."),out=path.join(root,"docs/instrucoes/padrao-20261211");
const read=n=>fs.readFileSync(path.join(root,n),"utf8"),sha=n=>crypto.createHash("sha256").update(fs.readFileSync(n)).digest("hex");
// Exercise real menu handlers without decoding unrelated animation atlases.
const file=path.join(__dirname,"harness.cjs"),m=new Module(file,module);m.filename=file;m.paths=Module._nodeModulePaths(__dirname);
m._compile(read("validation/harness.cjs").replace('for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {','for (const file of []) {').replace('elements.get("start").dispatch("click");','run("gameplayArt.prepareScene=async()=>{};characterLoading.prepare=async()=>{};drawRoom=()=>{}");elements.get("start").dispatch("click");'),file);
async function main(){
 const h=await m.exports.setup(),{run,elements,document,inventory,profileStorage,raster}=h,get=id=>elements.get(id),click=id=>get(id).dispatch("click");
 try {
  inventory.close();run("showMenu();drawRoom=()=>{};drawMinimap=()=>{}");
  const snapshot=()=>run("JSON.stringify({player,floor,runStats,runSeed,itemCatalog,abilityCatalog,profile:titleProgress.getProfile()})");
  // View must be observational: no RNG or writes while navigating its pages.
  const before=snapshot(),profileBefore=profileStorage.getItem("chaos-crawl.profile");
  run("globalThis.guideRandom=Math.random;Math.random=()=>{throw Error('Instructions must not roll anything')}");
  click("help");assert(!get("instructions").hidden&&get("menu").hidden&&!get("game").open);
  const topics=run("instructionTopics"),buttons=get("instructions-topics").children;
  assert.equal(buttons.length,7);assert.equal(document.activeElement,buttons[0]);
  const text=node=>[node.textContent,...node.children.map(text)].join(" ");
  const seen=new Set(),pages=[];
  for(let ti=0;ti<topics.length;ti++){
    buttons[ti].dispatch("click");assert.equal(get("instructions").dataset.topic,topics[ti].id);
    assert.equal(run("instructionsView.state().page"),0);assert(get("instructions-previous").disabled);
    for(let pi=0;pi<topics[ti].pages.length;pi++){
      const p=topics[ti].pages[pi];seen.add(p.id);assert.equal(get("instructions-heading").textContent,p.title);assert.equal(get("instructions-lead").textContent,p.lead);
      assert.equal(buttons[ti].getAttribute("aria-current"),"page");assert.equal(get("instructions-flow").children.length,p.flow?.length||0);
      assert.equal(get("instructions-blocks").children.length,p.blocks.length);assert.equal(get("instructions-page").textContent,`Página ${pi+1} de ${topics[ti].pages.length}`);
      pages.push({topic:topics[ti],page:p});click("instructions-next");
    }
    assert(get("instructions-next").disabled);assert.equal(run("instructionsView.state().page"),topics[ti].pages.length-1);
  }
  assert.equal(seen.size,17);assert.equal(snapshot(),before);assert.equal(profileStorage.getItem("chaos-crawl.profile"),profileBefore);
  document.dispatch("keydown",{code:"Escape"});assert(get("instructions").hidden&&!get("menu").hidden);assert.equal(document.activeElement,get("help"));
  click("help");assert.equal(run("instructionsView.state().topic"),0);assert.equal(run("instructionsView.state().page"),0);
  document.dispatch("keydown",{code:"ArrowDown",target:buttons[0]});assert.equal(run("instructionsView.state().topic"),0);buttons[1].dispatch("click");assert.equal(run("instructionsView.state().topic"),1);
  document.dispatch("keydown",{code:"ArrowRight"});assert.equal(run("instructionsView.state().page"),0);click("instructions-next");assert.equal(run("instructionsView.state().page"),1);
  document.dispatch("keydown",{code:"ArrowLeft"});assert.equal(run("instructionsView.state().page"),1);click("instructions-previous");assert.equal(run("instructionsView.state().page"),0);
  click("instructions-back");assert(get("instructions").hidden&&!get("menu").hidden);
  click("open-game-catalog");assert(!get("game-catalog").hidden);click("help");assert(get("instructions").hidden);click("catalog-back");
  // Use source data rather than a second fixed set of percentages in the view.
  assert.equal(run("instructionTopics.find(t=>t.id==='loot').pages[0].lead.includes(Math.round(enemyDropChance*100)+'%')"),true);
  assert.equal(run("instructionTopics.find(t=>t.id==='loot').pages[1].blocks[1].text.includes(Math.round(itemAbilityChance*100)+'%')"),true);
  assert.equal(run("instructionTopics.find(t=>t.id==='progression').pages[0].lead.includes(experiencePerLevel.toLocaleString('pt-BR'))"),true);
  assert(text(get("instructions-blocks")));
  run("Math.random=guideRandom");click("play");assert(!get("character-create").hidden);click("start");await run("startRunPending");assert(!get("game").hidden&&get("instructions").hidden);
  assert.equal(run("instructionsView.open()"),false,"Cannot open this menu-only guide over an active run");


 const git=cp.execFileSync("git",["rev-parse","--absolute-git-dir"],{encoding:"utf8"}).trim(),b=path.join(git,"codex-backups/instrucoes-padrao-20261211"),base=JSON.parse(fs.readFileSync(path.join(b,"base.json")));
 for(const [name,hash]of Object.entries(base.protected))assert.equal(sha(path.join(root,name)),hash,name);
 const css=read("instructions.css"),menu=read("menu-buttons.css"),rank=read("ranking.css"),height="height:calc((100cqw - 12px) * 4 / 7 + 12px);";
 assert(css.includes(height)&&rank.includes(height));assert(read("style.css").includes("height: calc((100cqw - 12px) * 4 / 7 + 12px)"));
 const previousCSS=fs.readFileSync(path.join(b,"instructions.css"),"utf8");
 const unaffected=s=>s.slice(s.indexOf("#instructions-topics {"),s.indexOf(".instructions-pagination {"));assert.equal(unaffected(css),unaffected(previousCSS),"Content, topics and their geometry intact");
 const shape=/\.menu-cover #help \{ --menu-button-shape:([^;]+);/.exec(menu)[1];assert(css.includes("clip-path:"+shape));
 assert(!css.includes('assets/creation-selector-plaque.png'));assert(!css.includes('assets/catalog/plaque.png'));assert(css.includes('background:transparent;color:#e2c894'));
 assert(css.includes('hover:not(:disabled)::after'));assert(css.includes('focus-visible::after'));assert(css.includes('outline:none;text-decoration:underline'));assert(css.includes('opacity:.4;cursor:default'));
 const art=await raster.loadImage(path.join(root,"assets/menu/help-blank.png"));assert.equal(art.width,454);assert.equal(art.height,84);
 raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"GuideControl");const board=raster.createCanvas(1100,320),g=board.getContext("2d");g.fillStyle="#0c1d1c";g.fillRect(0,0,1100,320);g.textBaseline="middle";
 const controls=[{text:"Voltar ao menu",width:310,height:57.3568281938,font:25,arrow:0},{text:"Anterior",width:230,height:42.5550660793,font:23,arrow:-1},{text:"Próxima",width:230,height:42.5550660793,font:23,arrow:1}];
 for(const [i,c]of controls.entries()){
  assert(Math.abs(c.width/c.height-454/84)<1e-8);g.font=`600 ${c.font}px GuideControl`;assert(g.measureText(c.text).width+(c.arrow?20:0)<c.width-(c.arrow?40:64));
  for(const [j,filter]of ["none","brightness(1.15)","brightness(1.3)"].entries()){
   const x=30+j*360,y=34+i*95;g.save();g.filter=filter;g.drawImage(art,x,y,c.width,c.height);g.restore();g.fillStyle="#efdab3";g.textAlign="center";g.fillText(c.text,x+c.width/2,y+c.height/2);
  }
 }
 fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,"controls-canvas.png"),board.toBuffer("image/png"));
 const dimensions=[375,560,700,984,1160].map(width=>{const unit=width/1672,height=(width-12)*4/7+12,inner=height-2;const cell=(.43*(width-2)-24*unit)/3;assert(230*unit<=cell);assert(.916*inner+42.5550660793*unit<inner);return{width,height,menuHeight:height,backWidth:310*unit,backHeight:57.3568281938*unit,pageButtonWidth:230*unit,pageButtonHeight:42.5550660793*unit,moreContentHeight:inner*.589-(width*941/1672-2)*.589};});
 const result={passed:true,pages:seen.size,topics:topics.length,contentAndHandlersPreserved:true,readOnly:true,keyboardFocusAndReturn:true,proportionalPlaques:true,sharedArtworkAndClip:true,dimensions,protectedHashes:Object.keys(base.protected).length,nativeBrowser:false,limitation:"DOM and Canvas approximations; native CSS rendering pending known internal browser local-file block"};
 fs.writeFileSync(path.join(out,"validation.json"),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
 }finally{run("stopGameClock();characterLoading.stop()");}
}
main().catch(e=>{console.error(e);process.exitCode=1});
