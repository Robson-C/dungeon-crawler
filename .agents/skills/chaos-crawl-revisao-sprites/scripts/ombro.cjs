"use strict";
// Vistas frontal e dorsal. Ombros marcados à mão na figura desarmada 320 x 288.
// O vetor da ponta usa a espada inicial de items.js no desenho de equippedWeapon.
const dist=([x,y],[u,v])=>Math.hypot(x-u,y-v);
const round=n=>Math.round(n*10)/10;
function measure(data,shoulders,dir){
  const frames=data.sequences[dir].ataque.slice(1);
  if(frames.length!==4||shoulders.length!==4)throw Error("Marcar um ombro por fase");
  const poses=frames.map(([idx,ms],i)=>{
    const {pose,grip,angle}=data.frames[idx],a=angle*Math.PI/180;
    const [x,y]=grip,[u,v]=shoulders[i],k=9.8/256*236/21;
    const tip=[x+k*(209.8*Math.cos(a)+.275*Math.sin(a)),y+k*(209.8*Math.sin(a)-.275*Math.cos(a))].map(round);
    return {pose,ms,shoulder:[u,v],grip,relative:[x-u,y-v],tip,tipRelative:[round(tip[0]-u),round(tip[1]-v)]};
  });
  const transitions=poses.slice(1).map((p,i)=>Object.fromEntries(
    ["grip","relative","tip","tipRelative"].map(k=>[k,round(dist(poses[i][k],p[k]))])));
  return {poses,transitions};
}
function shoulderSouth(data,shoulders){
  const {poses,transitions}=measure(data,shoulders,"S");
  const ys=poses.slice(1).map(p=>p.grip[1]),flags=[];
  if(Math.abs(poses[1].relative[0])>20)flags.push("conferir contato fora do eixo do ombro");
  if(Math.max(...ys)-Math.min(...ys)<10)flags.push("conferir altura da mão até o retorno");
  if(transitions[0].grip>2*transitions[1].grip)flags.push("movimento concentrado na entrada");
  return {poses,transitions,flags};
}
// Os marcos são estimativas da articulação, não pivôs rígidos do renderizador.
const marks=new Map([
  ["be0c2fd924e019f2c7610f53e65d194b8786039fdb46e25172f653ecd750b997",[[130,105],[132,120],[143,110],[130,106]]],
  ["da89bc3e2ce13f9d32c940dd5a3ba872db8d67af7a0b497f71890ae447381c3a",[[130,105],[132,120],[143,110],[130,106]]],
  ["fed78e9c1665f42010883d3e51219bb50620fd90b0cf134644ff42375ece133b",[[125,103],[137,112],[153,111],[130,106]]],
  ["e0fd29f5245d78251480a8506276f264b41e900e72266969f69c54227276d72d",[[130,105],[132,120],[143,110],[130,106]]]
]);
function inspectSouth(data){
  const shoulders=marks.get(data.hashes?.["assets/characters/runtime-50/human-adventurer-main.webp"]);
  return data.id==="human-adventurer"&&shoulders?shoulderSouth(data,shoulders):null;
}
function shoulderNorth(data,shoulders,hand){
  if(!["direita","esquerda"].includes(hand))throw Error("Confirmar mão armada");
  const {poses,transitions}=measure(data,shoulders,"N");
  const [prep,hit,exit]=poses,sign=hand==="direita"?1:-1,flags=[];
  const seq=data.sequences.N,at=i=>data.frames[seq.ataque[i][0]];
  const turn=(a,b)=>Math.abs(((a.angle-b.angle+540)%360)-180);
  const links=[seq.ataque[0],...seq.corrida].map(([id])=>{
    const f=data.frames[id];
    return {from:f.pose,entry:turn(f,at(1)),resume:turn(at(4),f)};
  });
  if(prep.tipRelative[0]*sign<=0||exit.tipRelative[0]*sign>=0)
    flags.push("ponta não cruza a vertical do ombro");
  // Vista de costas: avançar para longe da câmera não obriga a levantar o braço.
  // Tolerância para perspectiva na escala deste piloto. Conferir cotovelo e nuca na arte.
  if(hit.relative[1]<-20||exit.relative[1]<-20)flags.push("conferir golpe sobre a cabeça");
  if(hit.tipRelative[1]>=0||Math.abs(hit.tipRelative[0])>35)flags.push("conferir contato dorsal");
  const [a,b]=transitions.map(t=>t.tipRelative);
  if(Math.max(a,b)>2*Math.min(a,b))flags.push("corte concentrado em uma transição");
  if(links.some(l=>l.entry>90||l.resume>90))flags.push("salto ao entrar ou retomar");
  if(poses.some((_,i)=>!at(i+1).behind))flags.push("conferir camada dorsal");
  if(at(1).visible<40||at(4).visible<40||(at(2).visible<5&&at(3).visible<5))
    flags.push("conferir reaparecimento da lâmina");
  return {poses,transitions,links,flags};
}
const dorsal=new Map([
  ["be0c2fd924e019f2c7610f53e65d194b8786039fdb46e25172f653ecd750b997",[[182,104],[190,100],[175,99],[186,106]]],
  ["da89bc3e2ce13f9d32c940dd5a3ba872db8d67af7a0b497f71890ae447381c3a",[[190,96],[196,109],[172,99],[183,119]]],
  ["e0fd29f5245d78251480a8506276f264b41e900e72266969f69c54227276d72d",[[198,104],[206,99],[196,106],[194,110]]]
]);
function inspectNorth(data){
  const shoulders=dorsal.get(data.hashes?.["assets/characters/runtime-50/human-adventurer-main.webp"]);
  return data.id==="human-adventurer"&&shoulders?shoulderNorth(data,shoulders,"direita"):null;
}
module.exports={shoulderSouth,inspectSouth,shoulderNorth,inspectNorth};
