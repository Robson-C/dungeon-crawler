// Isolated harness adapter. Native IndexedDB is exercised in ranking-browser.html.
function createRankingStore(){let rows=[];return {load:async()=>structuredClone(rows),commit:async(entries,retain)=>{const map=new Map(rows.map(r=>[r.id,r]));for(const row of entries)map.set(row.id,structuredClone(row));rows=retain([...map.values()]);return structuredClone(rows);}};}
