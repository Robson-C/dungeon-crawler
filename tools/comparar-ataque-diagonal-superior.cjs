"use strict";
// Compare already archived real-renderer frames; does not alter any sprite.
const fs=require("node:fs"),path=require("node:path");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),dir="docs/arte/revisao-sprites/",out=path.join(root,dir,"ataque-diagonal-superior-01");
async function main(){
  const packages=[];
  for(const name of ["ataque-diagonal-inferior-02","ataque-diagonal-superior-01"]){
    const base=path.join(root,dir,name,"human-adventurer"),html=fs.readFileSync(path.join(base,"revisao.html"),"utf8");
    const urls=[...html.matchAll(/images\[\d\]\.src="(data:image\/webp;base64,[^"]+)"/g)].map(m=>m[1]);
    if(urls.length!==2)throw Error("Missing archived frame film");
    packages.push({data:JSON.parse(fs.readFileSync(path.join(base,"medidas.json"),"utf8")),urls,films:await Promise.all(urls.map(u=>raster.loadImage(u)))});
  }
  const W=272,H=224,canvas=raster.createCanvas(W*5,(H+30)*4),p=canvas.getContext("2d");
  for(let row=0;row<4;row++){
    const dir=row<2?"NE":"NO",version=row%2,pkg=packages[version];
    for(const [col,[i]]of pkg.data.sequences[dir].ataque.entries()){
      const x=col*W,y=row*(H+30);p.fillStyle="#112128";p.fillRect(x,y,W,H+30);
      p.drawImage(pkg.films[0],i%12*W,Math.floor(i/12)*H,W,H,x,y,W,H);
      p.fillStyle=version?"#8df5cf":"#ffdaa0";p.font="15px sans-serif";
      p.fillText(`${version?"Depois":"Antes"} ${dir} · ${pkg.data.frames[i].pose}`,x+10,y+H+20);
    }
  }
  fs.writeFileSync(path.join(out,"comparacao.png"),canvas.toBuffer("image/png"));
  const data=packages.map(({data,urls})=>({data,urls}));
  const html=`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Diagonais superiores · antes e depois</title>
<style>body{background:#0b171c;color:#f6dda8;font:16px system-ui;margin:25px auto;max-width:1100px}h1{font:30px Georgia}.controls{display:flex;gap:10px;align-items:center;flex-wrap:wrap}button,select{font:inherit;padding:9px;color:inherit;background:#20363e;border:1px solid #526a70}section{display:flex;gap:16px;margin:18px 0}figure{flex:1;margin:0;background:#112128;border:1px solid #43565b}figcaption{padding:12px}canvas{display:block;width:100%}p{color:#b8ced0}#pose{font-weight:bold;color:#8df5cf}</style>
<h1>Humano/Aventureiro · diagonais superiores</h1><p>Comparação das figuras renderizadas pela partida. A duração do golpe continua 300ms. Prévia arquivada desta revisão.</p>
<div class="controls"><select id="direction"><option value="NE">↗ Superior direita</option><option value="NO">↖ Superior esquerda</option></select><button id="play">Pausar</button><button id="back">◀</button><button id="next">▶</button><select id="speed"><option value="1">1×</option><option value="0.5">½×</option><option value="0.25">¼×</option></select><label><input id="armed" type="checkbox" checked>Espada</label><output id="pose"></output></div>
<section><figure><figcaption>Anterior</figcaption><canvas id="old" width="544" height="448"></canvas></figure><figure><figcaption>Atual</figcaption><canvas id="new" width="544" height="448"></canvas></figure></section>
<p>Repouso → preparo → contato → saída → recuperação. Prévia superior aprovada aplicada. Os seis golpes anteriores e as corridas foram preservados. <a style="color:#f6dda8" href="../../../../visor-sprites.html">Abrir visor universal desta Frente 2</a>.</p>
<script>const packages=${JSON.stringify(data)};
const el=id=>document.getElementById(id),images=packages.map(p=>p.urls.map(url=>{const im=new Image();im.src=url;return im}));
let pos=0,playing=true,elapsed=0,last=0;const times=[500,102,70,77,251],names=['Repouso','Preparo','Contato','Saída','Recuperação'];
function draw(){packages.forEach((p,v)=>{const i=p.data.sequences[el('direction').value].ataque[pos][0],c=el(v?'new':'old'),g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.drawImage(images[v][el('armed').checked?0:1],i%12*272,Math.floor(i/12)*224,272,224,0,0,544,448)});el('pose').textContent=names[pos]+' · '+(pos+1)+'/5'}
function loop(t){const dt=last?t-last:0;last=t;if(playing){elapsed+=dt*Number(el('speed').value);while(elapsed>=times[pos]){elapsed-=times[pos];pos=(pos+1)%5}draw()}requestAnimationFrame(loop)}
el('play').onclick=()=>{playing=!playing;el('play').textContent=playing?'Pausar':'Reproduzir'};
for(const [id,step]of [['back',-1],['next',1]])el(id).onclick=()=>{playing=false;el('play').textContent='Reproduzir';pos=(pos+step+5)%5;elapsed=0;draw()};
el('direction').onchange=()=>{pos=0;elapsed=0;draw()};el('armed').onchange=draw;
Promise.all(images.flat().map(im=>im.decode())).then(()=>{draw();requestAnimationFrame(loop)});
</script></html>`;
  fs.writeFileSync(path.join(out,"comparar.html"),html);
  console.log(path.join(out,"comparar.html"));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
