"use strict";
const path=require('path'),sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
// Source sheets can have slightly unequal rows. Find empty gutters near each
// nominal boundary, preserving whole painted bodies rather than cutting skulls.
async function rowCuts(file,rows){const {data,info}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true}),counts=new Uint32Array(info.height);for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++)if(data[(y*info.width+x)*4+3]>128)counts[y]++;const cuts=[0];for(let i=1;i<rows;i++){const ideal=i*info.height/rows,radius=Math.round(info.height/rows*.13),lo=Math.max(cuts.at(-1)+20,Math.round(ideal-radius)),hi=Math.min(info.height-20,Math.round(ideal+radius)),scores=[];for(let y=lo;y<=hi;y++){let score=0;for(let yy=y-2;yy<=y+2;yy++)score+=counts[yy]||0;scores.push([y,score]);}const min=Math.min(...scores.map(s=>s[1])),limit=Math.max(2,min*1.12),runs=[];let current=[];for(const [y,score]of scores){if(score<=limit)current.push(y);else if(current.length){runs.push(current);current=[];}}if(current.length)runs.push(current);runs.sort((a,b)=>b.length-a.length||Math.abs(a[a.length>>1]-ideal)-Math.abs(b[b.length>>1]-ideal));cuts.push(runs[0][runs[0].length>>1]);}cuts.push(info.height);return cuts;}
// Some painted capes extend across the nominal equal-column divider. Find the
// actual transparent gutter in each row rather than importing a neighbour's cape.
async function columnCuts(file,top,height,columns){
 const {data,info}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const counts=new Uint32Array(info.width);
 for(let y=top;y<top+height;y++)for(let x=0;x<info.width;x++)if(data[(y*info.width+x)*4+3]>128)counts[x]++;
 const cuts=[0];
 for(let i=1;i<columns;i++){
  const ideal=i*info.width/columns,radius=Math.round(info.width/columns*.25),scores=[];
  for(let x=Math.max(cuts.at(-1)+20,Math.round(ideal-radius));x<=Math.min(info.width-20,Math.round(ideal+radius));x++){
   let score=0;for(let xx=x-1;xx<=x+1;xx++)score+=counts[xx]||0;scores.push([x,score]);
  }
  const min=Math.min(...scores.map(s=>s[1])),runs=[];let run=[];
  for(const[x,s]of scores){if(s<=Math.max(1,min))run.push(x);else if(run.length){runs.push(run);run=[];}}
  if(run.length)runs.push(run);runs.sort((a,b)=>b.length-a.length||Math.abs(a[a.length>>1]-ideal)-Math.abs(b[b.length>>1]-ideal));
  cuts.push(runs[0][runs[0].length>>1]);
 }
 cuts.push(info.width);return cuts;
}
module.exports={rowCuts,columnCuts};
