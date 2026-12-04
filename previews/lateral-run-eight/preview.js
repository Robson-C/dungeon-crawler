"use strict";
const lateralPreviewArt=createGameplayArt();
const lateralPreviewFeet={"adventurer":[[[224,246],[73,245]],[[204,254],[80,194]],[[162,250],[203,215]],[[87,244],[248,204]],[[80,241],[240,245]],[[88,198],[205,252]],[[206,219],[155,251]],[[228,212],[86,255]]],"guardian":[[[223,247],[72,246]],[[204,254],[80,195]],[[159,248],[199,215]],[[88,246],[247,204]],[[79,246],[244,246]],[[84,199],[206,254]],[[202,216],[157,250]],[[225,213],[86,256]]]};
function drawLateralPreview(ctx,time,item,markFeet=false){
  const frame=Math.floor(time/100)%8;
  ctx.resetTransform();ctx.clearRect(0,0,1200,700);ctx.fillStyle='#152227';ctx.fillRect(0,0,1200,700);
  ctx.fillStyle='#f0d49d';ctx.textAlign='center';ctx.font='bold 26px Georgia';ctx.fillText('CORRIDA LATERAL — AVENTUREIRO E GUARDIÃO',600,37);
  ctx.font='16px Georgia';ctx.fillStyle='#bdccca';ctx.fillText(`Quadro ${frame+1}/8 · ${item?.name||'Sem arma'} · apoio alternado`,600,66);
  for(const [row,job]of ['adventurer','guardian'].entries())for(let col=0;col<2;col++){
    const x=col*600,y=94+row*294,sign=col===0?1:-1;
    ctx.fillStyle=(row+col)%2?'#1b2c32':'#203239';ctx.fillRect(x+8,y,584,282);
    ctx.fillStyle='#ead29f';ctx.font='20px Georgia';ctx.fillText((job==='adventurer'?'Aventureiro':'Guardião')+' · '+(col===0?'Direita':'Esquerda'),x+300,y+30);
    for(const [offset,scale,label]of [[180,8,'Ampliado'],[455,112/21,'112 px']]){
      const footX=x+offset,footY=y+239;
      ctx.strokeStyle='#adc8c333';ctx.beginPath();ctx.moveTo(footX-115,footY+1);ctx.lineTo(footX+115,footY+1);ctx.stroke();
      ctx.save();ctx.translate(footX,footY);ctx.scale(scale,scale);
      lateralPreviewArt.character(ctx,0,0,'human',job,col===0?0:Math.PI,true,frame*4.5,false,null,item);
      ctx.restore();
      if(markFeet)for(const [i,point]of lateralPreviewFeet[job][frame].entries()){
        const [px,py]=point;ctx.fillStyle=i===0?'#f6bf64':'#63d7e8';ctx.beginPath();
        ctx.arc(footX+sign*(px-160)*21/236*scale,footY+(py-264)*21/236*scale,3,0,Math.PI*2);ctx.fill();
      }
      ctx.font='14px Georgia';ctx.fillStyle='#bdccca';ctx.fillText(label,footX,y+266);
    }
  }
}
if(typeof window!=='undefined'&&document.getElementById('lateral-preview')){
  const canvas=document.getElementById('lateral-preview'),ctx=canvas.getContext('2d'),select=document.getElementById('weapon');
  const weapons=itemCatalog.filter(item=>item.category==='weapon');
  for(const item of weapons){const option=document.createElement('option');option.value=item.id;option.textContent=item.name;select.append(option);}
  select.value=weapons[0].id;let paused=false,time=0,previous=null;
  const pause=document.getElementById('pause');
  pause.addEventListener('click',()=>{paused=!paused;pause.textContent=paused?'Continuar':'Pausar';});
  for(const [id,delta]of [['previous',-1],['next',1]])document.getElementById(id).addEventListener('click',()=>{
    paused=true;pause.textContent='Continuar';time=((Math.floor(time/100)+delta+8)%8)*100;
  });
  function tick(now){if(previous!==null&&!paused)time+=(now-previous)*Number(document.getElementById('speed').value);previous=now;
    drawLateralPreview(ctx,time,weapons.find(item=>item.id===select.value)||null,document.getElementById('feet').checked);requestAnimationFrame(tick);
  }requestAnimationFrame(tick);
}
