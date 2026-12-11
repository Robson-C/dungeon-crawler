# Redistribuição do espaço externo do Ranking — 11/12/2026

P-RANKING-REDISTRIBUICAO-20261211. **Aplicado na Principal, validado localmente; visual nativo/aceite da aplicação pendentes.** O usuário esclareceu que a moldura estava encostada na base do jogo e proibiu diminuir novamente a área dos dados. Autorizou escolher a melhor combinação de espaços, sem fixar24px. Esta entrega supera a distribuição externa da [etapa anterior](../ranking-catalogo-respiro-20261211/README.md).

## Resultado ativo

O painel completo sobe27pixels na referência de arte1672×941, sem redimensionamento. O resumo, avisos, lista e ficha sobem pelo mesmo deslocamento proporcional via `--ranking-panel-shift`; todas as larguras, alturas, fontes, ícones, slots e áreas roláveis permanecem idênticas à versão imediatamente anterior. O título sobe metade desse deslocamento, centralizando-se na faixa superior restante. Retorno permanece na posição anterior. Catálogo e Como jogar não foram alterados.

`spacing-choice.json` compara deslocamentos16–40 na referência e seleciona27 ao minimizar a diferença entre os três espaços externos emcinco larguras. Em1160px, painel sobe19,17px; ficam aproximadamente19px acima do conjunto do título,20,4px entre conjunto e moldura e19,9px abaixo do painel. São medidas de composição, não CSS nativo. Não há novo corte de altura da lista/ficha para obter a margem inferior.

`assets/ranking/table-background-v4.webp` reaproveita o painel original de v3 emescala1:1, apenas deslocado. Fonte gerada por imagegen integrado restaura piso onde a borda deixou de cobrir o fundo. `tools/prepare-ranking-redistribution.cjs` recorta o contorno geométrico do painel e compõe o recorte original sobre o cenário; não redesenha nem reduz a moldura. `art.json` comprova1.169.741pixels opacos transladados sem nenhuma diferença. Originais e fontefloor-source.png preservados. [Prompt/proveniência](PROMPT.md).

## Validação e limitações

- `preservation.json`:60fontes/fundos protegidos por hash e10backups; diferença dos estilos restrita à translação/referência do fundo e posição do título. Removendo esses trechos novos, o CSS fica idêntico ao backup. Nenhum width/height/padding de dados foi modificado; Catálogo/Como jogar preservados.
- Ranking idiomas:21vistas/sete idiomas, estado/dados preservados. Teste existente de rolagem executado em memória com as mesmas alturas anteriores251/126;5.000registros, máximo24linhas montadas, início/meio/fim/teclado/seleção/idioma. Evidência scroll-validation.json sem sobrescrever a anterior.
- Tooltips:84cartões/sete idiomas e consumidores do jogo passaram. Código usa getBoundingClientRect do item, incluindo sua translação, para posicionar popup. Evidência validation.json; a execução real de CSS transform permanece sem conferência nativa.
- render.cjs: sete composições, título com renderizador atual e painel/dados extraídos da composição anterior, sem escala. PT/DE inspecionados. O compositor legado deDE já apresenta artefatos em alguns glifos e até na moldura; essas composições não são screenshots nem prova de problema runtime. PT e fundo final foram inspecionados diretamente; não alegar revisão nativa dos sete idiomas.

O navegador interno permanece indisponível nesta sequência conforme tentativa registrada na entrega tipográfica. Não houve navegador externo, controle do PC ou servidor alternativo. Validação local não substitui a avaliação da aplicação real pelo usuário.

## Continuidade

Somente Principal; sem subagentes, outras frentes, sync, commit ou push. Backup10arquivos noGit privado, codex-backups/ranking-redistribuicao-20261211/base.json. Reversão seletiva da referência de fundo, bloco de translação e top do título, após verificar dependências posteriores. Não executar reset global. Arte/fonts/evidências anteriores mantidas. final-checks.json registra hashes da entrega e pacote jogável.

Padrão vigente: avaliar também a margem entre o painel inteiro e o limite inferior da tela, não apenas a folga do título. Se o pedido exigir preservar dados, redistribuir o espaço externo com translação; não sacrificar novamente a área útil.
