"use strict";
// Centros anatômicos medidos na folha principal sem equipamento, em 320×288.
const centers=[[151,153],[163,151],[132,157],[130,153]];
const round=x=>Math.round(x*10)/10;
function southGrip(data){
  const frames=data.sequences.S.corrida.map(([index])=>data.frames[index]);
  if(data.id!=="human-adventurer" || frames.length!==4 ||
     frames.some(f=>!/^1:[1-4]$/.test(f.pose)))return null;
  const tips=frames.map(({grip:[x,y],angle})=>{
    const a=angle*Math.PI/180;
    return [x+90*Math.cos(a),y+90*Math.sin(a)];
  });
  return frames.map(({pose,grip:[x,y]},i)=>{
    const [cx,cy]=centers[Number(pose.slice(2))-1], [tx,ty]=tips[i], [px,py]=tips.at(i-1);
    const error=round(Math.hypot(cx-x,cy-y)),tipStep=round(Math.hypot(tx-px,ty-py));
    return {pose,error,tipStep,offCenter:error>3,longArc:tipStep>75};
  });
}
module.exports={southGrip};
