'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process');
const {createCanvas,GlobalFonts}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
GlobalFonts.registerFromPath(path.join(__dirname,'fonts/EBGaramond-ExtraBold.ttf'),'StoneA');
GlobalFonts.registerFromPath(path.join(__dirname,'fonts/IMFellEnglish.ttf'),'StoneB');
const engine=require('./lettering.js');
function element(tag){return {tag,children:[],events:{},value:'',append(...nodes){this.children.push(...nodes)},replaceChildren(){this.children=[]},addEventListener(name,fn){this.events[name]=fn}}}
const nodes={language:element('select'),custom:element('input'),variants:element('div'),state:element('footer')};nodes.language.value='pt';
const document={fonts:{load:async()=>[]},getElementById:id=>nodes[id],createElement:tag=>{
  if(tag!=='canvas')return element(tag);
  const canvas=createCanvas(1,1);canvas.attrs={};canvas.setAttribute=(k,v)=>canvas.attrs[k]=v;return canvas;
}};
(async()=>{
  const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8'),scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length,1);assert(!/fetch\(|https?:\/\//.test(html));
  await vm.runInNewContext(scripts[0][1],{document,StoneLettering:engine,Promise});
  const samples=[];
  for(const language of ['pt','fr','de']){
    nodes.language.value=language;nodes.language.events.change();
    assert.equal(nodes.variants.children.length,2);
    nodes.variants.children.forEach((column,v)=>column.children.slice(2).forEach((canvas,i)=>{
      assert.equal(canvas.attrs['aria-label'],`${engine.variants[v].name}: ${engine.labels[language][i]}`);
      samples.push(crypto.createHash('sha256').update(canvas.toBuffer('image/png')).digest('hex'));
    }));
  }
  nodes.custom.value='Outra palavra · Énergie';nodes.custom.events.input();
  assert(nodes.variants.children[0].children[4].attrs['aria-label'].endsWith(nodes.custom.value));
  assert.equal(new Set(samples).size,18);
  const root=path.resolve(__dirname,'../../..'),privateGit=cp.execFileSync('git',['rev-parse','--absolute-git-dir'],{cwd:root,encoding:'utf8'}).trim();
  const backup=path.join(privateGit,'codex-backups/tipografia-previa-20261211'),base=JSON.parse(fs.readFileSync(path.join(backup,'base.json')));
  for(const [name,hash] of Object.entries(base.runtime))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,name))).digest('hex'),hash,name+' alterado fora do escopo');
  for(const file of base.files)assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(backup,file.path))).digest('hex'),file.sha256);
  const report={previewOnly:true,runtimeFilesUnchanged:Object.keys(base.runtime).length,backupFilesVerified:base.files.length,controllerStates:3,renderedTitles:18,uniqueRenders:18,customText:true,externalRuntimeRequests:false,nativeBrowser:false};
  fs.writeFileSync(path.join(__dirname,'validacao.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
})();
