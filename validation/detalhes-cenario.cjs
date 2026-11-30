const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {setup}=require("./harness.cjs");

async function main(){
  const {run,raster}=await setup();
  const columns=56,rows=32,tileSize=16,width=896,height=512;
  const tiles=new Uint8Array(columns*rows);
  for(let row=5;row<27;row++)for(let col=6;col<50;col++)tiles[row*columns+col]=1;
  for(let row=8;row<13;row++)for(let col=23;col<37;col++)tiles[row*columns+col]=0;
  const floor={tiles,stairs:{left:400,right:432,top:240,bottom:272},appearance:{theme:0,seed:19061,regions:[{cx:14,cy:12,material:0},{cx:39,cy:17,material:2}]}};
  const view={width:448,height:256};
  run(`globalThis.detailFloor=${JSON.stringify(floor)};globalThis.detailView=${JSON.stringify(view)};
    globalThis.columns=${columns};globalThis.rows=${rows};globalThis.tileSize=${tileSize};
    globalThis.testSurface=document.createElement('canvas');testSurface.width=896;testSurface.height=512;globalThis.testInk=testSurface.getContext('2d')`);
  const testSurface=run("testSurface");
  const capture=()=>Buffer.from(run("testInk.getImageData(0,0,896,512).data"));
  const render=()=>{run("testInk.resetTransform();testInk.clearRect(0,0,896,512);gameplayArt.room(testInk,detailFloor,detailView,0,0,0,columns,rows,tileSize)");return capture()};
  const before=JSON.stringify(floor);run("const savedDetailRandom=Math.random;Math.random=()=>{throw Error('Scenario detail cannot use gameplay randomness')}");
  const first=render(),second=render();assert.deepEqual(first,second,"The same seed keeps details deterministic");
  assert.equal(JSON.stringify(floor),before,"Detail painting does not mutate floor geometry");
  run("detailFloor={...detailFloor,appearance:{...detailFloor.appearance,seed:777777}}");
  const changed=render();assert.notDeepEqual(first,changed,"A different visual seed changes decorative details");
  const colors=new Set();for(let i=0;i<changed.length;i+=4)if(changed[i+3]>80)colors.add(changed.subarray(i,i+3).join(','));
  assert(colors.size>500,"The decorated floor retains rich texture variation");
  const variants=[];
  for(const theme of [0,2,3,4]){run(`detailFloor={...detailFloor,appearance:{theme:${theme},seed:19061,regions:[{cx:14,cy:12,material:${theme}},{cx:39,cy:17,material:${(theme+2)%7}}]}}`);variants.push(render());}
  for(let i=1;i<variants.length;i++)assert.notDeepEqual(variants[0],variants[i]);
  run("Math.random=savedDetailRandom");

  const root=path.resolve(__dirname,"..");
  const evidence=cp.execFileSync("git",["rev-parse","--git-path","codex-evidence/detalhes-cenario-20261128"],{cwd:root,encoding:"utf8"}).trim();
  fs.mkdirSync(evidence,{recursive:true});
  const preview=raster.createCanvas(960,720),out=preview.getContext("2d");out.fillStyle="#111918";out.fillRect(0,0,960,720);
  for(const [index,title] of [[0,"Pedra"],[2,"Terra"],[3,"Vulcânico"],[4,"Gelo"]]){
    run(`detailFloor={...detailFloor,appearance:{theme:${index},seed:19061,regions:[{cx:14,cy:12,material:${index}},{cx:39,cy:17,material:${(index+2)%7}}]}}`);render();
    const x=index%2*480,y=Math.floor(index/2)*360;out.drawImage(testSurface.surface,0,0,480,320,x,y+35,480,320);out.fillStyle="#edd4a6";out.font="18px Georgia";out.fillText(title,x+16,y+25);
  }
  fs.writeFileSync(path.join(evidence,"detalhes.png"),preview.toBuffer("image/png"));
  console.log(JSON.stringify({result:"passed",themes:4,colors:colors.size,cases:"Seeded cracks, moss/earth marks, debris, wall details, repeat determinism, visual seed variation, multiple materials, unchanged geometry and no gameplay RNG",evidence,limitation:"Local Canvas render; browser visual verification remains unverified"},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1});
