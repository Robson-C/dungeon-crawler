"use strict";
const fs=require('node:fs'),path=require('node:path');
const {createCanvas,loadImage,GlobalFonts}=require(require.resolve('@napi-rs/canvas',{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,'../..');
const data=require('./content.json');
const W=360,H=420,S=2,I=16,B=344;
function canvas(){const c=createCanvas(W*S,H*S);c.getContext('2d').scale(S,S);return c;}
function opening(c){c.beginPath();c.moveTo(29,I);c.lineTo(W-29,I);c.lineTo(W-I,29);c.lineTo(W-I,B);c.lineTo(I,B);c.lineTo(I,29);c.closePath();}
function nine(c,img){const a=28,x=[0,a,W-a,W],y=[0,a,H-a,H],sx=[0,a,img.width-a,img.width],sy=[0,a,img.height-a,img.height];for(let j=0;j<3;j++)for(let i=0;i<3;i++)c.drawImage(img,sx[i],sy[j],sx[i+1]-sx[i],sy[j+1]-sy[j],x[i],y[j],x[i+1]-x[i],y[j+1]-y[j]);}
async function main(){
 const [frame,art,heading,stone]=await Promise.all(['assets/catalog/skill-card.png',data.art,'assets/catalog/items/heading.png','assets/catalog/enemies-background.webp'].map(f=>loadImage(path.join(root,f))));
 GlobalFonts.registerFromPath(path.join(root,'assets/fonts/lora-variable.ttf'),'Catalog Lora');
 const base=canvas(),bc=base.getContext('2d');nine(bc,frame);
 // Footer uses an unscaled stone crop, not a vertically stretched label texture.
 bc.save();bc.beginPath();bc.moveTo(I,B);bc.lineTo(W-I,B);bc.lineTo(W-I,H-29);bc.lineTo(W-29,H-I);bc.lineTo(29,H-I);bc.lineTo(I,H-29);bc.closePath();bc.clip();bc.translate(I,B+60);bc.rotate(-Math.PI/2);bc.drawImage(stone,150,420,60,328,0,0,60,328);bc.restore();
 const border=canvas(),fc=border.getContext('2d');fc.drawImage(base,0,0,W,H);
 fc.globalCompositeOperation='destination-out';opening(fc);fc.fill();fc.globalCompositeOperation='source-over';
 // A continuous metal crossbar joins the outer frame; no independent floating plaque.
 fc.fillStyle='#090f10';fc.fillRect(I,B-1,W-2*I,7);
 fc.drawImage(heading,25,0,heading.width-50,5,I,B,W-2*I,5);
 const picture=canvas(),pc=picture.getContext('2d');opening(pc);pc.clip();pc.drawImage(art,I,I,W-2*I,W-2*I);
 const composed=canvas(),ctx=composed.getContext('2d');ctx.drawImage(base,0,0,W,H);ctx.drawImage(picture,0,0,W,H);ctx.drawImage(border,0,0,W,H);
 const label=data.names[data.locale];ctx.font='600 25px "Catalog Lora"';ctx.textAlign='center';ctx.textBaseline='alphabetic';const m=ctx.measureText(label),cy=375;
 const baseline=cy+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
 ctx.fillStyle='#070d0d';ctx.fillText(label,W/2,baseline+1.5);ctx.fillStyle='#ffe6b1';ctx.fillText(label,W/2,baseline);
 if(m.width>W-84)throw Error('Name exceeds safe width');
 for(const [name,c] of [['base',base],['art',picture],['frame',border],['preview',composed]])fs.writeFileSync(path.join(__dirname,name+'.png'),c.toBuffer('image/png'));
 const natural=createCanvas(W,H);natural.getContext('2d').drawImage(composed,0,0,W,H);fs.writeFileSync(path.join(__dirname,'native.png'),natural.toBuffer('image/png'));
 const pixels=pc.getImageData(0,0,W*S,H*S).data;let leak=0;for(let y=B*S;y<H*S;y++)for(let x=0;x<W*S;x++)if(pixels[(y*W*S+x)*4+3])leak++;
 if(leak)throw Error('Art below footer');
 fs.writeFileSync(path.join(__dirname,'validation.json'),JSON.stringify({width:W,height:H,sourceArt:[art.width,art.height],artArea:[I,I,W-2*I,W-2*I],cornerTrimOnly:true,imagePixelsBelowFooter:leak,textWidth:m.width,textCenterY:cy,textBaseline:baseline,footerHeight:60,previewOnly:true},null,2));
 console.log('Preview built; picture square, text within bounds, no footer leak.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
