# Monstros — prévia do catálogo

> **Decisão posterior — 03/12/2026:** prévia aprovada e aplicação autorizada pelo usuário. Nomes, retrato do Escorpião e três páginas dos Monstros aplicados na Frente 2. Rato/Besouro preservados. PNGs/prancha/prompts aqui conservam a proposta original; o texto abaixo registra a etapa da prévia, não uma captura atual.

Escopo confirmado em 03/12/2026: preservar as artes atuais do Rato e do Besouro, criar um retrato detalhado do Escorpião e mostrar os três na ficha antes de aplicar nomes ou setas.

| ID técnico | Nome proposto | Arte |
| --- | --- | --- |
| rat | Rato Voraz | Atual, preservada |
| beetle | Besouro Couraçado | Atual, preservada |
| scorpion | Escorpião Rubro | Nova ilustração para avaliação |

`comparacao-monstros.png` mostra os três no mesmo pergaminho e na mesma caixa de apresentação. Há três páginas individuais `*-ficha.png`. São composições Canvas locais, não capturas do navegador. Nenhum nome, retrato ativo, slot, seta, status, sprite, regra ou pool do jogo foi alterado nesta etapa.

O Escorpião foi criado com a skill imagegen e a ferramenta integrada `image_gen`. Foram três gerações: as duas primeiras continham halo externo e não foram selecionadas. A terceira usou o Esqueleto como referência de acabamento/recorte e a folha do Escorpião como referência de identidade. A saída PNG integral foi copiada sem retoque; originais gerados preservados. Não houve CLI/API externo ou pintura por código.

`prompts.json` registra os três prompts completos, referências, localização dos originais e seleção. `images.json` registra dimensões, SHA256, transparência e margens da fonte selecionada (1478 × 1064, conteúdo visível 1071 × 880). `comparison-metrics.json` registra o enquadramento dos três. Todas as artes são reduzidas, sem ampliação. Transparência e margens foram conferidas; composição inspecionada visualmente. Essas verificações não comprovam qualidade artística nem anatomia; a decisão permanece com o usuário.

Reproduzir somente as prévias: `node previews/catalog-monsters-20261203/build-preview.cjs`.

Validação: sintaxe do comparador, reprodução byte a byte das composições, hashes de preservação dos arquivos preexistentes e dos backups. Testes de gameplay não se aplicam porque o código ativo não mudou. Aplicação de nomes, arte e navegação depende da aprovação da prévia. Sem integração, commit ou push.
