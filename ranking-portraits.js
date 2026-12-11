"use strict";

// Source static tiles are 320x288; the HUD crops use the equivalent 160x144
// coordinates. Images retain their pixels; CSS frames the same face/bust.
function createRankingPortrait(record,kind="bust"){
  const id=`${record.race.id}-${record.characterClass.id}`;
  const crop=(typeof additionalCharacterProfiles!=="undefined"?additionalCharacterProfiles[id]?.crop:null)||
    (typeof hudPortraitCrops!=="undefined"?hudPortraitCrops[id]:null)||[51,10,67];
  const source=characterResolution.preview(id),node=document.createElement("span");
  const frames=typeof characterResolutionData!=="undefined"?characterResolutionData.characters[id]?.frames:null;
  const frame=frames?.["1,3"]??frames?.["0,0"]??0;
  node.className=kind==="row"?"ranking-row-portrait":"ranking-portrait";
  node.setAttribute("aria-hidden","true");
  if(!source)return node;
  const image=document.createElement("img");image.alt="";image.draggable=false;image.loading=kind==="row"?"lazy":"eager";image.decoding="async";image.src=source;
  const [left,top,side]=crop.map(value=>value*2);
  // The newer HUD squares include shoulders; tighten their landscape crop.
  // Legacy small face squares retain their full height to keep the chin visible.
  const width=kind==="row"?side*(side>=120?.78:1)*96/58:side;
  const height=width/(kind==="row"?96/58:210/280);
  const x=frame*320+Math.max(0,left-(width-side)/2),y=Math.max(0,top-side*.02);
  const place=()=>{
    image.style.left=`${-100*x/width}%`;image.style.top=`${-100*y/height}%`;
    image.style.width=`${100*(image.naturalWidth||640)/width}%`;
    image.style.height=`${100*(image.naturalHeight||288)/height}%`;
  };
  image.addEventListener("load",place);place();
  if(record.race.id==="ghost")image.style.opacity="0.7";
  node.append(image);return node;
}
