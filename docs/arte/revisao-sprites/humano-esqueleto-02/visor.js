"use strict";
(()=>{
 const $=id=>document.getElementById(id),M=Master;
 const names={W:"Lateral esquerda",NW:"Diagonal superior esquerda",N:"Cima",NE:"Diagonal superior direita",E:"Lateral direita",SE:"Diagonal inferior direita",S:"Baixo",SW:"Diagonal inferior esquerda"};
 const modes=["idle","run","attack"],keys=Object.keys(names);
 let dir="E",mode="run",index=0,playing=true,origin={mode:"run",index:0},last=0,timer=0;
 const list=()=>M.get(dir,mode),source=()=>M.get(dir,origin.mode)[origin.index];
 const label=f=>f.mode==="idle"?"Repouso":f.mode==="run"?"Corrida · "+(f.index+1):["Preparação","Contato","Saída","Retorno"][f.index];
 function options(){return {mirror:!!M.flip[dir],blade:$("blade").checked,color:$("color").checked,guides:$("guides").checked,xray:$("xray").checked,only:$("only").value}}
 function figure(c,f){
   const g=c.getContext("2d");g.clearRect(0,0,c.width,c.height);g.save();g.scale(c.width/420,c.height/328);g.translate(50,8);M.render(g,f,options());g.restore();
 }
 function plan(f){
   const g=$("plan").getContext("2d"),b=f.body,a=f.a*Math.PI/180,m=M.flip[dir]?-1:1;
   const point=([x,y])=>[180+m*(x*Math.cos(a)-y*Math.sin(a))*.72,160+(x*Math.sin(a)+y*Math.cos(a))*.72];
   function line(u,v,c,w){g.beginPath();g.moveTo(...point(u));g.lineTo(...point(v));g.strokeStyle=c;g.lineWidth=w;g.stroke()}
   function dot(v,c){g.beginPath();g.arc(...point(v),7,0,7);g.fillStyle=c;g.fill()}
   g.clearRect(0,0,360,320);g.lineCap="round";g.setLineDash([7,11]);line(b.near.shoulder,[b.near.shoulder[0]+175,b.near.shoulder[1]],"#77989d",3);g.setLineDash([]);
   line(b.near.shoulder,b.far.shoulder,"#b9c9ca",15);
   for(const k of ["near","far"]){
     const l=b[k],c=$("color").checked?(k==="near"?"#62dfbf":"#ffc379"):"#d1ddd9";
     line(l.shoulder,l.elbow,c,7);line(l.elbow,l.hand,c,6);dot(l.hand,c);dot(l.shoulder,c);line(l.heel,l.toe,c,9);
   }
   if($("blade").checked)line(b.near.hand,b.tip,"#ffdc8a",5);
 }
 function press(el,flag){el.setAttribute("aria-pressed",String(flag))}
 function show(refresh=true){
   const items=list(),f=items[index],before=index===0&&mode==="attack"?source():items[(index+items.length-1)%items.length];
   $("heading").textContent=names[dir];$("prevLabel").textContent=label(before);$("nowLabel").textContent=label(f);
   $("status").textContent=(index+1)+" / "+items.length;
   $("phase").textContent=label(f);$("play").textContent=playing?"Pausar":"Reproduzir";
   $("detail").textContent="Apoio do lado armado · "+f.body.near.contact+"   /   Lado oposto · "+f.body.far.contact;
   modes.forEach(k=>press($(k),mode===k));keys.forEach(k=>press($("dir"+k),dir===k));
   figure($("prev"),before);figure($("now"),f);plan(f);
   const strip=$("frames");
   if(refresh){
     strip.replaceChildren();strip.style.setProperty("--n",Math.max(items.length,4));
     items.forEach((item,i)=>{
       const btn=document.createElement("button"),c=document.createElement("canvas");c.width=315;c.height=246;
       figure(c,item);btn.append(c,label(item));btn.onclick=()=>{playing=false;index=i;timer=0;show(false)};strip.append(btn);
     });
   }
   Array.from(strip.children).forEach((b,i)=>press(b,i===index));
 }
 function change(next){
   if(next==="attack"&&mode!=="attack")origin={mode,index};
   if(next==="run")playing=true;
   if(next==="idle")playing=false;
   mode=next;index=timer=0;show();
 }
 keys.forEach((k,i)=>{
   const b=document.createElement("button");b.id="dir"+k;b.textContent="←↖↑↗→↘↓↙"[i];b.title=names[k];
   b.onclick=()=>{
     const n=list().length,old=M.get(dir,origin.mode).length;dir=k;
     index=Math.floor(index*list().length/n);origin.index=Math.floor(origin.index*M.get(dir,origin.mode).length/old);
     timer=0;show();
   };
   $("dirs").append(b);
 });
 for(const k of modes)$(k).onclick=()=>change(k);
 for(const k of ["color","blade","guides","xray","only"])$(k).onchange=()=>show();
 $("play").onclick=()=>{if(mode==="idle")return change("run");playing=!playing;timer=0;show(false)};
 function advance(delta,auto){
   if(!auto){playing=false;timer=0}
   if(mode==="attack"&&index===3&&delta===1){
     mode=origin.mode;index=origin.index;if(mode==="idle")playing=false;show();return;
   }
   index=(index+delta+list().length)%list().length;show(false);
 }
 $("next").onclick=()=>advance(1,false);$("back").onclick=()=>advance(-1,false);
 document.addEventListener("keydown",e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==="SELECT")return;
   const id={ArrowLeft:"back",ArrowRight:"next",Space:"play",KeyA:"attack",KeyR:"run",KeyP:"idle"}[e.code];
   if(id){e.preventDefault();$(id).onclick()}
 });
 function tick(t){
   if(playing){
     timer+=Math.min(100,t-last)*Number($("speed").value);
     const interval=mode==="attack"?[155,105,115,160][index]:500/list().length;
     if(timer>=interval){timer-=interval;advance(1,true)}
   }
   last=t;requestAnimationFrame(tick);
 }
 show();requestAnimationFrame(tick);
})();
