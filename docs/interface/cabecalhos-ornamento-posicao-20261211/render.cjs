'use strict';
// Focused composition evidence, not a browser screenshot or a CSS engine.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict'),crypto=require('crypto'),cp=require('child_process');
const root=path.resolve(__dirname,'../../..'),out=__dirname;
const raster=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const renderer=require(path.join(root,'carved-lettering.js'));
for(const [file,family]of [['header-eb-garamond.ttf','CarvedTitleLatin'],['header-noto-serif-sc.ttf','CarvedTitleSC'],['lora-variable.ttf','Back'],['ranking-noto-serif-sc.ttf','BackSC']])raster.GlobalFonts.registerFromPath(path.join(root,'assets/fonts',file),family);
const context=vm.createContext({});for(const file of ['menu-locales.js','ranking-locales.js','instructions-content.js','instructions-locales.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
const rows=JSON.parse(vm.runInContext('JSON.stringify(Object.keys(menuLocales).map(locale=>({locale,ranking:rankingLocales[locale].title,help:locale==="pt-BR"?instructionLabels.title:instructionTranslations[locale].labels.title,back:rankingLocales[locale].back})))',context));
async function main(){
  const divider=await raster.loadImage(path.join(root,'assets/catalog/skills/divider.png')),back=await raster.loadImage(path.join(root,'assets/menu/help-blank.png'));
  const scenes=[{id:'ranking',background:'assets/ranking/table-background-v2.webp',midpoint:.0558,frame:105/941,half:53,group:106,ornament:90,scale:.95},{id:'help',background:'assets/instructions/background-v2.webp',midpoint:.0978,frame:184/941,half:58,group:116,ornament:100,scale:1}];
  const measures=[];
  for(const row of rows){
    const sheet=raster.createCanvas(1160,360),g=sheet.getContext('2d'),u=1160/1672,height=(1160-12)*4/7+12;
    g.fillStyle='#10191a';g.fillRect(0,0,1160,360);
    for(let i=0;i<scenes.length;i++){
      const scene=scenes[i],offset=i*180,top=scene.midpoint*height-scene.half*u,image=await raster.loadImage(path.join(root,scene.background));
      const title=renderer.lettering(raster.createCanvas,row[scene.id],{family:row.locale==='zh-CN'?'CarvedTitleSC':'CarvedTitleLatin',fontSize:row.locale==='zh-CN'?86:90});
      const deco=raster.createCanvas(1672,212),d=deco.getContext('2d');
      d.drawImage(divider,458,scene.ornament*2,756,28); // All mask coordinates use the renderer's 2x raster.
      const textMask=raster.createCanvas(1672,200),tm=textMask.getContext('2d');tm.drawImage(title.canvas,836*(1-scene.scale),0,1672*scene.scale,200*scene.scale);
      const textData=tm.getImageData(0,0,1672,200).data,decoData=d.getImageData(0,0,1672,200).data;
      let overlap=0;for(let j=3;j<textData.length;j+=4)if(textData[j]>90&&decoData[j]>90)overlap++;
      assert.equal(overlap,0,row.locale+'/'+scene.id+' letter/ornament overlap');
      const frame=scene.frame*height;assert(top>=0&&top+(scene.ornament+14)*u<frame,'Lower ornament overlaps the frame');
      g.save();g.beginPath();g.rect(0,offset,1160,172);g.clip();g.drawImage(image,0,offset,1160,height);
      g.drawImage(back,82*u,offset+.021*height,284*u,52.546*u);
      g.font=`600 ${(row.locale==='ru'?22:25)*u}px ${row.locale==='zh-CN'?'BackSC':'Back'}`;g.fillStyle='#ffe4b6';g.textAlign='center';g.textBaseline='middle';g.fillText(row.back,224*u,offset+.021*height+26.273*u);
      const part=(836-title.metrics.advance-48)/2;
      g.drawImage(divider,418*u,offset+top+42*u,part*u,16*u);g.save();g.translate(1254*u,offset+top+42*u);g.scale(-1,1);g.drawImage(divider,0,0,part*u,16*u);g.restore();
      g.drawImage(title.canvas,(418+418*(1-scene.scale))*u,offset+top,836*u*scene.scale,100*u*scene.scale);g.drawImage(divider,647*u,offset+top+scene.ornament*u,378*u,14*u);g.restore();
      const responsive=[560,700,984,1160].map(width=>{const unit=width/1672,h=(width-12)*4/7+12,y=scene.midpoint*h-scene.half*unit,border=scene.frame*h;assert(y>=0&&y+(scene.ornament+14)*unit<border);return {width,top:y,bottom:y+scene.group*unit,frame:border};});
      measures.push({locale:row.locale,scene:scene.id,top,ornamentBottom:top+(scene.ornament+14)*u,frameTop:frame,overlap,responsive});
    }
    fs.writeFileSync(path.join(out,'headers-'+row.locale+'.png'),sheet.toBuffer('image/png'));
  }
  const git=cp.execFileSync('git',['rev-parse','--absolute-git-dir'],{cwd:root,encoding:'utf8'}).trim(),backup=path.join(git,'codex-backups/cabecalhos-ornamento-posicao-20261211'),base=JSON.parse(fs.readFileSync(path.join(backup,'base.json')));
  for(const [name,hash]of Object.entries(base.protected))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,name))).digest('hex'),hash,name);
  const old=fs.readFileSync(path.join(backup,'screen-header.css'),'utf8'),current=fs.readFileSync(path.join(root,'screen-header.css'),'utf8');
  const original=current.slice(0,current.indexOf('/* Complete title group:'))+current.slice(current.indexOf(':is(#personal-ranking,#instructions) :is(#ranking-title,#help-title)::before,'));
  assert.equal(original,old,'Only the heading override may change');
  const report={locales:7,compositions:7,measures,protectedFiles:Object.keys(base.protected).length,lettersAndBordersUnchanged:true,cssChangesRestricted:true,nativeBrowser:false};
  fs.writeFileSync(path.join(out,'validation.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({...report,measures:measures.length}));
}
main().catch(error=>{console.error(error);process.exitCode=1});
