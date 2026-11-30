# Prompts das animações de Fantasmas

Ferramenta image_gen integrada, skill imagegen, sempre com transparent_background=true. Referências: conceitos aprovados e atlas anteriores de cada forma. Incluídas as revisões de margem, direção e transparência. As fontes selecionadas constam de ANIMACOES_FANTASMAS.md.

## Fantasma simples

```text
Use case: stylized-concept. Production transparent 2D sprite animation atlas for Chaos Crawl SIMPLE GHOST. Reference is approved exact identity and painting style, discard title/dark background/miniature. Preserve blue-gray translucent spectral humanoid, ragged hood, recognizable mournful face, pale cyan eyes, two connected hands with tapering fingers, torso dissolving into two or three broad trailing wisps. NO legs, feet, skeleton, armor or weapon. Hand-painted fantasy enemy, dark contours, readable at small scale, not pixel art or3D.
STRICT exactly8 columns x5 rows,40 complete whole-body sprites on landscape preferably1536x960. Equal-sized cells, figure inside CENTRAL70% of each cell with generous fully transparent margins20px on ALL sides including all wisps/fingers. No overlap/cropping/fragments in neighboring cells. Same body size/anchor within every view.
Rows1EAST/right true side profile;2SOUTH/down FRONT toward viewer;3NORTH/up BACK away showing back of hood, NO face;4SOUTHEAST/down-right three-quarter front;5NORTHEAST/up-right three-quarter BACK. Orientation held across every row; leftward views mirrored in engine.
Columns1idle hovering;2gliding phaseA lower wisps flowing back/left,3phaseB soft curl passing,4phaseC opposite wave back/right,5phaseD reverse curl. Four distinct COHERENT drifting whole-body drawings, no fake legs/running/hopping, subtle torso motion with flowing ragged cloth/wisps connected, not drastic stretching. Col6attack wind-up pulling one striking spectral arm back;7clear forward hand swipe contact reaching toward front;8follow-through and recovery. Hand stays attached, fingers complete, opposite hand counterbalances. Keep spectral translucency with readable painted edges, real RGBA transparent background not checkerboard or black. No cast shadows, scenery, labels, UI, title, grid, duplicate miniatures, magic projectiles or huge effects.
```

## Espadachim

```text
Use case: stylized-concept. Production transparent2D animation sprite atlas Chaos Crawl GHOST WITH SWORD. Image1approved EXACT character design and style; image2simple ghost sheet for matching pose/view layout. Keep mournful recognizable spectral face, cyan eyes, ragged blue-gray hood, translucent torso and connected arms/hands, lower body tapering into broad trailing wisps, NO legs or boots, no armor or skeleton. ONE medium straight spectral sword firmly gripped in the SAME hand in EVERY frame; complete sharp blade, visible guard and fingers wrapped around hilt. Desaturated steel-blue/cyan matching approved concept, restrained glow, not a flame sword.
EXACT GRID8columns×5rows40complete sprites landscape1536x960preferred. Each equal cell has20px+fully transparent margins ALL sides: whole ghost, all wisps and ENTIRE sword must fit within CENTRAL70%cell. Uniform figure size/anchor, no cut tips/neighbor overlaps. Rows1EAST/right true side;2SOUTH/front;3NORTH/back (back hood only, NO face);4SOUTHEASTfront3/4;5NORTHEASTback3/4. Keep views consistent across rows; engine mirrors left.
Columns1idle holding sword forward/down relaxed;2glide phaseA;3glide curlB;4opposite flowing wisps phaseC;5reverse curlD, four distinct smooth floating phases without running legs, violent vertical bob or stretching.6windup pulls sword arm back and blade upward;7CONTACT wide forward sword slash with blade angle clearly changed and arm extending toward target;8follow-through blade across front and hand returns. Keep sword visibly connected, never floating or changing hands. Two hands, no duplicate sword. Blade fully INSIDE its own cell in contact and windup. No motion trails, projectiles, smoke clouds or giant aura. Match painterly detailed2D fantasy enemy finish, readable shape/contours at small scale. Actual RGBA transparent empty backdrop, no shadows, title, labels, grid, scenery,miniatures,3D or pixelation.
```

## Cavaleiro

```text
Use case: stylized-concept. Production transparent2D enemy animation atlas Chaos Crawl SPECTRAL KNIGHT, using approved reference EXACT identity. Closed empty charcoal steel full armor, warm bronze/rust trim, layered shoulder plates, ragged brown waistcloth, boots, black void at joints with tiny turquoise wisps. NO visible face, skeleton, bones, human skin. Orange fire comes from INSIDE the closed helmet through visor/cracked crown. One giant double-handed battle axe with complete crescent steel blade/long shaft, gripped by BOTH hands consistently. Same painterly2D game rendering, readable shape.
STRICT EXACT8cols×5rows40whole-body sprites, landscape1536x960preferred. Figure including ENTIRE weapon AND flame tips within CENTRAL65%of each cell, minimum25px transparent margin on all sides. Keep SMALLER whole figures to reserve space for large axe swings. Never crop blade/flame at boundary or overlap neighbor. Stable identical body scale/foot baseline throughout, coherent attached arms/legs, whole-body drawings not warped separate joints.
Rows1true right/eastSIDE;2down/southFRONT;3up/northBACK;4southeastfront3/4;5northeastback3/4. Keep same direction in all8poses per row, correct back helmet/armor without face in rear rows. Engine mirrors left.
Columns1idle ready with axe diagonal across torso;2run/walk left foot forward/right back;3passing;4right foot forward/left back;5opposite passing, four DISTINCT alternating-leg poses low steady weight;6axe wind-up lifted back/up by BOTH hands;7CONTACT powerful broad diagonal axe cut forward/down, axe head visibly moves to FRONT not static;8follow-through recovering. No hand swapping, detached gauntlets, floating axe, extra weapons, one-leg hopping or rubber joints.
FLAMES vary clearly shape/lean/height in each successive pose (including col1-5) but always attached inside helmet, not floating standalone fire. Preserve visible helmet silhouette under flame. Warm orange/gold fire ONLYhelmet, no flaming entire body/ground, trails or explosion. Real transparentRGBA background no shadows, labels, grid, scenery, miniatures, title, UI,3D or pixel art.
```

## Correção da diagonal do cavaleiro

```text
Use case: precise-object-edit. Correct production animation atlas FIRST reference; second is approved design. EXACT8cols5rows40whole-body sprites. Keep character, armor, two-handed huge axe, attached orange helmet fire, painterly2D style, all pose meanings. REQUIRED FIXES:
1. LAST ROW5 IS WRONG: must show BACK THREE-QUARTER facing NORTHEAST, away from viewer and to right. Show rear helmet, backplate, backs of pauldrons, back of knees and heels. NO front visor, breastplate, or face on row5. Use row3 rear view as anatomical guide rotated45degrees to right. Row1easttrueSIDE;row2southFRONT;row3northBACK;row4southeastFRONT3/4;row5northeastBACK3/4. Keep exact directions consistent across8poses of each row.
2. Every figure/axe/flame MUST fit central65% of its cell with ample fully transparent padding (25px+ on every side). Scale down uniformly in all40cells to prevent cut flame tips/axe blades and neighboring frame bleed, no cut-off parts. Same body scale in allframes.
Col1idle axe diagonally across body. Col2left-foot-forward walk,3passing,4right-foot-forward,5opposite passing: coherent alternating legs. Col6both hands raise axe back/up wind-up;7CONTACT powerful axe slash forward/down,8follow-through. Axe must stay connected in BOTH hands, no duplicated blade or swapping hands, correct weapon orientation even in rear rows. Helmet flame shapes VARY visibly each of col1-5 without changing helmet or pose registration, real orange/gold flame from inside visor/crown, not floating hair or entire body fire. Full dark steel/bronze armor with ragged waistcloth, black empty joints, no bones/skin. Actual transparentRGBA backdrop, no painted glow cloud, shadows, grid,text,miniature/UI or scenery. Full silhouettes in all cells, landscape1536x960preferred.
```

## Margens do fantasma simples

```text
Correct this animation sheet for use in a game. Keep same ghost, same painterly artwork and EXACTLY 8 columns and 5 rows. It has a severe technical problem: ghost wisps cross between rows. REDRAW every sprite at ONLY60% of the original figure size, centered within its original cell. Make WIDE EMPTY fully transparent horizontal and vertical GUTTERS between all40sprites. Entire hood, hands, fingers and bottom wisps of every ghost must be safely inside its OWN cell, at least30pixels of truly EMPTY transparent margin from ALL four cell edges. No translucent mist haze connecting cells; remove all glow fog outside figure. Keep clearly defined spectral body translucency only inside its silhouette. This is essential: SMALL figures, large transparent gaps. Uniform body size40frames, equal row heights.8cols5rows40whole-body drawings, landscape1536x960.
Preserve view rows:1right/east side;2front/south;3back/north with no face;4front-right/southeast;5back-right/northeast. Col1idle,2-5four distinct gliding poses with changing connected lower wisps (no legs),6pull hand back wind-up,7extend hand for forward swipe contact,8recovery. Keep skull-free spectral recognizable face, ragged hood, two hands, blue-gray painted body with cyan edges, no armor/weapon/legs/boots. No detached fragments, grid lines,text,background,shadow or UI. Only40separate small complete figures with ample real RGBA transparent gaps.
```

## Margens do espadachim

```text
Production sprite atlas correction. Keep same approved GHOST SWORDSMAN image character and exact8columns5rows40poses, but REDRAW figures at60%their previous size, CENTERED in equal cells. Wide fully EMPTY TRANSPARENT gaps around all figures, min30px from edges of each approx200pxcell, entire sword incl tip and wisps fit. No translucent haze/colored aura linking cells. Preserve painterly2D blue-gray hooded ghost, recognizable face, cyan eyes, no legs, flowing wisps and sword HELD IN HAND every frame. Rows1rightSIDE,2frontDOWN,3backUP,4front-rightDOWNRIGHT,5back-rightUPRIGHT. Back views show back hood NO face. Col1idle;2-5four distinct floating/wisp flow phases;6draw swordarm back and blade up;7slash forward with blade extended different angle;8follow-through. Maintain actual clear complete straight blade, guard, hilt in hand, no floating or duplicate sword, coherent two arms. Lower spectral body remains connected, NO running legs/feet. Only40complete smaller sprites, consistent scale, no overlaps/cropped parts. Crucially ACTUAL RGBA transparent backdrop, not white, not black, not checkerboard, not fog painted over canvas. No shadow/text/grid/title/miniature/scenery. Landscape1536x960preferred.
```

## Transparência do fantasma simples

```text
Background extraction only for production sprite sheet. Keep all40 ghost drawings EXACTLY as shown in this8column5row reference, same positions/scale/poses/colors. REMOVE THE WHITE BACKGROUND COMPLETELY and give genuine RGBA transparency (empty areas alpha0) in every gap between sprites. White texture/fog is NOT part of characters; remove it. Preserve soft antialiasing around painted ghosts and their cyan/blue-gray interior translucency, do not wash out details. No white matte, white halo or background film. Every sprite wholly isolated in its cell, no fragments. Keep existing wide spacing and whole fingers/wisps. Do not add sword/armor/legs/text/grid or change pose. Output same landscape8x5 transparent PNGsprite sheet.
```

## Margens finais do cavaleiro

```text
Technical sprite atlas fix, preserve EXACT40poses8columns5rows of the reference. ALL FIGURES MUST BE MUCH SMALLER: redraw at60%their CURRENT size, centered in their existing cells. Need30pixels EMPTY transparent gap from each cell edge in all directions including axe/fire. No cropped flame/axe/boot or neighbor overlap. Keep approved closed empty dark-steel/bronze knight, ragged brown waistcloth, huge two-handed axe with hands gripping shaft, orange fire INSIDE helmet, no flesh/bones. Same painterly2D character. Preserve corrected view row5BACK-RIGHT facing away to right (NO front visor/chestplate visible);rows1rightSIDE,2frontDOWN,3backUP,4front-rightDOWNRIGHT,5back-rightUPRIGHT. Columns1idle axe diagonal;2-5four coherent alternating leg walking poses;6lift axe windup,7forward/downward axe slash,8follow-through. Same armor and body scale40frames, no swapped weapons/limbs. Flame shape changes in each of poses1-5, but helmet/hand/axe registration consistent. Entire axe blade and fiery tips INSIDE central60%of each cell. Ground feet stable, use smaller characters rather than cropping anything. True RGBA fully transparent background alpha0, no haze/glow film between sprites, no grid,text,background,shadows,UI. Landscape1536x960preferred.
```

