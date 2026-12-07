"use strict";
const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert/strict');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath)]}));
const {rowCuts,columnCuts}=require('./human-personality-grid.cjs');
const race=process.argv[2];assert(['human','draconic-personalizado'].includes(race));
const jobs=process.argv.slice(3).length?process.argv.slice(3):['guardian','elementalist','alchemist','berserker','healer','blacksmith','scholar','monk','accumulator'];
const root=path.resolve(__dirname,'..'),warnings=[];let sources=0,cells=0,hands=0;
async function main(){for(const job of jobs){const dir=path.join(root,'assets/characters/'+race+'-'+job);assert(!job.includes('adventurer'));const identity=JSON.parse(fs.readFileSync(path.join(dir,'identity.json')));assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,'identity.png'))).digest('hex'),identity.sha256);
const selectionFile=path.join(dir,'source-selection.json'),selection=fs.existsSync(selectionFile)?JSON.parse(fs.readFileSync(selectionFile)):{};
for(const key of ['east','south','north','southeast','northeast','lateral-first','lateral-opposite']){const file=path.join(dir,selection[key]||'sources/'+key+'.png'),receipt=JSON.parse(fs.readFileSync(file.replace(/\.png$/,'.json')));assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),receipt.sha256,key+' source hash');const rows=key.startsWith('lateral')?2:3,cols=rows,cuts=await rowCuts(file,rows),{data,info}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true});let transparent=0;for(let i=3;i<data.length;i+=4)if(data[i]<8)transparent++;assert(transparent/(info.width*info.height)>.25,key+' transparent background');
for(let r=0;r<rows;r++){const xc=await columnCuts(file,cuts[r],cuts[r+1]-cuts[r],cols);for(let c=0;c<cols;c++){let l=info.width,t=info.height,right=-1,b=-1;for(let y=cuts[r];y<cuts[r+1];y++)for(let x=xc[c];x<xc[c+1];x++)if(data[(y*info.width+x)*4+3]>32){l=Math.min(l,x);right=Math.max(right,x);t=Math.min(t,y);b=Math.max(b,y);}assert(right>=l,'empty sourcecell');const margins=[l-xc[c],t-cuts[r],xc[c+1]-1-right,cuts[r+1]-1-b];assert(margins.every(n=>n>0),job+'/'+key+'/'+r+','+c+' clipped '+margins);if(margins.some(n=>n<8))warnings.push({job,key,r,c,margins});cells++;}}
sources++;}
const inspection=JSON.parse(fs.readFileSync(path.join(dir,'hand-inspection.json')));assert(inspection.inspection.anatomical);assert.equal(inspection.points,53);assert.equal(inspection.requiresFinalOverlayReview,false);hands+=53;
}
const result={passed:true,race,classes:jobs,sources,cells,hands,warnings,sourceOnly:true,nativeBrowser:false};const pub=race==='human'?'previews/races/human-personalidade-20261206':'previews/races/draconic-personalidade-20261206';fs.writeFileSync(path.join(root,pub,'sources-check-'+(jobs.length===9?'all':jobs.join('-'))+'.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));}
main().catch(e=>{console.error(e);process.exitCode=1});
