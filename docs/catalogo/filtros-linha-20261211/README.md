# Filtros do Catálogo em uma linha — 11/12/2026

**Principal local: aplicado e testado em DOM simulado/Canvas. Sem sync/commit/push. CSS nativo e aceite visual pendentes.** P-CATALOGO-FILTROS-LINHA-20261211, escopo confirmado pelo usuário: nomes íntegros nos sete idiomas, mesmas placas e posições.

## Correção ativa

`catalog.css` impede quebra/hifenização somente nos botões dos filtros de itens e habilidades. Não usa corte, reticências, abreviação ou alteração de tradução. `catalog-typography.js` usa uma medição de linha inteira, desconta padding/bordas da largura de cada botão e mantém uma pequena folga interna. A fonte reduz quando necessário; não aumenta a placa. A largura real vem de getBoundingClientRect/getComputedStyle quando visível. Para painéis ocultos, calcula a mesma distribuição flex a partir da referência1672, gaps/padding e peso1,26 da categoria Armaduras. Fontes prontas e troca de idioma continuam acionando a atualização existente.

O erro anterior permitia duas linhas no medidor e considerava largura maior que a útil. As capturas do usuário emPT/EN/RU demonstraram a falha real, apesar do teste antigo aprovado. Esse resultado anterior não certifica os filtros. O teste atualizado exige uma linha e mede os nomes completos, com padding/flex conferidos contra o CSS. Demais fichas, cabeçalhos, Ranking, Como jogar, regras e traduções intactos.

## Evidências

- `node validation/catalogo-filtros-linha.cjs`: 77rótulos (7categorias de itens +4de habilidades ×7idiomas), 231medições em925/1160/1672px. Compara rótulos antes/depois sem alteração; a medida real simulada e o fallback oculto resultam no mesmo tamanho. Menor tamanho atual17unidades da referência. Sem overflow/corte, fonte original e placas nas mesmas coordenadas. [Medidas](filters.json).
- O mesmo comando reaproveita `catalogo-idiomas.cjs` com saída redirecionada:798fichas, zero traduções ausentes, valores/números/regras/estado/foco/RNG preservados. [Resultado](functional.json). Nenhuma evidência antiga regravada.
- `CATALOG_EVIDENCE_DIR=docs/catalogo/filtros-linha-20261211 node validation/catalogo-idiomas-layout.cjs`: 2.436blocos e210controles, exigindo explicitamente uma linha nos filtros. [Medidas](layout.json). No PowerShell, definir/remover a variável de ambiente separadamente.
- [Composição dos sete idiomas](filters-seven-languages.png) inspecionada: nomes completos emuma linha, fontes reais e artes atuais. É Canvas, não captura doCSS nativo.
- 427fontes/artes protegidas sem diferenças e11backups válidos, incluindo todos os ativos de assets/catalog; [preservação](preservation.json). Diff seletivo deCSS/fitter/teste preservado nesta pasta. Sintaxe e pacote jogável atualizados;936arquivos/171.481.050bytes.

Navegador interno indisponível na tentativa da etapa imediatamente anterior: “Local browser access is unavailable for this chat”. Sem navegador externo/controle doPC. Não foi alegada conferênciaCSS nativa. O aviso FontFaceSet dos testes é o fallback do harness sem essa API.

## Reversão e continuidade

Backup seletivo anterior à mudança no Git privado: `codex-backups/catalogo-filtros-linha-20261211/base.json`. Reverter apenas o blocoCSS dos filtros e função/chamadas fitFilters, teste/documentos correspondentes, após avaliar dependências posteriores; não usar resetglobal. Nenhuma imagem alterada. Reserva encerrada; próximo passo: avaliação visual nesta cópia pelo usuário.
