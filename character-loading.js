"use strict";
// Persistent bytes are separate from decoded images. The background queue never
// constructs Image objects and never advances the simulation clock.
const characterLoading = (() => {
  const data=characterResolutionData, entries=new Map(), complete=new Set();
  for(const e of Object.values(data.sources))entries.set(e.file,{bytes:e.bytes,version:`50-${e.sourceHash}-${e.bytes}`});
  for(const c of Object.values(data.characters))entries.set(c.static,{bytes:c.staticBytes,version:`static-${data.sources[c.main].sourceHash}-${c.staticBytes}`});
  const http=typeof location!=="undefined" && /^https?:$/.test(location.protocol);
  const cacheName="chaos-crawl-character-bytes-v1";
  let cachePromise, backgroundTimer=null, controller=null, generation=0, running=false;
  let foreground=false, objectURLs=[], storageWritable=true;
  const urlFor=file=>new URL(file,location.href).href+`?ccSprite=${entries.get(file).version}`;
  async function cache(){
    if(!http||typeof caches==="undefined")return null;
    return cachePromise??=(caches.open(cacheName).catch(()=>null));
  }
  async function bytes(file,signal){
    const entry=entries.get(file),key=urlFor(file),store=await cache();
    if(signal?.aborted)throw new DOMException("Cancelled","AbortError");
    if(store){
      try{
        const hit=await store.match(key);
        if(hit){const blob=await hit.blob();if(blob.size===entry.bytes){complete.add(file);return blob;}await store.delete(key);}
      }catch(error){if(signal?.aborted)throw error;}
    }
    const response=await fetch(key,{signal,cache:"default"});
    if(!response.ok)throw Error("Não foi possível baixar o personagem.");
    const blob=await response.blob();
    if(blob.size!==entry.bytes)throw Error("Arquivo do personagem incompleto ou desatualizado.");
    if(signal?.aborted)throw new DOMException("Cancelled","AbortError");
    if(store){try{await store.put(key,new Response(blob,{headers:{"Content-Type":"image/webp"}}));complete.add(file);}catch{storageWritable=false;}}
    return blob;
  }
  function stop(){
    generation++;running=false;
    clearTimeout(backgroundTimer);backgroundTimer=null;
    controller?.abort();controller=null;
  }
  async function prepare(id){
    stop();foreground=true;
    const token=generation,urls=[];
    const requestController=new AbortController();controller=requestController;
    const signal=requestController.signal;
    const timeout=setTimeout(()=>requestController.abort(),30000);
    try{
      // Offline local packages already contain every file and need no fetch/cache.
      await characterResolution.activate(id,async file=>{
        if(!http)return file;
        const blob=await bytes(file,signal);
        if(signal.aborted)throw new DOMException("Cancelled","AbortError");
        const url=URL.createObjectURL(blob);urls.push(url);return url;
      },()=>token===generation&&!signal.aborted);
      if(token!==generation)throw new DOMException("Cancelled","AbortError");
      objectURLs.forEach(url=>URL.revokeObjectURL(url));objectURLs=urls;
    }catch(error){
      requestController.abort();
      urls.forEach(url=>URL.revokeObjectURL(url));
      if(error.name!=="AbortError" && token===generation){
        const store=await cache(),c=data.characters[id];
        if(store&&c)for(const source of [c.main,c.lateral]){
          const file=data.sources[source].file;complete.delete(file);await store.delete(urlFor(file)).catch(()=>{});
        }
      }
      throw error;
    }
    finally{clearTimeout(timeout);if(token===generation){foreground=false;controller=null;}}
  }
  async function next(token){
    if(!running||foreground||token!==generation||!storageWritable)return;
    const store=await cache();
    if(!running||foreground||token!==generation)return;
    // Browser HTTP cache alone does not promise offline retention. If managed
    // storage is unavailable, don't spend bandwidth repeatedly on all heroes.
    if(!store)return;
    const file=[...entries.keys()].find(file=>!complete.has(file));
    if(!file)return;
    const transfer=new AbortController();controller=transfer;
    const timeout=setTimeout(()=>transfer.abort(),30000);
    try{await bytes(file,transfer.signal);}catch(error){
      if(token!==generation)return;
      // A failed download waits for the next run rather than looping offline.
      running=false;return;
    }finally{clearTimeout(timeout);}
    if(token!==generation)return;
    controller=null;
    backgroundTimer=setTimeout(()=>next(token),1500);
  }
  function start(){stop();running=true;const token=generation;backgroundTimer=setTimeout(()=>next(token),30000);}
  return {prepare,start,stop};
})();
