const sharp=require("sharp"),m=require("../../../../assets/characters/runtime-50/manifest.json"),assert=require("assert/strict");
(async()=>{for(const [id,X,Y] of [["human-adventurer",190,70],["human-blacksmith",184,62],["human-accumulator",180,64]]){
const f=m.characters[id].main;
for(const [s,file] of [[1,f],[.5,m.sources[f].file]]){
const w=320*s,h=288*s,b=await sharp(__dirname+"/../../../../"+file).extract({left:w,top:h*3,width:4*w,height:h}).ensureAlpha().raw().toBuffer(),a=[],face=[];
for(let i=0;i<4;i++){
for(let y=0;y<80*s;y++){let n=0;for(let x=140*s;x<230*s;x++)if(b[4*(y*4*w+i*w+x)+3]>150)n++;if(n>=5*s){a.push(y);break}}
let best=Infinity;
for(let dy=-4*s;dy<=10*s;dy++)for(let dx=-6*s;dx<=6*s;dx++){
let err=0;
for(let y=(Y-12)*s;y<(Y+12)*s;y++)for(let x=(X-14)*s;x<(X+12)*s;x++){
const j=4*(4*w*y+x),k=j+4*(4*w*dy+dx+i*w);
for(let c=0;c<3;c++)err+=(b[j+c]-b[k+c])**2
}
if(err<best){best=err;face[i]=[dx,dy]}
}}
console.log(id,s,a,face);
assert.deepEqual(a.map(y=>y-a[0]).map((v,i)=>Math.abs(v-(i%2)*6*s)<= (s===1?0:1)),[true,true,true,true]);
assert(face.every((p,i)=>Math.abs(p[1]-(i%2)*6*s)<=1))
}}})()
