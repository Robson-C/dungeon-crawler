"use strict";

function createRankingView(ranking){
  const el=id=>document.getElementById(id),page=el("personal-ranking"),opener=el("open-ranking");
  const list=el("ranking-list"),detail=el("ranking-detail"),notice=el("ranking-notice"),scroller=el("ranking-list-panel");
  const tr=createRankingTranslation(),t=tr.text;
  const tooltips=createRankingTooltips(tr);
  let mode="score",direction="desc",selection=null,lastResultId=null;
  let rows=[],windowStart=-1,windowEnd=-1;
  const make=(tag,text,cls)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node;};
  const number=value=>new Intl.NumberFormat(tr.locale(),{maximumFractionDigits:0}).format(Math.floor(value));
  const named=(group,entry)=>tr.name(group,entry.id,entry.name);
  const origin=record=>`${named("race",record.race)} · ${named("class",record.characterClass)}`;
  const title=record=>record.title?named("title",record.title):t("noTitle");
  const pair=(list,label,value)=>{const row=make("div",undefined,"ranking-stat-row");row.append(make("dt",label),make("dd",number(value)));list.append(row);};
  function portrait(record,cls="ranking-portrait"){
    return createRankingPortrait(record,cls==="ranking-row-portrait"?"row":"bust");
  }

  function storageMessage(){
    const status=ranking.storageStatus();
    return status==="loading"?t("loadingRecords"):status==="saving"?t("savingRecords"):
      status==="unavailable"||status==="write-failed"?t("saveError"):"";
  }
  function applyLabels(){
    page.setAttribute("lang",tr.locale());
    for(const [id,key] of [["ranking-title","title"],["ranking-back","back"],["ranking-hero-label","hero"],["ranking-order-score","score"],["ranking-order-depth","scoreFloor"],["ranking-order-history","date"]])el(id).textContent=t(key);
    el("ranking-heading").textContent=t("listLabel");detail.setAttribute("aria-label",t("detailLabel"));
  }
  function icon(src){
    const tile=make("span",undefined,src?"ranking-icon":"ranking-icon ranking-icon-empty");tile.setAttribute("aria-hidden","true");
    if(src){const img=make("img");img.src=src;img.alt="";img.draggable=false;tile.append(img);}return tile;
  }
  function showDetail(record){
    detail.replaceChildren();
    if(!record){detail.append(make("p",t("select"),"ranking-detail-empty"));return;}
    const identity=make("section",undefined,"ranking-overview-identity"),labels=make("div",undefined,"ranking-identity");
    labels.append(make("h3",origin(record)),make("p",title(record),"ranking-muted"),make("p",t("level",{n:number(record.level)}),"ranking-level"));
    identity.append(portrait(record),labels);
    const attributes=make("section",undefined,"ranking-overview-attributes");attributes.append(make("h4",t("attributes")));
    const stats=make("dl",undefined,"ranking-overview-stats");
    for(const key of ["maxHealth","maxEnergy","armor","strength","stamina","willpower","power"])pair(stats,key==="maxHealth"?t("health"):key==="maxEnergy"?t("energy"):tr.name("stat",key,rankingStatLabels[key]),record.stats[key]);
    attributes.append(stats,make("h4",t("resists")));
    const resist=make("dl",undefined,"ranking-overview-stats ranking-overview-resists");
    for(const key of ["fireResistance","iceResistance","poisonResistance","lightningResistance"])pair(resist,tr.name("stat",key,rankingStatLabels[key]),record.stats[key]);attributes.append(resist);
    const loadout=make("section",undefined,"ranking-overview-loadout"),loadoutHeader=make("div",undefined,"ranking-loadout-header");loadoutHeader.append(make("h4",t("loadout")));loadout.append(loadoutHeader);
    const equipment=make("div",undefined,"ranking-overview-equipment");
    if(!record.equipment.length)equipment.append(make("p",t("noEquipment"),"ranking-muted"));
    for(const item of record.equipment){
      const button=make("button",undefined,"ranking-equipment-tile");button.type="button";
      const name=tr.itemName(item),description=[tr.name("slot",item.slot,rankingSlotLabels[item.slot]),name,t("level",{n:number(item.level)}),tr.name("rarity",item.rarity,item.rarity),...item.details.map(tr.detail)].join(" · ");
      tooltips.equipment(button,item);button.setAttribute("aria-label",description);button.append(icon(tr.itemIcon(item)),make("span",name,"ranking-tile-name"));equipment.append(button);
    }
    loadout.append(equipment);
    const skills=make("div",undefined,"ranking-overview-skills");skills.setAttribute("aria-label",t("skills"));
    for(const [index,skill] of record.skills.entries()){
      const tile=make("button",undefined,"ranking-skill-tile");tile.type="button";const name=skill?named("skill",skill):t("emptySlot");
      if(skill)tooltips.skill(tile,skill,record,index);tile.setAttribute("aria-label",`${index+1}. ${name}`);tile.append(icon(skill?tr.skillIcon(skill.id):null),make("span",name,"ranking-tile-name"));skills.append(tile);
    }
    loadout.append(skills);
    detail.append(identity,attributes,loadout);
  }
  // Fixed-height rows let large histories scroll through their full extent
  // while only a small visible window owns DOM nodes and portrait images.
  function rowHeight(){return 60*(page.clientWidth||page.getBoundingClientRect().width||1672)/1672;}
  function select(record){
    tooltips.hide();selection=record.id;
    for(const row of list.children){
      if(!row.dataset.recordId)continue;
      const selected=row.dataset.recordId===selection;row.dataset.selected=String(selected);
      row.children[1].children[0].setAttribute("aria-pressed",String(selected));
    }
    showDetail(record);
  }
  function renderRows(force=false){
    const height=rowHeight(),virtual=rows.length>100;
    const start=virtual?Math.max(0,Math.min(rows.length-1,Math.floor(Math.max(0,(scroller.scrollTop||0)-46*height/60)/height)-6)):0;
    const end=virtual?Math.min(rows.length,start+Math.max(24,Math.ceil((scroller.clientHeight||360)/height)+12)):rows.length;
    if(!force&&start===windowStart&&end===windowEnd)return;
    windowStart=start;windowEnd=end;list.replaceChildren();
    const spacer=count=>{
      if(!count)return;
      const row=make("tr",undefined,"ranking-scroll-spacer"),cell=make("td");
      row.setAttribute("aria-hidden","true");cell.setAttribute("colspan","5");cell.style.height=`${count*height}px`;row.append(cell);list.append(row);
    };
    spacer(start);
    for(let index=start;index<end;index++){
      const record=rows[index],row=make("tr");row.dataset.recordId=record.id;row.dataset.selected=String(record.id===selection);
      row.setAttribute("aria-rowindex",String(index+2));
      const place=make("td",number(index+1),"ranking-place"),hero=make("td"),button=make("button",undefined,"ranking-row-select");
      button.type="button";button.setAttribute("aria-pressed",String(record.id===selection));
      button.append(portrait(record,"ranking-row-portrait"),make("span",origin(record)));hero.append(button);
      row.addEventListener("click",()=>select(record));button.addEventListener("click",event=>{event.stopPropagation?.();select(record);});
      // Keyboard traversal must reach rows outside the current DOM window too.
      button.addEventListener("keydown",event=>{
        const next=event.key==="ArrowDown"?index+1:event.key==="ArrowUp"?index-1:event.key==="Home"?0:event.key==="End"?rows.length-1:null;
        if(next===null||next<0||next>=rows.length)return;
        event.preventDefault();scroller.scrollTop=next*rowHeight();renderRows(true);select(rows[next]);
        Array.from(list.children).find(node=>node.dataset.recordId===rows[next].id)?.children[1].children[0].focus();
      });
      row.append(place,hero,make("td",number(record.score.maxDepth),"ranking-depth"),make("td",number(record.score.total),"ranking-points"),make("td",tr.date(record.endedAt),"ranking-date"));list.append(row);
    }
    spacer(rows.length-end);
    if(!rows.length){const row=make("tr"),cell=make("td",ranking.storageStatus()==="loading"?t("loadingRecords"):t("empty"),"ranking-empty");cell.setAttribute("colspan","5");row.append(cell);list.append(row);}
  }
  function render(){
    tooltips.hide();
    applyLabels();const summary=ranking.summary();
    rows=ranking.list(mode,{limit:personalRankingRules.maxRecords,direction});
    el("ranking-table").setAttribute("aria-rowcount",String(rows.length+1));
    el("ranking-summary").textContent=summary.score===null?t("summaryEmpty"):t(summary.count===1?"tableSummaryOne":"tableSummary",{points:number(summary.score),depth:number(summary.depth),count:number(summary.count)});
    for(const name of ["score","depth","history"])el("ranking-sort-"+name).setAttribute("aria-sort",mode===name?(direction==="desc"?"descending":"ascending"):"none");
    if(!selection||!rows.some(row=>row.id===selection))selection=rows[0]?.id||null;
    renderRows(true);
    showDetail(rows.find(row=>row.id===selection)||null);
    notice.textContent=storageMessage();notice.hidden=!notice.textContent;
  }
  function preserveRender(){
    const scroll=scroller.scrollTop;render();scroller.scrollTop=scroll;renderRows(true);
  }
  if(typeof gameLanguage!=="undefined")gameLanguage.subscribe(()=>{if(!page.hidden)preserveRender();});
  ranking.subscribe(()=>{if(!page.hidden)preserveRender();if(lastResultId){const result=ranking.result(lastResultId);if(result)showResult(result,lastResultId);}});
  function close(){tooltips.hide();if(page.hidden)return;page.hidden=true;el("menu").hidden=false;opener.focus();}
  opener.addEventListener("click",()=>{if(el("menu").hidden)return;el("menu").hidden=true;page.hidden=false;render();el("ranking-order-"+mode).focus();});
  el("ranking-back").addEventListener("click",close);
  window.addEventListener("keydown",event=>{if(event.code==="Escape"&&!page.hidden){event.preventDefault();close();}});
  for(const name of ["score","depth","history"])el("ranking-order-"+name).addEventListener("click",()=>{direction=mode===name&&direction==="desc"?"asc":"desc";mode=name;selection=null;scroller.scrollTop=0;render();});
  scroller.addEventListener("scroll",()=>{tooltips.hide();renderRows();});
  window.addEventListener("resize",()=>{if(!page.hidden){tooltips.hide();renderRows(true);}});
  function showResult(result,id){
    lastResultId=id||null;
    const target=el("end-records");target.replaceChildren();target.hidden=false;
    if(result.excluded){target.append(make("p","Partida de testes: resultado fora do ranking pessoal."));return;}
    const lines=[];
    if(result.newScore)lines.push("Novo recorde de pontuação!");if(result.newDepth)lines.push("Novo recorde de profundidade!");
    if(result.newCombinationScore)lines.push("Novo recorde de pontuação desta combinação!");if(result.newCombinationDepth)lines.push("Novo recorde de profundidade desta combinação!");
    for(const line of lines)target.append(make("p",line,"ranking-record"));
    if(result.pending)target.append(make("p",t("savingRecords"),"ranking-save-pending"));
    else if(!result.saved)target.append(make("p","Ranking apenas nesta sessão: não foi possível salvar no navegador.","ranking-save-warning"));
    if(!lines.length&&result.saved)target.hidden=true;
  }
  return {render,showResult};
}
