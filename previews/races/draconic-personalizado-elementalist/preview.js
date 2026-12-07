"use strict";
// Shared by the offline page and the Node/Canvas evidence generator.
const draconicPersonalizedElementalistPreviewArt = createDraconicPersonalizedElementalistArt();
const draconicPersonalizedElementalistPreviewDirections = ['Leste','Sudeste','Sul','Sudoeste','Oeste','Noroeste','Norte','Nordeste'];
function drawDraconicPersonalizedElementalistPreview(ctx,time,item,markers=false){
  ctx.resetTransform();ctx.clearRect(0,0,1392,830);
  ctx.fillStyle='#152126';ctx.fillRect(0,0,1392,830);
  ctx.textAlign='center';ctx.fillStyle='#f0d39e';ctx.font='bold 25px Georgia';
  ctx.fillText('DRAGÃO / ELEMENTALISTA',696,31);
  ctx.font='15px Georgia';ctx.fillStyle='#b8c6c5';ctx.fillText(item?.name||'Sem arma',696,55);
  const rows=['Repouso','Corrida','Golpe','Golpe em movimento'];
  for(let row=0;row<4;row++)for(let col=0;col<8;col++){
    const left=col*174,top=94+row*182,x=left+87,y=top+143;
    ctx.fillStyle=(row+col)%2?'#1c2b30':'#202f34';ctx.fillRect(left+3,top,168,176);
    ctx.fillStyle='#b6c7c4';ctx.font='14px Georgia';ctx.fillText(rows[row],x,top+21);
    if(row===0){ctx.fillStyle='#e4c98e';ctx.fillText(draconicPersonalizedElementalistPreviewDirections[col],x,82);}
    ctx.save();
    const move=row===3?Math.sin(time/400)*5:0;
    ctx.translate(x+move,y);ctx.scale(5,5);
    const local=time%1200,active=row>=2&&local>=250&&local<1000;
    const phase=(local-250)/750;
    const blade=active?{phase,sweep:Math.min(1,Math.max(0,phase/.83))}:null;
    draconicPersonalizedElementalistPreviewArt.character(ctx,0,0,'draconic','elementalist',col*Math.PI/4,row===1||row===3,time/100*([0,4].includes(col)?4.5:9),false,blade,item);
    ctx.restore();
    if(markers){ctx.strokeStyle='#7ea2a250';ctx.beginPath();ctx.moveTo(x-55,y);ctx.lineTo(x+55,y);ctx.stroke();}
  }
}
if(typeof window!=='undefined'&&document.getElementById('draconicPersonalizedElementalist-preview')){
  const canvas=document.getElementById('draconicPersonalizedElementalist-preview'),ctx=canvas.getContext('2d');
  const select=document.getElementById('weapon'),toggle=document.getElementById('pause');
  const weapons=itemCatalog.filter(item=>item.category==='weapon');
  for(const item of weapons){const option=document.createElement('option');option.value=item.id;option.textContent=item.name;select.append(option);}
  let paused=false,time=0,previous=null;
  toggle.addEventListener('click',()=>{paused=!paused;toggle.textContent=paused?'Continuar':'Pausar';});
  function tick(now){if(previous!==null&&!paused)time+=now-previous;previous=now;
    drawDraconicPersonalizedElementalistPreview(ctx,time,weapons.find(item=>item.id===select.value)||null,true);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
