"use strict";
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),out=path.join(root,'docs/criacao/faixa-continua-20261212');
const css=['creation.css','titles.css'].map(file=>fs.readFileSync(path.join(root,file),'utf8')).join('\n');
function declarations(selector){
 const start=css.indexOf(selector+' {');assert(start>=0,selector);
 return Object.fromEntries(css.slice(start+selector.length+2,css.indexOf('}',start)).replace(/\/\*[\s\S]*?\*\//g,'').split(';').map(s=>s.split(':').map(p=>p.trim())).filter(p=>p.length===2));
}
function length(value,base){
 const formula=value.replace(/^calc\((.*)\)$/,'$1').replace(/([\d.]+)%/g,(_,v)=>String(Number(v)*base/100));
 assert(/^[\d.\s+*/()-]+$/.test(formula),value);return Function('return ('+formula+')')();
}
function rect(selector,w,h){
 const r=declarations(selector);
 return {x:length(r.left,w),y:length(r.top,h),w:length(r.width,w),h:length(r.height,h)};
}
function statRowGeometry(height,width=height*7/4){
 const p=rect('#character-create .creation-stat-panel',width,height),rows=[];
 for(const name of ['creation-primary-stats','creation-resistances']){
  const selector='#character-create .'+name,r=rect(selector,p.w,p.h),grid=declarations(selector);
  const n=Number(grid['grid-template-rows'].match(/repeat\((\d+),1fr/)[1]);
  const gap=length(grid['row-gap']??grid.gap,r.h),size=(r.h-gap*(n-1))/n;
  for(let i=0;i<n;i++){
   const top=p.y+r.y+i*(size+gap);
   rows.push({x:p.x+r.x,width:r.w,top,height:size,center:top+size/2});
  }
 }
 return rows;
}
function titleGeometry(w,h){
 const p=rect('.creation-titles',w,h),grid=declarations('#title-slots');
 assert.match(grid['grid-template-columns'],/repeat\(7,/);assert.match(grid['grid-template-rows'],/repeat\(5,/);
 const [top,pad,bottom]=grid.inset.match(/calc\([^)]+\)/g);
 const [gy,gx]=grid.gap.match(/calc\([^)]+\)/g);
 const width=p.w-2*length(pad,p.w),height=p.h-length(top,p.h)-length(bottom,p.h);
 const dy=length(gy,height),dx=length(gx,width),sw=(width-dx*6)/7,sh=(height-dy*4)/5;
 const slots=[];
 for(let row=0;row<5;row++)for(let col=0;col<7;col++){
  slots.push({x:p.x+length(pad,p.w)+col*(sw+dx),y:p.y+length(top,p.h)+row*(sh+dy),w:sw,h:sh});
 }
 // The last slot occupies the left end. Return rectangles in DOM order.
 slots.push(...slots.splice(28,1));
 return slots;
}
function main(){
 const checks=[];
 assert(!css.includes('#title-slots::before')&&!css.includes('#title-slots::after'));
 assert(css.includes('.title-slot:nth-child(35) { grid-column:1;grid-row:5; }'));
 for(const width of [908,925,1160,1672]){
  const w=width-2,h=(width-12)*4/7+10,u=width/1659;
  const p=rect('#character-create .creation-stat-panel',w,h),titles=rect('.creation-titles',w,h);
  const rows=statRowGeometry(h,w),slots=titleGeometry(w,h);
  assert.equal(rows.length,11);assert.equal(slots.length,35);
  const rowHeight=length(declarations('#character-create .customize fieldset').height,h);
  const [race,job]=['race','class'].map(k=>length(declarations('#character-create .creation-'+k).top,h));
  assert(p.x+p.w<w*.4 && p.y+p.h<race);
  assert(race+rowHeight<job && job+rowHeight<titles.y && titles.y+titles.h<h*.91);
  assert(rows[0].x+rows[0].width<rows[7].x);
  for(const [i,row] of rows.entries()){
   const reference=i<7?155.5+29*i:169+49*(i-7);
   assert(Math.abs(row.center-reference*h/948)<.01);
   assert(row.height>21*u*1.08 && row.top+row.height<p.y+p.h);
  }
  for(const [name,source]of Object.entries({fire:598,ice:640,poison:682,lightning:726})){
   assert.equal(Number(declarations('.creation-resistances .'+name)['--band']),source);
  }
  assert.equal(slots[28].x,slots[1].x);assert.equal(slots[29].x,slots[2].x);
  assert.equal(slots[34].x,slots[0].x);assert.equal(slots[33].x,slots[6].x);
  assert.equal(new Set(slots.map(s=>s.x+','+s.y)).size,35);
  assert(slots[0].y>titles.y+69*u && slots[32].y+slots[32].h<titles.y+titles.h-20*u);
  assert(slots[0].h>=Math.min(16,Math.max(10,width*.0135))+2);
  checks.push({width,rows:rows.length,slots:slots.length,lastRow:slots.slice(28)});
 }
 fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'alignment.json'),JSON.stringify(checks,null,2)+'\n');
 console.log('CSS geometry: 11 rows, 35 slots, 4 widths');
}
if(require.main===module)main();
module.exports={statRowGeometry,titleGeometry,rect};
