"use strict";

// Design-unit measurements: translation never moves the approved catalog regions.
// Shared with the local Canvas check; CSS keeps the text editable and selectable
// by assistive technology. Long words may wrap, matching overflow-wrap:anywhere.
function catalogWrappedLines(text,width,measure){
  const lines=[];
  for(const paragraph of String(text).split('\n')){
    let line='';
    for(const token of paragraph.match(/[\u2e80-\u9fff]|[^\s\u2e80-\u9fff]+\s*|\s+/gu)||['']){
      if(measure((line+token).trimEnd())<=width){line+=token;continue;}
      if(line.trim())lines.push(line.trim());line='';
      if(measure(token.trimEnd())<=width){line=token.trimStart();continue;}
      for(const character of token.trim()){
        if(line&&measure(line+character)>width){lines.push(line);line='';}
        line+=character;
      }
    }
    lines.push(line.trim());
  }
  return lines;
}

function createCatalogTypography(doc){
  const ctx=doc.createElement('canvas').getContext('2d');
  const family='"Lora", "Catalog Noto Serif SC", Georgia, serif';
  function measure(text,size,weight=600){ctx.font=`${weight} ${size}px ${family}`;return ctx.measureText(text).width;}
  function fit(node,width,height,normal,min=normal,weight=600,lineHeight=1.16){
    if(!node)return;
    let size=normal,lines;
    for(;size>=min;size--){
      lines=catalogWrappedLines(node.textContent,width,text=>measure(text,size,weight));
      if(lines.length*size*lineHeight<=height)break;
    }
    node.style.fontSize=`calc(${Math.max(min,size)} * var(--cu))`;
  }
  function fitFilters(id,referenceWidth,gap,padding,normal){
    const buttons=Array.from(doc.getElementById(id).children);
    const weights=buttons.map((_,i)=>id==='catalog-item-filters'&&i===3?1.26:1);
    // flex:1 has a zero content basis; padding is deducted BEFORE free space
    // is divided by the grow factors. This fallback also covers hidden panels.
    const free=referenceWidth-gap*(buttons.length-1)-2*padding*buttons.length;
    const total=weights.reduce((a,b)=>a+b,0);
    const win=doc.defaultView,scale=doc.getElementById('game-catalog').getBoundingClientRect().width/1672;
    buttons.forEach((button,i)=>{
      let width=free*weights[i]/total;
      if(win?.getComputedStyle&&scale>0){
        const rect=button.getBoundingClientRect(),style=win.getComputedStyle(button);
        if(rect.width>0)width=(rect.width-['paddingLeft','paddingRight','borderLeftWidth','borderRightWidth'].reduce((n,k)=>n+(parseFloat(style[k])||0),0))/scale;
      }
      // Keep a small safety margin inside the painted face, in addition to CSS padding.
      width=Math.max(1,width-4);
      let size=Math.min(normal,Math.max(1,Math.floor(normal*width/Math.max(1,measure(button.textContent,normal)))));
      while(size>1&&measure(button.textContent,size)>width)size--;
      button.style.fontSize=`calc(${size} * var(--cu))`;
    });
  }
  function refresh(){
    const el=id=>doc.getElementById(id);
    for(const [id,w]of [['catalog-back',242],['catalog-tab-items',294],['catalog-tab-enemies',314],['catalog-tab-skills',293]])
      fit(el(id),w,48,id==='catalog-back'?25:44,id==='catalog-back'?20:30,600,1);
    fitFilters('catalog-item-filters',1672*.513,8,10,23);
    fitFilters('catalog-skill-filters',1672*.489,18,12,27);
    for(const button of el('catalog-enemy-list').children)fit(button.children[1],135,66,25,20,600,1.05);
    fit(el('catalog-item-name'),480,48,Math.max(28,Math.min(40,Math.floor(720/Math.max(1,el('catalog-item-name').textContent.length)))),26,600,1.05);
    fit(el('catalog-item-category'),130,30,24,18,600,1);
    fit(el('catalog-item-reference'),460,38,25,21);
    for(const id of ['base','extras','ability'])fit(el(`catalog-item-${id}-title`),300,30,25,19,600,1);
    fit(el('catalog-item-base'),470,47,el('catalog-item-base').textContent.includes('\n')?20:23,18,600,1.05);
    fit(el('catalog-item-extras'),470,82,el('catalog-item-extras').textContent.split('\n').length>2?20:23,19,600,1.08);
    fit(el('catalog-item-ability'),470,51,23,19);
    fit(el('catalog-enemy-name'),440,52,Math.min(53,Math.floor(720/Math.max(1,el('catalog-enemy-name').textContent.length))),20,600,1.05);
    fit(el('catalog-enemy-kind'),430,44,27,21);
    fit(el('catalog-enemy-level-label'),160,34,30,22);
    fit(el('catalog-enemy-resistance-title'),400,42,38,28);
    fit(el('catalog-enemy-growth'),470,54,20,18,400,1.2);
    fit(el('catalog-skill-name'),250,74,29,23,700,1.15);
    fit(el('catalog-skill-element'),250,40,21,18,600,1.2);
    const summary=el('catalog-skill-summary'),description=el('catalog-skill-description');
    let size=25;
    for(;size>18;size--){
      const count=[summary,description].reduce((n,node)=>n+catalogWrappedLines(node.textContent,384,text=>measure(text,size,400)).length,0);
      if(count*size*1.15+8<=174)break;
    }
    for(const node of [summary,description])node.style.fontSize=`calc(${size} * var(--cu))`;
    fit(el('catalog-skill-evolution'),384,112,20,17,700,1.25);
    for(const group of ['catalog-enemy-stats','catalog-enemy-resistances','catalog-skill-stats']){
      const nodes=Array.from(el(group).children,row=>row.children[0]);
      for(const node of nodes)fit(node,group==='catalog-skill-stats'?172:290,group==='catalog-skill-stats'?22:32,group==='catalog-skill-stats'?18:27,group==='catalog-skill-stats'?16:22,group==='catalog-skill-stats'?700:600,1);
    }
  }
  return {refresh};
}
