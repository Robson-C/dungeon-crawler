# Slimes — prévias do catálogo

> **Decisão posterior — 03/12/2026:** usuário aprovou e pediu aplicar. Artes/fonte de produção em assets/catalog/portrait-sources e portrait-illustrations.json; cinco nomes e navegação da família aplicados. A prancha/originais aqui conservam a proposta apresentada, não uma captura atual do jogo. O texto de escopo abaixo registra a etapa anterior.

Escopo confirmado em 03/12/2026: manter a arte azul aprovada, criar quatro retratos detalhados e comparar os cinco na ficha antes de aplicar nomes ou habilitar setas. **Somente prévias: o catálogo ativo, os nomes atuais, os sprites e a pool não foram alterados.**

Nomes aceitos para a proposta:

| ID técnico | Nome | Fonte nesta etapa |
| --- | --- | --- |
| slime-blue | Slime Límpido | Ilustração azul já aprovada, preservada |
| slime | Slime Venenoso | Nova ilustração verde |
| slime-fire | Slime Incandescente | Nova ilustração vermelha com núcleo âmbar e duas chamas |
| slime-ice | Slime Glacial | Nova ilustração gelada com cristais presos ao corpo |
| slime-lightning | Slime Relâmpago | Nova ilustração roxa com filamentos e arcos curtos |

## Avaliar

`comparacao-slimes.png` apresenta os cinco no mesmo espaço da ficha. Primeira linha: Límpido, Venenoso e Incandescente. Segunda: Glacial e Relâmpago. Há cinco páginas individuais `*-ficha.png`, sem alteração do fundo/arquivo do jogo.

As quatro figuras foram geradas separadamente com `image_gen` integrado e a skill imagegen. Azul é referência de acabamento/família; conceito verde e folhas de animação são referências de identidade. Fontes novas nativas de 1573–1672 pixels de largura total, com conteúdo visível de 1184–1410 pixels; são reduzidas para a área de 443,08 × 454,503 da ficha. Não são ampliações de atlas.

`slime.png`, `slime-fire.png`, `slime-ice.png` e `slime-lightning.png` são as saídas integrais selecionadas, sem retoque. Transparência real, margem e figuras inteiras foram conferidas; efeitos de fogo, cristais e arcos cabem no enquadramento. Dimensões e testes não provam equivalência artística: a aprovação das propostas permanece com o usuário.

## Fontes e reprodução

- `prompts.json`: prompts completos, referências, saídas originais e duas tentativas descartadas do Incandescente.
- `images.json`: metadados, alpha, limites e margens das quatro fontes selecionadas.
- `comparison-metrics.json`: caixa e escala de apresentação dos cinco.
- `build-preview.cjs`: refaz somente as composições deste diretório com a fonte e o pergaminho existentes. Não escreve em assets ativos.

Reproduzir: `node previews/catalog-slimes-20261203/build-preview.cjs`.

O Incandescente inicial trouxe uma névoa externa. Uma edição para removê-la a conservou; ambos foram descartados, com prompts/localização preservados. A geração final usou somente o azul como referência e chamas delimitadas, ficando sem o halo na composição inspecionada. Foram seis chamadas ao todo (quatro propostas e duas tentativas adicionais de fogo); nenhum CLI/API externo, recorte artificial para esconder névoa ou pintura por código.

As pranchas são Canvas local, não screenshots ou testes de navegador. Não houve teste de gameplay porque nenhum código ativo foi alterado. Após aprovação artística, a próxima etapa poderá aplicar as quatro artes, os cinco nomes e a navegação da família; isso não foi iniciado automaticamente.
