'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto'),sharp=require('sharp'),{createCanvas,loadImage}=require('@napi-rs/canvas');
process.chdir(__dirname);
const root='../../../../',prev='../humanos-diagonal-inferior-05-pintura-02/',m=require(root+'assets/characters/runtime-50/manifest.json');
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(root+f)).digest('hex');
const files=Object.keys(require(prev+'base.json')),snapshot=()=>Object.fromEntries(files.map(f=>[f,hash(f)]));
const raw={width:1280,height:288,channels:4},idx=(i,x,y)=>4*(y*1280+i*320+x);
const ids=['blacksmith','accumulator','adventurer'],names=['Ferreiro','Acumulador','Aventureiro'];
function top(a){return [0,1,2,3].map(i=>{for(let y=0;y<80;y++){let n=0;for(let x=140;x<230;x++)if(a[idx(i,x,y)+3]>150)n++;if(n>=5)return y}throw Error('silhueta')})}
const phase=a=>a.map(y=>y-a[0]);
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
function pose(a,offsets){
 const b=Buffer.from(a);
 // Rigid skull, collar follows with diminishing weight. The nearer arm stays fixed.
 offsets.forEach((dy,i)=>{
 for(let x=100;x<237;x++)for(let y=15;y<123;y++){
 const center=86+18*smooth((x-132)/54);
 const w=smooth((x-100)/38)*smooth((237-x)/28)*smooth((center+19-y)/35);
 if(!w)continue;
 const z=y-dy*w,j=idx(i,x,Math.floor(z)),f=z-Math.floor(z),d=idx(i,x,y);
 const u=a[j+3]*(1-f),v=a[j+7]*f;
 b[d+3]=Math.round(u+v);
 for(let c=0;c<3;c++)b[d+c]=u+v?Math.round((u*a[j+c]+v*a[j+c+4])/(u+v)):0;
 }});
 return b
}
async function main(){
 const before=snapshot(),a=[];
 for(const id of ids){
 const src=m.characters['human-'+id].main;
 assert.equal(hash(src),m.sources[src].sourceHash);
 a.push(await sharp(root+src).extract({left:320,top:864,width:1280,height:288}).ensureAlpha().raw().toBuffer())
 }
 const ref=top(a[2]),target=phase(ref);assert.deepEqual(target,[0,6,0,6]);
 const blade=await sharp('../humano-rig-diagonal-05/espadas.png').extract({left:0,top:0,width:1280,height:288}).png().toBuffer();
 const out=[],test=[];
 for(let k=0;k<2;k++){
 const base=top(a[k]),dy=target.map((n,i)=>base[0]-3+n-base[i]),b=pose(a[k],dy);
 assert.notDeepEqual(phase(base),target);assert.deepEqual(phase(top(b)),target);
 const eyes=[0,1,2,3].map(i=>{
 const x=k?186:189,y=k?68:64;
 for(let v=y-4;v<=y+4;v++)for(let u=x-4;u<=x+4;u++)assert.equal(a[k].readUInt32LE(idx(i,u,v)),b.readUInt32LE(idx(i,u,v+dy[i])));
 return y+dy[i]});
 test.push({name:names[k],base,dy,after:top(b),eyePatchCenter:eyes});
 for(let i=0;i<4;i++)for(let y=123;y<288;y++)assert(a[k].subarray(idx(i,0,y),idx(i,320,y)).equals(b.subarray(idx(i,0,y),idx(i,320,y))));
 const pair=Buffer.concat([a[k],b]),meta={...raw,height:576};
 const png=await sharp(pair,{raw:meta}).png().toBuffer();
 const armed=await sharp(png).composite([0,288].map(top=>({input:blade,left:0,top}))).png().toBuffer();
 fs.writeFileSync(ids[k]+'.png',png);fs.writeFileSync(ids[k]+'-arma.png',armed);
 out.push([await loadImage(png),await loadImage(armed)])
 }
 const arms=await sharp(a[2],{raw}).composite([{input:blade}]).png().toBuffer();
 const reference=await loadImage(arms);
 for(const mini of [false,true]){
 const c=createCanvas(mini?1280:960,mini?1152:640),g=c.getContext('2d');
 g.fillStyle='#14292e';g.fillRect(0,0,c.width,c.height);
 for(let k=0;k<2;k++)for(let i=0;i<4;i++)for(let r=0;r<2;r++){
 if(mini)for(let s=0;s<2;s++)for(let l=0;l<2;l++){
 g.save();g.translate((l*4+i)*160+80,(s*4+k*2+r)*144);g.scale(s?-1:1,1);
 g.drawImage(out[k][l],i*320,288*r,320,288,-80,0,160,144);g.restore();
 }
 else g.drawImage(out[k][0],i*320+103,288*r+14,120,80,i*240,(2*k+r)*160,240,160)
 }
 fs.writeFileSync(mini?'escala.png':'detalhe.png',c.toBuffer('image/png'))
 }
 const w=660,h=514,c=createCanvas(w,h*4),g=c.getContext('2d');
 for(let i=0;i<4;i++){
 g.save();g.translate(0,i*h);g.fillStyle='#0e2026';g.fillRect(0,0,w,h);
 g.textAlign='center';g.font='bold 19px Georgia';
 for(let j=0;j<3;j++){
 g.fillStyle=j===2?'#ffcf83':'#dfd2b9';g.fillText(['Aventureiro','Atual','Proposta'][j],110+220*j,26);
 for(let k=0;k<2;k++){
 let y=40+k*238;g.drawImage(j?out[k][1]:reference,320*i+40,j===2?288:0,240,288,220*j+20,y,180,216);
 if(j===2){g.fillStyle='#e7c48c';g.fillText(names[k],330,y+222)}
 }}g.restore()
 }
 fs.writeFileSync('quadro.png',c.toBuffer('image/png')); const data=Buffer.from(g.getImageData(0,0,w,h*4).data);
 for(let [n,delay] of [['ciclo',[120,130,120,130]],['lento',[500,500,500,500]]])await sharp(data,{raw:{width:w,height:h*4,pageHeight:h,channels:4}}).gif({loop:0,delay}).toFile(n+'.gif');
 assert.deepEqual(before,snapshot());console.log(ref,test);fs.writeFileSync('validacao.json',JSON.stringify({ref,test,before},null,2))
}
main().catch(e=>{console.error(e);process.exitCode=1})
