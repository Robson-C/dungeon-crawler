const M=require('./mestre.js'),fs=require('fs'),path=require('path');
const {createCanvas}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const save=(name,b)=>fs.writeFileSync(path.join(__dirname,name),b);
const c=createCanvas(1500,990),g=c.getContext('2d');
g.fillStyle='#0d1d24';g.fillRect(0,0,c.width,c.height);
let y=0;
for(const dir of ['E','SE','S','NE','N']){
 const row=y===0?M.get('E','run'):[...M.get(dir,'idle'),...M.get(dir,'run'),...M.get(dir,'attack')];

 for(const [i,f] of row.entries())cell(i,y,f);
 if(y===0){y++;[...M.get('E','idle'),...M.get('E','attack')].forEach((f,i)=>cell(i===0?0:i+4,y,f))}
 y++;
}
function cell(i,y,f){
 g.save();g.translate(i*166+5,y*165);g.fillStyle=f.mode==='attack'?'#192d37':'#12262e';g.fillRect(0,0,164,163);
 g.fillStyle='#ffd795';g.font='12px Arial';g.fillText(f.dir+' '+['Base','Passo','Golpe'][['idle','run','attack'].indexOf(f.mode)]+' '+(f.index+1),8,15);
 g.translate(10,20);g.scale(.423,.423);M.render(g,f,{color:false,blade:true,guides:false});g.restore();
}
g.fillStyle="#ffdc99";g.font="bold 24px Georgia";g.fillText("Humano   /   49 poses",200,224);
g.font="15px Arial";g.fillStyle="#b4d1d2";g.fillText("Lateral, diagonal inferior, frente, diagonal superior e costas",200,255);
g.fillText("Os três sentidos à esquerda usam o espelho das poses à direita.",200,280);
save('quadros.png',c.toBuffer('image/png'));save('poses.json',JSON.stringify(M.bank,(k,v)=>typeof v==='number'?+v.toFixed(5):v,2));
