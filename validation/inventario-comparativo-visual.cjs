"use strict";
// Supplements the event tests with the actual translated rows, fonts and art.
// This is an isolated Canvas composition, not a browser screenshot.
const {setup}=require("./catalogo-idiomas.cjs");
const fs=require("node:fs"),assert=require("node:assert/strict"),path=require("node:path");
const root=path.resolve(__dirname,"..");
async function main(){
  const {run,elements,bag,drag,weaponSlot,raster}=await setup();
  const get=id=>elements.get(id);
  run(`stopGameClock();characterLoading.stop();inventoryView.clearBag();
    inventoryView.addItem({...gameItems.shortSword,level:8,rarity:'rare',damage:{min:3,max:9},
      extras:[{stat:'strength',value:2},{stat:'armor',value:2}],grantedAbility:'heal'})`);
  drag(bag[0],weaponSlot);
  run(`inventoryView.clearBag();
    inventoryView.addItem({...gameItems.curvedSabre,level:12,rarity:'epic',damage:{min:5,max:8},
      extras:[{stat:'strength',value:3},{stat:'fireDamage',damage:{min:3,max:3}}],grantedAbility:'fire'})`);
  bag[0].dispatch("pointerenter");
  const ref=get("equipped-tooltip"),canvas=raster.createCanvas(578,452),g=canvas.getContext("2d");
  const image=f=>raster.loadImage(path.join(root,f));
  const frame=await image("assets/inventory-frame.png"),stone=await image("assets/inventory-carved-stone.png");
  const font=(size,weight=600)=>{g.font=weight+" "+size+"px Lora, 'Catalog Noto Serif SC', serif";};
  const width=s=>g.measureText(s).width;
  let widest=0;
  for(const locale of run("creationLanguages")){
    run('gameLanguage.set("'+locale+'")');
    font(15);const level=width(run("inventoryText.level(999)"));
    font(17);
    for(const tier of Object.values(run("rankingContentLocales[gameLanguage.get()].rarity"))){
      widest=Math.max(widest,Math.ceil(level+width(tier)+32));
    }
    font(13);
    for(const key of ["newSkill","repeatSkill","lostSkill","sameSkill"])assert(width(run('inventoryText.t("'+key+'")'))<=230);
  }
  assert(widest<=230);
  run('gameLanguage.set("pt-BR")');
  g.drawImage(stone,-canvas.width,0,2*canvas.width,2*canvas.height);
  const center=(s,y,color="#f1eee7")=>{g.fillStyle=color;g.textAlign="center";assert(width(s)<=230,s);g.fillText(s,136,y);};
  const line=(y,x=30,w=212)=>{g.fillStyle="#94744577";g.fillRect(x,y,w,1);};
  async function fit(src,x,y,w,h){
    const im=await image(src),r=Math.min(w/im.width,h/im.height);
    g.drawImage(im,x-im.width*r/2,y-im.height*r/2,im.width*r,im.height*r);
  }
  async function paint(x,candidate){
    const rows=candidate?[...get("item-tooltip-status-list").children,...get("item-comparison-losses").children]:ref.children[4].children;
    const h=276+rows.length*29;
    g.save();g.translate(x,14);
    g.fillStyle="#04151a";g.fillRect(7,7,258,h-14);
    const X=[0,103,frame.width-103,frame.width],Y=[0,96,frame.height-96,frame.height],dx=[0,8,264,272],dy=[0,8,h-8,h];
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      if(i!==1||j!==1)g.drawImage(frame,X[i],Y[j],X[i+1]-X[i],Y[j+1]-Y[j],dx[i],dy[j],dx[i+1]-dx[i],dy[j+1]-dy[j]);
    }
    font(13);center(candidate?get("item-comparison-heading").children[0].textContent:ref.children[0].textContent,30,candidate?"#f1cf95":"#cae0df");line(39);
    font(15);g.textAlign="left";g.fillStyle="#f3eee5";g.fillText((candidate?get("item-tooltip-level"):ref.children[1].children[0]).textContent,21,62);
    line(56,99,73);font(17);g.textAlign="right";g.fillStyle=candidate?"#f0c85d":"#55baff";
    g.fillText((candidate?get("item-tooltip-rarity"):ref.children[1].children[2]).textContent,251,62);
    const art=candidate?get("item-tooltip-art"):ref.children[2];
    await fit(art.children[0].style.background.split('"')[1],136,106,140,74);
    font(18);center((candidate?get("item-tooltip-name"):ref.children[3]).textContent,164,"#f2c87d");line(176);
    let y=201;
    for(const row of rows){
      const [icon,label,change]=row.children;
      const pic=await raster.loadImage(Buffer.from(decodeURIComponent(icon.src.split(",")[1])));
      g.drawImage(pic,21,y-16,23,23);
      g.fillStyle="#f1eee7";g.textAlign="left";font(14,400);g.fillText(label.textContent,50,y);
      const end=50+width(label.textContent);
      const delta=change?.className==="comparison-change"?change.children[0]:change;
      if(delta){
        font(14,700);let right=251;
        for(const part of [...delta.children].reverse()){
          g.fillStyle=({gain:"#95e498",loss:"#ff9383"})[part.className]||"#afa998";
          right-=width(part.textContent);g.fillText(part.textContent,right,y);
        }
        assert(right-end>=6);
      }
      y+=29;
    }
    line(y-15);
    const [icon,skill]=candidate?[get("item-tooltip-ability-icon"),get("item-tooltip-ability-name")]:ref.children[6].children;
    font(14);const left=(272-width(skill.textContent)-36)/2;
    await fit(icon.src,left+14,y+11,28,28);
    g.fillStyle="#edcf92";g.fillText(skill.textContent,left+36,y+16);
    font(13);center((candidate?get("item-comparison-skill"):ref.children[7]).textContent,y+42,candidate?"#95e498":"#ff9383");
    g.restore();
  }
  await paint(14,false);await paint(292,true);
  if(process.argv.includes("--preview")){
    const out=path.join(root,"docs/inventario/comparativo-20261212");
    fs.mkdirSync(out,{recursive:true});
    fs.writeFileSync(path.join(out,"amostra.png"),canvas.toBuffer("image/png"));
  }
  console.log(JSON.stringify({passed:true,widestMeta:widest,usableWidth:230,canvas:true,nativeBrowser:false}));
}
main().catch(e=>{console.error(e);process.exit(1)});
