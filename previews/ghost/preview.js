"use strict";

// This page has its own JS realm. Adding candidate art here never enables spawns.
Object.assign(enemyArtData,ghostArtData);
const ghostPreviewArt=createGameplayArt();
const ghostPreviewIds=["ghost","ghost-sword","armor","ghost-knight"];
const ghostPreviewDirections=[0,Math.PI/4,Math.PI/2,3*Math.PI/4,Math.PI,-3*Math.PI/4,-Math.PI/2,-Math.PI/4];
const ghostPreviewDirectionNames=["Direita","Baixo/direita","Baixo","Baixo/esquerda","Esquerda","Cima/esquerda","Cima","Cima/direita"];
const ghostPreviewNames=["Fantasma simples","Fantasma com espada","Armadura possuída atual","Cavaleiro espectral"];
const ghostKnightFlameImage=new Image();
ghostKnightFlameImage.src=ghostArtData["ghost-knight"].image;
// Upper-atlas cuts, above the helmet, measured on each of the five views.
const ghostKnightFlameCuts=[75,65,65,61,65];

function drawGhostPreviewEnemy(context,target,time){
  if(target.type!=="ghost-knight"||target.moving||target.state==="windup"||target.state==="recovery")
    return ghostPreviewArt.enemy(context,target,time);
  const definition=ghostArtData["ghost-knight"],view=ghostPreviewArt.enemyView(target.lookDirection??target.direction);
  const idle=definition.frames[view.row*8],cut=ghostKnightFlameCuts[view.row],scale=definition.height/definition.referenceHeight;
  const bob=ghostPreviewArt.enemyIdleBob(target,time);
  // Keep the complete idle figure, then fade the changing flame into its base.
  // A soft overlap avoids a visible horizontal seam through the helmet.
  const drawn=ghostPreviewArt.enemy(context,target,time);
  if(!drawn||!ghostKnightFlameImage.complete||!ghostKnightFlameImage.naturalWidth)return drawn;
  const fire=definition.frames[view.row*8+Math.floor(time/140)%5];
  context.save();context.translate(target.x,target.y+bob);context.scale(view.facing,1);
  const feather=14,solid=cut-feather;
  context.drawImage(ghostKnightFlameImage,fire.x,fire.y,192,solid,-idle.anchorX*scale,-idle.ground*scale,192*scale,solid*scale);
  for(let band=0;band<feather;band++){
    context.globalAlpha=(feather-band)/(feather+1);
    context.drawImage(ghostKnightFlameImage,fire.x,fire.y+solid+band,192,1,
      -idle.anchorX*scale,(solid+band-idle.ground)*scale,192*scale,scale);
  }
  context.restore();return true;
}

function ghostPreviewState(time,mode="cycle"){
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

function paintGhostPreview(context,time,mode="cycle"){
  const canvas=context.canvas,width=canvas.width,height=canvas.height;
  context.resetTransform();context.clearRect(0,0,width,height);
  context.fillStyle="#17272c";context.fillRect(0,0,width,height);
  const state=ghostPreviewState(time,mode);
  context.textAlign="left";context.font="18px Georgia";context.fillStyle="#e9d6b4";
  context.fillText(state.phase,18,26);
  const cell=width/8,rowHeight=(height-80)/4;
  for(let direction=0;direction<8;direction++){
    context.textAlign="center";context.font="14px Georgia";context.fillStyle="#c4d0cf";
    context.fillText(ghostPreviewDirectionNames[direction],cell*(direction+.5),57);
    for(let row=0;row<4;row++){
      const x=direction*cell,y=80+row*rowHeight;
      context.fillStyle=row%2?"#22373c":"#1c3035";context.fillRect(x+2,y,cell-4,rowHeight-3);
      const target={...state,type:ghostPreviewIds[row],x:0,y:0,direction:ghostPreviewDirections[direction],
        lookDirection:ghostPreviewDirections[direction],health:1,flashUntil:0};
      context.save();context.translate(x+cell/2,y+144);context.scale(4,4);
      drawGhostPreviewEnemy(context,target,time);context.restore();
      // A reduced reference beside the larger view; on-screen game size varies
      // with its viewport, zoom and CSS scaling.
      context.save();context.translate(x+cell/2,y+191);context.scale(2,2);
      drawGhostPreviewEnemy(context,target,time);context.restore();
      context.textAlign="center";context.fillStyle="#cdbb9c";context.font="11px Georgia";
      if(direction===0){
        const name=ghostPreviewNames[row];
        context.fillText(name,x+cell/2,y+17,cell-10);
      }
    }
  }
  return state;
}

if(typeof document!=="undefined"&&document.getElementById("ghost-preview")){
  const canvas=document.getElementById("ghost-preview"),context=canvas.getContext("2d");
  const pause=document.getElementById("preview-pause"),step=document.getElementById("preview-step");
  const mode=document.getElementById("preview-mode"),speed=document.getElementById("preview-speed"),status=document.getElementById("preview-status");
  let running=true,time=0,previous=null,lastPhase="";
  pause.addEventListener("click",()=>{running=!running;pause.textContent=running?"Pausar":"Continuar";});
  step.addEventListener("click",()=>{running=false;pause.textContent="Continuar";time+=100;});
  mode.addEventListener("change",()=>{time=0;});
  function frame(now){
    if(previous!==null&&running)time+=Math.min(now-previous,100)*Number(speed.value);
    previous=now;
    const state=paintGhostPreview(context,time,mode.value);
    if(state.phase!==lastPhase){status.textContent=`${state.phase} · versões ampliadas e reduzidas para comparar a leitura`;lastPhase=state.phase;}
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
