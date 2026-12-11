"use strict";
// Logical coordinates stay full-size; only source pixels change resolution.
const characterResolution = (() => {
  const metadata = new WeakMap(), images = new Map(), statics = new Map(), modes = new WeakMap();
  const data = characterResolutionData;
  const bySource = new Map(Object.entries(data.characters).map(([id,c])=>[c.main,{id,...c}]));
  const owners = new Map();
  for (const [id,c] of Object.entries(data.characters)) for (const source of [c.main,c.lateral]) owners.set(source,{id,...c});
  const registered = new Map();
  let lazy = false, active = null;
  function enableLazyLoading(){lazy=true;}
  function assign(image,file) {
    let attempts=0;
    image.onerror=()=>{if(attempts++<2)setTimeout(()=>{image.src=file;},500*attempts);};
    image.src=file;
  }
  function load(file) {
    if (!images.has(file)) { const image=new Image(); assign(image,file); images.set(file,image); }
    return images.get(file);
  }
  function setSource(image, source) {
    const entry=data.sources[source];
    if (!entry) { image.src=source; return; }
    metadata.set(image,{source,...entry});
    if(!registered.has(source))registered.set(source,new Set());
    registered.get(source).add(image);
    const owner=owners.get(source);
    // Static stand-ins let the existing high-resolution portrait renderers work
    // without requesting animation atlases before a character is confirmed.
    assign(image,lazy && active!==owner?.id ? owner.static : entry.file);
    const character=bySource.get(source);
    if(character && !statics.has(source))statics.set(source,load(character.static));
  }
  function draw(context,image,...args) {
    const entry=metadata.get(image);
    if(!entry || args.length!==8) return context.drawImage(image,...args);
    let [sx,sy,sw,sh,...destination]=args;
    const mode=modes.get(context);
    if(mode){
      const character=bySource.get(entry.source), high=statics.get(entry.source);
      const col=Math.floor(sx/320),row=Math.floor(sy/288),frame=character?.frames[`${col},${row}`];
      if(frame===undefined || !high?.complete || !high.naturalWidth){mode.ready=false;return;}
      return context.drawImage(high,frame*320+sx-col*320,sy-row*288,sw,sh,...destination);
    }
    return context.drawImage(image,sx*.5,sy*.5,sw*.5,sh*.5,...destination);
  }
  function high(context,callback) {
    const previous=modes.get(context),mode={ready:true};modes.set(context,mode);
    try { const result=callback(); return mode.ready && result; }
    finally {if(previous)modes.set(context,previous);else modes.delete(context);}
  }
  function preview(id){return data.characters[id]?.static;}
  async function activate(id,resolve,isCurrent=()=>true){
    const c=data.characters[id];if(!c)throw Error("Personagem indisponível.");
    const sources=[c.main,c.lateral];
    const urls=await Promise.all(sources.map(source=>resolve(data.sources[source].file)));
    if(!isCurrent())throw Error("Carregamento cancelado.");
    for(const [source,users] of registered){
      const owner=owners.get(source);
      if(active && owner.id===active && active!==id)for(const image of users)assign(image,owner.static);
    }
    active=id;
    const pending=[];
    function wait(image,url){
      return new Promise((yes,no)=>{
        let timer;
        const cleanup=()=>{clearTimeout(timer);image.onload=null;image.onerror=null;};
        image.onload=()=>{cleanup();yes();};
        image.onerror=()=>{cleanup();no(Error("Não foi possível preparar o personagem."));};
        timer=setTimeout(()=>{cleanup();no(Error("O carregamento demorou demais. Tente novamente."));},20000);
        if(url)image.src=url;
        if(image.complete&&image.naturalWidth){cleanup();yes();}
      });
    }
    const portrait=statics.get(c.main)||load(c.static);
    statics.set(c.main,portrait);
    pending.push(wait(portrait,portrait.complete&&!portrait.naturalWidth?c.static:undefined));
    sources.forEach((source,i)=>{
      for(const image of registered.get(source)||[]){
        pending.push(wait(image,urls[i]));
      }
    });
    await Promise.all(pending);
  }
  return {setSource,draw,high,preview,enableLazyLoading,activate};
})();
function setCharacterImageSource(image,source){characterResolution.setSource(image,source);}
function drawCharacterImage(context,image,...args){return characterResolution.draw(context,image,...args);}
