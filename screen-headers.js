/* Shared, translated headings only. Does not translate catalog contents or change game state. */
(function (host) {
  'use strict';
  const creationFinish=Object.freeze({bevel:1.25,depth:1.5,texture:0.25,shadow:2});
  function creationResolution(box,ratio=1){
    if(!box||!Number.isFinite(box.width)||!Number.isFinite(box.height)||box.width<=0||box.height<=0)return null;
    const density=Number.isFinite(ratio)?Math.max(1,ratio):1;
    const pixelHeight=Math.max(1,Math.round(Math.min(box.width/836,box.height/100)*100*density));
    const scale=pixelHeight/100;
    return {scale,pixelWidth:Math.round(836*scale),pixelHeight,density};
  }
  function createScreenHeaders(api) {
    const {document:doc,language,labels,renderer}=api;
    const ids=api.ids??['game-catalog-title','ranking-title','help-title'];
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
        const family=api.family?.(heading.id,locale)??(locale==='zh-CN'?'CarvedTitleSC':'CarvedTitleLatin');
        const resolution=heading.id==='character-title'?creationResolution(api.measure?.(heading),api.pixelRatio?.()):null;
        const rasterKey=resolution?`${resolution.pixelWidth}x${resolution.pixelHeight}@${resolution.density}`:'default';
        const cached=painted.get(heading);
        if(cached?.text===text&&cached.family===family&&cached.rasterKey===rasterKey&&cached.canvas.parentNode===heading)continue;
        try{
          const treatment=heading.id==='character-title'?creationFinish:{};
          const {canvas,metrics}=renderer.lettering((w,h)=>{
            const node=doc.createElement('canvas');node.width=Math.round(w);node.height=Math.round(h);return node;
          },text,{family,fontSize:locale==='zh-CN'?86:90,...treatment,...(resolution?{scale:resolution.scale}:{})});
          canvas.className='carved-heading-art';canvas.setAttribute('aria-hidden','true');
          // Center the finished raster at its native pixel size, including fractional DPR.
          if(resolution && canvas.style){
            canvas.style.setProperty('--ink-width', (canvas.width/resolution.density)+'px');
            canvas.style.setProperty('--ink-height', (canvas.height/resolution.density)+'px');
          }
          if(cached?.canvas.parentNode===heading)cached.canvas.remove();
          heading.append(canvas);
          heading.style.setProperty('--carved-title-size',String(metrics.size));
          heading.classList.add('carved-heading-ready');
          painted.set(heading,{text,family,canvas,rasterKey});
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
    const sizeObserver=api.observeSize?.(schedule);
    headings.filter(heading=>heading.id==='character-title').forEach(heading=>sizeObserver?.observe(heading));
    const unsubscribeViewport=api.onViewportChange?.(schedule);
    const unsubscribe=language.subscribe(translate);
    translate();
    const fontLoads=doc.fonts?.load?Promise.all([
      doc.fonts.load('800 90px CarvedTitleLatin'),
      doc.fonts.load('800 90px CarvedTitleSC'),
      ...(ids.includes('character-title')?[doc.fonts.load('800 90px "Creation Noto Serif SC"')]:[])
    ]):Promise.reject(new Error('FontFaceSet unavailable'));
    const ready=fontLoads.then(()=>{fontsReady=true;paint();return true;}).catch(error=>{
      api.warn?.('Carved fonts unavailable; showing live text.',error);return false;
    });
    return {ready,refresh:translate,destroy(){unsubscribe();unsubscribeViewport?.();observer?.disconnect();sizeObserver?.disconnect();}};
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={createScreenHeaders,creationFinish,creationResolution};
  else host.carvedScreenHeaders=createScreenHeaders({
    document,language:gameLanguage,renderer:carvedLettering,
    ids:['game-catalog-title','ranking-title','help-title','character-title'],
    family:(id,locale)=>id==='character-title'&&locale==='zh-CN'?'Creation Noto Serif SC':locale==='zh-CN'?'CarvedTitleSC':'CarvedTitleLatin',
    labels:locale=>[menuLocales[locale]['menu.catalog'],rankingLocales[locale].title,
      locale==='pt-BR'?instructionLabels.title:instructionTranslations[locale].labels.title,creationText.text('title')],
    schedule:callback=>requestAnimationFrame(callback),
    observe:typeof MutationObserver==='function'?callback=>new MutationObserver(callback):undefined,
    measure:heading=>heading.getBoundingClientRect(),pixelRatio:()=>host.devicePixelRatio??1,
    observeSize:typeof ResizeObserver==='function'?callback=>new ResizeObserver(callback):undefined,
    onViewportChange:callback=>{window.addEventListener('resize',callback);return()=>window.removeEventListener?.('resize',callback);},
    warn:(...args)=>console.warn(...args)
  });
})(typeof globalThis!=='undefined'?globalThis:this);
