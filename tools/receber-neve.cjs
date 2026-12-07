"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto");
const root=path.resolve(__dirname,".."),[job,key]=process.argv.slice(2),dir=path.join(root,"assets/characters/snowman-"+job),receiptFile=path.join(dir,"sources",key+".json");
if(!/^[a-z-]+$/.test(job)||!/^[a-z-]+$/.test(key))throw Error("Invalid job/key");
const receipt=JSON.parse(fs.readFileSync(receiptFile)),target=path.join(dir,receipt.localSource);
if(fs.existsSync(target))throw Error("Do not overwrite an existing source; register an explicit retry key");
fs.copyFileSync(receipt.generatedSource,target);receipt.sha256=crypto.createHash("sha256").update(fs.readFileSync(target)).digest("hex");fs.writeFileSync(receiptFile,JSON.stringify(receipt,null,2)+"\n");console.log(JSON.stringify({saved:job+"/"+key,path:receipt.localSource}));
