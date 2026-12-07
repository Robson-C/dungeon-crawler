"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");
async function main(){
  const root=path.resolve(__dirname,".."),html=fs.readFileSync(path.join(root,"index.html"),"utf8"),css=fs.readFileSync(path.join(root,"catalog.css"),"utf8");
  const header=html.match(/<header id="catalog-skill-header">([\s\S]*?)<\/header>/)[1];
  for(const id of ["catalog-skill-portrait","catalog-skill-name","catalog-skill-element","catalog-skill-header-divider"])assert(header.includes(`id="${id}"`));
  assert(!header.includes('id="catalog-skill-copy"'));
  const rule=s=>{const line=css.split(/\r?\n/).find(l=>l.startsWith(s+" {"));assert(line,s);return line;};
  const percent=(s,key)=>Number(rule(s).match(new RegExp(key+":([\\d.]+)%"))[1])/100;
  const unit=(s,key)=>Number(rule(s).match(new RegExp(key+":calc\\(([\\d.]+) \\* var\\(--cu\\)\\)"))[1]);
  const lineHeight=s=>Number(rule(s).match(/line-height:([\d.]+)/)[1]);
  assert(rule("#catalog-skill-header").includes("padding:0"),"Global header padding must not leak into catalog");
  assert(rule("#catalog-skill-header-divider").includes("height:auto"));
  assert(percent("#catalog-skill-header","top")>.24,"Header needs additional breathing room above");
  const typeRule=rule("#game-catalog #catalog-skill-element");
  assert(typeRule.includes("align-self:flex-start")&&typeRule.includes("text-align:left")&&typeRule.includes("width:auto"),"Type must override centered plaque inheritance and start at the title's left edge");
  for(const prop of ["font-size","line-height","color"]){
    const read=s=>rule(s).match(new RegExp(prop+":([^;]+)"))[1];
    assert.equal(read("#catalog-skill-summary"),read("#catalog-skill-description"),"Both description paragraphs must share "+prop);
  }
  assert.equal(unit("#catalog-skill-summary","font-size"),25);
  assert(rule("#game-catalog #catalog-skill-stats").includes("box-shadow:0 calc(-1 * var(--cu)) 0 #b8945066"));
  assert(rule("#catalog-skill-stats dt").includes("color:#e2b96d"));
  assert(rule("#game-catalog #catalog-skill-evolution").includes("color:#ffad52;font-weight:700"),"Entire evolution footer must be orange and bold");
  const {run,elements,inventory,raster,loaded}=await setup();inventory.close();run("showMenu()");const get=id=>elements.get(id);get("open-game-catalog").dispatch("click");get("catalog-tab-skills").dispatch("click");
  raster.GlobalFonts.registerFromPath(path.join(root,"assets/fonts/lora-variable.ttf"),"Header Lora");const measure=raster.createCanvas(1,1).getContext("2d");
  const source=JSON.parse(fs.readFileSync(path.join(root,"assets/catalog/skills/divider.source.json"),"utf8"));
  const hash=f=>crypto.createHash("sha256").update(fs.readFileSync(path.join(root,f))).digest("hex");
  assert.equal(hash(source.source),source.sourceSha256);assert.equal(hash(source.target),source.sha256);
  const divider=loaded.get(source.target),d=raster.createCanvas(divider.width,divider.height),dc=d.getContext("2d");dc.drawImage(divider,0,0);const rgba=dc.getImageData(0,0,divider.width,divider.height).data;
  assert(rgba.filter((_,i)=>i%4===3&&rgba[i]===0).length>rgba.length/4*.6,"Divider must not carry a rectangular stone background");
  const board=raster.createCanvas(2250,940),out=board.getContext("2d");out.fillStyle="#111b19";out.fillRect(0,0,2250,940);
  const seen=new Set(),layouts=[];
  for(let page=0;page<2;page++){
    for(const button of get("catalog-skill-grid").children){
      button.dispatch("click");const title=get("catalog-skill-name").textContent,type=get("catalog-skill-element").textContent,index=seen.size;seen.add(title);
      for(const width of [925,1160,1672]){
        const u=width/1672,height=width*941/1672,w=width*percent("#catalog-skill-header","width"),icon=unit("#catalog-skill-portrait","width")*u,available=w-icon-20*u;
        const size=unit("#game-catalog #catalog-skill-name","font-size")*u,lh=lineHeight("#game-catalog #catalog-skill-name");measure.font=`600 ${size}px "Header Lora"`;
        const lines=[];let line="";for(const word of title.split(" ")){const next=line?line+" "+word:word;if(line&&measure.measureText(next).width>available){lines.push(line);line=word;}else line=next;}lines.push(line);
        assert(lines.every(l=>measure.measureText(l).width<=available));
        const typeSize=unit("#catalog-skill-element","font-size")*u;measure.font=`600 ${typeSize}px "Header Lora"`;assert(measure.measureText(type).width<=available);
        const content=lines.length*size*lh+8*u+typeSize*lineHeight("#catalog-skill-element");assert(content<=icon,"Name and type must fit beside illustration: "+title);
        const top=height*percent("#catalog-skill-header","top"),dividerTop=top+icon+8*u,dividerHeight=w*divider.height/divider.width,bodyTop=height*percent("#catalog-skill-copy","top");
        assert(dividerTop>=top+icon+7.9*u);assert(dividerTop+dividerHeight+4*u<bodyTop,"Header clears unchanged body");
        const normalFont=unit("#catalog-skill-summary","font-size")*u,normalLine=lineHeight("#catalog-skill-summary");
        measure.font=`600 ${normalFont}px "Header Lora"`;
        function lineCount(value){let count=1,line="";for(const word of value.split(/\s+/)){const next=line?line+" "+word:word;if(line&&measure.measureText(next).width>w){count++;line=word;}else line=next;}return count;}
        const summaryLines=lineCount(get("catalog-skill-summary").textContent),descriptionLines=lineCount(get("catalog-skill-description").textContent);
        const normalHeight=(summaryLines+descriptionLines)*normalFont*normalLine+unit(".catalog-skill-normal","gap")*u;
        const tracks=[...rule("#catalog-skill-copy").matchAll(/calc\(([\d.]+) \* var\(--cu\)\)/g)].map(m=>Number(m[1]));
        const [statsHeight,evolutionHeight,gap]=tracks;
        const availableBody=height*percent("#catalog-skill-copy","height")-(statsHeight+evolutionHeight+gap*2)*u;
        assert(normalHeight<=availableBody,"Descriptions must clear metrics: "+title);
        const statsOffset=Number(rule("#game-catalog #catalog-skill-stats").match(/top:calc\(([-\d.]+) \* var\(--cu\)\)/)[1]);
        const statsTop=bodyTop+availableBody+(gap+statsOffset)*u;
        assert(bodyTop+normalHeight+8*u<=statsTop,"Information group must clear description: "+title);
        assert(statsTop+statsHeight*u+12*u<=706*u,"Information group must clear divider: "+title);
        const footerTop=bodyTop+height*percent("#catalog-skill-copy","height")-evolutionHeight*u;
        assert(Math.abs(footerTop-720.9*u)<.1*u,"Evolution footer must retain its earlier position");
        layouts.push({title,width,lines,content,icon,dividerTop,dividerHeight,bodyTop,summaryLines,descriptionLines,normalHeight,availableBody,statsTop,statsHeight:statsHeight*u,dividerClearance:706*u-statsTop-statsHeight*u,footerTop});
        if(width===1672){
          const x=(index%5)*450,y=Math.floor(index/5)*310;
          out.drawImage(loaded.get("assets/catalog/skills/background.png"),1137,210,450,205,x,y,450,205);
          const px=x+1672*percent("#catalog-skill-header","left")-1137,py=y+top-210;out.save();const cut=112*.053;out.beginPath();out.moveTo(px+cut,py);out.lineTo(px+112-cut,py);out.lineTo(px+112,py+cut);out.lineTo(px+112,py+112-cut);out.lineTo(px+112-cut,py+112);out.lineTo(px+cut,py+112);out.lineTo(px,py+112-cut);out.lineTo(px,py+cut);out.closePath();out.clip();out.fillStyle="#101a19";out.fillRect(px,py,112,112);out.drawImage(loaded.get(get("catalog-skill-art").src),px,py,112,112);out.drawImage(loaded.get("assets/catalog/skills/reinforced-stone-frame.png"),px,py,112,112);out.restore();
          out.fillStyle="#ffe5b0";out.font=`600 ${size}px "Header Lora"`;let ty=py+(icon-content)/2+size;
          for(const l of lines){out.fillText(l,px+132,ty);ty+=size*lh;}out.font=`500 ${typeSize}px "Header Lora"`;out.fillStyle="#c1ae89";out.fillText(type,px+132,ty+8+typeSize*.35);
          out.drawImage(divider,px,py+120,w,dividerHeight);
        }
      }
    }
    get("catalog-skills-next").dispatch("click");
  }
  assert.equal(seen.size,15);const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/catalogo-cabecalho-20261204"],{cwd:root,encoding:"utf8"}).trim();fs.mkdirSync(evidence,{recursive:true});fs.writeFileSync(path.join(evidence,"cabecalhos.png"),board.toBuffer("image/png"));fs.writeFileSync(path.join(evidence,"layout.json"),JSON.stringify(layouts,null,2));
  console.log(JSON.stringify({result:"passed",skills:seen.size,layouts:layouts.length,evidence,limitation:"CSS geometry and real-font Canvas composition; native layout remains unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
