## Versão consolidada · 18/12/2026

[Conteúdo, testes e sincronização](docs/publicacoes/20261218/README.md). As indicações locais ou de publicação pendente dos registros anteriores referem-se às respectivas datas.

## Inimigos · bases fixas e progressão · 17/12/2026 · Principal local

Regra de balanceamento para todos os andares e tipos de inimigo. Cada tipo usa [uma única ficha base](docs/referencia/08-inimigos-e-chefes.md). Calcular o bônus de andar pela fórmula de crescimento, sem criar versões do tipo por andar. Rato parte de 26 de Força e Slime azul de 5 de Vigor, 50 de Vida e 0 de resistência a veneno. Chefe opcional mantido com Vida ×2 e tamanho ×1,5. [Simulações e decisão](docs/balanceamento/inimigos-20261217/README.md). Sem publicação.

A curva atual, os itens e os títulos já funcionam. O próximo trabalho é equilibrar manualmente os andares 2–5, medir a transição de dificuldade e usar os resultados para revisar o crescimento dos inimigos. Depois vêm o balanceamento dos itens e, por último, dos títulos. Preservar a liberdade de aceitar riscos ou jogar com cautela. As taxas de sobrevivência desses estilos podem diferir.

## Esqueleto e Fantasma · 17/12/2026

[Regras raciais](docs/referencia/04-racas-classes-e-titulos.md) aplicadas na Principal local. [Comparação do primeiro andar](docs/balanceamento/racas-20261217/README.md). Sem publicação.

## Cura e Humano Aventureiro · 15/12/2026 · Principal local

[Integração da Frente 2](docs/integracoes/cura-humano-20261215/README.md). [Cura evoluída](docs/referencia/05-habilidades.md#cura-evoluída) ativa com Maestria. [Oito golpes básicos do Humano Aventureiro](docs/referencia/13-arte-e-animacao.md#humano-aventureiro) aprovados na Frente 2 e integrados na Principal. Sem publicação.

## P-SOBRECARGA-20261215 · identificação, Ímpeto, Vitalidade e Sobrecarga ativos na Principal local

[Plano vivo das quatro especializações](docs/planejamento/ESPECIALIZACOES.md). Liderança única desde a criação, sem itens nem efeitos temporários. [Ímpeto](docs/referencia/03-combate-e-efeitos.md#ímpeto) implementado e testado. [Vitalidade](docs/referencia/02-atributos-e-recursos.md#regeneração) implementada e testada. [Comparação com a versão anterior](docs/balanceamento/vitalidade-20261215/README.md). [Sobrecarga](docs/referencia/05-habilidades.md#sobrecarga) e curva de Energia implementadas e testadas. [Simulações](docs/balanceamento/sobrecarga-20261215/README.md). A integração posterior da Cura está registrada acima. [Maestria de Poder](docs/referencia/05-habilidades.md#maestria-de-poder) ativa na Principal local em 15/12, com as 15 habilidades e [simulações comparativas](docs/balanceamento/maestria-20261215/README.md). [Indicador da partida](docs/interface/especializacoes-20261216/README.md) ativo na Principal local em 16/12. Testes em partidas pendentes. Sem publicação. O ajuste fino do Vigor fica para a comparação conjunta. Sem integração ou publicação.

## P-VIGOR-20261215 · aplicado na Principal local

[Vigor total](docs/referencia/02-atributos-e-recursos.md) implementado e [comparado com o ensaio anterior](docs/balanceamento/vigor-20261215/README.md). Revisar a sobrevivência com intervalos curtos antes de considerar o balanceamento encerrado. Força, Poder, Vontade e inimigos preservados nesta etapa. P-CURA-50 concluída na Frente 2, ainda sem integração na Principal.

## P-REGEN-20261214 · concluída na Principal local

[Vida natural pela metade em combate](docs/referencia/02-atributos-e-recursos.md) aplicada e [simulações repetidas](docs/balanceamento/regen-20261214/README.md) sobre `061b568`. Sem integração na Frente 2 ou publicação. [Poder ofensivo](docs/planejamento/BALANCEAMENTO_20261213.md) segue para decisão, inclusive a curva abaixo de 10. Os registros anteriores descrevem o estado nas datas das entregas.

## Duas frentes ativas no PC do serviço · 14/12/2026

A [Principal coordena a Frente 2](COORDENACAO.md), que trabalha com uma cópia jogável reduzida. A Frente 3 foi encerrada. A fonte viva dos planos está na Principal. Esta mudança não atribui tarefas de jogo nem altera o balanceamento ou a revisão de arte.

## Coordenação pela Principal · 14/12/2026

Base comum neste PC em `061b568`. A Principal organiza as entregas, inclusive as solicitadas diretamente nas Frentes 2 e 3. Consultar o [protocolo e os três status vivos](COORDENACAO.md) antes de distribuir tarefas. A sincronização não atribuiu novas funcionalidades. O [balanceamento](docs/planejamento/BALANCEAMENTO_20261213.md) segue planejado e a [revisão de sprites](docs/arte/revisao-sprites/RETOMADA.md) aguarda escolha da próxima direção.

## P-INTEGRACAO-PUBLICACAO-20261213 — PUBLICADA EM ORIGIN/MASTER

Por autorização do usuário, o plano foi registrado sem alterar regras e a Frente 2 foi integrada à Principal sobre 1439160. [Entrega, arquivos, validações e limites](docs/publicacoes/20261213/README.md) · [Retomada no serviço](CONTINUAR_EM_OUTRO_PC.md) · [Próximo balanceamento](docs/planejamento/BALANCEAMENTO_20261213.md). Sem divergência pendente de integração. A cópia de origem permanece no corte anterior. Conferência nativa pendente. O GitHub confirmou o commit [2791f3f](https://github.com/Robson-C/dungeon-crawler/commit/2791f3f08555db5e72800f3986c792486f63703f) em HEAD e master. O commit seguinte registra somente este recibo.
## P-DIAGNOSTICO-50-20261213 — DIAGNÓSTICO CONCLUÍDO NA PRINCIPAL

Base 1439160 mais o trabalho local. [Relatório, método e limites](docs/balanceamento/diagnostico-20261213/README.md). O ensaio `validation/diagnostico-50.cjs` calculou 448 progressões condicionais, 39.424 duelos e 1.792 séries. A regeneração com foco total em Vigor merece o próximo teste. A hipótese não foi aplicada. Sem alteração do jogo, integração da Frente 2 ou publicação.

## P-NIVEL-C-20261213 — APLICADO NA PRINCIPAL / CONFERÊNCIA NATIVA PENDENTE

Opção C da subida de nível concluída localmente. Grade 2×2, dicas nos sete idiomas e indicação própria do Fantasma. Quatro ensaios passaram em ambiente simulado. A abertura local foi bloqueada pelo navegador interno. Sem sincronização ou publicação. [Arquivos, testes, prévia e reversão](docs/progressao/nivel-c-20261213/README.md).

## P-FIM-PARTIDA-20261213 — APLICADO NA PRINCIPAL / CONFERÊNCIA NATIVA PENDENTE

Reserva encerrada. “pode” confirmou a proposta A. Placar localizado com herói da partida, recordes agrupados e recompensa. Seis verificações passaram, duas com pré-carga reduzida em memória. [Contrato, arquivos, prévias e limitações](docs/fim-partida/placar-20261213/README.md). Base 1439160 com alterações locais anteriores preservadas. Sem sincronização, commit ou publicação.

## P-CRIACAO-DICAS-20261212 — APLICADO NA PRINCIPAL / CONFERÊNCIA NATIVA PENDENTE

Reserva encerrada. Três dados e quatro setas usam as dicas dos títulos. “Sorteia Tudo” e realce só ao passar o ponteiro nos ícones. Seis testes passaram com 49 combinações de controle e idioma no teste dirigido. [Arquivos, amostra, limites e reversão](docs/criacao/dicas-20261212/README.md). Base local 1439160 preservada. Sem integração, commit ou publicação.

## P-CRIACAO-SORTEIO-GERAL-20261212 — APLICADO NA PRINCIPAL / CONFERÊNCIA NATIVA PENDENTE

Reserva encerrada. “PODE” confirmou a abertura animada e o dado geral para raça, classe e título liberado. Base 1439160 com trabalho local preservado. [Prévia, arquivos, testes e reversão](docs/criacao/sorteio-geral-20261212/README.md). Sem integração, commit ou publicação.

## P-CRIACAO-ROLAGEM-20261212 — APLICADO NA PRINCIPAL / CONFERÊNCIA NATIVA PENDENTE

Reserva encerrada. “pode” confirmou a rolagem dos dados e dos nomes com velocidade variável. Base 1439160 com trabalho local preservado. [Prévia, arquivos, testes e reversão](docs/criacao/rolagem-20261212/README.md). Sem integração, commit ou publicação.

## P-CRIACAO-FAIXA-CONTINUA-20261212 — APLICADO NA PRINCIPAL / CONFERÊNCIA NATIVA PENDENTE

Reserva encerrada. “pode” confirmou as faixas contínuas, o alinhamento do título e a grade com 35 posições. Base 1439160 com alterações locais preservadas. [Arquivos, testes, limites e reversão](docs/criacao/faixa-continua-20261212/README.md). Sete idiomas e cinco vagas verificadas. Sem integração, commit ou publicação.

## P-CRIACAO-FAIXAS-DADOS-20261212 — APLICADO NA PRINCIPAL / CONFERÊNCIA NATIVA PENDENTE

Reserva encerrada. “pode” autorizou as faixas, dados e setas da criação. Base 1439160 com alterações locais preservadas. [Arquivos, validação e reversão](docs/criacao/faixas-dados-20261212/README.md). Sete idiomas, 700 cliques simulados e 3.444 verificações de layout. Sem integração, commit ou publicação.

## P-CRIACAO-TRACOS-SELETORES-20261212 — APLICADO NA PRINCIPAL / CONFERÊNCIA NATIVA PENDENTE

Reserva encerrada. “pode” autorizou o painel de descrições e os dois seletores com cinco opções na base 1439160, preservando o trabalho local anterior. [Arquivos, evidências e reversão](docs/criacao/tracos-seletores-20261212/README.md). Sete idiomas, 700 cliques simulados e 3.388 medidas. Sem sincronização, commit ou publicação.

## P-INVENTARIO-PLACAS-VENDA-20261212 — APLICADO NA PRINCIPAL / CONFERÊNCIA NATIVA PENDENTE

Reserva encerrada. “pode” autorizou o acabamento visual de Equipamento, Mochila e venda na base 1439160 com trabalho anterior preservado. [Arquivos, amostras, testes e reversão](docs/inventario/placas-venda-20261212/README.md). Seis testes passaram. Sem alteração da Frente 2, integração, commit ou publicação.

## P-INVENTARIO-ORGANIZAR-20261212 — APLICADO NA PRINCIPAL / CONFERÊNCIA NATIVA PENDENTE

Reserva encerrada em 12/12. “pode” autorizou o botão dividido e os quatro modos sobre a base 1439160 e alterações anteriores. [Aplicação, amostra, testes e reversão](docs/inventario/organizacao-20261212/README.md). Testes locais e medidas em Canvas passaram. Sem edição da Frente 2, integração, commit ou publicação.

## P-INVENTARIO-PROTECAO-20261212 — APLICADO NA PRINCIPAL / CONFERÊNCIA NATIVA PENDENTE

Reserva encerrada. “pode” autorizou a proteção individual de itens sobre 1439160 com alterações locais preservadas. [Escopo, implementação, evidências e reversão](docs/inventario/protecao-20261212/README.md). Testes de comportamento e medidas em Canvas passaram. Organização pendente. Sem integração ou publicação.

## P-CONTROLES-COMPARATIVO-20261212 — APLICADO NA PRINCIPAL / CONFERÊNCIA VISUAL PENDENTE

Reserva encerrada na base 1439160 com alterações locais preservadas. Aprovado por “pode”. Controles por mouse, atalhos limitados a I, Esc e 1 a 5 ou 6, comparativo automático da categoria e instruções nos sete idiomas. [Arquivos, testes, limites e reversão](docs/inventario/controles-comparativo-20261212/README.md). Testes funcionais locais passaram. A comparação histórica do monitor diverge da base de 06/12 e o navegador interno bloqueou o arquivo local. Sem sincronização, commit ou publicação.

## P-INVENTARIO-COMPARATIVO-20261212 — APLICADO NA PRINCIPAL / ACEITE VISUAL PENDENTE

[Comportamento, amostra, testes e reversão](docs/inventario/comparativo-20261212/README.md). Reserva encerrada. Dois cartões, diferenças de bônus, estados das habilidades e alternância do Goblin por Shift nos sete idiomas. Testes locais de eventos e Canvas passaram. Navegador interno bloqueado para a página local. Proteção e organização continuam planejadas. Sem integração, publicação ou mudanças na Frente 2.

## P-INVENTARIO-IDIOMAS-20261212 — APLICADA NA PRINCIPAL / ACEITE VISUAL PENDENTE

[Escopo, evidências e reversão](docs/inventario/idiomas-20261212/README.md). Reserva encerrada em 12/12. Contorno do inventário e sete idiomas, incluindo itens, reforja e venda. Passaram testes locais de eventos e medidas em Canvas. Navegador interno bloqueado para página local. Comparativo pendente. Sem integração, publicação ou mudanças na Frente 2.

## P-CRIACAO-GRADE-7X5-20261212 — APLICADA NA PRINCIPAL / ACEITE VISUAL PENDENTE

[Contrato e evidências](docs/criacao/grade-7x5-20261212/README.md). Sete atributos ao lado de quatro resistências, seletores largos e 33 posições com cinco centralizadas na última linha. Três reservas “Livre” sem efeito ou seleção. Testes locais em sete idiomas e quatro larguras passaram. Comparação em Canvas, navegador interno bloqueado para página local. Reserva encerrada, sem edição da Frente 2, integração ou publicação.

## P-CRIACAO-ENCAIXE-20261212 — APLICADO NA PRINCIPAL / ACEITE VISUAL PENDENTE

[Relatório e comparação](docs/criacao/encaixe-20261212/README.md). A captura rejeitou a sobreposição anterior. Entrar usa a placa completa de Jogar e o texto do cabeçalho foi centralizado na pedra. Passaram os testes de controles, resolução e layout. Verificação em Canvas, página local bloqueada no navegador interno. Reserva encerrada, sem integração, sincronização ou publicação.

## P-CRIACAO-ORNAMENTO-RESOLUCAO-20261212 — concluído na Principal

[Entrega](docs/criacao/ornamento-resolucao-20261212/README.md) confirmada: retirar ornamento inferior e adaptar raster do texto à dimensão/densidade exibidas. Testes dirigidos aprovados; CSS nativo/aceite pendentes. Reserva encerrada. Nenhuma integração da Frente2 ou alteração em seus trabalhos de painel/habilidades/Andar. Sem sincronização/publicação.

## P-CRIACAO-NITIDEZ-DOURADO-20261212 — concluído na Principal

[Entrega](docs/criacao/nitidez-dourado-20261212/README.md) confirmada: nitidez do cabeçalho da criação e borda dourada permanente no Entrar, preservando textos/arte/atributos e outras telas. Testes dirigidos passaram; aceite CSS nativo pendente. Reserva encerrada. Frente2 segue em habilidades/Andar; sem importar, sincronizar ou publicar nesta tarefa.

## P-CRIACAO-ALINHAMENTO-20261212 — concluído na Principal

[Correção](docs/criacao/alinhamento-20261212/README.md) confirmada e aplicada: onze nomes/valores centralizados nas faixas da arte, corrigindo o desvio a partir deVontade/Poder.231casos e layout geral passaram; aceite nativo pendente. Reserva encerrada; sem integração da entrega de painel daFrente2, sincronização ou publicação.

## P-CRIACAO-IDIOMAS-20261212 — implementado e testado na Principal

[Entrega](docs/criacao/idiomas-20261212/README.md): escopo confirmado concluído localmente, com textos editáveis/traduzíveis e apresentação de efeitos ligada aos IDs/bônus reais. Sete idiomas, seleção e carregamento; testes funcionais/fontes/layout e regressões dirigidas aprovados. Visual CSS nativo/aceite e revisão linguística pendentes. Reserva encerrada; sem atribuição de próxima tela, sem publicação ou sincronização reversa. A Frente2 permanece na base1439160 e não recebeu esta entrega; comparar com a base comum ao integrar.

## Publicação consolidada para continuar emcasa — 11/12/2026

[Recibo publicado](docs/publicacoes/20261211/README.md): conjunto completo na master 4e0c1c4, push eSHAremoto conferidos; Frentes2/3preservadas,16verificações/279scripts aprovados. Avisos locais anteriores de publicação pendente desses recursos são históricos. Próxima etapa escolhida: criação de personagem emseteidiomas, ainda pendente deproposta/implementação. Skillportátil versionada em.agents/skills/chaos-crawl-desenvolvimento.

## Catálogo: filtros sem quebra — 11/12/2026

[Correção vigente](docs/catalogo/filtros-linha-20261211/README.md): nomes completos emuma linha nos seteidiomas, mesmas placas/posições, fonte ajustada pela largura útil. 77rótulos/3larguras e regressão local aprovados; CSSnativo/aceitependentes. Principal local, semsync/publicação.

## Catálogo: sete idiomas — 11/12/2026

Catálogo completo em pt-BR/en/es/ru/zh-CN/de/fr: retorno, abas, filtros, famílias, 75 itens, 24 inimigos, 15 habilidades e evoluções. Texto HTML separado das placas; estado/foco e regras preservados. Testes locais passaram; CSS nativo/aceite pendentes pelo bloqueio do navegador interno. Somente Principal local, sem sync/commit/push. [Contrato e evidências](docs/catalogo/idiomas-20261211/README.md).

## Ranking: redistribuição sem reduzir os dados — 11/12/2026

[Distribuição vigente](docs/interface/ranking-redistribuicao-20261211/README.md): painel doRanking e todos os dados sobem juntos, sem mudar largura/altura de lista ou ficha. Espaço do cabeçalho transferido para a margem inferior; em1160px ficam cerca19–20px nas três folgas externas. Título recentralizado, Catálogo/Como jogar intocados. Testes locais passaram; visual nativo/aceite pendentes. Só Principal, sem sync/commit/push.

## Respiro do Ranking e descida do Catálogo — 11/12/2026

[Ajuste vigente](docs/interface/ranking-catalogo-respiro-20261211/README.md): Ranking com faixa superior ampliada, título central com folgas perceptíveis acima/abaixo e moldura superior mais baixa; ficha inferior preservada e lista rolável menor. Catálogo título8unidades abaixo. Como jogar mantido, com aceite visual da capturaPT. Sete idiomas/testes locais; CSS nativo/aceite da nova aplicação pendentes. Somente Principal, sem sync/commit/push.

## Cabeçalhos: ornamento e posição — 11/12/2026

[Ajuste vigente](docs/interface/cabecalhos-ornamento-posicao-20261211/README.md): Ranking e Como jogar agora têm ornamento inferior e conjunto centralizado na faixa acima de cada moldura. Como jogar desce; Ranking usa95% da escala decorativa para folga. FonteA e seteidiomas preservados; Catálogo não alterado. Validado por máscaras/medidas/composições locais; CSS nativo e aceite da aplicação pendentes. Só Principal, sem sync/commit/push.

## Tipografia A dos cabeçalhos — aplicada localmente · 11/12/2026

[Contrato e evidências](docs/interface/tipografia-cabecalhos-a-20261211/README.md): opção A aplicada aos títulos de Catálogo, Ranking e Como jogar, com textoHTML traduzível nos sete idiomas e canvas decorativo. EB Garamond800 latino/cirílico e Noto Serif SC800; fundos do Catálogo sem a palavra pintada, originais preservados. Validado localmente; CSS nativo/aceite da aplicação pendentes pelo bloqueio do navegador interno. Somente Principal local, sem sync/commit/push.

## Estudo tipográfico anterior — histórico

[Prévia A/B](docs/interface/tipografia-previa-20261211/README.md): usuário escolheu A e autorizou aplicação; etapa de escolha encerrada. O contrato acima descreve o estado ativo.

## Cabeçalhos comuns e moldura do ranking — 11/12/2026

[Contrato e evidências](docs/interface/cabecalhos-ranking-20261211/README.md): ranking com moldura de pedra/bronze na família do Catálogo; ranking e instruções com Voltar à esquerda e título central ornamentado, sem placa grande. Tabela/ficha e conteúdo/sete idiomas mantidos, com recuos mínimos no ranking. Cabeçalho em CSS compartilhado; dados e regras preservados. Testes locais passaram; aplicação visual/CSS nativo pendentes. [Padrões atualizados](docs/arte/PADROES_INTERFACE.md). Somente Principal local, sem sync/commit/push.

## Instruções: nova placa e paginação do Catálogo — 11/12/2026

[Contrato e evidências](docs/instrucoes/placas-catalogo-20261211/README.md): cabeçalho agora tem placa nítida independente/textoHTML; cenário antigo preservado fora da região reconstruída. Navegação reutiliza classes/artes do Catálogo, com setas e1/2.17páginas/sete idiomas mantidos;119visitas/testes e composições passaram. Nova aplicação visual aguarda avaliação, sem alegarCSS nativo. [Registro de padrões](docs/arte/PADROES_INTERFACE.md) e skill agora indicam referências, versões, divergências e ausência de conferência. Apenas Principal local, sem sync/commit/push.

## Instruções: sete idiomas e revisão deUX — 11/12/2026

[Contrato vigente](docs/instrucoes/idiomas-layout-20261211/README.md): recuos internos, nota fora da borda, dica visual removida e paginação agrupada. Sete temas/17páginas traduzidos nos sete idiomas, com troca ao vivo e números das regras. Skill reforçada para área útil/hierarquia/idioma real.119visitas e medidas de composição passaram; funcionamento validado, revisão visualCSS nativa e linguística pendentes. Ativo somente nesta Principal, sem sync/commit/push. Supera a entrega anterior nos pontos alterados.

## Instruções alinhadas ao menu/ranking — 11/12/2026

[Contrato vigente](docs/instrucoes/padrao-20261211/README.md): altura externa comum (668px em1.160px), Voltar e Anterior/Próxima com placa sem texto do menu na proporção original, hover/foco só na arte e contador informativo sem placa. Sete temas/17páginas/conteúdo preservados. Testes locais de navegação, estado, proporções e composições passaram; CSS nativo pendente pelo bloqueio local conhecido. Só Principal local, sem sync/commit/push.

## Voltar do ranking no padrão do menu — Principal local, 11/12/2026

[Entrega e conferência de dimensões](docs/ranking/voltar-20261211/README.md): Voltar usa a placa sem texto de Instruções na proporção original, legenda HTML nos sete idiomas e destaque apenas da arte. Estilo restrito ao botão, dados/rolagem/tooltips preservados. Testes locais passaram; visual CSS nativo pendente. Diagnóstico: mesma largura máxima de1.160px; ranking cerca de15px mais baixo nessa largura por outra proporção. Tamanho das telas não alterado. Sem sincronização/publicação.

## Ranking com rolagem e fileiras fixas — Principal local, 11/12/2026

[Regra vigente e evidências](docs/ranking/rolagem-20261211/README.md): tabela contínua sem paginação, cabeçalhos fixos e montagem limitada para históricos grandes. Seleção/ordenação/sete idiomas preservados. Itens e habilidades em duas fileiras fixas, sem scroll; nomes até duas linhas, completos nos tooltips imediatos. Ficha completa e botão removidos. Testes locais com5.000registros/100combinações passaram; visual nativo de rolagem/corte pendente. Sem sincronização/publicação. Este registro supera as referências anteriores a cinco linhas por página, ficha completa e scroll interno de itens.

## Tooltips imediatos no ranking — Principal local, 11/12/2026

[Contrato e evidências](docs/ranking/tooltips-20261211/README.md): equipamentos e habilidades usam os cartões visuais do jogo em hover/foco, sem espera; resumo/ficha completa, sete idiomas e fechamento coordenado. Itens usam valores salvos; habilidades usam atributos finais salvos e regras atuais, sem inventar recursos/efeitos situacionais ausentes do registro. Modelo de apresentação compartilhado; combate e snapshots preservados. Testes locais passaram; visual nativo pendente por bloqueio do protocolo local no navegador interno. Sem sync ou publicação.

## Ranking preenchido para testes e escala revista — Principal local,10/12/2026

[Regra vigente e limites](docs/ranking/amostra-testes-20261210/README.md):15registros fictícios habilitados por padrão e misturados aos reais por autorização explícita; lote/marcador estáveis, sem duplicação ou títulos. IndexedDBv2 preserva runs e acrescenta metadata; limpeza seletiva preparada, ainda não ativada nos perfis do jogador. Retratos rosto/busto, tabela e ícones maiores, nomes sem reticências, plural corrigido e7idiomas. Testes locais passaram; Canvas100retratos/PT/DE inspecionado. Navegador interno indisponível nesta alteração, portanto visual/upgrade nativos atuais aguardam conferência. Sem sync/publicação. **Retirar/desativar o lote antes da versão definitiva**, conforme procedimento vinculado.

## Ranking tabela e IndexedDB5.000 — Principal local,10/12/2026

[Contrato vigente](docs/ranking/README.md) · [Entrega e testes](docs/ranking/indexeddb-5000-20261210/README.md). Tabela única, cabeçalhos Pontos/Andar/Data com duas ordens, cinco linhas/página e resumo inferior completo11stats, ícones reais e ficha completa. IndexedDB até5.000snapshots; protege recordes e completa com recentes. Migração do protótipo dispensada explicitamente. Sete idiomas; textos separados da arte. Node/DOM/100combinações e IndexedDB nativo5.003inserções/reabertura/concorrência passaram; navegador interno voltou a funcionar. Ativo só nesta Principal, sem sync/publicação. Os registros anteriores de abas,50/50/30, chave localStorage do ranking e navegador indisponível são históricos superados para esta superfície. A retomada acrescentou serial privado para desempates e corrigiu importação interna atômica; testes locais finais passaram, repetição nativa desses dois ajustes ficou bloqueada pela indisponibilidade posterior do navegador. Detalhes na entrega vinculada.

## Histórico — placas e ranking anterior ao painel tabela,10/12/2026

[Contrato vigente e evidências](docs/arte/ranking-placas-20261210/README.md): basalto com textura integral nítida, cantos chanfrados e seleção dourada; título Ranking dentro do painel esquerdo e só Voltar abaixo. Exportar/Importar removidos da interface, registros/modelo preservados. Sete idiomas ativos, texto HTML separado das imagens. [Padrão de arte aprovado](docs/arte/PADRAO_BOTOES_20261210.md) aplicado somente ao ranking; outras telas aguardam etapa própria. Validado localmente, sem sync/publicação; navegador interno indisponível para conferência visual nativa.

## Margens e tamanho comum das telas — Principal local, 10/12/2026

[Correção vigente e validação](docs/ranking/margens-telas-20261210/README.md): ranking com recuo da lista, valores próximos dos rótulos, abas dentro da moldura e rolagem discreta. Catálogo/Instruções deixaram de ampliar main para 1600 px; usam o limite de 1160 px do menu. Borda externa comum aplicada também ao ranking, mantendo as proporções de cada arte. Apenas CSS alterado, sem textos/regras/dados. Testes locais passaram; CSS/scrollbar nativos pendentes por indisponibilidade do navegador interno. Sem sync ou publicação.

## Ranking com ícones e teste externo de idiomas — Principal local, 10/12/2026

[Contrato vigente e evidências](docs/ranking/icones-idioma-externo-20261210/README.md): equipamentos à esquerda, habilidades à direita, com ícones atuais e status salvos. Faixa temporária **Idioma · teste** abaixo/fora da tela usa a mesma escolha da engrenagem e traduz menu/ranking abertos sem reiniciar partida, preservando aba, seleção e rolagem. Sete idiomas; demais telas ainda em português. Aplicado/testado localmente, sem sync/publicação; conferência nativa pendente por navegador interno indisponível.

## Histórico — primeira organização traduzida do ranking,10/12/2026

[Contrato atual e evidências](docs/ranking/layout-idiomas-20261210/README.md): detalhe com pontuação ao lado do herói, atributos/resistências em grupos, equipamentos e habilidades em grade. Tela de ranking usa os sete idiomas escolhidos no menu, com texto HTML separado da arte. Nomes/efeitos são traduzidos só na exibição; históricos, cálculos e JSON preservados. Ativo/testado localmente, sem publicação/sync; visual nativo e revisão por falantes nativos pendentes. Plano RANKING_LAYOUT_IDIOMAS_20261210 executado nesta etapa. Outras telas (criação/jogo/catálogo/instruções/morte) ainda não traduzidas.

## Menu em sete idiomas — Principal local, 10/12/2026

[Contrato e validação](docs/menu/idiomas-20261210/README.md): pt-BR/en/es/ru/zh-CN/de/fr nos quatro botões e configurações; engrenagem inferior direita abre seletor, escolha salva localmente. Textos HTML separados, fontes locais e 196 medidas de encaixe. Além do ranking traduzido na etapa seguinte, outras telas permanecem em português. Ativo/testado localmente, sem publicação/sync e com conferência nativa pendente. [Ranking reorganizado](docs/planejamento/RANKING_LAYOUT_IDIOMAS_20261210.md) foi aplicado localmente na etapa seguinte; conferir o contrato vigente acima.

## Ranking pessoal — Principal local, 10/12/2026

[Funcionamento e entrega](docs/ranking/README.md): menu Ranking,50 melhores pontuações,50 maiores profundidades,30 partidas recentes, builds e recordes por combinação; avisos na morte e exportação/importação JSON. Salvo separadamente dos títulos; partidas de teste excluídas. Implementado/testado localmente, sem publicação/sync e com visual nativo pendente. Avisos anteriores de ranking apenas planejado são históricos; ranking online continua futuro.

## Carregamento do herói — Principal local, 10/12/2026

[Entrega e regras atuais](docs/desempenho/carregamento-20261210/README.md): seleção com estáticos, tela intermediária e duas folhas do escolhido, fila automática serial após 30s, prioridade na troca e Cache Storage de sprites. Pacote local preservado. Offline integral do site continua planejado. Sem publicação ou sincronização às frentes nesta tarefa; avisos anteriores de carregamento totalmente planejado descrevem estados anteriores.

> **Publicado no GitHub em 07/12/2026:** código, sprites a 50%, ferramentas, testes e documentação no commit `e5382df1c27bd08d76e5c198ee1a7444358982ae` da `origin/master`, confirmado por consulta remota após push normal. Planos futuros continuam não implementados. Frentes 2/3 conferidas, sem nova entrega a importar e sem sincronização reversa. GitHub Pages e playtest nativo não verificados. Os registros anteriores de estado local descrevem etapas históricas.

## Decisões vigentes de próximos fluxos — 07/12/2026

[Plano e situação dos fluxos](docs/planejamento/PROXIMOS_FLUXOS_20261207.md). Ranking pessoal, carregamento prioritário, fila de sprites, organização do inventário e Cura com Maestria já estão ativos. Balanceamento precede áudio e novo conteúdo. A exigência original de 50 de Poder foi substituída pela liderança em Poder.

> **P-RESOLUCAO-PRODUCAO-20261207 — APLICADO/VALIDADO LOCALMENTE:** [Entrega e evidências](docs/desempenho/resolucao-20261207/README.md); [plano de origem](docs/planejamento/RESOLUCAO_PERSONAGENS_20261207.md). 100 combinações, 200 atlas a 50%, estáticos originais, pacote 157,41 MiB. Visual nativo/rede pendentes; outras frentes não sincronizadas; sem publicação.

> **P-PLANO-RESOLUCAO-20261207 — planejamento completo / Principal:** [Fonte única do plano de sprites a 50%](docs/planejamento/RESOLUCAO_PERSONAGENS_20261207.md). Seis etapas, consumidores em alta, limites offline, medição, testes e reversão. Execução geral aguarda aprovação; nenhuma atribuição automática às outras frentes. Experimento Humano/Guardião já existe apenas localmente.

> **P-PUBLICACAO-SYNC-20261206 — PUBLICADO / DUAS CÓPIAS ATUALIZADAS:** Código consolidado publicado em origin/master no commit 359183c605eb00c64f9827bc3f0d7157084880ee. Três lotes de artes inativas e commit final enviados por avanço normal, com cada retorno conferido no remoto. Todas as fontes, mestras, animações, prévias, fixtures, ferramentas, testes, documentação e planejamento preservados no Git comum; semLFS, redução/exclusão de imagens ou reescrita. Frente2 recebeu a versão publicada, preservou branch/STATUS/REVISAO próprios e passou quatro verificações nesta cópia. Quatro verificações finais passaram naPrincipal; as11da integração e nove do balanceamento permanecem evidências anteriores da mesma versão funcional. Sem playtest nativo ou benchmark real. [Recibo e retomada](docs/publicacoes/20261206/README.md).

> **P-INTEGRACAO-GOBLIN-MONITOR-20261206 — CONCLUÍDA LOCALMENTE:** Integrados e validados nesta Principal: nove classes Goblin não-Aventureiro e monitor opcional F8. Auditoria encontrou somente essas duas entregas; demais arquivos são documentação, ferramentas, testes e evidências correspondentes. Humano/Dragão, demais origens,25armas e balanceamento dos24inimigos preservados. Passaram 11 verificações:23.616desenhos com25armas,21.600poses de referência composta (91origens desta Principal+9da origem),63fontes/477células,1.406arquivos protegidos/326imports exatos/246scripts, monitor determinístico/on-off e seis regressões de HUD/inventário/Isca/Canvas/catálogo/curva. Canvas/DOM e pranchas; sem playtest nativo nem benchmark real. Origem intacta; integração unilateral, sem sincronização reversa, commit ou publicação. [Relatório](docs/integracoes/goblin-monitor-20261206/README.md).

> **P-BALANCEAMENTO-INIMIGOS-20261206 — aplicado e validado na Principal:** 24 perfis completos, cinco bases antigas preservadas e19 provisórios substituídos. Curva linear sobre a base12% Força/Poder,6% Vigor/Vontade,2% Armadura por andar adicional; recursos10×atributo e resistências próprias. Nove verificações,96trajetórias numéricas e integridade passaram; sem playtest nativo, integração/publicação. Pool1–50 e legado51+ preservados; continuidade/endgame pendentes. Regras/tabela/resultados: docs/inimigos/balanceamento-20261206/README.md. Notas anteriores sobre19perfis1 e Vigor nos pares são históricas.

> **Produção vigente — 06/12/2026:** Humano e Dragão concluídos localmente nas nove classes não-Aventureiro de cada raça, com personalidade própria em todas as animações. Por raça: 63 fontes aceitas, 18 atlas, 477 poses/mãos revistas e 23.616 desenhos com 25 armas. Preservação das 91 outras origens e seis regressões finais aprovadas para cada produção. Três Aventureiros e regras intactos. Goblin concluído na Frente 2, ainda não importado após essa produção. Sem playtest nativo, sincronização, commit ou publicação. As fotografias de sincronização abaixo são anteriores a esta produção; as cópias divergem atualmente. Referência: docs/arte/PERSONALIDADE_RACAS_20261206.md.

> **P-SINCRONIZACAO-20261206 — CONCLUÍDA / CÓPIAS ALINHADAS:** Sincronização concluída em 06/12/2026: código, artes, testes e documentação compartilhada iguais nas duas cópias, mantendo branches e históricos próprios. Conjunto ativo: 100 combinações, incluindo Demônio/Vampiro/Anomalia da Principal e Robô/Boneco de Neve/Fantasma da Frente 2. Dez verificações foram executadas e passaram na própria Frente 2, incluindo 78.720 desenhos/25 armas, 100 retratos e 100 origens. Produção parcial Goblin, fontes/recibos/filas/fixtures mantidos. Human6/63 e Goblin9/63 fontes; Dragão planejado. Nenhuma classe personalizada incompleta ativada. Sem publicação, commit, geração de imagens, troca de branch ou conteúdo novo. Os STATUS/REVISAO conservam identidades próprias; esta fotografia supera avisos anteriores de integração apenas na Principal ou ausência de sincronização reversa. Relatório: docs/integracoes/sincronizacao-20261206/README.md.

> **Integração local da Frente 2 — 06/12/2026:** Robô A, Boneco de Neve A e Fantasma B importados nesta Principal, dez classes cada. Preservados Demônio/Vampiro/Anomalia e demais raças/regras da Principal. Fantasma usa opacidade 0,7 no corpo/roupa e 0,35 na Isca, sem duplicação. Preparação parcial do Goblin foi trazida como material inativo; nenhuma classe personalizada incompleta foi ativada. Humano/Dragão continuam na tarefa de personalidade interrompida por cota. Validação nesta Principal concluída: 30 classes/78.720 desenhos/25 armas, 100 retratos e 19 regressões aprovados; sem publicação nem sincronização reversa. Este estado supera avisos anteriores de integração pendente. Relatório: [P-INTEGRACAO-FRENTE2-20261206](docs/integracoes/frente2-20261206/README.md).

> **P-PERSONALIDADE-RACAS-20261206 — INCOMPLETA / COTA CONFIRMADA:** retomada06/12 confirmou HTTP429; liberação informada20h43Brasília. Human6/63fontes, Goblin9/63naFrente2, Dragão planejado; nenhuma classe nova aplicada. Robot/Snowman/Ghost já integrados, fixture Human91origens/13.104poses capturada sobre essa base. Retomar somente faltantes. Relatório: docs/arte/PERSONALIDADE_RACAS_20261206.md.

> **P-ANOMALIA-DEZ-20261205 — CONCLUÍDA / DEZ CLASSES ATIVAS NA PRINCIPAL:** C Núcleo caótico completo,detalhes por classe,45poses+8laterais/oito direções/25armas. Passaram26.240desenhos,90origens externas preservadas,17regressões atuais (HUD77) e integridade. Fontes/prompts/pranchas/limites em docs/arte/ANOMALIA_DEZ_20261205.md. Sem playtest nativo,importação/sync/publicação. Reserva encerrada;nenhuma nova raça assumida.

> **P-ANOMALIA-PREVIA3-20261205 — TRÊS PRÉVIAS CONCLUÍDAS / AGUARDA ESCOLHA:** A Fenda viva, B Mutação e C Núcleo caótico salvos e revistos em previews/races/anomaly-20261205.49arquivos ativos preservados, transparência/margens/hash e leitura112/56/21px conferidos. Após escolha explícita, dez classes completas já autorizadas. Principal mantém anomaly; Frente2 ghost. Nenhum runtime/regra/integração/publicação. Detalhes: docs/arte/ANOMALIA_DEZ_20261205.md.

> **P-VAMPIRO-DEZ-20261205 — DEZ CLASSES ATIVAS NA PRINCIPAL:** B Predador completo, personalidade por classe, 45 poses e oito fases laterais/oito direções/25 armas. Passaram 26.240 desenhos, 90 origens externas preservadas, dezesseis regressões atuais (HUD67) e integridade. Fontes, prompts, prévias e limites em docs/arte/VAMPIRO_DEZ_20261205.md. Sem playtest nativo, integração da Frente2 ou publicação. Produção encerrada; nenhuma nova raça assumida. Frente2: Robô/Snowman concluídos na origem e Fantasma em prévias, conforme STATUS consultado.

> **P-DEMONIO-DEZ-20261205 — CONCLUÍDA / DEZ CLASSES ATIVAS NA PRINCIPAL:** A Devastador completo nas dez classes,personalidade própria,oito direções/45poses/8laterais,25armas. Passaram26.240desenhos/90origens preservadas,15regressões atuais e integridade. Pranchas/recibos/fontes/testes emdocs/arte/DEMONIO_DEZ_20261205.md epreviews/races/demon-dez-20261205. Sem playtest nativo,importação da Frente2 ou publicação. Histórico de testes obsoletos discriminado no relatório.

> **Distribuição vigente dos sprites —05/12/2026:** Principal coordena e assume Demônio (três prévias Aventureiro); Frente2 assume Boneco de Neve (três prévias e, após escolha do usuário, dez classes completas). Registrar início/andamento/conclusão e trechos reservados no próprio STATUS. Plano e dependências: docs/arte/COORDENACAO_SPRITES_20261205.md. Base comum sincronizada preservada; as cópias poderão divergir durante a produção.

> **P-SINCRONIZACAO-20261205 — CONCLUÍDA / DUAS CÓPIAS ALINHADAS:** entregas concluídas da Frente2 integradas e conjunto devolvido para Chaos Crawl2, preservando os sprites da Principal.31verificações atuais passaram na Principal e4foram executadas na Frente2; limites e evidências no relatório comum. Base Git76fee44mais estado local sincronizado de05/12/2026, apontado por .git/codex-integration-base.json. Ambas trabalharão em sprites com reserva de raça/classes e escopo confirmado; nenhuma nova raça/classe atribuída ainda. Registro vigente: docs/integracoes/sincronizacao-20261205/README.md. Sem commit/push.

> **P-ESQUELETO-DEZ-20261205 — CONCLUÍDA / DEZ CLASSES ATIVAS NA PRINCIPAL:** base B Esguio, anatomia de ossos e personalidade própria por classe. Seleção/mundo/inventário/HUD/Isca ligados, oito direções, 45 poses e oito fases laterais, 25 armas existentes. Passaram 26.240 desenhos, preservação das outras 90 origens, 14 suítes e integridade. Fontes/prompts/pranchas/documentação salvos. Sem navegador/playtest nativo, importação da Frente2 ou publicação. Detalhes em docs/arte/ESQUELETO_DEZ_20261205.md e previews/races/skeleton-dez-20261205.

> **P-DRAGAO-DEZ-20261205 — CONCLUÍDA /10 DE 10 ATIVAS NA PRINCIPAL:** Dragão C Robusto completo nas dez classes, seleção/mundo/inventário/HUD/Isca. Passaram26.240 desenhos/25 armas,90 origens externas preservadas,13 suítes de regressão e integridade/sintaxe/registros. Pranchas das dez e ciclos/retratos conferidos. Navegador interno indisponível, sem playtest nativo. Fontes/prompts/testes/documentação e prévia conjunta em previews/races/draconic-dez-20261205. Sem commit/push/importação da Frente2. Detalhes em docs/arte/DRAGAO_DEZ_20261205.md e revisão operacional.

> **P-DRAGAO-PREVIA3-20261205 — C ROBUSTO / BASE VISUAL APROVADA:** usuário escolheu c em05/12/2026. Referência previews/races/dragon-20261205/c-robusto.png, registro/hash em selection.json. Focinho curto/largo, chifres grossos e proporções robustas serão a base da raça. Aprovação visual somente; nenhuma adaptação de classes, animação ou aplicação ao jogo nesta etapa. Draconic ativo permanece anterior.

> **P-GOBLIN-ACUMULADOR-20261205 — ativo na Principal de casa:** Goblin/Acumulador Pedras Rúnicas A ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas separadas. Perfil próprio substitui visualmente o Aventureiro, preservando bônus da classe. As dez classes Goblin da prancha aprovada agora têm arte completa nesta cópia. Fontes/prompts em assets/characters/goblin-accumulator e prévia em previews/races/goblin-accumulator. Atualização local posterior a76fee44, sem publicação. Resultados efetivos e limites na revisão operacional.

> **P-GOBLIN-MONGE-20261205 — ativo na Principal de casa:** Goblin/Monge Asceta A ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas separadas. Perfil próprio substitui visualmente o Aventureiro, preservando mecânicas da classe. Nove classes Goblin agora têm arte nova; somente Acumulador aguarda produção completa. Fontes/prompts em assets/characters/goblin-monk e prévia em previews/races/goblin-monk. Atualização local posterior a76fee44, sem publicação. Resultados efetivos e limites na revisão operacional.

> **P-GOBLIN-ESTUDIOSO-20261205 — ativo na Principal de casa:** Goblin/Estudioso Bibliotecário C ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas separadas. O perfil próprio substitui visualmente o Aventureiro, preservando regras e sexta habilidade. Oito classes Goblin agora têm arte nova; Monge e Acumulador aguardam produção completa. Fontes/prompts em assets/characters/goblin-scholar e prévia em previews/races/goblin-scholar. Atualização local posterior a76fee44, sem publicação. Resultados efetivos e limites na revisão operacional.

> **P-GOBLIN-FERREIRO-20261205 — ativo na Principal de casa:** Goblin/Ferreiro Mestre Ferreiro C ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas separadas. Sete classes Goblin agora têm arte nova; Estudioso, Monge e Acumulador aguardam produção completa. Fontes/prompts em assets/characters/goblin-blacksmith e prévia em previews/races/goblin-blacksmith. Reforja/regras preservadas. Atualização local posterior a76fee44, sem publicação. Resultados efetivos e limites na revisão operacional.

> **P-GOBLIN-CURANDEIRO-20261204 — ativo na Principal de casa:** Goblin/Curandeiro Hierofante A ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas separadas. Seis classes Goblin agora têm arte nova: Aventureiro, Guardião, Elementalista, Alquimista, Berserker e Curandeiro. Ferreiro, Estudioso, Monge e Acumulador aguardam produção completa. Fontes/prompts em assets/characters/goblin-healer e prévia em previews/races/goblin-healer. Atualização local posterior a76fee44, sem publicação. Resultados efetivos e limites na revisão operacional.

> **P-GOBLIN-BERSERKER-20261204 — ativo na Principal de casa:** Goblin/Berserker Selvagem A ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e 25 armas separadas. Cinco classes Goblin agora têm arte nova: Aventureiro, Guardião, Elementalista, Alquimista e Berserker. Curandeiro, Ferreiro, Estudioso, Monge e Acumulador aguardam produção completa. Fontes/prompts em assets/characters/goblin-berserker e prévia em previews/races/goblin-berserker. Atualização local posterior a76fee44, sem publicação. Resultados efetivos e limites na revisão operacional.

> **P-GOBLIN-ALQUIMISTA-20261204 — ativo na Principal de casa:** Goblin/Alquimista Sombrio C ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e 25 armas separadas. Agora Aventureiro, Guardião, Elementalista e Alquimista têm a arte nova; seis classes Goblin ainda aguardam produção completa: Berserker, Curandeiro, Ferreiro, Estudioso, Monge e Acumulador. Fontes/prompts em assets/characters/goblin-alchemist e prévia em previews/races/goblin-alchemist. Atualização local posterior a 76fee44, sem publicação. Resultados executados e limitações na revisão operacional.

> **P-GOBLIN-ELEMENTALISTA-20261204 — ativo na Principal de casa:** Goblin/Elementalista Casaco dividido B ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas. Somado a Aventureiro/Guardião, totaliza três classes Goblin novas; sete outras mantêm referências estáticas aprovadas e arte anterior. Fontes/atlas/prompts em assets/characters/goblin-elementalist; prévia em previews/races/goblin-elementalist. Etapa local posterior a76fee44, sem publicação. Resultados efetivamente executados e limites no fechamento operacional.

> **P-GOBLIN-GUARDIAO-20261204 — arte ativa na Principal de casa:** Goblin/Guardião Aço pesado ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas separadas. Fontes/prompts/atlas/registro em assets/characters/goblin-guardian e prévia em previews/races/goblin-guardian. Atualização posterior à versão publicada76fee44, ainda local. Oito outras classes Goblin continuam com referências estáticas aprovadas. Fechamento e resultados efetivamente executados em STATUS_FRENTE.md/REVISAO_OPERACIONAL.md; Canvas/DOM não substituem avaliação nativa.

# Chaos Crawl — planejamento comum das três frentes

> **PUBLICADO NO GITHUB —04/12/2026:** versão integrada `b0c4e23` na master, com SHA remoto confirmado. [Recibo e limites](docs/entregas/PUBLICACAO_20261204.md). Avisos de publicação pendente abaixo descrevem etapas anteriores.

> **Entrega consolidada de 04/12/2026 — publicação autorizada:** a candidata da Principal reúne regras10×10,15habilidades,75itens/25armas,pool24tipos/1–50 e artes completas já integradas. Inclui o último corte concluído F2-ICONES-PAGINACAO (ícones sem nome/card e paginação centralizada) e Goblin/Aventureiro da Frente3 com retrato conciliado. [Retomada em outro PC](CONTINUAR_EM_OUTRO_PC.md), [snapshots das frentes](docs/frentes/README.md) e [status do envio](STATUS_FRENTE.md). Avisos anteriores de “não integrado/não publicado” são históricos; não descrevem novas pendências desta candidata. Evolução de Cura, arte final das cinco novas habilidades e animações dos demais trajes Goblin continuam planejadas.

> **Integração local de04/12/2026:** catálogo/correção de cantos/24retratos da Frente2 e Ferreiro/Estudioso/Monge/Acumulador humanos mais Goblin/Aventureiro da Frente3 aplicados à Principal. Quinze habilidades e regras10×10 atuais preservadas; catálogo agora usa8porpágina (duas páginas no filtro geral). Regras e localização na [matriz de estados](docs/referencia/ESTADO_DOS_SISTEMAS.md); sem sincronização reversa, commit ou push.

> **Cinco novas habilidades — ativas na Principal local em04/12/2026:** Bola de Neve, Aura de Fogo, Veneno de Fraqueza, Raiva e Controle Mental, com evoluções50Poder, equipes/IA e modo opcional de testes. Orbes retirada da oferta, arquivos preservados. [Regras canônicas](docs/referencia/05-habilidades.md#cinco-novas-habilidades--implementação-local-04122026) e [decisões/números aprovados](docs/planejamento/NOVAS_HABILIDADES_20261204.md). Supera o estado planejado deste conjunto nos registros anteriores; Cura evoluída continua pendente. Local não significa integrado às outras frentes, publicado ou em produção hospedada.

> **Isca Ilusória — atualização local de04/12/2026:** evolução implementada na Principal; [regra vigente](docs/referencia/05-habilidades.md#isca-ilusória--evolução-ativa-04122026). Este registro supera os estados anteriores desta habilidade. Responsabilidade/avanço no [STATUS](STATUS_FRENTE.md); demais revisões da tabela continuam planejadas. Sem publicação nesta etapa.

> **Pele de Ferro — atualização local de04/12/2026:** proteção física e evolução implementadas na Principal; [regra vigente](docs/referencia/05-habilidades.md#pele-de-ferro--proteção-física-e-evolução-ativa-04122026). Este registro supera os estados anteriores desta habilidade. Avanço/responsabilidade no [STATUS](STATUS_FRENTE.md); revisão numérica restante continua planejada. Sem publicação nesta etapa.

> **Gancho de Guerra — evolução local de 04/12/2026:** arraste visível por até 1 s para perto da posição do herói no impacto, respeitando colisões. Com 50 Poder ao lançar, atordoa por 1 s após terminar o puxão, inclusive por obstáculo. Mantidos dano100%P físico, alcance100, custo15/recarga5s, nome/ícone. Tooltip laranja “Atordoa por 1s após puxar.”. Sete evoluções ativas na Principal; demais revisões planejadas. Este aviso/capítulo05 prevalecem sobre fotografias anteriores.

> **Prisão de Gelo — evolução local de 04/12/2026:** com50Poder efetivo, prisão densa de3s perde1s por impacto/pulso positivo, básico multicomponente conta uma vez. Normal quebra no próximo dano; ambas estilhaçam100%P ao terminar/quebrar/reaplicar. Venenos unificados, incluindo passivo Alquimista: P11 resolvida. Tooltip laranja “Gelo denso: golpes reduzem sua duração.”. Nome/ícone/alcance100/custo20/recarga7s preservados. Seis evoluções ativas na Principal; demais revisões planejadas. Este aviso/capítulo05 prevalecem sobre fotografias anteriores.

> **Frasco Venenoso — evolução local de 03/12/2026:** normal 4 s/8 pulsos; com 50 Poder efetivo, 6 s/12 pulsos e residual de metade do dano por até 2 s, limitado à poça evoluída que expôs cada inimigo. Poças não somam dano nem aceleram pulsos; veneno do Alquimista independente. Dano dinâmico por pulso; duração/versão no lançamento. Tooltip laranja “Poça duradoura e veneno persistente.”. Custo 22/recarga 6 s preservados. Duplo/Circular/Sopro/Corrente/Frasco são cinco evoluções ativas; demais revisões permanecem planejadas. Este aviso e capítulo 05 prevalecem sobre fotografias anteriores.

> **Corrente Elétrica — evolução local de 03/12/2026:** dano normal de 200/150/100/50% do Poder em até quatro alvos; com 50 Poder efetivo, 250/200/150/100%. Tooltip laranja “Descargas mais poderosas.” e danos por salto. Mantidos nome, ícone, animação, custo 20, recarga 5 s, alcance 110 e salto 50. Duplo/Circular/Sopro/Corrente são quatro evoluções ativas; custo 25/recarga 8 s e demais mudanças futuras não foram migrados. Este aviso e capítulo 05 prevalecem sobre fotografias anteriores.

> **Sopro de Fogo — evolução local de 03/12/2026:** com 50 Poder efetivo, alcance65→84,5 (+30%) e dano150→180% (+20%), mesma abertura60graus. Mira/chamas acompanham o alcance; tooltip laranja “Chamas mais longas e poderosas.”. Mantidos nome/ícone/custo18/recarga base4s/duração350ms. Duplo, Circular e Sopro são as três evoluções ativas; demais mudanças da tabela permanecem planejadas, inclusive recarga6s do Sopro. Este aviso e capítulo05 prevalecem sobre fotografias anteriores.

> **Ataque Circular — evolução local de 03/12/2026:** com 50 Poder efetivo, raio1,875→2,8125unidades do mapa (30→45coordenadas internas) e dano 150→180% do Poder por alvo. Mantidos nome/ícone/custo 18/recarga base 4 s/duração; tooltip laranja “Corte ampliado e mais poderoso.”. A fórmula baseada na quantidade de inimigos segue planejada. Duplo e Circular são as duas evoluções ativas; outras continuam pendentes. Conferir capítulo 05 e fechamento da tarefa antes de usar tabelas históricas.

> **Golpe Duplo — evolução local de 03/12/2026:** terceiro corte ativo com 50 Poder efetivo; mantém nome/ícone/custo 12/recarga base 3 s e dano atual por impacto. Tooltip mostra “Um golpe adicional.” em laranja; sequência evoluída dura 50% mais. Quantidade definida ao lançar, dano dinâmico preservado. Demais evoluções e revisão numérica continuam planejadas. Conferir capítulo 05 e fechamento/testes desta tarefa antes de usar tabelas históricas.

> **Integração local de 03/12/2026:** importadas as entregas concluídas das Frentes 2 e 3: pool de 24 tipos/1–50, catálogo/retratos/nomes e seis humanos (incluindo Curandeiro Hierofante). Preservadas regras 10×10/Poder/passivas/reforja/relógio/baús. Perfis novos base 1 e fallback legado após 50 são provisórios. Sem commit/push ou sincronização reversa. A matriz de estados da referência e o fechamento da integração prevalecem sobre fotografias anteriores de “não integrado” ou “Curandeiro apenas prévia”.

## Fotografia anterior à integração — 03/12/2026

Consultar primeiro [ESTADO_DOS_SISTEMAS.md](docs/referencia/ESTADO_DOS_SISTEMAS.md) e [DOCUMENTACAO.md](DOCUMENTACAO.md). O primeiro descreve localização/integração/publicação; os capítulos descrevem regras reais da Principal. O planejamento registra intenção e histórico, não prova de implementação.

- **Principal local:** dez raças/dez classes e Poder/passivas, Vigor/Armadura, regen comum, recarga por Vontade, reforja, relógio contínuo, slot extra/capa e correção dos baús do Fantasma estão ativos. Nenhuma dessas mudanças locais foi publicada nesta consolidação.
- **Habilidades:** quinze ativas na Principal, sem Orbes na oferta. Cinco novas/evoluções implementadas; nove evoluções do lote anterior ativas e Cura evoluída pendente. Categorias e regras vigentes no [capítulo05](docs/referencia/05-habilidades.md); Vontade/piso0,5s preservados. Tabelas antigas abaixo são registros históricos quando superadas pelas decisões posteriores.
- **Frente2:** código local de pool24tipos/1–50 já ligado, com perfis novos provisórios e tarefa sem fechamento; não integrado. Principal ainda tem cinco inimigos ativos. Não usar a tabela futura como pool ativo da Principal.
- **Frente3:** novos humanos Aventureiro/Guardião/Elementalista/Alquimista/Berserker e corrida lateral dos dois primeiros concluídos na origem; não integrados. Curandeiro: somente três prévias estáticas para escolha. Outras aparências e novos IDs mecânicos não ganharam arte própria automaticamente.
- **GitHub:** master confirmado em6ecff3d. As frentes continuam na base antiga7×7 mais trabalho próprio. Não copiar arquivos inteiros de origem por cima das regras novas. Produção hospedada não conferida.

**Enquadramento do histórico abaixo:** avisos anteriores de “sem implementação”, “Cura indefinida”, “código usa Intelecto” e “aguardando escolha do Berserker” descrevem etapas passadas, não o estado vigente. As regras/decisões aceitas permanecem consultáveis; snapshots não foram reescritos para apagar a sequência. Em caso de mudança posterior, atualizar matriz e capítulos, e registrar a decisão/tarefa correspondente.

## Histórico do planejamento e decisões de 02/12/2026

Estado vigente de 02/12/2026: regras funcionais de dez raças/dez classes aplicadas na Principal com arte provisória; Cura é Potência. As seções que registram planejamento anterior permanecem como histórico. Ver a seção final de implementação e STATUS_FRENTE.md para validação e pendências; evoluções50P, reescrita das habilidades e pool1–50 não foram incluídos.

> **Consolidação posterior de 02/12/2026:** raças, classes e descrições aceitas permanecem registradas. A Frente 2 concluiu o plano de dez habilidades e a fórmula de Vontade; cópia integral em [Habilidades — entrega da Frente 2](docs/planejamento/HABILIDADES_FRENTE2_20261202.md). Consultar a seção **Vontade e habilidades — entrega registrada e conciliação** antes de usar sugestões antigas. Há divergência explícita sobre a categoria de Cura, sem escolha pela Principal. Nenhum código foi importado ou implementado.

Revisão de 02/12/2026, atualizada após fechamento das regras raciais. Consolidado por pedido do usuário para que Principal, Frente 2 e Frente 3 consultem a mesma direção e acompanhem as implementações umas das outras. **Planejamento não é autorização para implementar.** O usuário atribuiu à Frente 3 o trabalho das raças, começando pelos sprites; seguir o escopo e as aprovações da conversa de origem, sem assumir que este documento inicia todas as etapas de uma vez.

> Atualização mais recente: ver **Fechamento racial e orientação de implementação** abaixo. Cura do Fantasma, frenesi pela Energia, capa de neve, cargas do Robô e slot do Goblin já foram esclarecidos. Os números raciais e textos curtos permanecem os aceitos, não são refeitos nesta revisão.

> Fechamento de fluxos de classes em 02/12/2026: consultar **Fluxos das classes — decisões posteriores**. Monge passa a usar Vida livre/comprometida, inclusive Energia no Fantasma; habilidades deste dependem somente da Energia livre amarela e geram compromisso verde. Alquimista foi direcionado a veneno de três níveis; Elementalista nunca termina com resistência negativa; Ferreiro confirmado com sacrifício igual ou superior. A classificação e detalhes das habilidades são responsabilidade da Frente 2 por informação expressa do usuário, sem atribuição de categorias pela Principal. Coeficientes/tabela numérica das classes ainda são proposta inicial.

> Atualização posterior na mesma data: **balanceamento numérico revisado das dez classes aceito para planejamento** e registrado abaixo, com descrições curtas para a criação. Este aviso supera o estado anterior de tabela não aprovada. Não implementar ainda. A classificação e regras finas das habilidades seguem com a Frente 2 e serão confrontadas antes de implementar o conjunto; aceitação dos números não declara equilíbrio testado.

## Onde consultar a versão vigente

Fonte central nesta máquina: `C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/PLANEJAMENTO_COMPARTILHADO.md`.

As três worktrees recebem uma cópia nesta data. As cópias das Frentes 2/3 são snapshots: antes de trabalhar, ler a fonte central, seus documentos detalhados e os três arquivos de status abaixo. Não presumir que a cópia local ou a transcrição de outra conversa está atualizada. Mudança posterior na fonte central não copia automaticamente código ou documentos entre worktrees. Em outro host, localizar a Principal por `git worktree list` e conferir os caminhos; se a fonte estiver inacessível, declarar a limitação, não fingir sincronização.

| Frente | Branch | Pasta e status vivo |
| --- | --- | --- |
| Principal | `master` | `C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/STATUS_FRENTE.md` |
| Frente 2 | `codex/chaos-frente-2` | `C:/Users/robson.colaco/.codex/worktrees/dc50/dungeon-crawler/STATUS_FRENTE.md` |
| Frente 3 | `codex/chaos-frente-3` | `C:/Users/robson.colaco/.codex/worktrees/329d/dungeon-crawler/STATUS_FRENTE.md` |

Cada conversa escreve seu próprio status e revisão operacional; lê os demais sem editá-los. A Principal atualiza a referência central por pedido do usuário. Esta sincronização foi autorizada expressamente para escrever os documentos das três cópias; não é permissão geral para editar código de outra frente.

## Como distribuir e acompanhar trabalho

1. Ler o plano central, os três status e a revisão operacional local; conferir raiz, branch e estado Git. Consultar também os arquivos reais antes de afirmar que algo está aplicado.
2. O usuário escolhe a tarefa de cada conversa. Sem atribuição e aprovação do escopo, permanecer disponível; não criar subagentes, despachar tarefas ou iniciar implementação a partir do backlog.
3. Ao iniciar tarefa autorizada, atualizar o próprio `STATUS_FRENTE.md`: escopo, autorização, arquivos previstos, dependências e base. Se outra frente já trabalha na mesma área, esclarecer a divisão antes de editar.
4. Ao concluir ou interromper, registrar estado real, arquivos alterados, testes realmente executados, limitações, backup/reversão, próximo passo e se há código ainda sem commit. Atualizar também a própria revisão operacional.
5. Distinguir estados: **planejado**, **em andamento**, **implementado na origem**, **validado localmente**, **integrado na Principal** e **publicado**. Não afirmar integração/publicação só porque os documentos foram copiados.
6. Antes de depender de uma implementação de outra frente, conferir status, versão e arquivos. Se só existe na origem, solicitar integração/sincronização ao usuário; não copiar silenciosamente. Conflitos de integração continuam exigindo decisão humana.
7. As outras conversas descobrem avanços ao consultar os status. Não há watcher, notificação, mensagem automática, sincronização de código ou processo em segundo plano. Atualizações de status são parte da continuidade da tarefa autorizada, não novas implementações.

## Estado real na criação deste registro

- As três branches estão em `6ecff3d5d2bd60a9339a3f1d2e1b5ac896ab253c`, mas **as cópias de trabalho não são iguais**.
- Base comum implementada: sete raças, sete classes, 49 combinações, 75 itens/25 armas, onze habilidades, trinta títulos, cinco tipos ativos de inimigos; há outras dezesseis artes/animações de inimigos em prévias.
- Somente na Principal, depois da última sincronização de código: reforja funcional do Ferreiro; simulação em segundo plano com pausa apenas na distribuição de atributos; três Naturais com arte/animações em prévia. São alterações locais ainda sem commit/push nesta conferência.
- Na Principal há arte/animações para 24 tipos; nas Frentes 2/3 permanecem 21 tipos com arte, até futura sincronização própria. Os 24 tipos já estão registrados nas três; somente cinco são ativos.
- As Frentes 2/3 não tinham código novo pendente na conferência de 02/12; suas diferenças eram registros de continuidade da sincronização anterior. Esta operação distribui planejamento, não transfere as implementações acima.
- Código ainda usa Intelecto, bônus antigos de origem, Energia com regeneração anterior e sete raças/classes. Tabelas futuras abaixo não descrevem a versão jogável atual.

## Direção e ordem de planejamento

Hack and slash de combate simples e padronizado, morte permanente, runs diferentes, partidas curtas ou busca de recorde de profundidade. Não acrescentar cadência racial, crítico ou alcance de arma para resolver identidade. Raças definem natureza/passivas; classes definem estilos, sem obrigar habilidade fixa para todas.

Ordem mais recente do usuário: **raças → classes → equilíbrio das habilidades e evoluções → atributos/efeitos/crescimento dos monstros → equipamentos**, revisitando dependências quando necessário. O pool já foi delineado. A ordem anterior de ajustar habilidades antes das origens foi superada: o usuário pediu primeiro fechar raças/classes. Planejar o conjunto antes de iniciar implementação, que exige escopo próprio aprovado.

## Quatro atributos — direção alinhada, sem implementação

| Atributo | Identidade |
| --- | --- |
| Força | Dano bruto dos básicos, matar rápido |
| Vigor | Vida, regeneração e contribuição para Armadura; tank pode vencer lentamente por desgaste |
| Vontade | Energia, regeneração e redução de recarga; sequências frequentes de habilidades |
| Poder | Substitui Intelecto; potência de habilidades físicas, mágicas e suporte; evolução com 50 |

Referência humana: 10 nos quatro atributos e 10 Armadura, soma 50, resistências zero. Vida = Vigor × 10 e Energia = Vontade × 10, salvo passivas raciais explícitas. Dois pontos por nível continuam referência. Não obrigar builds defensivas a matar tão rápido quanto ofensivas; arma e efeitos elementais ajudam no desgaste. Não deixar regeneração de monstros neutralizar todo o dano de uma build defensiva.

Preservar a curva de regeneração atual da Vida e usar a mesma na Energia, com Vontade em lugar de Vigor: `taxa/s = 0,05 × (min(100, max(0, atributo))/100)^0,2`. Recuperação usa máximo efetivo do recurso, tempo e bônus próprios; frações internas e pulsos de 0,5s preservados. Teto normal da taxa: 5%/s. Vampiro multiplica a recuperação de Vida depois desse teto, chegando a 7,5%/s. Não adotar a antiga sugestão de regeneração linear.

Teto planejado de redução: 75% para físico por Armadura e 75% por resistência elemental. Referência física `30/(30+Armadura)`, chegando ao teto em 90. Cada parcela usa somente sua defesa correspondente. Resistências negativas possíveis. Piso de dano e interações defensivas ainda precisam de fechamento.

**Armadura por Vigor confirmada:** 1 ponto de Armadura a cada 5 de Vigor, com frações internas e exibição arredondada para baixo. Os valores raciais de Armadura abaixo são totais iniciais e já incluem a contribuição inicial; nunca somar `Vigor/5` novamente sobre a tabela. Recalcular por componentes/variação conforme orientação de implementação abaixo. A expressão anterior `(Vigor−10)/5` com piso zero não é mais a regra genérica.

**Recarga por Vontade — fórmula aprovada na Frente 2:** `base × 100 / (100 + max(0, Vontade efetiva − 10))`, nas duas categorias. Abaixo de 10 não há penalidade adicional de recarga. A antiga tabela de exemplos foi superada. A regra racial atual do Esqueleto está no capítulo 05.

Detalhes e histórico em [ATRIBUTOS_E_TEMPO.md](ATRIBUTOS_E_TEMPO.md). Esta consolidação prevalece quando corrigir as propostas anteriores.

## Dez raças — balanceamento inicial aceito para planejamento

O usuário aceitou esta rodada como boa base inicial. Não houve simulação completa de equilíbrio. A soma não é equivalência exata de força: atributos têm peso médio, resistências médio-alto, habilidade inicial médio-baixo e passivas exclusivas alto. Custos devem ser explícitos; Humano é a referência sem concessões. Alienígena permanece apenas possibilidade, sem aprovação.

| Raça | Força | Poder | Vigor | Vontade | Armadura | Soma | Vida inicial | Energia inicial |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Humano | 10 | 10 | 10 | 10 | 10 | 50 | 100 | 100 |
| Dragão | 11 | 14 | 8 | 8 | 7 | 48 | 80 | 80 |
| Esqueleto | 10 | 9 | 9 | 13 | 8 | 49 | 90 | 115 |
| Vampiro | 10 | 10 | 10 | 9 | 5 | 44 | 100 | 90 |
| Goblin | 10 | 9 | 9 | 10 | 7 | 45 | 90 | 100 |
| Fantasma | 9 | 9 | 10 | 10 | 6 | 44 | — | 200 |
| Demônio | 10 | 10 | 9 | 9 | 7 | 45 | 90 | 90 |
| Robô | 11 | 8 | 10 | 8 | 11 | 48 | 100 | 80 |
| Anomalia | 10 | 10 | 10 | 10 | 8 | 48 | 100 | 100 |
| Boneco de Neve | 8 | 10 | 11 | 9 | 8 | 46 | 110 | 90 |

| Raça | Fogo | Gelo | Veneno | Elétrica |
| --- | ---: | ---: | ---: | ---: |
| Humano | 0 | 0 | 0 | 0 |
| Dragão | 0 | 0 | 0 | 0 |
| Esqueleto | −15 | 0 | 20 | 0 |
| Vampiro | 0 | 0 | 0 | 0 |
| Goblin | 0 | 0 | 0 | 0 |
| Fantasma | −20 | −20 | −20 | −20 |
| Demônio | 30 | −25 | 0 | 0 |
| Robô | −20 | 0 | 0 | 25 |
| Anomalia | 0 | 0 | 0 | 0 |
| Boneco de Neve | −30 | 30 | 0 | 0 |

Resistências são pontos percentuais, mostrados sem símbolo de porcentagem no painel. Habilidade inicial: Sopro de Fogo para Dragão, Prisão de Gelo existente para Boneco de Neve; nenhuma para as outras oito nesta proposta. Demônio perde Pele de Ferro racial, Fantasma perde Isca como definição obrigatória. Nome futuro Dragão corresponde ao Dracônico atual, não é uma décima primeira raça.

### Regras raciais e custos

- **Humano:** neutro; sem bônus, penalidade ou passiva especial.
- **Dragão:** +1 Força e +4 Poder; paga −2 Vigor, −2 Vontade e −3 Armadura; Sopro inicial. Não somar outro multiplicador racial de potência sem nova decisão.
- **Esqueleto** tem Vontade Inabalável. [Custo e recarga vigentes](docs/referencia/05-habilidades.md#modificadores-e-amostragem).
- **Vampiro:** +50% regeneração natural de Vida, podendo ultrapassar o teto normal; paga −1 Vontade e −5 Armadura. Não multiplica Cura nem Energia.
- **Goblin:** sétimo slot aceitando um anel ou colar adicional, abaixo do personagem entre botas e anel, conforme referência do usuário. É slot normal: concede atributos, participa de trocas/restrições e disponibiliza habilidade seguindo as mesmas regras de qualquer slot, sem fluxo especial ou slot de habilidade extra. Paga −1 Poder, −1 Vigor e −3 Armadura. Sugestões anteriores de velocidade de ataque/aprender habilidades por sacrifício foram superadas.
- **Fantasma** soma Vida e Energia em uma reserva de Energia. Resistências raciais de −20 nos quatro elementos. [Valores e interações](docs/referencia/04-racas-classes-e-titulos.md#esqueleto-e-fantasma--17122026).
- **Demônio:** cada básico conectado acrescenta fogo bruto `(Força + Poder) × 0,20 × aleatório entre 0,70 e 1,30`, usando atributos efetivos. Com 10/10, média 4 e intervalo 2,8–5,2; frações internas preservadas e números visíveis para baixo. Independe do dano da arma; soma ao fogo dos itens antes da resistência, sem recursão. Paga −1 Vigor, −1 Vontade e −3 Armadura; fogo 30 e gelo −25, elétrica zero. Não penalizar Força/Poder para financiar essa passiva. A fórmula antiga de porcentagem do dano físico foi substituída.
- **Robô:** a cada três ataques básicos acertados, o terceiro acrescenta raio de 45% da parcela física bruta daquele ataque e descarrega o contador. Conta ataques, não componentes elementais; habilidades e descarga não carregam contador. Cargas pertencem ao personagem, mantidas ao trocar alvo ou andar. Cada segundo consecutivo sem acertar um básico remove uma carga, até zero; um novo acerto reinicia o intervalo de inatividade. +1 Força/+1 Armadura; paga −2 Poder/−2 Vontade; elétrica 25 e fogo −20.
- **Anomalia:** primeiro sorteia normalmente o dano físico bruto (Força + arma) e todas as fontes de dano elemental imediato dos itens. Soma tudo sem Armadura, resistência, arredondamento visível ou mínimos pós-defesa; depois sorteia um entre físico/fogo/gelo/veneno/elétrico, chances iguais. O alvo recebe um único evento, valor e tipo, e aplica somente a defesa correspondente uma vez. Exemplo 15 físico + 4 fogo sorteado = 19 antes da defesa final. Duas fontes de fogo e outras fontes de raio/gelo entram na mesma soma; não conservar os eventos separados. Não adiciona dano por converter. Paga −2 Armadura e imprevisibilidade de enfrentar a resistência errada. Dano periódico independente, como o futuro veneno do Alquimista, não é convertido automaticamente.
- **Boneco de Neve:** capa separada de 10% da Vida máxima (capacidade inicial 11), cinza; Vida vermelha permanece 110, sem somar a capa ao máximo. Começa sem capa e a forma após três segundos com Vida cheia e sem dano. Absorve o dano já calculado antes da Vida, sem aplicar defesas novamente. Qualquer dano recebido, inclusive absorvido só pela capa, reinicia a espera; se Vida não estiver cheia, aguardar enchê-la para contar. Após os três segundos, recompõe a capa integralmente, mesmo parcialmente consumida, sem camadas nem tempo antecipado. Aumentar capacidade por equipamento não preenche a capa gratuitamente. +1 Vigor; paga −2 Força, −1 Vontade e −2 Armadura; gelo 30/fogo −30; começa com Prisão de Gelo atual. Não criar habilidade nova. Futuro dano real pode ignorar Armadura mas ainda atingir a capa: apenas intenção, não implementar dano real nesta etapa.

### Textos curtos acordados para a criação

Não repetir os modificadores de atributos/resistências, pois já aparecem no painel grande.

| Raça | Descrição |
| --- | --- |
| Humano | Sem bônus ou penalidades raciais. |
| Dragão | Destrutivo, porém um pouco frágil. Começa com Sopro de Fogo. |
| Esqueleto | Cada 1% de Vida perdida reduz o custo das habilidades em 1%, até 99%. Mínimo de 1 Energia. |
| Vampiro | Regenera Vida 50% mais rápido, podendo ultrapassar o limite de regeneração. |
| Goblin | Ganancioso e frágil. Pode equipar um anel ou colar adicional. |
| Fantasma | Vida vira Energia. Dano e habilidades a consomem. Morre ao zerá-la. −20 em todas as resistências. |
| Demônio | Seus ataques básicos causam dano de fogo adicional baseado na soma de Força e Poder. |
| Robô | Acumula sobrecarga ao atacar. A cada terceiro acerto básico, descarrega essa energia no inimigo como dano elétrico adicional. |
| Anomalia | Um ser caótico cujos ataques básicos convertem todo o dano em físico ou qualquer elemento, aleatoriamente. |
| Boneco de Neve | Possui uma camada de gelo igual a 10% da Vida máxima, recomposta após 3s com Vida cheia. Começa com Prisão de Gelo. |

## Fechamento racial e orientação de implementação — 02/12/2026

O usuário confirmou as regras acima e pediu seu registro para a Frente 3, que começa refazendo sprites e depois cuida das raças no escopo que aprovar na conversa dela. A Principal apenas consolida o planejamento aqui. Não há despacho de tarefas nem autorização implícita para gerar todas as artes ou implementar tudo sem as etapas de aprovação da origem.

### Responsabilidade e etapa visual

- Nomes de apresentação: Humano, Dragão, Esqueleto, Vampiro, Goblin, Fantasma, Demônio, Robô, Anomalia e Boneco de Neve. Dragão substitui Dracônico, sem duplicar a raça; preservar/migrar referências internas coerentemente, em vez de quebrar combinações existentes por renomear um ID.
- Na consulta inicial de 02/12, a Frente 3 havia concluído a prévia estática do Humano atual e três propostas em `previews/races/human-20261202`. Durante esta conferência, a origem registrou escolha A Explorador e início autorizado do atlas somente Humano/Aventureiro, excluindo outras classes/raças. Estado em andamento, sem declarar sprite/animações ou mecânicas concluídos. Conferir seu STATUS_FRENTE.md para avanços posteriores e respeitar o escopo da origem.
- Manter os padrões atuais de tamanho/âncora, repouso/corrida/golpe nas oito direções, alcance/cadência comum, arma composta e retratos nas classes correspondentes. Começar pelas prévias e preservar artes anteriores até a substituição aprovada. O novo equilíbrio de dez classes não precisa ser inventado para produzir a arte racial.
- Antes de mexer nas mecânicas, a Frente 3 deve conferir sua base real e as dependências existentes somente na Principal. Esta tarefa não sincroniza código. Mudanças de sprites e mudanças de regras têm validações próprias, mesmo que pertençam à mesma frente.

### Atributos, recursos e troca de equipamento

- Usar a tabela racial aceita sem reabrir números nesta revisão. Força/Poder/Vigor/Vontade e Armadura são valores totais do início antes de classe/título/itens. Resistências, bônus raciais e habilidade inicial são exatamente os listados.
- Armadura por Vigor = `Vigor efetivo / 5`. Para não duplicar o valor já incluído na tabela, uma decomposição equivalente é `Armadura = Armadura racial inicial − Vigor racial inicial/5 + Vigor efetivo/5 + modificadores diretos de Armadura`. Vigor efetivo inclui classe, título, itens e pontos; modificadores diretos não devem conter novamente a contribuição de Vigor. Preservar frações internas, aplicar limites de redução só no cálculo do dano, mostrar inteiros para baixo. Exemplo Humano: 10 Vigor/10 Armadura; subir a 15 Vigor sem outro bônus produz 11 Armadura, não 13. Recalcular derivadas ao mudar equipamento, não acumular incrementos duplicados.
- A fórmula de recarga por Vontade foi definida na entrega posterior da Frente 2 registrada abaixo; não usar a tabela antiga de exemplos. A revisão racial de 17/12 removeu o fator de recarga do Esqueleto.
- Somar atributos e modificadores de classe/título/itens antes de calcular máximos. Troca de equipamento não recupera recursos atuais: conserva o valor corrente e limita ao novo máximo ao diminuir. Essa regra inclui a reserva do Fantasma e a capa de neve; aumentar a capacidade não preenche gratuitamente. Preservar o comportamento atual dos pontos de nível: Vigor/Vontade aumentam máximo e corrente em 10 por ponto, convertidos para a reserva única no Fantasma.
- No Fantasma, manter o máximo de Vida teórico derivado para conversão, mas Vida funcional atual/máxima em zero e barra cinza. Auditar verificações de vivo/morto, regeneração, habilidade, alvo do inimigo, loja/reforja e fim da run: Vida zero não representa morte dele; Energia zero representa. Não usar Vida fictícia positiva como correção visual ou duplicar regenerações.
- Cura adquirida por item ou classe funciona no Fantasma como lançamento sem recuperação: animação, custo e recarga normais, sem Vida/Energia recuperada. A disponibilidade de Cura segue as regras normais de fonte/slot; não barrar só por Vida cheia/zero se o Fantasma está vivo. Exigir Energia restante de pelo menos 1 tanto antes de abrir mira quanto na confirmação de qualquer habilidade, sem descontar/cooldown em lançamento rejeitado. Para outras raças, zerar Energia continua permitido.
- Berserker do Fantasma: `bônus = min(0,50; max(0; 1 − Energia atual/Energia máxima))`, aplicado como multiplicador `1 + bônus` às fontes ofensivas elegíveis. Reavaliar pelo recurso atual conforme regras comuns de cada impacto. Para outras raças usa Vida. Gastar Energia e receber dano aumentam frenesi; regenerar reduz. O teto de 50% vem da classe planejada; não confundir com o código anterior sem esse teto.

### Passivas no fluxo de combate

- **Demônio:** sortear o adicional de fogo com a fórmula aceita, manter frações e incluir no componente de fogo imediato do básico, antes da resistência. Não recalcular a partir do dano físico já mitigado nem da arma. A passiva não altera velocidade ou alcance.
- **Robô:** uma carga por básico conectado; terceiro acerto libera a descarga no alvo desse acerto e retorna a zero. Sem acerto, processar uma perda por segundo transcorrido de inatividade, até zero. Exemplo: duas cargas e um segundo sem acertar deixam uma; o próximo acerto deixa duas e o seguinte descarrega. Se não houver a pausa, o primeiro básico no novo alvo já descarrega. Usar relógio de simulação, preservar contador/decaimento entre alvos e andares, zerar ao iniciar nova run. Erro e habilidade não mantêm sequência de acertos. Testar também callback longo e pausa de nível para não duplicar descarga ou decaimento.
- **Anomalia:** separar geração bruta de resolução defensiva. Rolar físico (Força/arma) e fontes elementais imediatas normalmente, somar todos os valores brutos e depois sortear uma única natureza final. Só então chamar mitigação/feedback com um evento/tipo, sem aplicar previamente defesas ou mínimo por componente. O sorteio do tipo não repete as rolagens de dano. Para as outras raças permanecem componentes físico e elementais próprios, até cinco tipos. Efeitos separados de habilidades/periódicos seguem suas regras, não entram duas vezes nessa conversão.
- **Goblin:** slot adicional abaixo do personagem, entre bota e anel. Reutilizar restrições/troca/arraste/tooltip/bônus/venda/reforja de slot normal; aceitar só categorias anel/colar. Incluir o item nos coletores normais de stats/fontes de habilidade; cópias repetidas seguem regras comuns, sem fluxo racial novo ou recarga independente. Interação futura com Acumulador será da classe.
- **Boneco de Neve:** `capacidade = 0,10 × Vida máxima`, reserva corrente separada e inicial zero. Aplicar Armadura/resistência uma vez ao dano recebido; consumi-lo na capa e levar só excedente à Vida. Dano positivo na capa ou Vida reinicia a espera. Enquanto Vida está abaixo do máximo, não contar; ao ficar cheia, começar os três segundos sem dano. Ao concluir, preencher até a capacidade atual sem acumular camadas. Sem dano posterior não há preenchimento gratuito a cada frame por manter Vida cheia. Não iniciar dano real, classe Monge ou novo feitiço de gelo por causa desta regra.

### Validação esperada na implementação futura

Esta lista orienta testes da tarefa que a Frente 3 implementar; não declara testes executados neste registro.

- Conferir valores raciais, somas e máximos das dez opções sem classe/título/itens; seleção/sorteio/reinício, nomes e textos aceitos. Classes existentes devem conservar seus modificadores até seu próprio rebalanceamento.
- Confirmar Armadura inicial sem duplicação e alterações por nível/item/Vigor, incluindo remoção e idas e voltas de equipamento sem cura/exploit. Testar frações internas e inteiros visíveis.
- Fantasma: 10/10 vira 200, +1 Vigor ou Vontade soma 10; dano, custo, Cura só visual, guarda `Energia−custo >= 1`, morte exata em zero, barra cinza, ausência de regen de Vida e frenesi com teto de 50%. Não ignorar os máximos teóricos ao aplicar classe/título.
- Robô: três acertos, troca de alvo, espera de um/dois segundos, troca de andar, sequência após descarga, reinício, diferença entre básico/habilidade/componentes. Anomalia: múltiplas fontes do mesmo elemento, um evento final e uma mitigação para cada tipo sorteado.
- Neve: início sem capa, primeiro preenchimento aos 3s, dano parcial, quebra com excedente, Vida ferida, cura ao máximo, reinício de espera, mudança de capacidade sem recuperação grátis e capa visualmente cinza separada do HP vermelho.
- Arte: inspecionar prévias aprovadas, oito direções e fases de movimento/ataque, âncoras/empunhadura/retratos. Conferência visual deve seguir navegador interno e restrições do projeto; testes locais não comprovam playtest nativo.
- Registrar na própria frente o estado aplicado/testado/pendente e evidências. Não copiar código entre frentes, publicar ou declarar tudo integrado automaticamente. Novas classes, fórmulas de habilidades e balanceamento completo de monstros/itens ficam nas etapas próprias.

### Critério de equilíbrio aceito

Não exigir o mesmo poder em toda profundidade: vantagem no início, meio ou fim pode definir o estilo. Uma origem pode investir sua vantagem em atributos iniciais sem ter uma passiva forte posterior; Vampiro pode ser fraco inicialmente e crescer pela regeneração além do teto. As tabelas aceitas são a base inicial, não um selo de equilíbrio perfeito. Ajustes futuros devem responder a lacunas reais/testes, sem remover por padrão sinergias intencionais. As regras raciais estruturais estão fechadas para esta rodada; a recarga comum foi adiada de propósito.

## Dez classes — balanceamento inicial aceito, sem implementação

Sete classes existem no jogo; Estudioso, Monge e Acumulador fazem parte do alvo futuro de dez. O usuário aceitou a tabela revisada e pediu registrá-la com os textos curtos, expressamente **sem implementar**. As regras e números seguintes substituem a primeira proposta, mas não o código atual. Equilíbrio de partidas ainda não foi validado.

| Classe | Identidade proposta | Regra/cuidado a fechar |
| --- | --- | --- |
| Aventureiro | Equilíbrio, bônus generalizados | Bônus iniciais aceitos na tabela, sem passiva exclusiva ou habilidade inicial |
| Guardião | Proteção, Armadura adicional e Vontade reduzida | Vigor/Armadura e custos iniciais aceitos na tabela; sem habilidade inicial, respeita os limites comuns |
| Berserker | Fúria: +1% dano por 1% Vida perdida, limitado a +50% | Novo teto ainda não aplicado; código atual chega perto de +100%. Fantasma usa Energia perdida, com o mesmo teto, conforme regra confirmada |
| Curandeiro | Sustentação: dobro da recuperação de Vida de habilidades e Cura inicial | Números iniciais aceitos na tabela. Fantasma pode lançar Cura, mas não recebe recuperação de Vida nem Energia, somente animação/custo/recarga |
| Ferreiro | Aperfeiçoamento por ressorteio de extras com sacrifício | Confirmado pelo usuário: mesma categoria e raridade igual ou superior, preservando a regra existente |
| Estudioso | Conhecimento: sexto slot de habilidade | Sem recarga independente para cópias da mesma habilidade; disponibilidade inicial e penalidades a planejar |
| Monge | Autocontrole: sofre dano aos poucos, com recurso livre e comprometido | Fluxo/morte/recuperação confirmados abaixo; quatro segundos como referência aceita. Fantasma compromete Energia, inclusive por habilidades; não aplica ao consumo de sobrevida |
| Acumulador | Concentração: habilidades repetidas nos equipamentos melhoram potência ou recarga conforme categoria | +20% da potência original por repetição; utilidade −20 pontos percentuais de recarga por repetição. Classificação e parâmetros de habilidades na Frente 2; não atribuir categorias na Principal |
| Elementalista | Harmonia: dobra resistências elementais dos equipamentos e nunca fica negativo, mesmo sob debuff | Neutraliza negativos raciais, soma equipamento dobrado, aplica debuffs e limita resultado entre zero e 75. Não adotar a proposta intermediária de permitir negativos sob debuff |
| Alquimista | Toxicidade: básicos normais com −4 Força e veneno acumulável em até três níveis; resistência natural e Frasco inicial | Aceitos 5% Poder por pulso/nível com ±30%, resistência a veneno +30; acertos renovam 2s sem atrasar pulso de 0,5s. Poça independente; conferir integração com habilidades, sem pacote antigo sem níveis ou redução física de 20% |

Com dez raças e dez classes, alvo futuro de 100 combinações e 3.000 com trinta títulos. Não afirmar que já existem no jogo. Raças/classes neutras não precisam de habilidade fixa; acesso cedo a ferramenta útil para Poder continua pendência.

## Fluxos das classes — decisões posteriores, 02/12/2026

Esta seção consolida as decisões posteriores da conversa Principal por pedido do usuário. É planejamento, não código aplicado. A primeira tabela foi substituída pela rodada revisada aceita abaixo. A Frente 2 está trabalhando no planejamento/classificação das habilidades conforme informado pelo usuário; ela registra sua parte ao concluir. Antes de implementar, comparar as versões e apontar divergências/lacunas, sem escolher silenciosamente uma delas. Não sobrescrever a classificação da origem com sugestões desta conversa nem afirmar que ela já foi concluída; o STATUS consultado ainda não descreve essa atividade.

### Monge — livre, comprometido e morte

- Normalmente a Vida é dividida visualmente em **vermelha livre** e **verde comprometida**. Verde representa Vida que ainda existe, mas será perdida gradualmente em quatro segundos; não é uma segunda reserva além da Vida máxima. Usar essa representação para evitar ambiguidade entre saldo atual e dano pendente.
- Dano destinado ao recurso compromete primeiro a parte livre. Se não houver livre suficiente, o excedente consome imediatamente a parte verde existente. Não criar dívida maior que a reserva existente nem manter o personagem vivo só porque um relógio de dano está ativo. Morte quando livre + comprometido = zero.
- Exemplo confirmado: 300 vermelhos/0 verdes, golpe de 400 → compromete 300 e consome 100 do verde → 0 vermelhos/200 verdes, que continuam decaindo. Outro dano de 200 sem reserva vermelha consome o verde imediatamente e mata. Golpe de 5.000 mata imediatamente, sem sobreviver quatro segundos por conveniência.
- **Toda recuperação** do recurso (regeneração ou Cura de Vida nas raças vivas) cancela primeiro a perda pendente, convertendo verde em livre. Só após acabar o verde recupera a reserva efetivamente perdida, respeitando o máximo. Exemplo confirmado: 0 vermelhos/200 verdes + Cura 100 → 100 vermelhos/100 verdes. Não esperar pulsos baixarem para poder curar.
- Cada entrada mantém seu prazo; golpes novos não empurram perdas anteriores para o futuro. Ao recuperar ou consumir verde diretamente, retirar também a perda agendada correspondente, sem cobrá-la duas vezes. Prioridade técnica entre múltiplas parcelas ainda deve ser explicitada na especificação/testes, sem alterar esses resultados de recurso.
- Armadura/resistência são aplicadas uma vez antes de entrar nesse fluxo; não reaplicar a mitigação nos pulsos. Pendências não desaparecem em mudança de andar/menu. A única pausa da simulação continua sendo distribuir atributos no nível.

### Monge e sobrevida

- **Sobrevida é separada do recurso do Monge.** A capa cinza de neve absorve o dano imediatamente e normalmente; somente o excedente entra na Vida livre/comprometida. Monge não faz capa decair lentamente e Cura/regeneração de Vida não a preenchem.
- Capa se recompõe após três segundos com Vida livre cheia, sem comprometimento nem dano recebido. Cura pode eliminar o verde e recuperar Vida, permitindo começar a contagem; novos pulsos que baixem a Vida impedem o requisito de Vida cheia. Dano só na capa também reinicia o relógio racial, como confirmado antes.

### Fantasma Monge — sinergia confirmada

- O foco do Monge é **sofrer dano aos poucos**, não exigir um corpo vivo. No Fantasma, o recurso é Energia: dano compromete Energia e ela decai aos poucos. O comportamento anterior proposto de passiva inútil nessa combinação foi rejeitado.
- **Usar habilidade também é gasto gradual:** só pode autorizar o custo com **Energia livre amarela**, exigindo `livre − custo >= 1`. Ao usar, transfere o custo para Energia verde comprometida, que será drenada no tempo do Monge. Não pode financiar outra habilidade com o que já está comprometido.
- Exemplo de fluxo: 100 livres e 0 comprometidos, custo 20 → 80 livres e 20 comprometidos; ainda existem 100, mas somente os 80 livres estão disponíveis para pagar novos custos. Com 20 livres, uma habilidade de custo 20 é bloqueada mesmo que exista verde. Guardas devem valer antes de abrir mira e novamente ao confirmar.
- Dano recebido segue o fluxo de comprometer o livre e consumir excedente no verde. Morte somente quando ambos zeram. Preservar a distinção entre proteção contra suicídio por custo e dano externo potencialmente letal.
- Regeneração de Energia cancela primeiro o verde e depois recupera a reserva perdida. Não há regeneração de Vida ou Cura de Energia improvisada: Fantasma ainda tem Vida funcional zero/cinza; Cura, se disponível, só executa animação/custo/recarga, sem recuperar recurso. Seu próprio custo também entra como compromisso no Monge.
- No HUD dessa combinação, amarelo = Energia livre, verde = comprometida, HP cinza/inativo. Bônus de máximo e trocas seguem as regras de não recuperar gratuitamente. Comportamento exato ao reduzir o máximo com verde ativo deve preservar o compromisso até o limite da reserva e ser verificado, sem apagar perda futura silenciosamente.

### Acumulador — categorias sem lista local imposta

- Categorias discutidas aqui: **Potência** (dano e cura) e **Utilidade**. A entrega posterior da Frente 2 usa o nome Poder para o primeiro grupo e classifica Cura como Utilidade. A categoria de Cura diverge da decisão anterior nesta conversa; aguardar decisão do usuário, sem conceder os dois benefícios ou reclassificar silenciosamente. Demais categorias específicas constam na entrega, substituindo listas antigas sugeridas pelo assistente.
- Equipamentos equipados com a mesma habilidade aumentam o benefício a partir da segunda ocorrência. Um item = normal; dois = uma repetição adicional; três = duas. Não contar mochila ou atributo Poder como cópias. Slot extra de Goblin segue as mesmas regras comuns.
- Potência: `coeficiente original × (1 + 0,20 × repetições adicionais)`. Habilidade de 100% Poder passa a 120%/140%; de 200% passa a 240%/280%. Não aumenta Poder real nem libera evolução 50 por bônus virtual.
- Utilidade: **−20 pontos percentuais de recarga por repetição adicional**, aditivos, não a fórmula anterior de divisão por `1+0,20n`. Com duas/três/seis ocorrências: 20%/40%/100% de redução. Mesma habilidade continua com recarga compartilhada entre slots/fontes.
- A recarga mínima e a antecipação seguem o [capítulo 05](docs/referencia/05-habilidades.md#modificadores-e-amostragem).

### Elementalista — ordem confirmada

1. Aplicar a origem e neutralizar suas resistências raciais negativas para zero.
2. Somar contribuições positivas de resistências elementais dos equipamentos dobradas. Armadura não é resistência elemental e não é dobrada.
3. Aplicar debuffs.
4. Limitar o resultado efetivo entre **0 e 75**, inclusive sob debuff de −500. Nunca negativo.

Exemplo do usuário: gelo racial −30 → 0; bota com 10 → soma 20; debuff −10 → final 10. Com debuff enorme, final zero. Títulos/outras fontes e sinal de eventuais afixos negativos devem preservar essa ordem/limite, com composição explicitada na implementação; não neutralizar só o resultado final e conservar a fraqueza racial dentro da soma do equipamento.

### Alquimista — veneno em três níveis

- Direção escolhida pelo usuário: maior recompensa por insistir no alvo; básicos aplicam veneno em até **três níveis**. Cada acerto aumenta um nível até três e renova a duração para **dois segundos**, sem adiar/reiniciar o próximo pulso de **0,5s**. Ao expirar, perde os níveis. Um efeito por alvo, não três aplicações independentes. Poça do Frasco é independente.
- Básico normal com penalidade de **−4 Força** no atributo. Não aplicar também redução física de 20%; essa proposta anterior foi superada. Fórmula racial do Demônio, conversão da Anomalia e descarga do Robô conservam suas próprias regras, recebendo os atributos efetivos.
- Potência aceita na rodada inicial: **20% Poder de dano total por nível em 2s**, isto é, **5% Poder por nível a cada pulso**, com variação de ±30% sorteada por aplicação/acerto. No nível três: 15% Poder por pulso e equivalente a 60% em quatro pulsos, antes de resistência. Não interpretar como 20% Poder em cada pulso nem adotar a alternativa descartada de 40% sem níveis. Sujeita a ajustes após teste, sem recalibrar por conta própria antes da implementação aprovada.
- Sugestão atual de atualização: novo acerto sorteia potência e renova duração/nível, mantendo o horário do próximo pulso. Os pulsos usam potência sorteada × nível e resistência a veneno; manter frações, não transformar cada pulso baixo artificialmente em mínimo 1. Detalhes de dano mínimo e instante de atualização serão comparados com as regras finais da Frente 2 antes da implementação.
- Resistência a veneno **+30** e Frasco inicial aceitos. As outras nove classes acrescentam zero às quatro resistências, sem confundir isso com a passiva de equipamento/piso do Elementalista. O antigo bônus de duração de poções não foi adicionado ao novo pacote.

### Ferreiro, demais classes e próximos passos

- **Ferreiro confirmado:** sacrifício da mesma categoria e raridade **igual ou superior**. Não há divergência pendente de intenção nesse ponto. Preservar a operação já implementada: um extra escolhido para ressorteio, pode repetir/piorar; conservar demais campos, confirmar antes de consumir, cancelar sem custo.
- Aventureiro/Guardião: bônus de atributos, sem novo sistema exclusivo; respeitar a identidade e tetos. Berserker: +1% dano por 1% da reserva perdida, teto +50%; Fantasma usa Energia. Não transferir bônus para cura ou sobrevida.
- Curandeiro: Cura inicial e dobro de recuperação por habilidades, separado de regeneração. Fantasma não recebe recuperação, conforme raça, mesmo se puder usar a animação da Cura. Estudioso: sexto slot com regras normais, sem recarga independente para duplicatas.
- Tabela numérica revisada das dez classes aceita para planejamento em 02/12/2026, sem autorização de implementação. Balanceamento pode favorecer início/meio/fim conforme identidade; não exigir equivalência perfeita por soma. Conferência aritmética de 100 combinações não substitui simulação de partidas.
- Divisão informada: Principal planeja classes/raças; Frente 2 classifica e planeja habilidades; Frente 3 trabalha nas artes no escopo da origem. Cada frente atualiza seu registro quando concluir. **Antes de implementar o conjunto, confrontar os planos e apresentar divergências ou definições faltantes ao usuário**, sem importar propostas como código, reescrever a outra frente ou realizar push automático.

### Tabela numérica revisada das classes — aceita para planejamento

Valores de **Humano + classe**, antes de títulos/itens. O Humano sem classe tem 50 pontos. Outras raças recebem os modificadores equivalentes, respeitando derivadas sem duplicação. A Armadura é o total inicial com a contribuição de Vigor já incluída; para transportar o modificador da classe, descontar sua parcela de Vigor antes de adicionar o bônus direto de Armadura. Exemplo: Guardião tem delta total de +6 Armadura e +3 Vigor; o delta direto é +5,4, somado aos +0,6 derivados de Vigor uma única vez. Preservar frações internas. Os números foram aceitos pelo usuário, mas não testados em runs.

| Classe | Força | Poder | Vigor | Vontade | Armadura | Soma | Vida | Energia |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Aventureiro | 11 | 11 | 11 | 11 | 11 | 55 | 110 | 110 |
| Guardião | 9 | 9 | 13 | 7 | 16 | 54 | 130 | 70 |
| Berserker | 12 | 12 | 8 | 8 | 7 | 47 | 80 | 80 |
| Curandeiro | 9 | 11 | 10 | 11 | 6 | 47 | 100 | 110 |
| Ferreiro | 10 | 10 | 9 | 10 | 8 | 47 | 90 | 100 |
| Estudioso | 9 | 10 | 9 | 12 | 7 | 47 | 90 | 120 |
| Monge | 9 | 9 | 12 | 8 | 6 | 44 | 120 | 80 |
| Acumulador | 8 | 11 | 9 | 10 | 7 | 45 | 90 | 100 |
| Elementalista | 9 | 11 | 10 | 10 | 5 | 45 | 100 | 100 |
| Alquimista | 6 | 12 | 10 | 10 | 8 | 46 | 100 | 100 |

### Benefícios e custos aceitos

- **Aventureiro:** +1 nos quatro atributos e +1 no total de Armadura, sem penalidade, passiva exclusiva ou habilidade inicial. Vantagem concentrada no início/generalismo, não adicionar outro sistema racial ou de classe por falta de habilidade fixa.
- **Guardião:** +3 Vigor, +6 Armadura total; −1 Força, −1 Poder e −3 Vontade. Sem habilidade inicial; não acrescentar outra passiva defensiva ou bônus de Vida além do derivado da tabela.
- **Berserker:** +2 Força/+2 Poder; −2 Vigor/−2 Vontade/−3 Armadura. Frenesi até +50% sobre dano, com reserva racial apropriada; sem habilidade inicial.
- **Curandeiro:** +1 Poder/+1 Vontade; −1 Força/−4 Armadura. Dobro de recuperação de Vida de habilidades, sem multiplicar regeneração; Cura inicial.
- **Ferreiro:** −1 Vigor/−2 Armadura; vantagem apenas da reforja já definida, sem habilidade inicial ou bônus extra de fabricação.
- **Estudioso:** +2 Vontade; −1 Força/−1 Vigor/−3 Armadura. Sexto slot com regras comuns, sem conceder habilidade inicial ou cópias de recarga independente.
- **Monge:** +2 Vigor; −1 Força/−1 Poder/−2 Vontade/−4 Armadura. Fluxo de compromisso/recuperação e quatro segundos como definido; sem habilidade inicial. O custo maior financia a passiva durante a run.
- **Acumulador:** +1 Poder; −2 Força/−1 Vigor/−3 Armadura. Repetições equipadas +20% potência ou −20 pontos percentuais de recarga conforme categoria da Frente 2; sem habilidade inicial. Bônus não eleva Poder real ou evolução 50.
- **Elementalista:** +1 Poder; −1 Força/−5 Armadura. Resistências elementais de equipamentos dobradas, negativos raciais neutralizados e piso final zero sob debuff, teto 75; sem resistência fixa adicional ou habilidade inicial obrigatória.
- **Alquimista:** +2 Poder e resistência a veneno +30; −4 Força/−2 Armadura. Frasco inicial e veneno em três níveis, 5% Poder por nível/pulso com variação ±30%, dois segundos renováveis e pulso de 0,5s preservado. Básico sem redução percentual adicional; não adicionar bônus anterior de duração de poções.

### Descrições curtas das classes — aceitas pelo usuário

No mesmo padrão das raças: essência/passiva, sem repetir os atributos e resistências já mostrados no painel. Textos aceitos pelo usuário em 02/12/2026, com a correção explícita de resistências elementais no Elementalista. Não declarar conteúdo já exibido pelo jogo.

| Classe | Descrição |
| --- | --- |
| Aventureiro | Versátil, começa preparado para qualquer estilo de combate. |
| Guardião | Uma muralha preparada para suportar combates prolongados. |
| Berserker | Quanto mais perto da morte, mais dano causa, até 50% adicional. |
| Curandeiro | Recebe o dobro da cura de habilidades. Começa com Cura. |
| Ferreiro | Sacrifica equipamentos para ressortear um atributo extra de outro item. |
| Estudioso | Pode equipar uma sexta habilidade. |
| Monge | Adia dano por até 4s. Recuperação elimina primeiro o dano pendente. |
| Acumulador | Cada repetição nos equipamentos concede +20% de potência ou −20% de recarga à habilidade, conforme a categoria. |
| Elementalista | Dobra as resistências elementais dos equipamentos. Suas resistências elementais nunca ficam negativas. |
| Alquimista | Ataques básicos aplicam veneno acumulável em até 3 níveis. Começa com Frasco Venenoso. |

## Pool e ritmo dos inimigos

Plano detalhado dos cinquenta andares em [docs/inimigos/FAMILIAS_E_TIPOS.md](docs/inimigos/FAMILIAS_E_TIPOS.md). Fonte mais atual é o arquivo na Principal; cópias foram distribuídas hoje. São seis famílias/24 tipos; todos apresentados até o 40 e recombinados em 41–50. Linhas elegíveis de dois a quatro tipos, referência atual 8–15 comuns e um chefe opcional; nenhuma mudança de spawn aplicada.

Reservas de estreia de um ou dois exemplares, pesos 60/40, 50/30/20 ou 40/30/20/10 e alternância de predominância por seed são hipóteses documentadas. Pesos finais, proteção da estreia contra chefe e distribuição espacial aguardam atributos/comportamentos. Não há chefe obrigatório, história ou requisito de limpar o andar para descer.

Direção de ritmo: inimigo simples tardio por volta de 5–8 básicos para uma build adequada; resistente 9–12 como hipótese a testar. Habilidades/sinergias podem acelerar; tank pode demorar. Crescimento também pelo perigo e combinação dos encontros. Não usar somente HP ou regeneração para criar dificuldade. A arte elemental não implica efeitos já implementados.

## Vontade e habilidades — entrega registrada e conciliação, 02/12/2026

O usuário pediu deixar tudo anotado e conferir Vontade/habilidades. A Frente 2 concluiu o planejamento aprovado, sem implementação. Original: `C:/Users/robson.colaco/.codex/worktrees/dc50/dungeon-crawler/PLANO_HABILIDADES.md`. Cópia integral desta revisão: [HABILIDADES_FRENTE2_20261202.md](docs/planejamento/HABILIDADES_FRENTE2_20261202.md). Ler esse documento completo para efeitos, categorias, evolução, custos e recargas. A cópia é um snapshot; consultar origem/status para atualizações posteriores. Não altera arquivos de origem, código ou autorização de implementação.

### Regra de Vontade recebida

`recarga após Vontade = recarga base × 100 / (100 + max(0, Vontade efetiva − 10))`

Vale nas duas categorias. Vontade 10 mantém a base, abaixo de 10 não há penalidade adicional; valores maiores continuam reduzindo com retorno decrescente e sem o teto de recarga antes sugerido. Para base 12s: Vontade 10 → 12s; 60 → 8s; 100 → aproximadamente 6,32s. Frações internas preservadas. Vontade também aumenta reserva/regeneração de Energia conforme a curva comum; seu teto de taxa de regeneração não é teto desta redução de recarga.

### Conteúdo da entrega

- Dez habilidades futuras ativas: Golpe Duplo/Triplo, Ataque Circular, Sopro de Fogo, Corrente Elétrica, Frasco Venenoso, Prisão de Gelo, Gancho de Guerra, Pele de Ferro, Isca Ilusória e Cura.
- Categoria Poder na origem: Duplo, Circular, Sopro, Frasco, Gelo e Corrente. Utilidade: Gancho, Pele, Isca e Cura. O nome do primeiro grupo corresponde a Potência aqui e deve ser padronizado distinguindo categoria do atributo. A divergência específica de Cura está aberta abaixo.
- Custos/recargas base, na mesma ordem da lista: 12/4s; 25/4s; 18/6s; 25/8s; 25/12s; 20/8s; 15/6s; 25/12s; 20/12s; 20/10s. Valores completos e efeitos normal/evoluído no documento da entrega.
- Poder 50 libera evolução automática; normal/evoluída têm mesmos custos e recargas. Duplo vira Triplo, Circular usa número de alvos atingidos, Sopro ganha alcance/dano, Gelo evoluído perde 1s por golpe, Pele subtrai dano físico depois da Armadura e Cura evoluída melhora regeneração natural por tempo. Esses são resumos; não implementar sem ler a definição integral.
- Orbes Sentinelas: preservadas em código/arte, mas aprovadas na origem para desativação no futuro conjunto, em revisão. O código atual ainda possui onze habilidades. Não apagar referências legadas ou rerrolar itens nesta tarefa documental.
- Rascunhos anteriores de evolução em ATRIBUTOS_E_TEMPO.md, inclusive Gelo/Circular/Cura/Orbes, são históricos e foram superados pela entrega posterior. Não misturar versões por conveniência.

### Divergências e decisões técnicas antes de implementar

1. **Categoria de Cura:** aqui o usuário colocou cura junto de dano em Potência; a Frente 2 registra aprovação de Cura em Utilidade. Isso muda o benefício do Acumulador: potência de cura versus recarga. As duas decisões estão preservadas para o usuário conciliar. Não escolher uma por conta própria nem dar ambos os bônus. A tabela da origem é registro da origem, não resolução do conflito.
2. **Composição da recarga:** origem propõe Vontade, fator do Acumulador e fator racial 0,90, com piso final de 0,5s. Fórmula de Vontade está aprovada; piso, ordem final e instante de fixar recarga continuam pendências técnicas. Não transformar redução de 100% em infinitas chamadas simultâneas.
3. **Amostragem:** evolução fixa na ativação está alinhada. Definir quando guardar Poder e demais modificadores, incluindo Fúria/títulos, efeitos persistentes e troca de equipamento, sem reset gratuito de recarga. Recomendações antigas do assistente não viram regras aprovadas automaticamente.
4. **Gelo/Gancho/poças:** contar evento de golpe sem contar cada componente elemental como golpe adicional; fechar estilhaçamento/reaplicação/morte, destino/obstáculo/interrupção do puxão e prioridade de potência de poças sobrepostas, mantendo ausência de soma e prazo individual por alvo.
5. **Cura evoluída:** conciliar fator de regeneração com Vampiro/Curandeiro/Monge/Fantasma; não converter recuperação de Vida em Energia no Fantasma, nem multiplicar regeneração pelo bônus de cura imediata sem regra. Planejar referências legadas de Orbes e acesso inicial a habilidade útil para Poder.
6. **Estado real:** nenhuma simulação de runs ou integração de código executada nesta consolidação. Antes de implementar, apresentar divergências/lacunas e seguir autorização própria. Os itens/monstros ainda precisam de seu planejamento e equilíbrio.

## Habilidades, itens e demais pendências

- Poder 50: evolução automática fixa por habilidade, valor total com itens, sem gastar pontos/ramificações nesta versão simples. Próximos usos retornam ao normal se cair abaixo; efeito já lançado mantém versão da ativação. Potência segue crescendo além de 50. Onze ideias de evolução em ATRIBUTOS_E_TEMPO.md são rascunhos; detalhes foram adiados até o equilíbrio após raças/classes.
- Planejar custo, cadência, potência por Poder e acesso inicial antes de implementar. Não fazer migração cega de Intelecto ou transformar todo bônus de potência em atributo Poder real.
- Incendiar e Corrosão são ideias anteriores: Corrosão foi descrita como −50% regeneração e −10% Força. Duração, custo, acúmulo e implementação não fechados.
- Monstros: definir perfis/elementos/habilidades, curva de dano/defesa/regen e diferenças dentro do pool após bases do herói. Modelo compartilhado de atributos não exige que todas as criaturas tenham a mesma resistência relativa.
- Equipamentos: revisar por último crescimento, raridade, extras, oferta de habilidades e loot contra progressão de explorador e jogador que desce cedo. Não corrigir uma curva impossível de monstros só inflando itens.
- Além do 50: reutilizar biblioteca sem reset de dificuldade; não há fórmula de equilíbrio infinito aprovada. Aplicativo é possibilidade posterior, sem plataforma escolhida.

## Estados e limitações

Aceito como planejamento: direção dos atributos, Armadura por Vigor de 1/5 sem duplicar tabela inicial, marco 50 Poder, teto 75%, última rodada numérica racial, textos raciais e fluxos fechados; balanceamento numérico revisado das dez classes, benefícios/custos e parâmetros de passivas acima. Os dez textos curtos de classe foram aceitos pelo usuário, com a precisão de resistências elementais no Elementalista. Restam alinhamento com categorias/recarga da Frente 2, detalhes de evoluções, pesos do pool e curvas de monstros/itens. Implementado é o que consta nos status/revisões e nos arquivos, não esta tabela futura. Nenhuma implementação foi autorizada pelo registro desta tabela. Frente 3 segue as etapas visuais aprovadas na origem.

Código e arte não foram sincronizados nesta operação documental. Sem commit/push, tarefa delegada, subagente, controle do PC ou mensagens automáticas. Antes de distribuir implementação, conferir dependências e solicitar escopo próprio, preservando as regras de aprovação e integração do projeto.


## Implementação funcional das origens — autorização de 02/12/2026

Usuário resolveu a divergência: **Cura é Potência**, inclusive para Acumulador. Esta decisão posterior substitui somente essa categoria no snapshot de habilidades da Frente 2, preservado como histórico. Escopo confirmado: implementar dez raças/dez classes, tabelas e passivas aceitas, Poder/Vigor/Vontade e slots, usando visuais existentes de Humano para as raças sem arte e Aventureiro para as classes sem arte. Estado **APLICADO E VALIDADO LOCALMENTE** na Principal/master; outras worktrees não foram editadas ou integradas. Frente 3 continua produzindo sprites em seu próprio escopo; Frente 2 trabalha o pool.

As regras ficam em `character-rules.js`; `characterAppearance()` em `gameplay-art.js` resolve apenas aparência. IDs novos: robot, anomaly, snowman; scholar, monk, accumulator. Dragão preserva ID draconic. Reforja e relógio contínuo preservados. Cura/Fantasma, Monge/recursos comprometidos e camada de neve usam recuperação e recebimento centralizados. Categorias atuais: Potência para dano/Cura; Utilidade para Gancho/Pele/Isca, sem dupla aplicação. Orbes continuam no código atual, tratadas como Potência, até a revisão própria das habilidades. Piso operacional de recarga adotado de 0,5s para evitar lançamentos simultâneos quando as repetições eliminarem a recarga; demais fatores multiplicados antes do piso. Evoluções de 50 Poder, novos custos/efeitos das dez habilidades e pool1–50 **não fazem parte desta implementação**.

Bateria de32suítes locais aprovada, incluindo100combinações,4.000poses e3.000pares com títulos; aparência/layout nativo bloqueados porque o navegador interno informou indisponibilidade nesta conversa. Não autoriza navegador externo ou controle do PC. Sem commit/push; não considerar teste local como balanceamento de runs comprovado. Consultar STATUS_FRENTE.md e revisão para fechamento e evidências.
