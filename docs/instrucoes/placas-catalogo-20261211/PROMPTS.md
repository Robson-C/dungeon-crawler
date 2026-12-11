# Artes e prompts — imagegen integrado

Modo: ferramenta integrada image_gen.imagegen; nãoAPI/CLI. Originais gerados preservados no perfilCodex e cópias nesta pasta. Entradas e saídas abaixo são as referências efetivamente utilizadas. Normalização:tools/prepare-instructions-title.cjs, recorte/composição eWebPsemperdas, sem pintar textura por código. [Recibo de bytes/hashes](assets.json).

## Reconstrução do cenário

Alvo:assets/instructions/background.webp. Saída gerada:background-edit-source.png nesta pasta. Caminho original gerado: C:/Users/robson.colaco/.codex/generated_images/01a2143c-1bdc-75e1-8321-ad6eee5b6837/exec-b7e6f3f5-5e8e-4bd3-8ad7-1242513f852b.png.

Prompt final:

Edit target: existing Chaos Crawl instructions backdrop. Remove ONLY the entire large blank rectangular title plaque at the top center (roughly x520..1410 y20..165 in the 1672x941 reference). Reconstruct the teal dungeon arches/bridges/cavern naturally behind that removed plaque, sharply rendered with consistent painterly fantasy details, not blur, no smoke patch, no flat covering rectangle. Preserve exact composition and all other elements: torches at left and right, gold-bronze large lower split frame with the narrow left panel and wide right panel, dark empty reading areas, stone floor. Do not change, move, repaint or add anything outside the removed plaque region. No text, no new plaque, no buttons. Output the complete background image, original widescreen aspect ratio. Intended production asset: background WITHOUT any title plaque; title will be a separate asset.

O gerador também variou regiões fora do título; por isso **somente** o retângulo510,0,910×180foi aproveitado. A composição com o original produz assets/instructions/background-v2.webp. Verificado zero pixels alterados fora desse retângulo, após decodificar as duas fontes. Nenhum desfoque/feather foi aplicado para esconder diferenças.

## Nova placa de título

Referências:assets/menu/help-blank.png(material),assets/catalog/items/heading.png(bisel/forma). Saída gerada:title-source.png nesta pasta, transparência real. Caminho original:C:/Users/robson.colaco/.codex/generated_images/01a2143c-1bdc-75e1-8321-ad6eee5b6837/exec-b90508a9-5f22-495f-9f51-f3d653042114.png.

Prompt final:

Generate ONE standalone production game UI TITLE PLAQUE for Chaos Crawl, transparent background, no lettering. Reference 1 (menu Instructions button) is the approved dark natural fractured stone texture and carved thickness. Reference 2 (Catalog heading) is the approved restrained antique brass rim and symmetrical bevelled rectangular shape. Create a large high-resolution front-facing dark basalt stone title plaque approx 6.4:1 width:height, maximum usable resolution, tight transparent crop around the whole plaque. Horizontal rectangular slab with chamfered corners, short vertical edge segments on both ends, symmetrical silhouette, absolutely no spear/arrow pointed ends. Very narrow aged bronze rim/bisel, sharp highlights, no excessive orange glow. Entire face is coherent crisp naturally rough matte charcoal basalt with clearly visible fine mineral grains, shallow rock ridges and a few small cracks, including the center. Edge cracks can vary but center must NOT be airbrushed, smeared, blurry, smoky or a gradient patch. This is empty stone, not a text-erased image. Uniform physical material across entire face, restrained detail leaving room for separately rendered large ivory title in HTML. No words, glyphs, runes, ornaments, icons, extra panels, drop shadow outside the plaque, scenery or background. Match approved game's hand-painted detailed fantasy UI materials, not pixel art, not flat vector. This replaces a rejected blurry title texture; texture clarity and real stone face continuity are essential. Keep the entire plaque in frame with transparent corners.

Saída útil recortada em11,180,2147×350. Runtime:assets/instructions/title-basalt-v2.webp. Proporção efetiva2147:350respeitada noCSS, sem achatar para a proporção inicialmente pedida. FontePNG antiga e candidato novo preservados. Aprovação da referência de material não significa aceite da aplicação final; aguardando avaliação visual do usuário.
