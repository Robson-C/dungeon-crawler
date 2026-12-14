"use strict";
const targets={L:0,SE:45,S:90,SO:135,O:180,NO:-135,N:-90,NE:-45};
const wrap=a=>((a+180)%360+360)%360-180;
function arc(dir,angles,hand=null){
  const target=targets[dir];
  if(!Number.isFinite(target)||angles.length!==3||!angles.every(Number.isFinite)||
    ![null,"direita","esquerda"].includes(hand))throw Error("Dados de arco inválidos");
  const screen=angles.map(a=>wrap(["SO","O","NO"].includes(dir)?180-a:a));
  const [a,b,c]=screen, steps=[wrap(b-a),wrap(c-b)], flags=[];
  const sign=hand==="direita"?-1:hand==="esquerda"?1:0;
  if(Math.abs(wrap(b-target))>20)flags.push("contato fora da direção");
  if(steps[0]*steps[1]<=0||steps.some(s=>Math.abs(s)>=180))flags.push("rever inversão ou parada");
  if(sign&&(steps.some(s=>sign*s<=0)||sign*wrap(target-a)<=0||sign*wrap(c-target)<=0))
    flags.push("rever lado da mão");
  return {hand,screen,steps,flags};
}
// Não transportar a leitura anatômica para folhas novas sem verificar a arte.
const southHands=new Map([
  ["be0c2fd924e019f2c7610f53e65d194b8786039fdb46e25172f653ecd750b997","direita"],
  ["da89bc3e2ce13f9d32c940dd5a3ba872db8d67af7a0b497f71890ae447381c3a","direita"],
  ["e0fd29f5245d78251480a8506276f264b41e900e72266969f69c54227276d72d","direita"],
  ["00f5f714e2bec32559b67466f1ce5290465b458e661dfef44da4d94c78a9ec9c","direita"],
  ["fed78e9c1665f42010883d3e51219bb50620fd90b0cf134644ff42375ece133b","direita"]
]);
function review(data){
  const hash=data.hashes?.["assets/characters/runtime-50/human-adventurer-main.webp"];
  return Object.fromEntries(Object.entries(data.sequences).map(([d,s])=>{
    const angles=s.ataque.slice(1,4).map(([i])=>data.frames[i].angle);
    const north=d==="N"&&[
      "da89bc3e2ce13f9d32c940dd5a3ba872db8d67af7a0b497f71890ae447381c3a",
      "be0c2fd924e019f2c7610f53e65d194b8786039fdb46e25172f653ecd750b997"
    ].includes(hash);
    const hand=data.id!=="human-adventurer"?null:north?"direita":d==="S"?(southHands.get(hash)??null):null;
    return [d,arc(d,angles,hand)];
  }));
}
module.exports={arc,review};
