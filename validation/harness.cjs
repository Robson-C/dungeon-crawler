// Exercises the current game with local Canvas and a minimal DOM.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const modules = { paths: [path.dirname(process.execPath)] };
const raster = require(require.resolve("@napi-rs/canvas", modules));
const sharp = require(require.resolve("sharp", modules));
const root = path.resolve(__dirname, "..");
const calls = [];
const loaded = new Map();

class Element {
  constructor(tag = "div") {
    this.tagName = tag;
    this.children = [];
    this.dataset = {};
    this.attrs = {};
    this.style = { setProperty(key, value) { this[key] = value; } };
    this.events = {};
    const tokens = new Set();
    this.classList = {
      add(...values) { values.forEach(value=>tokens.add(value)); },
      remove(...values) { values.forEach(value=>tokens.delete(value)); },
      contains(value) { return tokens.has(value); }
    };
    this.textContent = "";
    this.hidden = false;
    this.open = false;
    if (tag === "canvas") this.surface = raster.createCanvas(300, 150);
  }
  set width(value) { this.surface.width = value; }
  get width() { return this.surface.width; }
  set height(value) { this.surface.height = value; }
  get height() { return this.surface.height; }
  getContext() {
    if (!this.context) {
      const ctx = this.surface.getContext("2d");
      const draw = ctx.drawImage.bind(ctx);
      const pattern = ctx.createPattern.bind(ctx);
      ctx.createPattern = (source, repeat) => pattern(source.surface || source, repeat);
      ctx.drawImage = (source, ...args) => {
        if (source.assetPath) {
          const m = ctx.getTransform();
          calls.push({ src: source.assetPath, args, matrix: [m.a,m.b,m.c,m.d,m.e,m.f] });
        }
        return draw(source.surface || source, ...args);
      };
      this.context = ctx;
    }
    return this.context;
  }
  addEventListener(type, handler) { (this.events[type] ||= []).push(handler); }
  dispatch(type, values = {}) {
    for (const handler of this.events[type] || []) {
      handler({ detail: 0, preventDefault() {}, target: this, ...values });
    }
  }
  setAttribute(key, value) { this.attrs[key] = String(value); }
  getAttribute(key) { return this.attrs[key]; }
  removeAttribute(key) {
    delete this.attrs[key];
    if (key === "title") this.title = "";
    if (key === "style") for (const property of Object.keys(this.style)) {
      if (property !== "setProperty") delete this.style[property];
    }
  }
  toggleAttribute(key, value) { if (value) this.attrs[key] = ""; else delete this.attrs[key]; }
  append(...children) {
    children.forEach(child=>child.parentElement=this);
    this.children.push(...children);
  }
  replaceChildren(...children) {
    this.children.forEach(child=>child.parentElement=null);
    this.children = [];
    this.append(...children);
  }
  focus() {
    if (document.activeElement !== this) document.activeElement?.dispatch("blur");
    document.activeElement = this;
    this.dispatch("focus");
  }
  getBoundingClientRect() {
    return this.bounds || {left:80,right:144,top:80,bottom:144,width:64,height:64};
  }
  show() { this.open = true; }
  showModal() { this.show(); }
  close() { this.open = false; this.dispatch("close"); }
  closest(selector) {
    return selector.includes("button") && this.tagName === "button" ? this : null;
  }
  contains(target) { return target === this || this.children.some(child => child.contains(target)); }
  setPointerCapture(id) { this.capture = id; }
  hasPointerCapture(id) { return this.capture === id; }
  releasePointerCapture() { this.capture = null; }
  cloneNode() { const copy = new Element(this.tagName); Object.assign(copy.style, this.style); return copy; }
  remove() {}
  querySelector(selector) {
    if (selector.startsWith("#")) return elements.get(selector.slice(1));
    if (selector.includes('name="race"')) return races.find(radio => radio.checked);
    if (selector.includes('name="class"')) return classes.find(radio => radio.checked);
    throw Error("Unsupported selector " + selector);
  }
  querySelectorAll(selector) {
    if (selector === "[data-equipment]") return equipment;
    if (selector === "[data-stat]") return stats;
    if (selector === '[name="race"]') return races;
    if (selector === '[name="class"]') return classes;
    throw Error("Unsupported selector " + selector);
  }
}

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const elements = new Map();
for (const [,tag,attrs,id] of html.matchAll(/<([a-z][a-z0-9]*)\b([^>]*\bid="([^"]+)"[^>]*)>/g)) {
  const element = new Element(tag);
  element.id = id;
  element.hidden = /\bhidden\b/.test(attrs);
  if (tag === "canvas") {
    element.width = Number(attrs.match(/width="(\d+)"/)[1]);
    element.height = Number(attrs.match(/height="(\d+)"/)[1]);
  }
  elements.set(id, element);
}
const equipment = ["head","weapon","armor","necklace","boots","ring","accessory"].map(category => {
  const element = new Element("button");
  element.dataset.equipment = category;
  element.textContent = category;
  return element;
});
const stats = [...html.matchAll(/data-stat="([^"]+)"/g)].map(([,name]) => {
  const element = new Element();
  element.dataset.stat = name;
  return element;
});
const originOptions = name => [...html.matchAll(new RegExp(`<input type="radio" name="${name}" value="([^"]+)"([^>]*)>([^<]+)`, "g"))]
  .map(([, value, attrs, label]) => ({ value, checked: /\bchecked\b/.test(attrs), labels: [{ textContent: label }] }));
const races = originOptions("race");
const classes = originOptions("class");
const document = new Element();
document.getElementById = id => elements.get(id);
document.createElement = tag => new Element(tag);
document.body = new Element("body");
document.documentElement = new Element("html");
Object.assign(document.documentElement, { clientWidth:1280, clientHeight:720 });
elements.get("item-tooltip").bounds = { width:240, height:190 };
document.elementFromPoint = () => document.hit;
const window = new Element();
let clockNow = 0, clockTimerSerial = 0, frameSerial = 0;
const clockTimers = new Map(), queuedFrames = new Map();
window.setTimeout = (callback,delay) => {
  const id=++clockTimerSerial;clockTimers.set(id,{callback,due:clockNow+delay});return id;
};
window.clearTimeout = id => clockTimers.delete(id);
const backgroundClock = {
  set(value) { clockNow=value; },
  now: () => clockNow,
  pending: () => clockTimers.size,
  frames: () => queuedFrames.size,
  flushFrame(timestamp) {
    for (const id of [...queuedFrames.keys()]) {
      const callback = queuedFrames.get(id);
      if (!callback) continue;
      queuedFrames.delete(id);
      callback(timestamp);
    }
  },
  next(value) {
    clockNow=value;
    const next=[...clockTimers].filter(([,timer])=>timer.due<=clockNow).sort((a,b)=>a[1].due-b[1].due)[0];
    if(!next)return false;
    clockTimers.delete(next[0]);next[1].callback();return true;
  },
  advance(value) {
    let count=0;while(this.next(value)){if(++count>10000)throw Error('Unbounded background timer loop');}return count;
  },
  callback: () => [...clockTimers.values()][0]?.callback
};
const profileStorageData = new Map();
const profileStorage = {
  getItem: key => profileStorageData.get(key) ?? null,
  setItem: (key, value) => profileStorageData.set(key, String(value)),
  removeItem: key => profileStorageData.delete(key)
};
const sandbox = vm.createContext({
  performance: { now: () => clockNow },
  setTimeout, clearTimeout, AbortController, DOMException, structuredClone,
  document, window, console, Uint8Array, Uint32Array, Int16Array, localStorage: profileStorage,
  Path2D: raster.Path2D, DOMMatrix: raster.DOMMatrix,
  getComputedStyle: () => ({ width: "48px", height: "48px" }),
  Image: class {
    set src(src) { this.assetPath = src; this.surface = loaded.get(src); }
    get complete() { return Boolean(this.surface); }
    get naturalWidth() { return this.surface?.width || 0; }
    get naturalHeight() { return this.surface?.height || 0; }
  },
  crypto: { getRandomValues(values) { values[0] = 19061; return values; } },
  requestAnimationFrame(callback) { const id=++frameSerial;queuedFrames.set(id,callback);return id; },
  cancelAnimationFrame(id) { queuedFrames.delete(id); }
});
const run = code => vm.runInContext(code, sandbox);

async function setup({ profile = null } = {}) {
  if (profile !== null) profileStorage.setItem("chaos-crawl.profile", JSON.stringify(profile));
  for (const file of fs.readdirSync(path.join(root,"assets"),{recursive:true})) {
    // Production sources/masters are offline evidence, never game images. Keep
    // them out of Canvas memory; hash/crop tests still read them explicitly.
    const offlineCharacterSource=file.startsWith('characters') && /(^|[\\/])sources[\\/]|(^|[\\/])(approved-race|identity|master|master-retry|placements|registration-proof)\.png$/.test(file);
    if (/\.(png|webp)$/.test(file) && !file.startsWith("backups") && !offlineCharacterSource) {
      loaded.set("assets/"+file.replaceAll("\\","/"), await raster.loadImage(path.join(root,"assets",file)));
    }
  }
  // Exercise the production entry point, including imported art modules, in
  // exactly the same order instead of maintaining a second, stale script list.
  for (const file of [...html.matchAll(/<script\s+src="([^"]+)"[^>]*><\/script>/g)].map(match=>match[1])) {
    if(file === "game.js")run("rankingDevelopmentSamples.enabled=false");
    run(fs.readFileSync(path.join(root,file === "ranking-store.js" ? "validation/ranking-memory-store.js" : file),"utf8"));
  }
  elements.get("play").dispatch("click");run("settleCharacterRolls()");
  assert.equal(elements.get("character-create").hidden, false);
  // General combat fixtures use origins with five editable slots.
  // Origin-specific tests select each race and class explicitly before starting.
  races.forEach(option => option.checked = option.value === "human");
  classes.forEach(option => option.checked = option.value === "adventurer");
  run("updateCharacter()");
  elements.get("start").dispatch("click");
  await run("startRunPending");
  const bag = elements.get("bag-slots").children;
  const weaponSlot = equipment[1];
  const inventory = elements.get("inventory");
  inventory.show();
  const room = elements.get("room");
  room.bounds = { left:100, top:80, right:996, bottom:592, width:896, height:512 };
  function clickWorld(x, y, button = 0, detail = 1) {
    const camera = run("camera"), view = run("view"), bounds = room.getBoundingClientRect();
    const event = { button, detail, isPrimary:true,
      clientX:bounds.left + (x-camera.left)/view.width*bounds.width,
      clientY:bounds.top + (y-camera.top)/view.height*bounds.height };
    document.dispatch("pointerdown",{...event,target:room});
    room.dispatch("click",event);
  }
  function drag(source, target) {
    source.dispatch("pointerdown", { pointerId:1,isPrimary:true,button:0,clientX:0,clientY:0 });
    document.hit = target;
    inventory.dispatch("pointermove", { pointerId:1,clientX:20,clientY:20 });
    inventory.dispatch("pointerup", { pointerId:1,clientX:20,clientY:20 });
  }
  // Explicit combat fixture: grant through real equipment and inventory events.
  // Replacing this fixture sells the old source, keeping long scenario loops isolated.
  function equipAbility(id, category = "ring") {
    if (run(`inventoryView.getEquipped(${JSON.stringify(category)})?.grantedAbility`) === id) return;
    const wasOpen = inventory.open;
    inventory.show();
    const index = bag.findIndex(button => !button.children.length);
    assert(index >= 0, "The ability fixture requires one empty backpack slot");
    assert(run(`inventoryView.addItem({...itemCatalog.find(item=>item.category===${JSON.stringify(category)}),grantedAbility:${JSON.stringify(id)}})`));
    drag(bag[index], equipment.find(button => button.dataset.equipment === category));
    assert.equal(run(`inventoryView.getEquipped(${JSON.stringify(category)}).grantedAbility`), id);
    if (bag[index].children.length) drag(bag[index], elements.get("sell-dropzone"));
    if (!wasOpen) inventory.close();
  }
  return {run,bag,weaponSlot,inventory,drag,equipAbility,clickWorld,elements,equipment,document,window,calls,races,classes,raster,loaded,stats,profileStorage,backgroundClock};
}

function itemName(slot) { return slot.attrs["aria-label"]?.split(": ").slice(1).join(": "); }

// Historic character fixtures used the published short sword. Read that reference
// from Git in memory; current weapon tests always keep using production art.
let referenceSword;
async function historicalShortSword() {
  if (!referenceSword) {
    const cp = require('node:child_process');
    const data = cp.execFileSync('git', ['show', '76fee4473b5abc149f717949411ddacdc630b4d8:assets/short-sword.png'], {cwd:root,maxBuffer:8e6});
    const asset = 'validation-reference://76fee44/short-sword.png';
    loaded.set(asset, await raster.loadImage(data));
    referenceSword = {id:'short-sword',category:'weapon',name:'Espada de guarda reta',damage:{min:1,max:5},icon:asset,weaponSprite:asset};
  }
  return referenceSword;
}
module.exports = { setup, itemName, historicalShortSword };
