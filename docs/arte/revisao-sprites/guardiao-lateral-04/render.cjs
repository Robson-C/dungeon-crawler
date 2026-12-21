"use strict";
// Avaliação isolada da lateral 04 com as duas verificações da skill local.
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const {check,hash,local,root,read,json,write,sharp}=require("./preparar.cjs");
const sk=path.join(root,".agents/skills/chaos-crawl-revisao-sprites/scripts");
const central=sk;
const mod=path.join(central,"biomecanica.cjs");
const {review}=require(mod),{page}=require(path.join(central,"painel-biomecanica.cjs"));
const {patch,compare,travel}=require(path.join(sk,"continuidade.cjs"));
const {alternancia,anatomy}=require(path.join(sk,"lateral.cjs"));
const r=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath),root]}));
const out=(file,obj)=>write(file,JSON.stringify(obj,null,2)+"\n");
const asset=json("marcos.json"),{samples,lateralHands}=json("recortes.json");
const original="../guardiao-lateral-01/base/";
const pose=Object.values(asset.poses);
const marks={feet:pose.map(({near,far})=>({near,far})),freeArm:pose.map(p=>[...p.free,...p.hip])};
async function imageData(file){
  const {data,info}=await sharp(read(file)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  return {width:info.width,height:info.height,data};
}
// Reaproveita o leitor de transformações da skill em contexto isolado.
// Não chama o exportador de revisões ativas e não grava no atlas do jogo.
const script=path.join(sk,"revisar.cjs");
const head=fs.readFileSync(script,"utf8").split("async function mainReview(){")[0];
assert(head.includes("function sample()"));
const render=vm.compileFunction(head+`
return (async()=>{
  cache.set(lateral,await raster.loadImage(atlasBuffer));
  for(const f of [main,sword])cache.set(f,await raster.loadImage(path.join(root,f)));
  reg=run("humanGuardianRegistration");
  reg.lateralHands=hands;
  art=run("createGameplayArt()");
  const sheets=["full","bare"].map(()=>surface(W*8,H*2));
  const small=surface(8*W/4,H/4),p=small.getContext("2d");
  p.fillStyle=bodyColor;p.fillRect(0,0,small.width,small.height);
  for(const [j,d] of [0,4].entries()){
    const corrida=[];
    for(let i=0;i<8;i++){
      const idx=render(d,5,i,i*4.5,null);
      const {meta,full,bare}=cells[idx];
      assert.equal(meta.pose,"5:"+i);
      assert(meta.contact>0&&meta.visible>65);
      corrida.push([idx,4500/step]);
      [full,bare].forEach((c,k)=>sheets[k].getContext("2d").drawImage(c,i*W,j*H));
      if(j===0)p.drawImage(full,i*W/4,0,W/4,H/4);
    }
    sequences[dirs[d]]={corrida};
  }
  const data={id,W,H,speed:step,weapon:weapon.id,sequences,frames:cells.map(c=>c.meta),hashes:{[lateral]:createHash("sha256").update(atlasBuffer).digest("hex")}};
  return {data,sheets,small,cells};
})();`,["require","__dirname","process","atlasBuffer","hands"],{filename:script});
const simulate=(bytes,hands)=>render(require("node:module").createRequire(script),sk,{argv:["node",script,"human-guardian","previa-sem-aplicacao"],execPath:process.execPath},bytes,hands);
async function main(){
  check();
  const oldHands=vm.runInNewContext(read(original+"registration.js").toString()+"\nhumanGuardianRegistration.lateralHands");
  const old=await simulate(read(original+"human-guardian-lateral.webp"),oldHands);
  const now=await simulate(read("previa-50.webp"),lateralHands);
  const report=review(now.data,asset); assert(report.views,report.reason);
  assert.deepEqual(report.views.L.rows,report.views.O.rows);
  const mat=await imageData("previa.webp"),ref=await imageData(original+"guardian.webp");
  const cloth=samples.map((s,i)=>{
    const rgb=patch(mat,i,[...s,2]),control=patch(ref,0,[180,184,2]);
    return {i,rgb,control,...compare(control,rgb)};
  });
  const {profile}=require(path.join(sk,"continuidade.cjs")),box=[100,20,220,73];
  const widths=img=>pose.map((_,i)=>profile(img,i,box));
  const profiles={box,original:widths(ref),rejected:widths(await imageData("../guardiao-lateral-02/base/guardian.webp")),candidate:widths(mat)};
  const observations=json("observacoes.json");
  const identity=require(path.join(sk,"identidade-pernas.cjs")).inspect(report,observations);
  console.log(identity,profiles,report.views.L.rows.flatMap(v=>v.flags));

  const audit={biomecanicaSha256:hash(fs.readFileSync(mod)),report,profiles,cloth,identity,travel:travel(marks.feet),pairs:alternancia(marks.feet),body:anatomy(marks),...now.data};
  console.log("Tempo",now.data.sequences.L.corrida[0][1],"ms",report.status,report.views.L.rows.map(a=>[a.pose,a.flags,a.missing,a.drift]),"pares",audit.pairs,"cor",cloth.map(c=>[c.status,c.rgb]),audit.body);
  out("medidas.json",audit);
  const frames=now.sheets.map(c=>c.toDataURL("image/png"));
  write("biomecanica.html",page([{title:"Guardião · prévia 04",report,films:frames}]));
  const gallery=r.createCanvas(4*272,2*224),g=gallery.getContext("2d");
  for(const [i,c] of now.cells.slice(0,8).entries()){
    const x=i%4*272,y=(i>>2)*224;
    g.fillStyle=i%2===i>>2?"#112128":"#142930";g.fillRect(x,y,272,224);
    g.drawImage(c.full,x,y);g.fillStyle="#ffda93";g.font="bold 15px Arial";g.fillText("5:"+i,x+12,y+24);
  }
  write("quadros.png",gallery.toBuffer("image/png"));
  for(const [file,result] of [["original",old],["previa",now]])for(const [index,s] of result.sheets.entries())
    write(file+(index?"-sem":"-com")+".png",s.toBuffer("image/png"));
  write("reduzido.png",now.small.toBuffer("image/png"));
  // Sobreposição opcional de centros de joelhos e botas, desenhada só no visor.
  const strip=r.createCanvas(2176,448),ctx=strip.getContext("2d");
  for(let i=0;i<8;i++)for(let j=0;j<2;j++){
    const scale=8*21/236;
    ctx.save();ctx.translate(i*272+136,j*224+200);ctx.scale(j?-scale:scale,scale);
    const obs=observations.poses["5:"+i];
    for(const [side,color] of [["far","#ffa748"],["near","#62e1c2"]]){
      ctx.lineWidth=3;ctx.strokeStyle=ctx.fillStyle=color;
      const {knee,boot}=obs[side];
      ctx.beginPath();ctx.moveTo(knee[0]-160,knee[1]-264);ctx.lineTo(boot[0]-160,boot[1]-264);ctx.stroke();
      for(const [x,y] of [knee,boot]){ctx.beginPath();ctx.arc(x-160,y-264,6,0,Math.PI*2);ctx.fill();}
    }
    ctx.restore();
  }
  write("destaque.png",strip.toBuffer("image/png"));
  const w=272,h=224,animation=r.createCanvas(w,h*8),a=animation.getContext("2d");
  for(const [i,c] of now.cells.slice(0,8).entries()){
    a.fillStyle="#112128";a.fillRect(0,i*h,w,h);a.drawImage(c.full,0,i*h);
  }
  for(const [file,delay] of [["normal",[63,62,63,62,63,62,63,62]],["lento",Array(8).fill(250)]]){
    const buf=await sharp(Buffer.from(a.getImageData(0,0,w,h*8).data),{raw:{width:w,height:h*8,channels:4,pageHeight:h}}).webp({loop:0,delay,lossless:true}).toBuffer();
    assert.equal((await sharp(buf,{animated:true}).metadata()).pages,8);
    write(file+".webp",buf);
  }
  const pair=r.createCanvas(2*w,h*8),p=pair.getContext("2d");
  for(let i=0;i<8;i++){
    p.drawImage(animation,0,i*h,w,h,0,i*h,w,h);p.drawImage(animation,0,i*h,w,h,w,i*h,w,h);
    p.globalAlpha=.60;p.drawImage(strip,w*i,0,w,h,w,i*h,w,h);p.globalAlpha=1;
    p.font="bold 14px Arial";p.fillStyle="#ffde9b";p.fillText("5:"+i,12,i*h+22);
    p.fillStyle="#62e1c2";p.fillText("Próxima",w+12,i*h+22);p.fillStyle="#ffa748";p.fillText("Distante",w*2-77,i*h+22);
  }
  write("passada.webp",await sharp(Buffer.from(p.getImageData(0,0,w*2,h*8).data),{raw:{width:2*w,height:h*8,channels:4,pageHeight:h}}).webp({loop:0,delay:Array(8).fill(250),lossless:true}).toBuffer());
  check();
}
main().catch(err=>{console.error(err);process.exitCode=1});
