"use strict";

// This page has its own JS realm. Adding candidate art here never enables spawns.
Object.assign(enemyArtData,constructArtData);
const constructPreviewArt=createGameplayArt();
const constructPreviewIds=Object.keys(constructArtData);
const constructPreviewDirections=[0,Math.PI/4,Math.PI/2,3*Math.PI/4,Math.PI,-3*Math.PI/4,-Math.PI/2,-Math.PI/4];
const constructPreviewDirectionNames=["Direita","Baixo/direita","Baixo","Baixo/esquerda","Esquerda","Cima/esquerda","Cima","Cima/direita"];
const constructPreviewNames=["Golem de Argila","Colosso Rochoso","Colosso de Magma","Sentinela de Ferro","Gárgula Vigilante"];

function constructMagmaBrightness(time){
  return 1+.12*(.5+.5*Math.sin(time*Math.PI*2/1200));
}

function drawConstructPreviewEnemy(context,target,time){
  context.save();
  if(target.type==="golem-magma")context.filter=`brightness(${constructMagmaBrightness(time)})`;
  const drawn=constructPreviewArt.enemy(context,target,time);
  context.restore();return drawn;
}

function constructPreviewState(time,mode="cycle"){
  const period=mode==="attack"?1200:mode==="run"?800:mode==="idle"?1200:3600;
  const tick=((time%period)+period)%period;
  const attack=mode==="attack"||(mode==="cycle"&&tick>=2000&&tick<3200);
  if(attack){
    const elapsed=mode==="attack"?tick:tick-2000;
    if(elapsed<1100/3)return {state:"windup",remaining:(1100/3-elapsed)/1000,moving:false,stride:0,phase:"Preparação"};
    const recovery=elapsed-1100/3;
    return {state:"recovery",remaining:(2500/3-recovery)/1000,recoveryDuration:5/6,moving:false,stride:0,
      phase:recovery<180?"Contato":recovery<500?"Recuperação":"Retorno ao repouso"};
  }
  const moving=mode==="run"||(mode==="cycle"&&tick>=400&&tick<2000);
  return {state:moving?"chase":"idle",moving,stride:moving?(tick-(mode==="cycle"?400:0))/200*3.5:0,
    remaining:0,phase:moving?"Caminhada":"Repouso"};
}

function paintConstructPreview(context,time,mode="cycle"){
  const canvas=context.canvas,width=canvas.width,height=canvas.height;
  context.resetTransform();context.clearRect(0,0,width,height);
  context.fillStyle="#17272c";context.fillRect(0,0,width,height);
  const state=constructPreviewState(time,mode);
  context.textAlign="left";context.font="18px Georgia";context.fillStyle="#e9d6b4";
  context.fillText(state.phase,18,26);
  const cell=width/8,rowHeight=(height-80)/5;
  for(let direction=0;direction<8;direction++){
    context.textAlign="center";context.font="14px Georgia";context.fillStyle="#c4d0cf";
    context.fillText(constructPreviewDirectionNames[direction],cell*(direction+.5),57);
    for(let row=0;row<5;row++){
      const x=direction*cell,y=80+row*rowHeight;
      context.fillStyle=row%2?"#22373c":"#1c3035";context.fillRect(x+2,y,cell-4,rowHeight-3);
      const target={...state,type:constructPreviewIds[row],x:0,y:0,direction:constructPreviewDirections[direction],
        lookDirection:constructPreviewDirections[direction],health:1,flashUntil:0};
      context.save();context.translate(x+cell/2,y+144);context.scale(4,4);
      drawConstructPreviewEnemy(context,target,time);context.restore();
      // A reduced reference beside the larger view; on-screen game size varies
      // with its viewport, zoom and CSS scaling.
      context.save();context.translate(x+cell/2,y+191);context.scale(2,2);
      drawConstructPreviewEnemy(context,target,time);context.restore();
      context.textAlign="center";context.fillStyle="#cdbb9c";context.font="11px Georgia";
      if(direction===0){
        const name=constructPreviewNames[row];
        context.fillText(name,x+cell/2,y+17,cell-10);
      }
    }
  }
  return state;
}

if(typeof document!=="undefined"&&document.getElementById("construct-preview")){
  const canvas=document.getElementById("construct-preview"),context=canvas.getContext("2d");
  const pause=document.getElementById("preview-pause"),step=document.getElementById("preview-step");
  const mode=document.getElementById("preview-mode"),speed=document.getElementById("preview-speed"),status=document.getElementById("preview-status");
  let running=true,time=0,previous=null,lastPhase="";
  pause.addEventListener("click",()=>{running=!running;pause.textContent=running?"Pausar":"Continuar";});
  step.addEventListener("click",()=>{running=false;pause.textContent="Continuar";time+=100;});
  mode.addEventListener("change",()=>{time=0;});
  function frame(now){
    if(previous!==null&&running)time+=Math.min(now-previous,100)*Number(speed.value);
    previous=now;
    const state=paintConstructPreview(context,time,mode.value);
    if(state.phase!==lastPhase){status.textContent=`${state.phase} · versões ampliadas e reduzidas para comparar a leitura`;lastPhase=state.phase;}
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
