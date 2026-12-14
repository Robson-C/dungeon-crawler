"use strict";

// Localize only live skills and the floor word, not the inventory or the run.
// Keep describeAbilityTooltip() pure and in its original language so existing
// consumers can continue to translate its read-only model independently.
const liveAbilityText = (() => {
  const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  const missing=new Set();
  const locale=()=>own(abilityLocales,gameLanguage.get())?gameLanguage.get():"pt-BR";
  const name=skill=>rankingContentLocales[locale()].skill[skill.id]??skill.name;
  function text(key,params={}) {
    const values={...params};
    if(params.skillId)values.name=name(abilityCatalog.find(skill=>skill.id===params.skillId)||{id:params.skillId,name:params.skillId});
    if(params.modeId)values.mode=abilityLocales[locale()][params.modeId];
    return (abilityLocales[locale()][key]??abilityLocales["pt-BR"][key]??key)
      .replace(/\{(\w+)\}/g,(all,k)=>own(values,k)?String(values[k]):all);
  }
  function body(source) {
    if(!source||locale()==="pt-BR")return source;
    let index=0;
    const key=source.replace(/\d+(?:,\d+)?/g,()=>`{${index++}}`);
    if(!/^[+\d ×→s.,]+$/.test(source)&&!own(rankingTooltipLocales[locale()],key))missing.add(`${locale()}: ${key}`);
    return translateRankingTooltip(source,locale());
  }
  function model(skill,source) {
    const result={...source,name:name(skill)};
    for(const key of ["type","description","evolution","power-label","power","note"])result[key]=body(source[key]);
    return result;
  }
  function floor() {
    const label=document.getElementById("floor-label");
    label.textContent=text("floor");label.setAttribute("lang",locale());
  }
  gameLanguage.subscribe(floor);floor();
  return Object.freeze({locale,text,name,body,model,missing:()=>[...missing]});
})();
