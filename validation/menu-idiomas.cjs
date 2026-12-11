"use strict";
// Real menu scripts against a small event/DOM fixture. No network or game save.
const fs=require("fs"),path=require("path"),vm=require("vm"),assert=require("assert/strict");
const root=path.resolve(__dirname,".."),html=fs.readFileSync(path.join(root,"index.html"),"utf8");
function setup({stored,readError=false,writeError=false}={}) {
  const nodes=new Map(), writes=[],events={},data=new Map([["chaos-crawl.profile","PROFILE"],["chaos-crawl.personal-ranking","RANKING"]]);
  if(stored!==undefined)data.set("chaos-crawl.language",stored);
  let active=null;
  for(const [,id] of html.matchAll(/\bid="([^"]+)"/g))nodes.set(id,{id,hidden:false,attrs:{},events:{},children:[],value:"",textContent:"",
    setAttribute(k,v){this.attrs[k]=String(v);},contains(n){return n===this||this.children.some(c=>c.contains(n));},
    addEventListener(t,fn){(this.events[t]||=[]).push(fn);},focus(){active=this;},
    fire(t,event={}){for(const fn of this.events[t]||[])fn({target:this,preventDefault(){},...event});}});
  const panel=nodes.get("menu-settings-panel");panel.hidden=true;
  panel.children=["menu-settings-title","menu-settings-close","menu-language-label","menu-language","menu-language-warning"].map(id=>nodes.get(id));
  const document={getElementById:id=>nodes.get(id),addEventListener(t,fn){(events[t]||=[]).push(fn);}};
  const window={addEventListener(t,fn){(events[t]||=[]).push(fn);}};
  const localStorage={getItem(k){if(readError)throw Error("denied");return data.get(k)??null;},setItem(k,v){if(writeError)throw Error("quota");writes.push(k);data.set(k,v);}};
  const ctx=vm.createContext({document,window,localStorage});
  for(const file of ["menu-locales.js","menu-i18n.js"])vm.runInContext(fs.readFileSync(path.join(root,file),"utf8"),ctx);
  return {nodes,data,writes,active:()=>active,dict:vm.runInContext("menuLocales",ctx),emit:(type,e)=>{for(const fn of events[type]||[])fn({preventDefault(){},...e});}};
}
const first=setup();assert.equal(first.nodes.get("menu").attrs.lang,"pt-BR");assert.equal(first.writes.length,0);
const languages=["pt-BR","en","es","ru","zh-CN","de","fr"];
assert.deepEqual(Object.keys(first.dict),languages);
const keys=Object.keys(first.dict["pt-BR"]);
for(const locale of languages){
  const h=setup({stored:locale}),n=id=>h.nodes.get(id),dict=h.dict[locale];
  assert.deepEqual(Object.keys(dict),keys);assert(Object.values(dict).every(t=>typeof t==="string"&&t.length));
  for(const key of ["play","help","catalog","ranking"])assert.equal(n("menu-label-"+key).textContent,dict["menu."+key]);
  assert.equal(n("menu").attrs.lang,locale);assert.equal(n("menu-language").value,locale);
  assert.equal(n("menu-settings-toggle").attrs["aria-label"],dict["settings.title"]);
  n("menu-settings-toggle").fire("click");assert.equal(n("menu-settings-panel").hidden,false);
  assert.equal(h.active(),n("menu-language"));assert.equal(n("menu-settings-toggle").attrs["aria-expanded"],"true");
  // Selection remains inside the panel; does not close when pointer is released.
  h.emit("pointerdown",{target:n("menu-language")});assert.equal(n("menu-settings-panel").hidden,false);
  const next=languages[(languages.indexOf(locale)+1)%languages.length];n("menu-language").value=next;n("menu-language").fire("change");
  assert.equal(n("menu-settings-panel").hidden,false);assert.equal(h.data.get("chaos-crawl.language"),next);
  assert.equal(n("menu").attrs.lang,next);assert.equal(n("menu-language-warning").hidden,true);
  assert.equal(setup({stored:h.data.get("chaos-crawl.language")}).nodes.get("menu").attrs.lang,next);
  h.emit("keydown",{code:"Escape"});assert(n("menu-settings-panel").hidden);assert.equal(h.active(),n("menu-settings-toggle"));
  n("menu-settings-toggle").fire("click");h.emit("pointerdown",{target:n("menu-title")});assert(n("menu-settings-panel").hidden);
  n("menu-settings-toggle").fire("click");h.emit("focusin",{target:n("play")});assert(n("menu-settings-panel").hidden);
  n("menu-settings-toggle").fire("click");n("menu-settings-close").fire("click");assert(n("menu-settings-panel").hidden);
  for(const target of ["play","help","open-game-catalog","open-ranking"]){n("menu-settings-toggle").fire("click");n(target).fire("click");assert(n("menu-settings-panel").hidden);}
  n("menu").hidden=true;n("menu-settings-toggle").fire("click");assert(n("menu-settings-panel").hidden);
  assert.equal(h.data.get("chaos-crawl.profile"),"PROFILE");assert.equal(h.data.get("chaos-crawl.personal-ranking"),"RANKING");
  assert(h.writes.every(k=>k==="chaos-crawl.language"));
}
for(const stored of ["__proto__","toString","it","garbage",null])assert.equal(setup({stored}).nodes.get("menu").attrs.lang,"pt-BR");
const denied=setup({readError:true,writeError:true});denied.nodes.get("menu-language").value="fr";denied.nodes.get("menu-language").fire("change");
assert.equal(denied.nodes.get("menu").attrs.lang,"fr");assert.equal(denied.nodes.get("menu-language-warning").hidden,false);
assert.equal(denied.nodes.get("menu-language-warning").textContent,denied.dict.fr["settings.saveError"]);
denied.nodes.get("menu-language").value="invalid";denied.nodes.get("menu-language").fire("change");assert.equal(denied.nodes.get("menu-language").value,"fr");
// Scope and complete language selection in production HTML.
assert(html.includes('<html lang="pt-BR">'));assert(html.includes('aria-haspopup="dialog"'));
const options=html.slice(html.indexOf('<select id="menu-language"'),html.indexOf('</select>',html.indexOf('<select id="menu-language"')));
assert.deepEqual([...options.matchAll(/value="([^"]+)"/g)].map(m=>m[1]),languages);
console.log("PASS menu: 7 locales, labels/ARIA, persistence/reload/denial, safe fallback, settings focus/Escape/outside/navigation, profile/ranking preservation");
