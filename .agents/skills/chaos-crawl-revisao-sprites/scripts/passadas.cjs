"use strict";
// A ordem válida vem da leitura dos membros na folha, nunca do número da coluna.
const diagonal03="5f0f14327a74c5af28465da40305ba3d2fe2d075b25961c149c90afe799c17e1";
const upper01="00f5f714e2bec32559b67466f1ce5290465b458e661dfef44da4d94c78a9ec9c";
// Ataque sul 01 altera somente 1:5–8. Ciclos conferidos em validation/ataque-sul.cjs.
const attackSouth="fed78e9c1665f42010883d3e51219bb50620fd90b0cf134644ff42375ece133b";
const attackSouth02="e0fd29f5245d78251480a8506276f264b41e900e72266969f69c54227276d72d";
const attackNorth="da89bc3e2ce13f9d32c940dd5a3ba872db8d67af7a0b497f71890ae447381c3a";
const attackNorth02="be0c2fd924e019f2c7610f53e65d194b8786039fdb46e25172f653ecd750b997";
const lower={hash:diagonal03,also:[upper01,attackSouth,attackSouth02,attackNorth,attackNorth02],forward:["3:1","3:2","3:3","3:4"]};
const upper={hash:upper01,also:[attackSouth,attackSouth02,attackNorth,attackNorth02],forward:["4:1","4:2","4:3","4:4"]};
const references={
  "human-adventurer":{
    SE:lower,SO:lower,NE:upper,NO:upper,
    S:{hash:"08476346c7270cc5f23822a703be6f8a6f9cb5cc57fc3b2f2f543802a6022080",
      also:["26179c35eb28b313dc4fdef83378233b0aae199c6090d78471fef919b4d306df",diagonal03,upper01,attackSouth,attackSouth02,attackNorth,attackNorth02],
      forward:["1:4","1:3","1:2","1:1"]},
    N:{hash:"26179c35eb28b313dc4fdef83378233b0aae199c6090d78471fef919b4d306df",
      also:[diagonal03,upper01,attackSouth,attackSouth02,attackNorth,attackNorth02],
      forward:["2:1","2:2","2:3","2:4"]}
  }
};
function classify(order,forward){
  if(!forward||forward.length<3)return "conferir";
  const n=forward.length;
  if(order.length!==n||new Set(order).size!==n||!order.every(p=>forward.includes(p)))return "irregular";
  const start=forward.indexOf(order[0]);
  if(order.every((p,i)=>forward[(start+i)%n]===p))return "direta";
  if(order.every((p,i)=>forward[(start+n-i)%n]===p))return "invertida";
  return "irregular";
}
function strideOrder(data,dir,frames){
  const order=frames.map(f=>f.pose);
  const ref=references[data.id]?.[dir];
  const known=ref&&Object.values(data.hashes||{}).some(h=>h===ref.hash||ref.also?.includes(h));
  return {order,status:classify(order,known?ref.forward:null)};
}
module.exports={classify,strideOrder};
