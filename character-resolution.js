"use strict";
// Logical coordinates stay full-size; only source pixels change resolution.
const characterResolution = (() => {
  const metadata = new WeakMap(), images = new Map(), statics = new Map(), modes = new WeakMap();
  const data = characterResolutionData;
  const bySource = new Map(Object.entries(data.characters).map(([id,c])=>[c.main,{id,...c}]));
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
    assign(image,entry.file); metadata.set(image,{source,...entry});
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
  return {setSource,draw,high,preview};
})();
function setCharacterImageSource(image,source){characterResolution.setSource(image,source);}
function drawCharacterImage(context,image,...args){return characterResolution.draw(context,image,...args);}
