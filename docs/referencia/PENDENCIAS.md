## Bases dos inimigos · 17/12/2026

A Principal local usa as mesmas bases em todos os andares. Rato parte de 26 de Força e Slime azul de 5 de Vigor, 50 de Vida e 0 de resistência a veneno. [Resultados nas 100 combinações](../balanceamento/inimigos-20261217/README.md). O chefe opcional mantém Vida ×2 e tamanho ×1,5. A decisão do andar 1 está fechada para esta rodada.

- Testar manualmente os andares 2–5 com as bases únicas e observar a dificuldade dos encontros.
- Usar esses dados para revisar a curva já ativa e avaliar os chefes posteriores. O pool 1–50 existe. Acima de 50 vigora a seleção antiga.
- Depois dos inimigos, balancear itens e por último títulos. Ataques elementais, habilidades e ataques à distância dos inimigos continuam como possibilidades futuras.

## Equilíbrio racial · 17/12/2026

[Primeiro andar](../balanceamento/racas-20261217/README.md) simulado. Conferir em partida o Esqueleto com pouca Vida e habilidades disponíveis. Medir a vulnerabilidade do Fantasma quando inimigos causarem dano elemental. Equilíbrio dos andares seguintes segue em aberto.

## Atualização de 15/12/2026

Identificação, Ímpeto, Vitalidade e [Sobrecarga](05-habilidades.md#sobrecarga) concluídos na Principal local. Acompanhar o gasto de Energia vital pelo Fantasma nas [simulações](../balanceamento/sobrecarga-20261215/README.md). [Etapas das especializações](../planejamento/ESPECIALIZACOES.md). Cura evoluída e os oito golpes do Humano Aventureiro [integrados em 15/12](../integracoes/cura-humano-20261215/README.md). [Maestria](05-habilidades.md#maestria-de-poder) aplicada e [simulada](../balanceamento/maestria-20261215/README.md). [Indicador da partida](../interface/especializacoes-20261216/README.md) ativo na Principal local. Restam partidas com movimento e grupos e revisão de equilíbrio.

O redutor de regeneração em combate e a curva de Vigor estão ativos na Principal local. Acompanhar a [diferença de sobrevivência entre os intervalos de 1 e 10 segundos](../balanceamento/vitalidade-20261215/README.md). As referências de 13/12 e anteriores descrevem o estado daquela data.

## Atualização de 13/12/2026

[Entrega consolidada](../publicacoes/20261213/README.md) · [Próximo estudo de balanceamento](../planejamento/BALANCEAMENTO_20261213.md) · [Revisão de sprites](../arte/revisao-sprites/RETOMADA.md). O redutor de regeneração e o novo cálculo de Poder continuam em planejamento.

## Tipografia A dos três cabeçalhos — Principal local, 11/12/2026

[Contrato e evidências](../interface/tipografia-cabecalhos-a-20261211/README.md): opção A aplicada aos títulos de Catálogo, Ranking e Como jogar, com textoHTML traduzível nos sete idiomas e canvas decorativo. EB Garamond800 latino/cirílico e Noto Serif SC800; fundos do Catálogo sem a palavra pintada, originais preservados. Validado localmente; CSS nativo/aceite da aplicação pendentes pelo bloqueio do navegador interno. Somente Principal local, sem sync/commit/push.

## Cabeçalhos comuns e moldura do ranking — 11/12/2026

[Contrato e evidências](../interface/cabecalhos-ranking-20261211/README.md): ranking com moldura de pedra/bronze na família do Catálogo; ranking e instruções com Voltar à esquerda e título central ornamentado, sem placa grande. Tabela/ficha e conteúdo/sete idiomas mantidos, com recuos mínimos no ranking. Cabeçalho em CSS compartilhado; dados e regras preservados. Testes locais passaram; aplicação visual/CSS nativo pendentes. [Padrões atualizados](../arte/PADROES_INTERFACE.md). Somente Principal local, sem sync/commit/push.

## Instruções: nova placa e paginação do Catálogo — 11/12/2026

[Contrato e evidências](../instrucoes/placas-catalogo-20261211/README.md): cabeçalho agora tem placa nítida independente/textoHTML; cenário antigo preservado fora da região reconstruída. Navegação reutiliza classes/artes do Catálogo, com setas e1/2.17páginas/sete idiomas mantidos;119visitas/testes e composições passaram. Nova aplicação visual aguarda avaliação, sem alegarCSS nativo. [Registro de padrões](../arte/PADROES_INTERFACE.md) e skill agora indicam referências, versões, divergências e ausência de conferência. Apenas Principal local, sem sync/commit/push.

## Instruções: sete idiomas e revisão deUX — 11/12/2026

[Contrato vigente](../instrucoes/idiomas-layout-20261211/README.md): recuos internos, nota fora da borda, dica visual removida e paginação agrupada. Sete temas/17páginas traduzidos nos sete idiomas, com troca ao vivo e números das regras. Skill reforçada para área útil/hierarquia/idioma real.119visitas e medidas de composição passaram; funcionamento validado, revisão visualCSS nativa e linguística pendentes. Ativo somente nesta Principal, sem sync/commit/push. Supera a entrega anterior nos pontos alterados.

## Ranking com rolagem/fileiras — 11/12/2026

Implementado e testado localmente na Principal: lista contínua até5.000, sem paginação/ficha, duas fileiras fixas sem scroll e tooltips imediatos. [Contrato/evidências](../ranking/rolagem-20261211/README.md). Pendentes apenas nesta entrega: conferir visual nativo da rolagem/cabeçalho/legendas, revisão editorial dos idiomas e eventual sincronização/publicação quando solicitadas. Testes de modelo/DOM/Canvas passaram. Referências antigas abaixo a páginas/ficha completa/scroll interno foram superadas; remoção futura das amostras permanece pendente.

## Ranking preenchido para testes e escala revista — Principal local,10/12/2026

[Regra vigente e limites](../ranking/amostra-testes-20261210/README.md):15registros fictícios habilitados por padrão e misturados aos reais por autorização explícita; lote/marcador estáveis, sem duplicação ou títulos. IndexedDBv2 preserva runs e acrescenta metadata; limpeza seletiva preparada, ainda não ativada nos perfis do jogador. Retratos rosto/busto, tabela e ícones maiores, nomes sem reticências, plural corrigido e7idiomas. Testes locais passaram; Canvas100retratos/PT/DE inspecionado. Navegador interno indisponível nesta alteração, portanto visual/upgrade nativos atuais aguardam conferência. Sem sync/publicação. **Retirar/desativar o lote antes da versão definitiva**, conforme procedimento vinculado.

## Ranking tabela e IndexedDB5.000 — Principal local,10/12/2026

[Contrato vigente](../ranking/README.md) · [Entrega e testes](../ranking/indexeddb-5000-20261210/README.md). Tabela única, cabeçalhos Pontos/Andar/Data com duas ordens, cinco linhas/página e resumo inferior completo11stats, ícones reais e ficha completa. IndexedDB até5.000snapshots; protege recordes e completa com recentes. Migração do protótipo dispensada explicitamente. Sete idiomas; textos separados da arte. Node/DOM/100combinações e IndexedDB nativo5.003inserções/reabertura/concorrência passaram; navegador interno voltou a funcionar. Ativo só nesta Principal, sem sync/publicação. Os registros anteriores de abas,50/50/30, chave localStorage do ranking e navegador indisponível são históricos superados para esta superfície. A retomada acrescentou serial privado para desempates e corrigiu importação interna atômica; testes locais finais passaram, repetição nativa desses dois ajustes ficou bloqueada pela indisponibilidade posterior do navegador. Detalhes na entrega vinculada.

## Histórico — placas e ranking anterior ao painel tabela,10/12/2026

[Contrato vigente e evidências](../arte/ranking-placas-20261210/README.md): basalto com textura integral nítida, cantos chanfrados e seleção dourada; título Ranking dentro do painel esquerdo e só Voltar abaixo. Exportar/Importar removidos da interface, registros/modelo preservados. Sete idiomas ativos, texto HTML separado das imagens. [Padrão de arte aprovado](../arte/PADRAO_BOTOES_20261210.md) aplicado somente ao ranking; outras telas aguardam etapa própria. Validado localmente, sem sync/publicação; navegador interno indisponível para conferência visual nativa.

## Margens e tamanho comum das telas — Principal local, 10/12/2026

[Correção vigente e validação](../ranking/margens-telas-20261210/README.md): ranking com recuo da lista, valores próximos dos rótulos, abas dentro da moldura e rolagem discreta. Catálogo/Instruções deixaram de ampliar main para 1600 px; usam o limite de 1160 px do menu. Borda externa comum aplicada também ao ranking, mantendo as proporções de cada arte. Apenas CSS alterado, sem textos/regras/dados. Testes locais passaram; CSS/scrollbar nativos pendentes por indisponibilidade do navegador interno. Sem sync ou publicação.

## Ranking com ícones e teste externo de idiomas — Principal local, 10/12/2026

[Contrato vigente e evidências](../ranking/icones-idioma-externo-20261210/README.md): equipamentos à esquerda, habilidades à direita, com ícones atuais e status salvos. Faixa temporária **Idioma · teste** abaixo/fora da tela usa a mesma escolha da engrenagem e traduz menu/ranking abertos sem reiniciar partida, preservando aba, seleção e rolagem. Sete idiomas; demais telas ainda em português. Aplicado/testado localmente, sem sync/publicação; conferência nativa pendente por navegador interno indisponível.

## Histórico — primeira organização traduzida do ranking,10/12/2026

[Contrato atual e evidências](../ranking/layout-idiomas-20261210/README.md): detalhe com pontuação ao lado do herói, atributos/resistências em grupos, equipamentos e habilidades em grade. Tela de ranking usa os sete idiomas escolhidos no menu, com texto HTML separado da arte. Nomes/efeitos são traduzidos só na exibição; históricos, cálculos e JSON preservados. Ativo/testado localmente, sem publicação/sync; visual nativo e revisão por falantes nativos pendentes. Plano RANKING_LAYOUT_IDIOMAS_20261210 executado nesta etapa. Outras telas (criação/jogo/catálogo/instruções/morte) ainda não traduzidas.

## Menu em sete idiomas — Principal local, 10/12/2026

[Contrato e validação](../menu/idiomas-20261210/README.md): pt-BR/en/es/ru/zh-CN/de/fr nos quatro botões e configurações; engrenagem inferior direita abre seletor, escolha salva localmente. Textos HTML separados, fontes locais e 196 medidas de encaixe. Além do ranking traduzido na etapa seguinte, outras telas permanecem em português. Ativo/testado localmente, sem publicação/sync e com conferência nativa pendente. [Ranking reorganizado](../planejamento/RANKING_LAYOUT_IDIOMAS_20261210.md) foi aplicado localmente na etapa seguinte; conferir o contrato vigente acima.

> **Publicado no GitHub em 07/12/2026:** código, sprites a 50%, ferramentas, testes e documentação no commit `e5382df1c27bd08d76e5c198ee1a7444358982ae` da `origin/master`, confirmado por consulta remota após push normal. Planos futuros continuam não implementados. Frentes 2/3 conferidas, sem nova entrega a importar e sem sincronização reversa. GitHub Pages e playtest nativo não verificados. Os registros anteriores de estado local descrevem etapas históricas.

> **P-PUBLICACAO-SYNC-20261206 — PUBLICADO / DUAS CÓPIAS ATUALIZADAS:** Código consolidado publicado em origin/master no commit 359183c605eb00c64f9827bc3f0d7157084880ee. Três lotes de artes inativas e commit final enviados por avanço normal, com cada retorno conferido no remoto. Todas as fontes, mestras, animações, prévias, fixtures, ferramentas, testes, documentação e planejamento preservados no Git comum; semLFS, redução/exclusão de imagens ou reescrita. Frente2 recebeu a versão publicada, preservou branch/STATUS/REVISAO próprios e passou quatro verificações nesta cópia. Quatro verificações finais passaram naPrincipal; as11da integração e nove do balanceamento permanecem evidências anteriores da mesma versão funcional. Sem playtest nativo ou benchmark real. [Recibo e retomada](../publicacoes/20261206/README.md).

> **P-INTEGRACAO-GOBLIN-MONITOR-20261206 — CONCLUÍDA LOCALMENTE:** Integrados e validados nesta Principal: nove classes Goblin não-Aventureiro e monitor opcional F8. Auditoria encontrou somente essas duas entregas; demais arquivos são documentação, ferramentas, testes e evidências correspondentes. Humano/Dragão, demais origens,25armas e balanceamento dos24inimigos preservados. Passaram 11 verificações:23.616desenhos com25armas,21.600poses de referência composta (91origens desta Principal+9da origem),63fontes/477células,1.406arquivos protegidos/326imports exatos/246scripts, monitor determinístico/on-off e seis regressões de HUD/inventário/Isca/Canvas/catálogo/curva. Canvas/DOM e pranchas; sem playtest nativo nem benchmark real. Origem intacta; integração unilateral, sem sincronização reversa, commit ou publicação. [Relatório](../integracoes/goblin-monitor-20261206/README.md).

> **P-BALANCEAMENTO-INIMIGOS-20261206 — aplicado e validado na Principal:** 24 perfis completos, cinco bases antigas preservadas e19 provisórios substituídos. Curva linear sobre a base12% Força/Poder,6% Vigor/Vontade,2% Armadura por andar adicional; recursos10×atributo e resistências próprias. Nove verificações,96trajetórias numéricas e integridade passaram; sem playtest nativo, integração/publicação. Pool1–50 e legado51+ preservados; continuidade/endgame pendentes. Regras/tabela/resultados: docs/inimigos/balanceamento-20261206/README.md. Notas anteriores sobre19perfis1 e Vigor nos pares são históricas.

> **P-SINCRONIZACAO-20261206 — CONCLUÍDA / CÓPIAS ALINHADAS:** Sincronização concluída em 06/12/2026: código, artes, testes e documentação compartilhada iguais nas duas cópias, mantendo branches e históricos próprios. Conjunto ativo: 100 combinações, incluindo Demônio/Vampiro/Anomalia da Principal e Robô/Boneco de Neve/Fantasma da Frente 2. Dez verificações foram executadas e passaram na própria Frente 2, incluindo 78.720 desenhos/25 armas, 100 retratos e 100 origens. Produção parcial Goblin, fontes/recibos/filas/fixtures mantidos. Human6/63 e Goblin9/63 fontes; Dragão planejado. Nenhuma classe personalizada incompleta ativada. Sem publicação, commit, geração de imagens, troca de branch ou conteúdo novo. Os STATUS/REVISAO conservam identidades próprias; esta fotografia supera avisos anteriores de integração apenas na Principal ou ausência de sincronização reversa. Relatório: docs/integracoes/sincronizacao-20261206/README.md.

> **P-DEMONIO-DEZ-20261205 — CONCLUÍDA / DEZ CLASSES ATIVAS NA PRINCIPAL:** A Devastador completo nas dez classes,personalidade própria,oito direções/45poses/8laterais,25armas. Passaram26.240desenhos/90origens preservadas,15regressões atuais e integridade. Pranchas/recibos/fontes/testes emdocs/arte/DEMONIO_DEZ_20261205.md epreviews/races/demon-dez-20261205. Sem playtest nativo,importação da Frente2 ou publicação. Histórico de testes obsoletos discriminado no relatório.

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

# Pendências e diferenças entre código e plano

> **04/12/2026:** as cinco novas/evoluções, Orbes fora da oferta, aliados e modo de testes estão aplicados e validados localmente na Principal. Ícones provisórios e ausência de playtest/navegador nativo permanecem limites; Cura evoluída continua pendente.

**CONSOLIDADO — 03/12/2026.** Pendências de decisão, execução, validação e integração são distintas. P01 foi corrigido na etapa funcional anterior; esta consolidação não alterou o jogo. [Índice](../../DOCUMENTACAO.md) · [Matriz de estados](ESTADO_DOS_SISTEMAS.md) · [Parecer](REVISAO_FINAL.md).

| ID | Tipo / sistema | Observado | Intenção ou falta de confirmação | Próximo passo / responsabilidade |
| --- | --- | --- | --- | --- |
| P01 | RESOLVIDO / baús — 03/12/2026 | openChest e updateChests agora usam actorAlive(player) | Fantasma vivo abre baús pela Energia; demais regras preservadas | fantasma-baus: dez classes, tempo/liberação única/coleta e quatro bloqueios; baus e coleta-automatica também aprovados. Sem publicação |
| P02 | RESOLVIDA na Principal local em 15/12 | 15 habilidades e 15 evoluções ativas | Cura preserva a categoria Potência | [Regra e testes](05-habilidades.md#cura-evoluída) |
| P03 | Decisão / amostragem e efeitos | Cinco novas capturam Poder/potência/máximo vital ao lançar e consultam Fúria/defesa no impacto/pulso; Gelo/Frasco/Gancho anteriores têm contratos próprios | amostragem do novo lote resolvida em04/12; Cura verifica a Maestria no lançamento | não uniformizar retroativamente habilidades antigas sem escopo aprovado |
| P04 | ATIVO / perfis e curva | 24 tipos, andares 1–50, crescimento 12/6/2. [Bases únicas por tipo](08-inimigos-e-chefes.md) | Balanceamento em partidas pendente;51+legado aceito temporariamente | Conteúdo novo após balanceamento e sons |
| P05 | Apresentação / recarga | Tooltip usa Math.floor da recarga efetiva; contador sobre o botão usa Math.ceil do tempo restante e fica vazio ao terminar. Com 0,5 s, mostram 0 s e 1, respectivamente | usuário pediu inteiros para baixo; o contador atual é uma exceção a essa preferência. Limite real continua 0,5 s | exceção documentada; eventual alteração do contador exige escopo próprio. Nenhuma mudança funcional neste ajuste |
| P06 | Validação / interface e arte | preenchimento por leitura e revisão com diagnósticos locais dirigidos; navegador nativo não usado | responsividade, hover/gestos, anatomia e fluidez não comprovados | revisão visual própria quando navegador interno disponível, sem alternativa externa |
| P07 | ATIVO /100aparências | Todas as100combinações completas naPrincipal; fontes publicadas06/12 | Resolução50%local07/12; avaliação visual nativa pendente | Não há nove trajesGoblin ou três corpos raciais faltando nesta cópia |
| P08 | CALIBRAÇÃO INICIAL APLICADA / verificações automáticas concluídas | 96 trajetórias numéricas comparativas e novos perfis/curva12/6/2 naPrincipal | trajetórias assumem avanço; duelos ofensivos não medem sobrevivência de runs;endgame além50 não fechado | confronto com partidas reais, grupos e chefes após as verificações automáticas |
| P09 | PESSOAL ATIVO LOCALMENTE10/12 | Perfil de títulos preservado; IndexedDBv2 independente | Tabela/5.000snapshots,15amostras temporárias,recordes/11stats/ficha/7idiomas | Testes locais passaram; nova escala/upgrade sem conferência nativa. Limpar lote antes da versão definitiva. Sync/publicação/online/favoritos/repetir pendentes. [Regras](../ranking/README.md) |
| P10 | RESOLVIDO DOCUMENTALMENTE / avisos históricos | avisos de precedência e matriz atual separam regra ativa do histórico; Cura=Potência e origens implementadas na Principal | snapshots antigos preservados como histórico | não reabrir decisão nem tratá-los como versão do código; reconferir após novas implementações |
| P11 | RESOLVIDA / rotas de dano e Gelo | Desde04/12, básico multicomponente conta uma vez; cada corte/pulso positivo, incluindo passivo do Alquimista, quebra normal ou retira1s da prisão densa | Normal expira/reaplica com estilhaçamento100%P; sem recursão ou recompensa duplicada | Implementado na Principal após confirmação; testes específicos e Frasco atualizados, histórico anterior preservado |
| P12 | Publicação e sincronização | [Corte de 18/12](../publicacoes/20261218/README.md) | Conferir versões locais, remoto e site separadamente | Usar o recibo vigente da Principal |
| P13 | ABERTA / títulos e famílias | titleDamage consulta família e fallback de tipo, mas catálogo usa chaves skeleton/rat/beetle/slime/armor; famílias reais são undead/slimes/monsters/ghosts/constructs/naturals | Bônus continua atingindo tipos legados, não todas as variantes descritas | Corrigir interpretação anterior; decidir grupos/texto/bônus antes de alterar regras |
| P14 | RESOLVIDA / catálogo de crescimento | index.html/catalog-enemy-growth descreve12%Força/Poder,6%Vigor/Vontade,2%Armadura | Alinhado com curva atual publicada06/12 | Não reabrir antigo texto+1como pendência |

## Novas pendências planejadas — 07/12/2026

- P15: tela prioritária e fila serial após30s/cache de sprites implementados na Principal local em10/12. Pendentes offline integral do site, teste nativo e publicação. [Entrega](../desempenho/carregamento-20261210/README.md).
- P16. Comparação, estado de habilidades, proteção e [organização](../inventario/organizacao-20261212/README.md) aplicados na Principal local em 12/12. Conferência visual nativa pendente.
- P17: cache do fundo do minimapa e da figura de inventário; agrupamento de scripts, ganhos a medir.
- P18: áudio após balanceamento e antes de conteúdo novo.

P15 e P16 têm entregas registradas acima. P17 e P18 são planos. [Detalhes e critérios](../planejamento/PROXIMOS_FLUXOS_20261207.md).

## Decisões já resolvidas que não devem ser reabertas por cópia antiga

Cura é Potência na Principal, incluindo Acumulador, por decisão posterior registrada no fim do planejamento central. Recarga tem piso operacional 0,5 s no código atual. Vida e sobrevida são distintas. Fantasma não recebe Vida por Cura; custo conserva 1 livre. Isso não decide automaticamente as evoluções futuras.

## Ordem vigente — decisão de 07/12/2026

Ranking pessoal e organização do inventário estão ativos. Ranking online e otimizações adicionais continuam planejados. Carregamento prioritário/fila30s estão ativos localmente em10/12; preparação offline integral permanece futura. Balanceamento vem antes de sons; sons antes de novos inimigos/conteúdo. Repetição após50 não é prioridade neste momento. [Fluxos canônicos](../planejamento/PROXIMOS_FLUXOS_20261207.md). A evolução da Cura foi integrada em 15/12.

## Limitações

As duas imprecisões documentais da revisão final foram corrigidas; P01 foi corrigido em etapa funcional posterior aprovada, com três suítes locais aprovadas. Houve revisão final de conteúdo e diagnósticos locais de lógica/DOM/Canvas, sem teste nativo. Status de outras frentes é leitura pontual: consultar novamente antes de depender deles. Resultado de equilíbrio continua aberto mesmo quando testes funcionais anteriores passaram.

## Lacunas documentais encerradas nesta consolidação

Criadas matriz funcional/arte e listas completas de 75 modelos/30 títulos/24 tipos. Regras/interações e casos de troca, morte, andar, acesso/recarga, perfil e origem foram explicitados nos capítulos. Anotações antigas de “sem implementação” passaram a estar enquadradas como histórico pelo aviso vigente. Isso resolve a navegação e a descrição, não as tarefas futuras listadas acima.


## Verificação de sprites no PC de casa — 04/12/2026

P-GOBLIN-GUARDIAO: o teste histórico integracao-frentes-20261204 falha em human/adventurer no hash de imagem, inclusive ao executar em memória suas fontes originais e index/gameplay-art do HEAD76fee44. Causa específica não confirmada; não se atribui a falha ao Guardião nem se altera a fixture antiga para escondê-la. O teste novo compara99origens/7.128poses com a captura anterior à tarefa feita neste host e passou. Testes de origens/criação/HUD/Isca também passaram. Reprodução nativa e investigação da divergência histórica de renderização permanecem separadas.


## Relato intermitente após Prisão de Gelo — 04/12/2026

P-RENDER-RECUPERACAO: usuário relatou rastros/terreno ausente depois de gelo, com comandos ainda funcionando, sem conseguir reproduzir depois. Teste local da habilidade manteve save/restore equilibrado, alpha1 e source-over. Gatilho nativo inicial ainda não confirmado. Aplicada, após aprovação, limpeza explícita por quadro e recuperação de terreno/retrato em contextrestored; regressão específica reproduziu rastros antes da correção e validou depois com falha de repintura/restauração simuladas. Isso não comprova qual evento originou a foto. Acompanhar eventual recorrência; não confundir este relato funcional com a divergência histórica de hash de imagens do Humano/Aventureiro.

Validação da correção: render-recuperacao/HUD/segundo plano/Goblin-Guardião passaram. O roteiro prisao-gelo-evolucao falha no hash visual Ice renderer at100, reproduzido também com fontes originais76fee44; não está declarado aprovado. Referência antiga e teste preservados. Asserções funcionais executadas antes dessa comparação e o novo teste de recuperação não indicaram vazamento de estado pelo gelo. O gatilho nativo intermitente continua em observação.

## Carregamento — atualização de 10/12/2026

P15 concluída parcialmente na Principal local: tela do herói escolhido e fila após30s/cache de sprites implementados. [Entrega e limites](../desempenho/carregamento-20261210/README.md). Offline integral do site, validação nativa e publicação ainda pendentes; parâmetros vigentes são serial/intervalo1,5s/abortar secundário ao trocar/tempo real. O ranking e o inventário avançaram depois desta etapa. Ver P09 e P16.

## Ranking pessoal — atualização de10/12/2026

P09/parte pessoal vigente na Principal: tabela única ordenável,5.000snapshots em IndexedDB, builds/ficha/recordes por combinação e7idiomas. [Entrega e limites](../ranking/README.md). Validado também no navegador interno, sem sync/publicação; online/servidor/favoritos/repetir seguem futuros. O inventário recebeu as melhorias de P16 em 12/12. Sem migração do protótipo por decisão explícita.
