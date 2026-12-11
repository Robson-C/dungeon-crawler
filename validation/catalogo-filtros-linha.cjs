'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),Module=require('module');
const raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'..'),out=path.join(root,'docs/catalogo/filtros-linha-20261211');
const {setup}=require('./catalogo-idiomas.cjs');
const css=fs.readFileSync(path.join(root,'catalog.css'),'utf8');
function block(selector){const start=css.indexOf(selector+' {');assert(start>=0,selector);return css.slice(start+selector.length+2,css.indexOf('}',start));}
function number(text,regexp){const match=text.match(regexp);assert(match,regexp.source);return Number(match[1]);}
function geometry(kind){
  const id=`catalog-${kind}-filters`,container=block('#'+id),button=block(`#game-catalog #${id} .catalog-plaque`);
  const width=1672*number(container,/width:([\d.]+)%/)/100,padding=number(button,/padding:0 calc\(([\d.]+)/);
  const count=kind==='item'?7:4,gap=kind==='item'?number(block('.catalog-filters'),/gap:calc\(([\d.]+)/):number(container,/gap:calc\(([\d.]+)/);
  const weights=Array.from({length:count},(_,i)=>kind==='item'&&i===3?number(block('#catalog-item-filters button:nth-child(4)'),/flex:([\d.]+)/):1);
  const free=width-gap*(count-1)-padding*2*count,total=weights.reduce((a,b)=>a+b,0);
  let x=1672*number(container,/left:([\d.]+)%/)/100;
  return weights.map(weight=>{const content=free*weight/total,outer=content+padding*2,rect={x,outer,content,padding};x+=outer+gap;return rect;});
}
async function main(){
  fs.mkdirSync(out,{recursive:true});
  const h=await setup(),{run,elements,document,inventory}=h,get=id=>elements.get(id);
  inventory.close();run('showMenu();stopGameClock();drawRoom=()=>{};drawMinimap=()=>{}');get('open-game-catalog').dispatch('click');
  const before=run('JSON.stringify({player,floor,runStats,runSeed,itemCatalog,abilityCatalog,enemyTypes})');
  const guard=block('#game-catalog :is(#catalog-item-filters,#catalog-skill-filters) button');
  for(const rule of ['white-space:nowrap','overflow-wrap:normal','word-break:normal','hyphens:none'])assert(guard.includes(rule),rule);
  assert(!/text-overflow|overflow:hidden/.test(guard),'Never truncate the label');
  const canvas=raster.createCanvas(1160,7*150),ctx=canvas.getContext('2d'),measure=raster.createCanvas(1,1).getContext('2d');
  const plate=await raster.loadImage(path.join(root,'assets/catalog/items/filter.png')),badge=await raster.loadImage(path.join(root,'assets/catalog/items/badge.png'));
  const reports=[];
  for(const [li,locale]of ['pt-BR','en','es','ru','zh-CN','de','fr'].entries()){
    run(`gameLanguage.set('${locale}')`);
    const texts=Object.fromEntries(['item','skill'].map(kind=>[kind,Array.from(get(`catalog-${kind}-filters`).children,n=>n.textContent)]));
    for(const view of ['items','skills']){
      get('catalog-tab-'+view).dispatch('click');const kind=view==='items'?'item':'skill',rects=geometry(kind),buttons=get(`catalog-${kind}-filters`).children;
      const fallback=buttons.map(n=>n.style.fontSize);
      for(const width of [925,1160,1672]){
        const scale=width/1672;get('game-catalog').bounds={width};
        document.defaultView={getComputedStyle:()=>({paddingLeft:String(rects[0].padding*scale),paddingRight:String(rects[0].padding*scale),borderLeftWidth:'0',borderRightWidth:'0'})};
        for(const [i,button]of buttons.entries())button.bounds={width:rects[i].outer*scale};
        run('gameCatalogView.refresh()');
        for(const [i,button]of buttons.entries()){
          assert.equal(button.textContent,texts[kind][i]);assert.equal(button.style.fontSize,fallback[i],'Hidden-panel fallback matches live content width');
          const size=Number(button.style.fontSize.match(/calc\((\d+)/)[1]);measure.font=`600 ${size}px Lora, "Catalog Noto Serif SC"`;
          const used=measure.measureText(button.textContent).width,available=rects[i].content-4;
          assert(used<=available+.01,`${locale} ${button.textContent}: ${used}>${available}`);
          assert(size>=16,'Current labels remain readable in the reference layout');
          reports.push({locale,kind,index:i,text:button.textContent,viewport:width,size,used,available});
          if(width===1160){
            const x=(rects[i].x-1672*.079)*scale+20,y=li*150+(kind==='item'?30:85),outer=rects[i].outer*scale;
            ctx.drawImage(kind==='item'?plate:badge,x,y,outer,40);ctx.font=`600 ${size*scale}px Lora, "Catalog Noto Serif SC"`;ctx.fillStyle='#ffe5b0';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(button.textContent,x+outer/2,y+20);
          }
        }
      }
      document.defaultView=undefined;get('game-catalog').bounds=undefined;for(const button of buttons)button.bounds=undefined;
    }
    ctx.font='14px Lora';ctx.fillStyle='#ffe5b0';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(locale,20,li*150+5);
  }
  assert.equal(run('JSON.stringify({player,floor,runStats,runSeed,itemCatalog,abilityCatalog,enemyTypes})'),before);
  run('stopGameClock();characterLoading.stop()');
  fs.writeFileSync(path.join(out,'filters-seven-languages.png'),canvas.toBuffer('image/png'));
  fs.writeFileSync(path.join(out,'filters.json'),JSON.stringify({labels:77,measurements:reports.length,viewports:[925,1160,1672],minSize:Math.min(...reports.map(r=>r.size)),namesUnchanged:true,nativeBrowser:false,reports},null,2));
  // Reuse the full translation/state regression, writing NEW evidence only.
  const file=path.join(__dirname,'catalogo-idiomas.cjs'),m=new Module(file,module);m.filename=file;m.paths=Module._nodeModulePaths(__dirname);
  m._compile(fs.readFileSync(file,'utf8').replace("docs/catalogo/idiomas-20261211'","docs/catalogo/filtros-linha-20261211'").replace('module.exports={setup};','module.exports={setup,main};'),file);
  await m.exports.main();
  console.log(JSON.stringify({labels:77,measurements:reports.length,minSize:Math.min(...reports.map(r=>r.size)),nativeBrowser:false}));
}
main().catch(error=>{console.error(error);process.exitCode=1});
