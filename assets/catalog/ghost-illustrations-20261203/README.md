# Fantasmas — ilustrações do catálogo

Em 03/12/2026 o usuário aceitou Alma Penada, Espectro Duelista e Armadura Assombrada, manteve Cavaleiro Espectral e pediu aplicação direta, dispensando a prévia separada. Esta pasta guarda as duas fontes integrais e sua procedência; não é uma proposta aguardando aplicação.

- `ghost-sword.png`: Espectro Duelista; referência de acabamento na Alma Penada aprovada e de identidade na folha existente do espadachim.
- `ghost-knight.png`: Cavaleiro Espectral; referência de material na Armadura aprovada e de identidade na folha existente de machado/elmo em chamas.
- `prompts.json`: ferramenta image_gen integrada, dois prompts completos, referências, originais gerados preservados e autorização de aplicação direta.
- `images.json`: dimensões nativas, SHA256, transparência real, bounds e margens. Sem figura visível tocando a borda; espadas, machado e chamas completos. A inspeção técnica não substitui o julgamento artístico do usuário.

Fontes integrais copiadas sem retoques; não houve CLI/API externo, redesenho por código ou ampliação de atlas. Duas chamadas à ferramenta, uma por retrato. A Alma Penada e a Armadura Assombrada conservaram seus retratos anteriores, sem regeneração.

Arquivos de produção: `assets/catalog/portrait-sources/ghost-sword.png` e `ghost-knight.png`, manifesto de parâmetros/hash/referência em `assets/catalog/portrait-illustrations.json`, proveniência em `assets/catalog/pool-enemies-sources.json`. Os WebPs são preparados com `node tools/prepare-pool-catalog.cjs --only=ghost-sword,ghost-knight`.

A aplicação inclui nomes de apresentação e quatro páginas no catálogo. IDs, sprites, animações, atributos e pool preservados. As composições de validação vêm do Canvas/DOM simulado, não de navegador nativo. Nenhuma integração, commit ou publicação feita nesta entrega.
