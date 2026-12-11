"use strict";

// Read-only menu view. It consumes rule values but never rolls loot, modifies
// the profile, starts a run or writes game state.
function createInstructionsView(api) {
  const doc=api.document,el=id=>doc.getElementById(id),screen=el("instructions"),menuScreen=el("menu"),opener=el("help");
  let topics=api.topics,labels=api.labels;const state={topic:0,page:0},buttons=[];
  const make=(tag,text,className)=>{const node=doc.createElement(tag);if(text!==undefined)node.textContent=text;if(className)node.className=className;return node;};
  function render() {
    const locale=typeof gameLanguage!=="undefined"?gameLanguage.get():"pt-BR";
    if(api.translate){const content=api.translate(locale);topics=content.topics;labels=content.labels;}
    screen.setAttribute("lang",locale);
  el("help-title").textContent=labels.title;el("instructions-back").textContent=labels.back;
  el("instructions-previous").textContent=labels.previous;el("instructions-next").textContent=labels.next;
  el("instructions-reference").textContent=labels.reference;el("instructions-keyboard").textContent=labels.keyboard;
  el("instructions-topics").setAttribute("aria-label",labels.topics);el("instructions-flow").setAttribute("aria-label",labels.flow);
    buttons.forEach((button,index)=>{button.children[1].textContent=topics[index].label;});
    const topic=topics[state.topic],page=topic.pages[state.page];
    screen.dataset.topic=topic.id;screen.dataset.page=page.id;
    buttons.forEach((b,i)=>{if(i===state.topic)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});
    el("instructions-kicker").textContent=`${String(state.topic+1).padStart(2,"0")} / ${String(topics.length).padStart(2,"0")} · ${topic.label}`;
    el("instructions-heading").textContent=page.title;el("instructions-lead").textContent=page.lead;
    const flow=el("instructions-flow");flow.hidden=!page.flow?.length;
    flow.replaceChildren(...(page.flow||[]).map(s=>{const li=make("li");li.append(make("strong",s.label),make("span",s.text));return li;}));
    el("instructions-blocks").replaceChildren(...page.blocks.map(b=>{
      const section=make("section",undefined,"instructions-block");section.append(make("h4",b.title));
      if(b.text)section.append(make("p",b.text));
      if(b.rows){const dl=make("dl");dl.append(...b.rows.map(([term,description])=>{const row=make("div");row.append(make("dt",term),make("dd",description));return row;}));section.append(dl);}
      return section;
    }));
    el("instructions-note").textContent=page.note||"";el("instructions-note").hidden=!page.note;
    const pageLabel=locale==="zh-CN"?`第 ${state.page+1} / ${topic.pages.length} 页`:`${labels.page} ${state.page+1} ${labels.of} ${topic.pages.length}`;
    el("instructions-page").replaceChildren(make("span",String(state.page+1),"catalog-page-number"),make("span"," / ","catalog-page-divider"),make("span",String(topic.pages.length),"catalog-page-number"));
    el("instructions-page").setAttribute("aria-label",pageLabel);
    el("instructions-previous").setAttribute("aria-label",labels.previous);el("instructions-next").setAttribute("aria-label",labels.next);
    el("instructions-previous").disabled=state.page===0;el("instructions-next").disabled=state.page===topic.pages.length-1;
  }
  function selectTopic(index){if(index<0||index>=topics.length)return;state.topic=index;state.page=0;render();}
  function turn(direction){const index=state.page+direction;if(index<0||index>=topics[state.topic].pages.length)return;state.page=index;render();}
  function open(){if(menuScreen.hidden)return false;state.topic=0;state.page=0;render();menuScreen.hidden=true;screen.hidden=false;buttons[0].focus();return true;}
  function close(){if(screen.hidden)return;screen.hidden=true;menuScreen.hidden=false;opener.focus();}
  el("instructions-topics").replaceChildren(...topics.map((topic,index)=>{
    const button=make("button",undefined,"instructions-topic");button.type="button";button.setAttribute("aria-controls","instructions-content");
    button.append(make("span",String(index+1).padStart(2,"0")),make("strong",topic.label));
    button.addEventListener("click",()=>selectTopic(index));buttons.push(button);return button;
  }));
  el("instructions-back").addEventListener("click",close);
  el("instructions-previous").addEventListener("click",()=>turn(-1));el("instructions-next").addEventListener("click",()=>turn(1));
  doc.addEventListener("keydown",event=>{
    if(screen.hidden||event.altKey||event.ctrlKey||event.metaKey)return;
    if(event.code==="Escape"){event.preventDefault();close();}
    if(event.code==="ArrowLeft"||event.code==="ArrowRight"){event.preventDefault();turn(event.code==="ArrowRight"?1:-1);}
    const current=buttons.indexOf(event.target);
    if(current>=0&&(event.code==="ArrowDown"||event.code==="ArrowUp")){
      event.preventDefault();const next=Math.max(0,Math.min(topics.length-1,current+(event.code==="ArrowDown"?1:-1)));selectTopic(next);buttons[next].focus();
    }
  });
  render();return{open,close,refresh:render,state:()=>({...state}),get topics(){return topics;}};
}

const instructionRules={levelXp:experiencePerLevel,xpMin:experienceRules.baseMin,xpMax:experienceRules.baseMax,
  dropChance:enemyDropChance,abilityChance:itemAbilityChance,itemRange:itemLevelRange,rarities:itemRarityRules,
  rarityWeight:itemRarityRules.reduce((sum,r)=>sum+r.weight,0),sales:[...itemSaleValues],rarityNames:Object.fromEntries(itemRarityRules.map(r=>[r.id,r.name])),
  floorPoints:runScoreRules.perFloor,enemyPoints:runScoreRules.enemyPerDepth,pearlPoints:runScoreRules.perPearl,titleBands:titleScoreBands};
const instructionTopics=createInstructionContent(instructionRules);
const instructionsView=createInstructionsView({document,topics:instructionTopics,labels:instructionLabels,translate:locale=>localizeInstructions(instructionTopics,instructionRules,locale)});
gameLanguage.subscribe(()=>instructionsView.refresh());
