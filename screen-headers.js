/* Shared, translated headings only. Does not translate catalog contents or change game state. */
(function (host) {
  'use strict';
  function createScreenHeaders(api) {
    const {document:doc,language,labels,renderer}=api;
    const ids=['game-catalog-title','ranking-title','help-title'];
    const headings=ids.map(id=>doc.getElementById(id));
    const painted=new Map();
    let fontsReady=false,pending=false;
    function schedule(){
      if(pending)return;
      pending=true;
      api.schedule(()=>{pending=false;paint();});
    }
    function translate(){
      const locale=language.get(),words=labels(locale);
      headings.forEach((heading,i)=>{
        heading.setAttribute('lang',locale);
        if(heading.textContent!==words[i])heading.textContent=words[i];
      });
      schedule();
    }
    function paint(){
      if(!fontsReady)return;
      for(const heading of headings){
        const text=heading.textContent.trim(),locale=heading.getAttribute('lang');
        const family=locale==='zh-CN'?'CarvedTitleSC':'CarvedTitleLatin';
        const cached=painted.get(heading);
        if(cached?.text===text&&cached.family===family&&cached.canvas.parentNode===heading)continue;
        try{
          const {canvas,metrics}=renderer.lettering((w,h)=>{
            const node=doc.createElement('canvas');node.width=w;node.height=h;return node;
          },text,{family,fontSize:locale==='zh-CN'?86:90});
          canvas.className='carved-heading-art';canvas.setAttribute('aria-hidden','true');
          if(cached?.canvas.parentNode===heading)cached.canvas.remove();
          heading.append(canvas);
          heading.style.setProperty('--carved-title-size',String(metrics.size));
          heading.classList.add('carved-heading-ready');
          painted.set(heading,{text,family,canvas});
        }catch(error){
          // Accessible live text remains visible if Canvas is unavailable.
          heading.classList.remove('carved-heading-ready');
          if(cached?.canvas.parentNode===heading)cached.canvas.remove();
          painted.delete(heading);api.warn?.('Carved heading unavailable; showing live text.',error);
        }
      }
    }
    const observer=api.observe?.(schedule);
    headings.forEach(heading=>observer?.observe(heading,{childList:true,characterData:true,subtree:true}));
    const unsubscribe=language.subscribe(translate);
    translate();
    const fontLoads=doc.fonts?.load?Promise.all([
      doc.fonts.load('800 90px CarvedTitleLatin'),
      doc.fonts.load('800 90px CarvedTitleSC')
    ]):Promise.reject(new Error('FontFaceSet unavailable'));
    const ready=fontLoads.then(()=>{fontsReady=true;paint();return true;}).catch(error=>{
      api.warn?.('Carved fonts unavailable; showing live text.',error);return false;
    });
    return {ready,refresh:translate,destroy(){unsubscribe();observer?.disconnect();}};
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={createScreenHeaders};
  else host.carvedScreenHeaders=createScreenHeaders({
    document,language:gameLanguage,renderer:carvedLettering,
    labels:locale=>[menuLocales[locale]['menu.catalog'],rankingLocales[locale].title,
      locale==='pt-BR'?instructionLabels.title:instructionTranslations[locale].labels.title],
    schedule:callback=>requestAnimationFrame(callback),
    observe:typeof MutationObserver==='function'?callback=>new MutationObserver(callback):undefined,
    warn:(...args)=>console.warn(...args)
  });
})(typeof globalThis!=='undefined'?globalThis:this);
