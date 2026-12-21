"use strict";
// Só lê os RGBA da arte e marcos anotados independentemente. Unidades da célula 320 × 288.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(process.execPath),__dirname]}));
const sha=b=>require('node:crypto').createHash('sha256').update(b).digest('hex');
const round=x=>Math.round(x*10)/10, mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
function sample(image,poses,regions){
 const {width,height,data}=image,k=height/288;
 assert([.5,1].includes(k)&&width===2560*k&&data.length===width*height*4);
 const measures=[];
 for(let i=0;i<8;i++){
  const m=poses['5:'+i],index=(x,y)=>4*(Math.floor(y*k)*width+i*320*k+Math.floor(x*k));
  function light([x,y]){
   const L=[];for(let v=Math.floor((y-7)*k);v<=Math.floor((y+7)*k);v++)
    for(let u=Math.floor((x-7)*k);u<=Math.floor((x+7)*k);u++){
     const n=index(u/k,v/k);if(data[n+3]>=220)L.push(.2126*data[n]+.7152*data[n+1]+.0722*data[n+2]);
    }
   if(L.length<130*k*k)return null;
   L.sort((a,b)=>a-b);return {avg:round(mean(L)),p90:round(L[Math.floor(.9*L.length)])};
  }
  // Cortes normais no meio do trecho de roupa. Perto dos pés a dobra altera a medida.
  function thickness([x,y],[u,v],fractions){
   const len=Math.hypot(u-x,v-y);if(!len)return null;
   const values=[];
   for(const t of fractions){
    const a=x+(u-x)*t,b=y+(v-y)*t;
    if(data[index(a,b)+3]<128)continue;
    let total=0;for(const sign of [-1,1]){
     let r=.25;while(r<45&&data[index(a+sign*r*(v-y)/len,b-sign*r*(u-x)/len)+3]>=128)r+=.25;
     total+=r;
    }
    if(total<45)values.push(total);
   }
   return values.length>=3?round(values.sort((a,b)=>a-b)[Math.floor(values.length/2)]):null;
  }
  const row={};
  for(const side of ['near','far']){
   const knee=m['knee'+(side==='near'?'Near':'Far')],boot=m[side];
   if(!knee||!boot||!m.hip){row[side]=null;continue}
   row[side]={light:light(knee),kneeX:round(knee[0]-m.hip[0])};
   if(['reach','flight'].includes(m.support)){
    row[side].thigh=thickness(m.hip,knee,[.57,.61,.65,.69,.73,.77,.81]);
    row[side].calf=thickness(knee,boot,[.12,.16,.20,.24,.28,.32,.36]);
   }
  }
  measures.push(row);
 }
 const materials=require('./materiais.cjs').measure(image,regions);
 return {measures,materials};
}
function compare(a,b){
 const flags=[];
 for(let i=0;i<8;i++){
  function flag(kind,obs){flags.push({pose:'5:'+i,kind,obs})}
  for(const side of ['near','far']){
   const base=a.measures[i][side],now=b.measures[i][side];
   if(!base?.light||!now?.light){flag('pendente',side);continue}
   if(Math.abs(now.light.avg-base.light.avg)>12||Math.abs(now.light.p90-base.light.p90)>18)flag('luz',side);
   if(Math.abs(now.kneeX-base.kneeX)>18)flag('posição do joelho',side);
   for(const part of ['thigh','calf']){
    if(!(part in base))continue;
    if(!base[part]||!now[part])flag('pendente',side+' '+part);
    else if(Math.abs(now[part]/base[part]-1)>.20)flag('espessura',side+' '+part);
   }
  }
  for(const part of ['thigh','calf']){
   const widths=['near','far'].map(s=>b.measures[i][s]?.[part]);
   if(widths.every(Boolean)&&Math.max(...widths)/Math.min(...widths)>=1.25)flag('assimetria',part);
  }
  for(const name of Object.keys(a.materials)){
   const A=a.materials[name].samples[i],B=b.materials[name].samples[i];
   if(['light','rg','gb'].some(key=>Math.abs(A[key]-B[key])>5))flag('material',name);
  }
 }
 return flags;
}
async function inspect(file,annotations,regions){
 const bytes=fs.readFileSync(file),{data,info}=await sharp(bytes).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const digest=sha(bytes);
 assert.equal(digest,info.height===144?annotations.sha256:annotations.fullHash,'Conferir marcos e assinatura da folha '+file);
 return {lossless:bytes.toString('ascii',12,64).includes('VP8L'),...sample({...info,data},annotations.poses,regions)};
}
// Transparência integral pode receber RGB diferente pelo codificador WebP.
function changedCells(before,after,width){
 assert([2560,1280].includes(width));
 const height=width*288/2560,frame=width/8;
 assert.equal(before.length,width*height*4);assert.equal(after.length,before.length);
 const changed=[];
 for(let i=0;i<8;i++){
  rows: for(let y=0;y<height;y++){
   const start=4*(y*width+frame*i);
   for(let b=start;b<start+frame*4;b+=4){
    if(!before[b+3]&&!after[b+3])continue;
    if(before.readUInt32LE(b)!==after.readUInt32LE(b)){changed.push(i);break rows}
   }
  }
 }
 return changed;
}
module.exports={sample,compare,inspect,changedCells};
if(require.main===module)(async()=>{
 const root=path.resolve(__dirname,'../../../..'),dir=path.join(root,'docs/arte/revisao-sprites');
 const orig=path.join(dir,'aventureiro-lateral-05/base');
 const regions=require(path.join(root,'assets/characters/lateral-run-eight/materials-adventurer.json'));
 const ref={...require('../references/marcos-laterais.json')['human-adventurer'],fullHash:'831a3ad2e20eb0301205fd997624e55c14036de0aa656f2071a7cdf638f2699f'};
 const target=process.argv[2]||path.join(dir,'aventureiro-lateral-06'),marcos=JSON.parse(fs.readFileSync(path.join(target,'marcos.json'),'utf8'));
 if(!process.argv[2])marcos.fullHash='400f3dd7c4c8ac52c9a895f5065955040d1a1e144128e1deff21723dbfad9887';
 for(const suff of ['','.50']){
  const tail=suff?'-50.webp':'.webp';
  const a=await inspect(path.join(orig,'original'+tail),ref,regions),b=await inspect(path.join(target,'previa'+tail),marcos,marcos.regions||regions);
  const flags=compare(a,b);
  if(process.argv[3]){
   const expected=process.argv[3].split(',').map(Number).sort((x,y)=>x-y);
   assert(expected.every(i=>Number.isInteger(i)&&i>=0&&i<8)&&new Set(expected).size===expected.length);
   const rgba=f=>sharp(f).ensureAlpha().raw().toBuffer();
   const changed=changedCells(await rgba(path.join(orig,'original'+tail)),await rgba(path.join(target,'previa'+tail)),suff?1280:2560);
   assert.deepEqual(changed,expected,'Divergência entre poses autorizadas e poses alteradas');
   assert(b.lossless,'Entregar a prévia sem perdas');
   console.log('Alterações visíveis em',changed);
  }
  console.log(tail,'sem perdas',b.lossless,process.argv[2]?flags:[...new Set(flags.map(f=>f.kind))]);
  if(!process.argv[2]){
   assert(compare(a,a).every(f=>f.kind==='assimetria'&&f.pose==='5:0'&&suff));
   if(!suff)assert(flags.some(f=>f.kind==='assimetria'&&f.pose==='5:0'));
   assert(flags.some(f=>f.kind==='luz'&&f.pose==='5:1'));
   assert(flags.some(f=>f.kind==='material'));
   assert(flags.some(f=>f.kind==='posição do joelho'));
   assert.equal(b.lossless,!suff);
   const w=suff?1280:2560,src=Buffer.alloc(w*w*288/2560*4),dst=Buffer.from(src);
   dst[0]=255;
   assert.deepEqual(changedCells(src,dst,w),[]);
   for(const i of [0,4,7])dst[(i+1)*w/2-1]=1;
   assert.deepEqual(changedCells(src,dst,w),[0,4,7]);
   const large=structuredClone(a);large.measures[0].near.calf*=1.5;
   assert(compare(a,large).some(f=>f.kind==='espessura'&&f.pose==='5:0'));
  }
 }
})().catch(err=>{console.error(err);process.exitCode=1});