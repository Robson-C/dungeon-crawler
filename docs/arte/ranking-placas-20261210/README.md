# Novas placas e cabeçalho do ranking — 10/12/2026

Estado: **aplicado e validado localmente na Principal**, sem commit/push/sincronização. Escopo inicial aprovado: refazer integralmente textura e família das placas do ranking usando a referência do catálogo. Escopo revisto e confirmado durante o trabalho: título Ranking no painel esquerdo, sem placa grande superior, remover Exportar/Importar da interface e manter só Voltar abaixo do painel. Outras telas preservadas. Skills frontend-design e imagegen utilizadas.

## Resultado funcional

“Ranking” ocupa o local onde aparecia “50 melhores pontuações”, com traduções Rankings/Clasificación/Рейтинг/排行榜/Rangliste/Classement. O cabeçalho de lista por aba continua em HTML visualmente oculto e é descrição acessível do painel; não ocupa outra linha visível. A legenda das três abas e o título continuam texto HTML independente das imagens.

Voltar está embaixo do painel esquerdo, no antigo espaço das ações de arquivo. Fora da moldura dos painéis, o único controle do ranking é esse Voltar. A faixa temporária de idiomas permanece externa à tela, como antes. A antiga placa grande do cabeçalho foi removida de uma cópia própria do cenário; o espaço agora mostra a caverna. Painéis, molduras, respiros e layout interno de build/ícones da entrega anterior foram preservados.

Exportar, Importar e input de arquivo foram retirados do HTML e seus handlers removidos de ranking-view.js. Não há controles ocultos de importação/exportação nem troca de versão dos históricos. **ranking.js, schema, retenção, pontuação e chaves de armazenamento permanecem intactos**, incluindo suas funções de importação/exportação no nível do modelo para testes/compatibilidade; elas não têm interface para o jogador nesta entrega. Registros já salvos continuam disponíveis e não foram migrados/apagados.

Avisos visíveis de falha de gravação/dados ilegíveis foram ajustados nos sete idiomas para informar que novos resultados ficam só na sessão, sem recomendar Exportar quando o botão já não existe. A única alteração relacionada fora da tela de consulta foi retirar a instrução obsoleta de exportar do aviso português na morte; seu layout e demais mensagens ficaram intactos. Dados ilegíveis continuam preservados e sem regravação forçada.

## Artes e preparação

O [padrão aprovado](../PADRAO_BOTOES_20261210.md) é basalto nítido em toda a face, chanfros com extremos planos, bisel bronze discreto e seleção dourada. Aplicação somente no Ranking; as outras telas aguardarão etapas próprias.

Built-in image_gen produziu quatro fontes, preservadas integralmente em sources:

- button-source.png: nova face inteira, usando o catálogo apenas como referência de estilo. [Prompt](button-prompt.json).
- alternate-source.png: outra face/rachaduras. Foi pedida inicialmente como placa de título; após a alteração aprovada de layout, serviu como variante de textura para Profundidade/Voltar, sem criar outro título gráfico. [Prompt](alternate-prompt.json).
- selected-source.png: iluminação de contorno derivada da fonte principal. [Prompt](selected-prompt.json).
- background-generated.png: caverna sem a placa superior. [Prompt](background-prompt.json).

Originais em generated_images foram copiados para o projeto, não removidos. Sem CLI/API/fonte de imagem alternativa nem dependência instalada. sources também preserva a referência do usuário e o fundo anterior.

`tools/prepare-ranking-plaques.cjs` recorta alpha e escala por altura; as fatias laterais mantêm proporção, apenas a face intermediária adapta a largura. Gera quatro artes normais: abas608×116 e Voltar688×112, suficientes para o máximo de1160px desta tela. História espelha a primeira face; Profundidade e Voltar usam a segunda, com outra distribuição de rachaduras. As quatro imagens têm hashes distintos. Nenhum método local pinta letras ou aplica blur no centro.

Nas três imagens selecionadas, a iluminação gerada é incorporada somente à faixa do bisel. O miolo é copiado exatamente da versão normal, impedindo que um segundo render transforme a textura ao selecionar. PNGs mantêm cantos transparentes; a pedra central tem alpha mínimo250 (a fonte pode quantizar para253), sem área transparente quadrada sobre o cenário. Hover/foco são filtros na imagem do pseudo-elemento, não preenchimentos retangulares.

O novo fundo `assets/ranking/background.webp` é lossless. Do render gerado, foi aproveitada somente a regiãox500..1429/y0..179, com transição suave nas bordas externas dessa região de cenário. Isso remove a antiga placa; **todos os pixels fora da região, incluindo painéis/molduras, são exatamente os do fundo anterior**. Mudaram164.771pixels. O fundo compartilhado das Instruções e as artes das outras telas não foram sobrescritos. Esta transição de cenário não é usada na face dos botões.

Os rótulos novos exigiram dois caracteres chineses adicionais. O subconjunto Ranking Noto Serif SC passou a390caracteres/142.184bytes TTF, CSS embutido com os mesmos bytes e licença OFL integral. [Fonte/hash/URL](font-source.json). Nenhuma rede é usada para fontes durante o jogo. O subconjunto do menu permanece como antes.

## Validação e limites

- ranking-placas.cjs: quatro artes normais distintas, dimensões/alpha/cantos, centro sólido, interior da seleção idêntico, somente região superior alterada no cenário, quatro controles visíveis e ausência de Exportar/Importar. [Recibo](art-validation.json).
- ranking-idiomas.cjs: sete idiomas/21 abas, builds/ícones/slots, troca ao vivo com aba/seleção/rolagem/JSON preservados, UI de arquivo ausente. [Recibo](functional.json).
- ranking.cjs: modelo inalterado, pontuação/empates/retenção/persistência e APIs de importação/exportação/deduplicação/conflitos preservadas.
- ranking-integracao.cjs: fluxo real de morte e100combinações, menu/abas/detalhes/Voltar e registros preservados. Teste adaptado à remoção aprovada dos handlers, não mantém uma simulação dos botões removidos.
- idioma-externo-integracao.cjs, menu-idiomas.cjs e character-loading.cjs passaram. Troca de idioma não inicia outra run.
- ranking-idiomas-visual.cjs:210 medidas (título, Voltar e três abas ×7idiomas ×6larguras), 535 caracteres dos dicionários cobertos pelas fontes locais e bytes embutidos idênticos. [Métricas](visual.json). Primeira execução detectou o glifo chinês 行 ausente; subconjunto ampliado e teste repetido passou. Não ignorar esse teste ao trocar nomes futuros.
- Sintaxe/diff-check e [proteção](protection.json):14arquivos/arte preservados, HTML das outras telas e CSS do layout interno do ranking intactos. Manifesto926arquivos/169.459.423bytes (+2.093.909bytes sobre a etapa anterior), incluindo novas placas/fundo próprio e fonte ampliada. Tamanho de arquivos não equivale a tráfego inicial/RAM; não repetido teste integral de cópia do pacote.

As composições ranking-*-composition.png e equipment-pt-BR-composition.png são referências Canvas com conteúdo fictício, **não screenshots HTML/CSS**. Nova tentativa de navegador interno retornou `Local browser access is unavailable for this chat`; sem navegador externo ou controle do PC. Renderização, foco/hover/scrollbar nativos e aceite visual pelo usuário permanecem pendentes. As fontes/imagens foram revistas e comparadas localmente; não alegar playtest nativo aprovado.

## Continuidade e reversão

Backup seletivo ranking-placas-padrao-20261210 no Git privado/base.json, ampliado após a revisão de escopo para preservar HTML/view/locales/fontes/testes anteriores. Base b91ced1 e trabalho local anterior preservados. Reverter seletivamente artes/imports/CSS/view/rótulos desta entrega depois de conferir mudanças posteriores, sem resetHEAD nem apagar registros ou preferências. Reserva encerrada. Frentes2/3 consultadas só por leitura, sem mensagens/edições/sync; nenhum subagente. Sem commit/push. Próximo: usuário avaliar o ranking e depois atribuir a próxima tela que receberá o padrão.
