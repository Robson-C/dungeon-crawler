"use strict";
// Preview only. Never writes an active atlas, registration or resolution manifest.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),crypto=require("node:crypto"),assert=require("node:assert/strict");
const sharp=require(require.resolve("sharp",{paths:[path.dirname(process.execPath)]}));
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,".."),dir=path.join(root,"docs/arte/revisao-sprites/ataque-diagonal-superior-previa-01");
const hash=file=>crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const specs=[
  {bounds:[162,29,349,540],hand:[474,274],angle:20},
  {bounds:[126,31,369,543],hand:[476,183],angle:-45},
  {bounds:[153,23,366,566],hand:[255,188],angle:-145},
  {bounds:[168,22,285,550],hand:[433,326],angle:20}
];
async function main(){
  const source=path.join(dir,"golpe-candidato-01.png"),metadata=await sharp(source).metadata();
  assert.deepEqual([metadata.width,metadata.height,metadata.channels],[1254,1254,4]);
  const item=vm.runInNewContext(fs.readFileSync(path.join(root,"items.js"),"utf8")+";gameItems.shortSword");
  const sword=await raster.loadImage(path.join(root,item.weaponSprite));
  class PreviewImage{set src(file){this.image=file===item.weaponSprite?sword:null;this.complete=!!this.image;this.naturalWidth=this.image?.width||0;this.naturalHeight=this.image?.height||0;}}
  const env=vm.createContext({Image:PreviewImage,console,setCharacterImageSource:()=>{}});
  vm.runInContext(fs.readFileSync(path.join(root,"items.js"),"utf8"),env);
  vm.runInContext(fs.readFileSync(path.join(root,"gameplay-art.js"),"utf8"),env);
  const art=vm.runInContext("createGameplayArt()",env),cells=[],marks=[];
  for(let i=0;i<5;i++){
    let body,grip;
    if(i===0){body=await sharp(path.join(root,"assets/characters/explorer/human-adventurer.webp")).extract({left:0,top:1152,width:320,height:288}).png().toBuffer();grip=[202,169,20];}
    else{
      const spec=specs[i-1],[x,y,w,h]=spec.bounds,height=236,top=28,scale=height/h;
      const png=await sharp(source).extract({left:(i-1)%2*627+x,top:Math.floor((i-1)/2)*627+y,width:w,height:h}).resize({height,kernel:"lanczos3"}).png().toBuffer();
      const meta=await sharp(png).metadata(),left=Math.round(160-meta.width/2);
      body=await sharp({create:{width:320,height:288,channels:4,background:{r:0,g:0,b:0,alpha:0}}}).composite([{input:png,left,top}]).png().toBuffer();
      grip=[left+Math.round((spec.hand[0]-x)*scale),top+Math.round((spec.hand[1]-y)*scale),spec.angle];
    }
    const image=await raster.loadImage(body);marks.push(grip);
    const states=[];
    for(const armed of [false,true]){
      const canvas=raster.createCanvas(320,288),g=canvas.getContext("2d"),draw=g.drawImage.bind(g);
      g.drawImage=(im,...args)=>draw(im.image||im,...args);
      if(armed){const scale=21/236;g.save();g.translate(160,264);g.scale(1/scale,1/scale);
        assert(art.equippedWeapon(g,item,(grip[0]-160)*scale,(grip[1]-264)*scale,grip[2]*Math.PI/180));g.restore();}
      g.drawImage(image,0,0);states.push(canvas);
    }
    cells.push(states);
  }
  for(const [armed,name]of [[0,"previa-sem-arma.png"],[1,"previa-com-espada.png"]]){
    const canvas=raster.createCanvas(1600,640),g=canvas.getContext("2d");g.fillStyle="#14272d";g.fillRect(0,0,1600,640);
    for(let row=0;row<2;row++)for(let col=0;col<5;col++){
      g.save();g.translate(col*320+(row?320:0),row*320);if(row)g.scale(-1,1);g.drawImage(cells[col][armed],0,0);g.restore();
      g.fillStyle="#ffe0a0";g.font="17px sans-serif";g.textAlign="center";
      g.fillText((row?"NO":"NE")+" · "+["Repouso atual","Preparo","Contato","Saída","Recuperação"][col],col*320+160,row*320+308);
    }
    fs.writeFileSync(path.join(dir,name),canvas.toBuffer("image/png"));
  }
  const frames=cells.map(pair=>pair.map(canvas=>canvas.toDataURL("image/png")));
  const html=`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Prévia isolada · diagonais superiores</title><style>body{background:#102027;color:#ffe0a0;font:17px system-ui;margin:25px auto;max-width:960px}button,select{font:inherit;background:#203840;color:inherit;padding:9px;border:1px solid #60787d}section{display:flex;gap:16px}canvas{width:48%;background:#14272d}p{color:#c6d7d9}</style><h1>Prévia · diagonais superiores</h1><p>Não aplicada ao jogo. Fontes novas com espada real do jogo atrás do corpo. Repouso atual como referência. Golpes aprovados intactos.</p><button id="play">Pausar</button><button id="back">◀</button><button id="next">▶</button><select id="speed"><option value="1">1×</option><option value="0.5">½×</option><option value="0.25">¼×</option></select><label><input id="armed" type="checkbox" checked>Espada</label><output id="phase"></output><section><canvas id="right" width="640" height="576"></canvas><canvas id="left" width="640" height="576"></canvas></section><p>↗ direita e ↖ esquerda. Fases102/70/77/51ms; pausas extras para observar repouso e recuperação. Mão parcialmente encoberta na saída é intencional.</p><script>
const data=${JSON.stringify(frames)},el=id=>document.getElementById(id),images=data.map(pair=>pair.map(src=>{const im=new Image();im.src=src;return im}));let pos=0,playing=true,last=0,elapsed=0;const times=[500,102,70,77,251],names=['Repouso','Preparo','Contato','Saída','Recuperação'];
function draw(){for(const [id,flip]of [['right',false],['left',true]]){const c=el(id),g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.save();if(flip){g.translate(640,0);g.scale(-1,1)}g.drawImage(images[pos][el('armed').checked?1:0],0,0,640,576);g.restore()}el('phase').textContent=' '+names[pos]+' · '+(pos+1)+'/5'}
function loop(t){if(playing){elapsed+=(last?t-last:0)*Number(el('speed').value);while(elapsed>=times[pos]){elapsed-=times[pos];pos=(pos+1)%5}draw()}last=t;requestAnimationFrame(loop)}el('play').onclick=()=>{playing=!playing;el('play').textContent=playing?'Pausar':'Reproduzir'};for(const[id,step]of [['back',-1],['next',1]])el(id).onclick=()=>{playing=false;el('play').textContent='Reproduzir';pos=(pos+step+5)%5;elapsed=0;draw()};el('armed').onchange=draw;Promise.all(images.flat().map(i=>i.decode())).then(()=>{draw();requestAnimationFrame(loop)});
</script></html>`;
  fs.writeFileSync(path.join(dir,"previa.html"),html);
  const receipt=JSON.parse(fs.readFileSync(path.join(dir,"golpe-candidato-01.json"),"utf8"));
  Object.assign(receipt,{sha256:hash(source),width:metadata.width,height:metadata.height,previewRegistration:marks,weaponLayer:"behind",phaseDurationsMs:[102,70,77,51]});
  fs.writeFileSync(path.join(dir,"golpe-candidato-01.json"),JSON.stringify(receipt,null,2)+"\n");
  const before=JSON.parse(fs.readFileSync(path.join(dir,"production-before.json"),"utf8"));
  for(const[file,value]of Object.entries(before))assert.equal(hash(path.join(root,file)),value,"Preview must never modify production");
  console.log(JSON.stringify({previewOnly:true,grips:marks,productionPreserved:Object.keys(before).length}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
