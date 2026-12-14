"use strict";
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process"),assert=require("node:assert/strict"),crypto=require("node:crypto");
const {setup}=require("./harness.cjs");
const root=path.resolve(__dirname,".."),folder=path.join(root,"docs/instrucoes"),sha=b=>crypto.createHash("sha256").update(b).digest("hex");
async function main(){
  const {run,elements,document,inventory,profileStorage,raster,loaded}=await setup(),get=id=>elements.get(id),click=id=>get(id).dispatch("click");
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
  run("Math.random=guideRandom");click("play");assert(!get("character-create").hidden);click("start");assert(!get("game").hidden&&get("instructions").hidden);
  assert.equal(run("instructionsView.open()"),false,"Cannot open this menu-only guide over an active run");

  const html=fs.readFileSync(path.join(root,"index.html"),"utf8"),css=fs.readFileSync(path.join(root,"instructions.css"),"utf8");
  assert(!html.includes('<dialog id="instructions"'));assert(html.includes('<section id="instructions"'));
  assert(!/showModal/.test(fs.readFileSync(path.join(root,"instructions.js"),"utf8")));assert(css.includes("overflow:hidden"));
  assert(!/overflow(?:-y)?:\s*(auto|scroll)/.test(css));
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size);
  for(const m of css.matchAll(/url\("([^"]+)"\)/g))assert(fs.existsSync(path.join(root,m[1])));
  const art=JSON.parse(fs.readFileSync(path.join(folder,"arte.json")));assert.equal(sha(fs.readFileSync(path.join(root,art.runtime))),art.runtimeSha256);

  // Compose the real content and artwork using dimensions/fonts from live CSS.
  // This checks wrapping/clearance, not native browser CSS layout or playback.
  raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Guide Lora");
  const c=raster.createCanvas(1672,941),ctx=c.getContext("2d"),background=loaded.get("assets/instructions/background.webp"),divider=loaded.get("assets/catalog/skills/divider.png"),plaque=loaded.get("assets/creation-selector-plaque.png");
  const rule=selector=>{const at=css.indexOf("\n"+selector+" {");assert(at>=0,selector);return css.slice(at,css.indexOf("}",at));};
  const size=selector=>Number(rule(selector).match(/font-size:calc\(([\d.]+) \* var\(--iu\)\)/)[1]);
  const metrics=[];fs.mkdirSync(path.join(folder,"composicoes"),{recursive:true});
  function wrap(value,w,font,weight=400){ctx.font=`${weight} ${font}px "Guide Lora"`;const lines=[];for(const paragraph of String(value).split("\n")){let line="";for(const word of paragraph.split(" ")){const next=line?line+" "+word:word;if(line&&ctx.measureText(next).width>w){lines.push(line);line=word;}else line=next;}lines.push(line);}return lines;}
  function paragraph(value,x,y,w,font,lh,color="#f1e4cb",weight=400,paint=true){const lines=wrap(value,w,font,weight);if(paint){ctx.fillStyle=color;ctx.textAlign="left";ctx.textBaseline="top";ctx.font=`${weight} ${font}px "Guide Lora"`;lines.forEach((line,i)=>ctx.fillText(line,x,y+i*font*lh));}return lines.length*font*lh;}
  function blockHeight(b,w,paint,x,y){let h=paragraph(b.title,x,y,w,size(".instructions-block h4"),1.2,"#e8be73",600,paint)+9;
    if(b.text)h+=paragraph(b.text,x,y+h,w,size(".instructions-block p"),1.32,undefined,400,paint);
    if(b.rows)b.rows.forEach(([dt,dd],i)=>{const dh=paragraph(dt,x,y+h,128,size(".instructions-block dt"),1.2,"#e8cc97",600,paint),vh=paragraph(dd,x+140,y+h,w-140,size(".instructions-block dd"),1.25,undefined,400,paint);h+=Math.max(dh,vh)+(i<b.rows.length-1?10:0);});return h;
  }
  for(const {topic,page} of pages){
    ctx.drawImage(background,0,0,1672,941);ctx.drawImage(plaque,1672*.052,941*.055,1672*.22,941*.074);
    const titleFont=size("#instructions #help-title");ctx.font=`600 ${titleFont}px "Guide Lora"`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle="#ffe4ac";ctx.fillText("Como jogar",1672*(.322+.25),941*(.03+.068));
    ctx.font=`600 26px "Guide Lora"`;ctx.fillText("Voltar ao menu",1672*(.052+.11),941*(.055+.037));
    topics.forEach((t,i)=>{const x=1672*.068,y=941*.257+i*70,w=1672*.216;if(t.id===topic.id){ctx.fillStyle="#b38c3928";ctx.fillRect(x,y,w,58);ctx.fillStyle="#efbf64";ctx.fillRect(x,y+10,3,38);}ctx.strokeStyle="#a3834c55";ctx.beginPath();ctx.moveTo(x,y+58);ctx.lineTo(x+w,y+58);ctx.stroke();paragraph(String(i+1).padStart(2,"0"),x+15,y+19,28,17,1.2,"#a58d5f");paragraph(t.label,x+51,y+15,w-65,23,1.2,t.id===topic.id?"#ffe3a2":"#d7c6a5",500);});
    paragraph(run("instructionLabels.reference"),1672*.077,941*.804,1672*.194,18,1.4,"#bbaa8c");
    const x=1672*.326,w=1672*.584,top=941*.254,bottom=top+941*.589,gap=16;let y=top;
    y+=paragraph(`${String(topics.indexOf(topic)+1).padStart(2,"0")} / 07 · ${topic.label}`,x,y,w,size("#instructions-kicker"),1.2,"#bfa46e");y+=7;
    y+=paragraph(page.title,x,y,w,size("#instructions-heading"),1.2,"#ffe3a2",600);y+=10;const divHeight=Math.min(13,w*divider.height/divider.width);ctx.drawImage(divider,x,y,w,divHeight);y+=divHeight+gap;
    y+=paragraph(page.lead,x,y,w,size("#instructions-lead"),1.3);y+=gap;
    if(page.flow){const fw=(w-24)/3,heights=page.flow.map(s=>26.4+5+paragraph(s.text,0,0,fw-28,20,1.25,undefined,400,false)+20),fh=Math.max(...heights);
      page.flow.forEach((s,i)=>{const fx=x+i*(fw+12);ctx.fillStyle="#d5b66d0e";ctx.fillRect(fx,y,fw,fh);ctx.fillStyle="#c9974c";ctx.fillRect(fx,y,2,fh);paragraph(s.label,fx+14,y+10,fw-28,22,1.2,"#efc77c",600);paragraph(s.text,fx+14,y+41.4,fw-28,20,1.25,"#dacdb2");});y+=fh+gap;
    }
    const bw=(w-32)/2,blocksHeight=Math.max(...page.blocks.map(b=>blockHeight(b,bw,false,0,0)));page.blocks.forEach((b,i)=>blockHeight(b,bw,true,x+i*(bw+32),y));y+=blocksHeight+gap;
    const noteHeight=paragraph(page.note,0,0,w,size("#instructions-note"),1.3,undefined,400,false)+14;
    const clearance=bottom-noteHeight-y;metrics.push({topic:topic.id,page:page.id,needed:y-top+noteHeight,available:bottom-top,clearance});
    const ny=Math.max(y,bottom-noteHeight);ctx.strokeStyle="#ac8c4b77";ctx.beginPath();ctx.moveTo(x,ny);ctx.lineTo(x+w,ny);ctx.stroke();paragraph(page.note,x,ny+14,w,21,1.3,"#e5c998");
    paragraph(run("instructionLabels.keyboard"),1672*.068,941*.941,1672*.31,15,1.2,"#ad9a75");
    paragraph("Anterior",1672*.45,941*.924,200,23,1.2,"#f1d18f");paragraph(`Página ${topic.pages.indexOf(page)+1} de ${topic.pages.length}`,1672*.61,941*.928,180,19,1.2,"#d1b887");paragraph("Próxima",1672*.765,941*.924,200,23,1.2,"#f1d18f");
    const arrow=(x,y,dir)=>{ctx.fillStyle="#f1d18f";ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-dir*8,y-6);ctx.lineTo(x-dir*8,y+6);ctx.closePath();ctx.fill();};arrow(1672*.439,941*.937,-1);arrow(1672*.829,941*.937,1);
    fs.writeFileSync(path.join(folder,"composicoes",page.id+".png"),c.toBuffer("image/png"));
  }
  fs.writeFileSync(path.join(folder,"layout.json"),JSON.stringify(metrics,null,2)+"\n");
  assert(metrics.every(m=>m.clearance>=0),"Content must fit without scroll: "+JSON.stringify(metrics.filter(m=>m.clearance<0)));
  const result={result:"passed",topics:7,pages:seen.size,readOnly:true,profileUnchanged:true,keyboardAndFocus:true,menuCatalogCreateRun:true,minVerticalClearance:Math.min(...metrics.map(m=>m.clearance)),limitation:"Canvas content wrapping and simulated DOM; no native browser screenshot/playtest"};
  fs.writeFileSync(path.join(folder,"validacao.json"),JSON.stringify(result,null,2)+"\n");console.log(JSON.stringify(result,null,2));
}
main().catch(e=>{console.error(e.stack);process.exitCode=1;});
