"use strict";

// One snapshot per row. No migration from the disposable localStorage prototype.
function createRankingStore({factory,name="chaos-crawl.runs",timeout=5000}={}){
  let database=null;
  // IndexedDB getAll returns primary-key order, not insertion order. Keep a
  // private serial so competitive ties do not change after reopening the DB.
  const unpack=rows=>[...rows].sort((a,b)=>(a.__rankingOrder||0)-(b.__rankingOrder||0)).map(row=>{
    const {__rankingOrder,...snapshot}=row;return snapshot;
  });
  const opened=new Promise((resolve,reject)=>{
    try{if(factory===undefined)factory=globalThis.indexedDB;}catch(error){reject(error);return;}
    if(!factory){reject(Error("IndexedDB unavailable"));return;}
    let settled=false;
    const timer=setTimeout(()=>fail(Error("IndexedDB timeout")),timeout);
    function fail(error){if(settled)return;settled=true;clearTimeout(timer);reject(error);}
    let request;
    try{request=factory.open(name,2);}catch(error){fail(error);return;}
    request.onupgradeneeded=()=>{
      const db=request.result;
      if(!db.objectStoreNames.contains("runs")){
        const store=db.createObjectStore("runs",{keyPath:"id"});
        store.createIndex("date","endedAt");store.createIndex("score","score.total");store.createIndex("depth","score.maxDepth");
      }
      if(!db.objectStoreNames.contains("metadata"))db.createObjectStore("metadata",{keyPath:"id"});
    };
    request.onblocked=()=>fail(Error("IndexedDB blocked"));
    request.onerror=()=>fail(request.error);
    request.onsuccess=()=>{
      if(settled){request.result.close();return;}
      settled=true;clearTimeout(timer);database=request.result;
      database.onversionchange=()=>{database.close();database=null;};
      resolve(database);
    };
  });
  async function transaction(mode,work,withMetadata=false){
    await opened;if(!database)throw Error("IndexedDB closed");
    return new Promise((resolve,reject)=>{
      const tx=database.transaction(withMetadata?["runs","metadata"]:"runs",mode),store=tx.objectStore("runs");let result;
      tx.oncomplete=()=>resolve(result);
      tx.onabort=()=>reject(tx.error||Error("IndexedDB aborted"));
      tx.onerror=()=>{}; // Abort is the final failure signal; success waits for commit.
      try{work(store,value=>{result=value;},tx);}catch(error){tx.abort();reject(error);}
    });
  }
  function merge(store,entries,retain,done,tx,after){
      const req=store.getAll();
      req.onsuccess=()=>{
        try{
          const existing=unpack(req.result),known=new Map(existing.map(row=>[row.id,row]));
          const existingIds=new Set(known.keys());
          let serial=req.result.reduce((max,row)=>Math.max(max,row.__rankingOrder||0),0);
          for(const row of entries){
            if(known.has(row.id)&&JSON.stringify(known.get(row.id))!==JSON.stringify(row))throw Error("Conflicting run");
            known.set(row.id,row);
          }
          const kept=retain([...known.values()]),ids=new Set(kept.map(row=>row.id));
          for(const row of entries)if(ids.has(row.id)&&!existingIds.has(row.id))store.put({...row,__rankingOrder:++serial});
          for(const row of req.result)if(!ids.has(row.id))store.delete(row.id);
          after?.();done(kept);
        }catch{tx.abort();}
      };
  }
  return {
    load:()=>transaction("readonly",(store,done)=>{const req=store.getAll();req.onsuccess=()=>done(unpack(req.result));}),
    commit:(entries,retain)=>transaction("readwrite",(store,done,tx)=>merge(store,entries,retain,done,tx)),
    seedOnce:(batch,entries,retain)=>transaction("readwrite",(store,done,tx)=>{
      const metadata=tx.objectStore("metadata"),request=metadata.get(batch);
      request.onsuccess=()=>{
        if(request.result){const all=store.getAll();all.onsuccess=()=>done(unpack(all.result));return;}
        merge(store,entries,retain,done,tx,()=>metadata.put({id:batch,inserted:true}));
      };
    },true),
    removeSamples:batch=>transaction("readwrite",(store,done,tx)=>{
      const request=store.getAll();request.onsuccess=()=>{
        const rows=unpack(request.result),kept=rows.filter(row=>!row.id.startsWith(batch+"-"));
        for(const row of rows)if(row.id.startsWith(batch+"-"))store.delete(row.id);
        // Leave a tombstone even if cleanup runs before insertion.
        tx.objectStore("metadata").put({id:batch,inserted:true,removed:true});done(kept);
      };
    },true),
    close(){database?.close();database=null;}
  };
}
