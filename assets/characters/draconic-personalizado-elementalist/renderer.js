"use strict";
// DraconicPersonalized Elementalist art module. Frames use the shared view and equipped-weapon API.
// Whole-body frames and the existing equippedWeapon renderer share one mirror.
function createDraconicPersonalizedElementalistArt(baseArt = createGameplayArt()) {
  const sheet = new Image(), lateral = new Image();
  setCharacterImageSource(sheet, 'assets/characters/draconic-personalizado-elementalist/draconic-personalizado-elementalist.webp');
  setCharacterImageSource(lateral, 'assets/characters/draconic-personalizado-elementalist/elementalist.webp');
  const ready = image => image.complete && image.naturalWidth > 0;
  const scale = 21 / 236, ground = 264;
  const frames = draconicPersonalizedElementalistRegistration.frames.map((row,r)=>row.map(([fistX,fistY,angle],c)=>({
    x:c*320,y:r*288,w:320,h:288,anchorX:160,fistX,fistY,
    weaponAngle:angle*Math.PI/180,weaponBehind:r===2||r===4,handCover:18
  })));
  function figure(context,image,frame,x,y,sign,flashing) {
    context.save();
    const shadow = context.createRadialGradient(x,y,1,x,y,9);
    shadow.addColorStop(0,'#050b10a0');shadow.addColorStop(1,'#050b1000');
    context.fillStyle=shadow;context.fillRect(x-9,y-3,18,6);
    context.translate(x,y);context.scale(sign,1);
    if(flashing)context.globalAlpha=.45;
    drawCharacterImage(context,image,frame.x,frame.y,320,288,-160*scale,-ground*scale,320*scale,288*scale);
    context.restore();
  }
  function equipped(context,image,frame,x,y,sign,flashing,item) {
    if(!frame.weaponBehind)figure(context,image,frame,x,y,sign,flashing);
    const drawn=item&&baseArt.equippedWeapon(context,item,x+sign*(frame.fistX-160)*scale,
      y+(frame.fistY-ground)*scale,frame.weaponAngle,flashing,sign);
    if(frame.weaponBehind){figure(context,image,frame,x,y,sign,flashing);return;}
    if(!drawn)return;
    context.save();context.translate(x,y);context.scale(sign,1);
    if(flashing)context.globalAlpha=.45;
    const half=frame.handCover/2;
    drawCharacterImage(context,image,frame.x+frame.fistX-half,frame.y+frame.fistY-half,frame.handCover,frame.handCover,
      (frame.fistX-half-160)*scale,(frame.fistY-half-ground)*scale,frame.handCover*scale,frame.handCover*scale);
    context.restore();
  }
  function draw(context,x,y,direction,moving,stride,flashing,blade,item) {
    if(!ready(sheet))return false;
    const {row,facing:sign}=baseArt.characterView(direction);
    // Never substitute the old four-frame lateral cycle for missing sources.
    if(row===0&&moving&&!blade&&!ready(lateral))return false;
    if(row===0&&moving&&!blade&&ready(lateral)){
      const pose=((Math.floor(stride/4.5)%8)+8)%8;
      const [fistX,fistY]=draconicPersonalizedElementalistRegistration.lateralHands[pose];
      equipped(context,lateral,{x:pose*320,y:0,fistX,fistY,handCover:18,weaponAngle:-35*Math.PI/180},x,y,sign,flashing,item);
      return true;
    }
    let pose=moving?1+((Math.floor(stride/9)%4)+4)%4:0;
    if(blade)pose=blade.phase<.83?5+(blade.sweep<.22?0:blade.sweep<.76?1:2):8;
    equipped(context,sheet,frames[row][pose],x,y,sign,flashing,item);
    return true;
  }
  function character(context,x,y,race,job,...args) {
    return race==='draconic'&&job==='elementalist'?draw(context,x,y,...args):false;
  }
  function portrait(context) {
    if(!ready(sheet))return false;
    drawCharacterImage(context,sheet,0,0,320,288,0,0,320,288);return true;
  }
  return {draw,character,portrait};
}
