"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const raster=require(require.resolve("@napi-rs/canvas",{paths:[path.dirname(process.execPath)]}));
const root=path.resolve(__dirname,"..");
async function setup(){
  const images=new Map();
  for(const id of ["golem-clay","golem-rock","golem-magma","golem-iron","gargoyle"])
    images.set(`assets/enemies/${id}.webp`,await raster.loadImage(path.join(root,"assets/enemies",id+".webp")));
  const calls=[];
  const canvas=raster.createCanvas(1440,1080),context=canvas.getContext("2d"),draw=context.drawImage;
  context.drawImage=function(source,...args){
    if(source.assetPath){const m=this.getTransform();calls.push({src:source.assetPath,args,filter:this.filter,matrix:[m.a,m.b,m.c,m.d,m.e,m.f]});}
    return draw.call(this,source.surface||source,...args);
  };
  const sandbox=vm.createContext({console,previewContext:context,Path2D:raster.Path2D,
    document:{getElementById(){return null;}},
    Image:class{
      set src(value){this.assetPath=value;this.surface=images.get(value);}
      get complete(){return Boolean(this.surface);}
      get naturalWidth(){return this.surface?.width||0;}
    }});
  const run=code=>vm.runInContext(code,sandbox);
  for(const file of ["items.js","enemy-art-data.js","construct-art-data.js","gameplay-art.js","previews/constructs/preview.js"])
    run(fs.readFileSync(path.join(root,file),"utf8"));
  return {run,canvas,context,calls,raster};
}
module.exports={setup};
