"use strict";
const assert=require("node:assert/strict"), path=require("node:path");
const {inspect}=require("./figura-final.cjs");
const base=path.resolve(__dirname,"../../../../docs/arte/revisao-sprites");
module.exports=async function test(){
  for(const [v,sha,expected] of [
    ["03","3ae9302dfe9d17bff75acd0dff5ab8a0bd2f56ecaa93dfbb4a72de6d5f8e0e2a",true],
    ["04","a5e09ce9e0726b9f597f54d1c2787010fff9f7b0e9396c7e92f96bebf1c1730e",false]
  ]){
    for(const f of ["previa.webp","previa-50.webp"]){
      const result=await inspect(path.join(base,"guardiao-lateral-"+v,f));
      if(f==="previa-50.webp")assert.equal(result.sha256,sha);
      assert.deepEqual(result.passage.map(p=>p.review),[expected,expected]);
    }
  }
  console.log("03 sinalizada em 5:2 e 5:6, 04 com separação nas duas resoluções.");
};
if(require.main===module)module.exports().catch(e=>{console.error(e);process.exitCode=1});
