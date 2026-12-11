# Remoção da palavra pintada do fundo do Catálogo

Ferramenta: imagegen integrada, sem API/CLI externo. Entrada: assets/catalog/skills/items-background.png, previamente inspecionada. Saída original preservada em C:/Users/robson.colaco/.codex/generated_images/01a2143c-1bdc-75e1-8321-ad6eee5b6837/exec-4bce7279-20b0-4c20-8e6c-54f1bc567088.png e copiada como catalog-textless-source.png nesta entrega. Fonte gerada inspecionada antes da composição. Nenhuma edição de letras por borrão procedural.

Prompt exato:

> Edit target: the supplied Chaos Crawl catalog background, 1672x941. Remove ONLY the cream stone letters spelling 'Catálogo' from the TOP CENTER (letters occupy approximately x650..1028, y0..90). Reconstruct the crisp dark teal cavern backdrop behind the letters, matching the existing almost-black teal shadows immediately surrounding the title. Keep the gold ornamental horizontal lines to the left and right AND the gold underline/central diamond below the title intact. Do not blur, smudge, put smoke, or draw a flat covering plaque over the removed letters. Preserve ALL other artwork exactly: Back button at upper left, Items/Enemies/Skills tabs, gold-bronze frames, blank content surfaces, torches, dungeon bridges, cave and floor. No new words, lettering or symbols. Return the full original widescreen background at the same composition. It will receive editable translated text in code; this asset must contain no Catálogo word.

Uso final: tools/prepare-catalog-textless-header.cjs normaliza a fonte ao tamanho1672×941, extrai somente região642/0/390×88 e a compõe nos três fundos originais. Guarda hashes e diferenças pixel a pixel em art.json. Demais pixels são os originais, não os da geração completa. Não muda outros elementos incorporados à imagem.
