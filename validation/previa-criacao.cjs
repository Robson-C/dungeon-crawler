// Supplementary composition using real assets, DOM text and CSS geometry.
// This is NOT a browser screenshot and does not validate native CSS layout.
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");

async function main(){
  const profile={version:1,unlockedTitles:["quebra-ossos","caca-ratos","racha-cascos","dissolve-gosmas","exorcista","braco-forte","tenaz","resoluto","erudito","reforcado","toxicologista"],selectedTitle:"tenaz",unlockedRaces:[],unlockedClasses:[]};
  const {run,elements,raster,loaded,inventory,races,classes}=await setup({profile});inventory.close();run("showMenu()");elements.get("play").dispatch("click");run("settleCharacterRolls()");
  raster.GlobalFonts.registerFromPath(path.resolve("assets/fonts/lora-variable.ttf"),"Preview Lora");
  const css=fs.readFileSync("titles.css","utf8");
  const lock=await raster.loadImage(Buffer.from(decodeURIComponent(css.match(/mask: url\("data:image\/svg\+xml,([^\"]+)"\)/)[1]).replace("stroke='white'","stroke='#b89a65'")));
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/titulos-30-sem-missoes-20261129"],{encoding:"utf8"}).trim();fs.mkdirSync(evidence,{recursive:true});
  function percent(selector,key){const at=css.indexOf(selector+" {"),rule=css.slice(at,css.indexOf("}",at));return Number(rule.match(new RegExp(key+": ([\\d.]+)%"))[1])/100;}
  for(const [width,race,job,all]of [[925,"draconic","adventurer",false],[1160,"skeleton","alchemist",true]]){
    if(all)run("for(const total of [0,501,1001,3001])for(let i=0;i<10;i++)titleProgress.completeRun(Object.freeze({total}));titleView.refresh()");
    races.forEach(o=>o.checked=o.value===race);classes.forEach(o=>o.checked=o.value===job);run("updateCharacter()");
    const height=Math.round((width-12)*4/7+12),u=width/100,board=raster.createCanvas(width,height),c=board.getContext("2d");
    c.drawImage(loaded.get("assets/chaos-crawl-creation-floor.png"),0,0,width,height);
    const font=(size,weight=500)=>{c.font=`${weight} ${size}px "Preview Lora"`;};
    function wrap(text,max){const lines=[];let line="";for(const w of text.split(/\s+/)){const next=line?line+" "+w:w;if(line&&c.measureText(next).width>max){lines.push(line);line=w;}else line=next;}if(line)lines.push(line);return lines;}
    function slice(image,sx,sy,sw,sh,x,y,w,h){c.drawImage(image,sx,sy,sw,sh,x,y,w,h);}
    function nine(image,x,y,w,h,b,sx=103,sy=96){const xs=[0,sx,image.width-sx,image.width],ys=[0,sy,image.height-sy,image.height];for(let row=0;row<3;row++)for(let col=0;col<3;col++){const xx=[x,x+b,x+w-b],yy=[y,y+b,y+h-b],ww=[b,w-2*b,b],hh=[b,h-2*b,b];slice(image,xs[col],ys[row],xs[col+1]-xs[col],ys[row+1]-ys[row],xx[col],yy[row],ww[col],hh[row]);}}
    // The preview div uses the first sprite cell, matching its CSS background.
    const sheet=loaded.get(`assets/characters/${race}-${job}.webp`),ph=height*.24,pw=ph*10/9;
    slice(sheet,0,0,sheet.width/9,sheet.height/5,width*.49-pw/2,height*(1-percent("#character-create #preview","bottom"))-ph,pw,ph);
    // Native values over the preserved left plaque.
    const sx=width*.106,sy=height*.341,sw=width*.178,sh=height*.466;
    c.fillStyle="#151b18";c.fillRect(sx,sy,sw,sh);c.fillStyle="#f4e7c8";font(Math.min(21,width*.0175),600);
    const names=["Vida","Energia","Armadura","Força","Vigor","Vontade","Intelecto","Fogo","Gelo","Veneno","Elétrica"],keys=["health","energy","armor","strength","stamina","willpower","intellect","fireResistance","iceResistance","poisonResistance","lightningResistance"];
    const gap=.9*u,primary=(sh-.6*u-gap)*7/11.5,res=(sh-.6*u-gap)*4.5/11.5;
    names.forEach((name,i)=>{const h=i<7?primary/7:(res-.9*u)/4,y=i<7?sy+.25*u+i*h:sy+.25*u+primary+gap+(i-7)*(h+.3*u);
      if(i>=7){c.fillStyle=["#612b20","#244858","#3c4b18","#775012"][i-7];c.fillRect(sx+.4*u,y,sw-.8*u,h);}c.fillStyle="#f4e7c8";c.textAlign="left";c.fillText(name,sx+1.05*u,y+h*.76);c.textAlign="right";c.fillText(elements.get("creation-"+keys[i]).textContent,sx+sw-1.05*u,y+h*.76);});
    c.textAlign="left";
    for(const type of ["race","class"]){const x=width*.316,y=height*percent("#character-create .creation-"+type,"top"),w=width*.545,h=height*.055;
      nine(loaded.get("assets/creation-selector-plaque.png"),x,y,w,h,.55*u,96,38);font(1.6*u,700);c.fillStyle="#f5dba0";c.fillText(type==="race"?"Raça":"Classe",x+2*u,y+h*.7);
      for(const [i,suffix]of ["neighbor-previous","current","neighbor-next"].entries()){font(Math.min(15,1.26*u),i===1?700:500);c.fillStyle=i===1?"#ffe3a2":"#c6b89c";c.textAlign="center";c.fillText(elements.get(type+"-"+suffix).textContent,x+w*(.29+i*.22),y+h*.68);}
      c.fillText("‹",x+w*.17,y+h*.65);c.fillText("›",x+w*.88,y+h*.65);
      {const size=1.5*u,dx=x+w*.95-size/2,dy=y+(h-size)/2;c.strokeStyle="#c8a068";c.lineWidth=1;c.strokeRect(dx,dy,size,size);c.fillStyle="#f8d79a";
        for(const [px,py]of [[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]){c.beginPath();c.arc(dx+px*size,dy+py*size,.8,0,Math.PI*2);c.fill();}}
      c.textAlign="left";
    }
    // One painted title panel, with the actual heading rendered as text.
    const panel={x:width*percent(".creation-titles","left"),y:height*percent(".creation-titles","top"),w:width*percent(".creation-titles","width"),h:height*percent(".creation-titles","height")},a=panel.w/972,old=loaded.get("assets/chaos-crawl-creation.png");
    slice(loaded.get("assets/creation-title-panel.png"),14,19,2108,692,panel.x,panel.y,panel.w,panel.h);
    font(Math.min(28,Math.max(15,2.45*u)),600);c.fillStyle="#f4e5c2";c.textAlign="center";c.textBaseline="middle";
    c.fillText(elements.get("titles-heading").textContent||"Títulos",panel.x+panel.w/2,panel.y+28*a);c.textBaseline="alphabetic";
    const cellW=(panel.w-52*a-4*.35*u)/5,cellH=(panel.h-80*a-1.1*u-5*.15*u)/6;
    for(const [index,b]of elements.get("title-slots").children.entries()){
      const x=panel.x+26*a+index%5*(cellW+.35*u),y=panel.y+56*a+1.1*u+Math.floor(index/5)*(cellH+.15*u),w=cellW,h=cellH;
      c.save();c.beginPath();c.moveTo(x+w*.04,y);c.lineTo(x+w*.96,y);c.lineTo(x+w,y+h*.18);c.lineTo(x+w,y+h*.82);c.lineTo(x+w*.96,y+h);c.lineTo(x+w*.04,y+h);c.lineTo(x,y+h*.82);c.lineTo(x,y+h*.18);c.closePath();c.clip();
      slice(loaded.get("assets/creation-title-slot.png"),12,194,2149,334,x,y,w,h);
      if(b.getAttribute("aria-pressed")==="true"){c.strokeStyle="#ffd27b";c.lineWidth=1;c.strokeRect(x+.5,y+.5,w-1,h-1);}
      if(b.dataset.state==="locked"){const size=Math.min(16,Math.max(10,1.35*u));c.drawImage(lock,x+(w-size)/2,y+(h-size)/2,size,size);}
      else{font(Math.min(13,Math.max(8,1.1*u)));c.fillStyle=b.disabled?"#b4aa96":"#f5e7ca";c.textAlign="center";c.textBaseline="middle";c.fillText(b.textContent,x+w/2,y+h/2);c.textBaseline="alphabetic";}c.restore();
    }
    // The compact real race/title/class descriptions.
    let ty=height*.255;const tx=width*.62,tw=width*.315,tf=Math.min(12,Math.max(8,1.05*u)),contentW=tw-2.2*u;
    const groups=[["race-trait-name","race-trait-description"],["title-trait-name","title-trait-description"],["class-trait-name","class-trait-description"]].filter(([id])=>!elements.get(id).hidden);
    let th=1.7*u+groups.length*(tf*1.12*1.12+.15*u)+(groups.length-1)*(.6*u+1);font(tf);for(const [,id]of groups)th+=wrap(elements.get(id).textContent,contentW).length*tf*1.12;
    ty-=th/2;
    c.fillStyle="#111a18";c.fillRect(tx,ty,tw,th);nine(loaded.get("assets/inventory-frame.png"),tx,ty,tw,th,.45*u);let cy=ty+.85*u;
    for(const [i,[name,id]]of groups.entries()){if(i){cy+=.3*u;c.strokeStyle="#b08c4e57";c.beginPath();c.moveTo(tx+1.1*u,cy);c.lineTo(tx+tw-1.1*u,cy);c.stroke();cy+=.3*u+1;}font(tf*1.12,700);c.fillStyle="#f2c87d";c.textAlign="left";cy+=tf*1.12;c.fillText(elements.get(name).textContent,tx+1.1*u,cy);cy+=tf*1.12*.12+.15*u;font(tf);c.fillStyle="#e8dbc2";for(const line of wrap(elements.get(id).textContent,contentW)){cy+=tf*1.12;c.fillText(line,tx+1.1*u,cy-tf*.15);}}
    // The painted action and clickable button now share exactly the same box.
    for(const [id,left,w,h,crop]of [["back-character",.169,.167,.07,[280,836,277,66]],["start",.381,.389,.087,[630,826,650,84]]]){
      const x=width*left,y=height*percent("#character-create .character-actions #"+id,"top"),bw=width*w,bh=height*h;
      c.save();c.beginPath();c.moveTo(x+bw*.06,y);c.lineTo(x+bw*.94,y);c.lineTo(x+bw,y+bh*.5);c.lineTo(x+bw*.94,y+bh);c.lineTo(x+bw*.06,y+bh);c.lineTo(x,y+bh*.5);c.closePath();c.clip();slice(old,...crop,x,y,bw,bh);c.restore();
    }
    const file=path.resolve(evidence,`criacao-${width}.png`);fs.writeFileSync(file,board.toBuffer("image/png"));console.log(file);
  }
  console.log("Composições locais de fontes/artes reais; layout nativo ainda requer navegador.");
}
main().catch(e=>{console.error(e);process.exitCode=1;});
