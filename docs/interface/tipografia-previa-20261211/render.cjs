'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createCanvas,GlobalFonts,loadImage}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const engine=require('./lettering.js');
assert(GlobalFonts.registerFromPath(path.join(__dirname,'fonts/EBGaramond-ExtraBold.ttf'),'StoneA'));
assert(GlobalFonts.registerFromPath(path.join(__dirname,'fonts/IMFellEnglish.ttf'),'StoneB'));
(async()=>{
  const ref=await loadImage(path.join(__dirname,'referencia-catalogo.png')),metrics=[];
  for(const [language,words] of Object.entries(engine.labels)){
    const page=createCanvas(1440,850),ctx=page.getContext('2d');
    ctx.fillStyle='#10191a';ctx.fillRect(0,0,1440,850);
    ctx.fillStyle='#ebddc1';ctx.font='26px sans-serif';ctx.fillText('Chaos Crawl · estudo de letras entalhadas',42,46);
    ctx.font='16px sans-serif';ctx.fillStyle='#beb49e';ctx.fillText('Referência original',42,88);ctx.drawImage(ref,42,103,299,85);
    ctx.fillText('Prévia isolada · texto traduzível · '+({pt:'Português',fr:'Français',de:'Deutsch'}[language]),390,144);
    engine.variants.forEach((variant,v)=>{
      const x=42+v*700;
      ctx.font='20px sans-serif';ctx.fillStyle='#ecddc3';ctx.fillText(variant.name,x,244);
      ctx.font='16px sans-serif';ctx.fillStyle='#beb49e';ctx.fillText(variant.subtitle,x,272);
      words.forEach((text,i)=>{
        const y=300+i*158;
        engine.backdrop(ctx,x,y,654,136);
        const result=engine.lettering(createCanvas,text,variant,654,136,2);
        ctx.drawImage(result.canvas,x,y,654,136);metrics.push({...result.metrics,language,variant:variant.id});
        assert(result.metrics.inkWidth<634,'Texto fora da área útil');
      });
    });
    ctx.fillStyle='#beb49e';ctx.font='15px sans-serif';ctx.fillText('As mesmas fontes e o mesmo renderizador estão na prévia HTML editável. Nada foi aplicado ao jogo.',42,826);
    fs.writeFileSync(path.join(__dirname,`previa-${language}.png`),page.toBuffer('image/png'));
  }
  // Teste real de texto novo, incluindo acentos e largura longa; sem imagem de palavra prévia.
  for(const variant of engine.variants){
    const custom=engine.lettering(createCanvas,'Énergie · Größenänderung · proteção',variant);
    assert(custom.metrics.inkWidth<640);assert(custom.metrics.size>10);
    const data=custom.canvas.getContext('2d').getImageData(0,0,custom.canvas.width,custom.canvas.height).data;
    assert(data.some((v,i)=>i%4===3&&v>0));
  }
  fs.writeFileSync(path.join(__dirname,'medidas.json'),JSON.stringify({renderer:'Node Canvas; mesmo código de desenho do HTML. Não é captura de navegador.',titles:metrics,dynamicTextTest:true},null,2));
  console.log(JSON.stringify({languages:3,variants:2,titles:metrics.length,dynamicTextTest:true}));
})();
