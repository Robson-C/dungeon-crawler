# Integração da Frente 2 — 06/12/2026

P-INTEGRACAO-FRENTE2-20261206. Usuário autorizou integrar tudo da Frente 2 nesta Principal. Estado: **CONCLUÍDA E VALIDADA NESTA PRINCIPAL**. Sem commit, push, publicação ou sincronização reversa. Origem preservada.

## O que entrou

- Robô A Autômato, Boneco de Neve A Clássico e Fantasma B Marcado pela luta: dez classes cada, 45 poses + oito fases laterais, armas separadas.
- Trinta perfis e trinta factories, sessenta imports; fallback de Anomalia da Principal conciliado com disponibilidade de Robô/Snowman. Transparência Ghost no renderer e no consumidor CSS da seleção, sem atenuar o atlas duas vezes.
- Fontes, recibos, prompts, identidades, testes, preparadores, pranchas e documentação das entregas da Frente 2. Material de produção do Goblin personalizado preservado como **incompleto e inativo**: nove identidades, 9/63 fontes, 54 faltantes. A Frente 2 continua responsável.
- Teste de carga tardia do HUD da origem mantido e combinado com exigência de 100 retratos após a união das dez raças.

## Conciliação

Comparação por SHA256 contra a base efetivamente sincronizada em 05/12, indicada por .git/codex-integration-base.json (HEAD 76fee44 mais arquivos locais). Detectadas 1.907 diferenças exclusivas da origem, 1.817 exclusivas da Principal e oito arquivos alterados nas duas. Não houve intenção incompatível: acréscimos de raças são independentes; registros/imports foram unidos por trecho. Documentação e históricos próprios foram preservados, com snapshots da origem nesta pasta. Não substituímos gameplay-art.js/index.html inteiros pelos arquivos defasados da origem.

Preservados todos os arquivos exclusivos da Principal, incluindo Demônio/Vampiro/Anomalia, preparação Human/Dragon, combate, habilidades, itens, catálogo, inventário, regras e armas. A integração não autoriza trocar a base comum bidirecional: a Frente 2 permanece com código anterior das raças da Principal até futura sincronização explícita.

## Validação

Referências das 100 origens capturadas separadamente em cada cópia ANTES de mudar runtime, com corpo sem arma, espada atual e espada histórica isolada. Fixture da união: validation/fixtures/integracao-sprites-20261206.json; 70 origens da Principal, 30 da Frente 2. Passaram o teste completo (78.720 desenhos nas 30 classes importadas com 25 armas) e todas as 19 regressões abaixo. Nenhuma fixture histórica foi regravada para esconder divergências.

Canvas/DOM local não comprova layout/eventos em navegador nativo. Navegador interno indisponível nesta conversa; nenhum navegador externo/controle de PC foi usado.

## Proveniência e retomada

[Arquivos importados](arquivos-importados.json), snapshots ORIGEM_STATUS_FRENTE.md, ORIGEM_REVISAO_OPERACIONAL.md e ORIGEM_DOCUMENTACAO.md. Entregas completas: [Robô](../../arte/ROBO_DEZ_20261205.md), [Neve](../../arte/NEVE_DEZ_20261205.md), [Fantasma](../../arte/FANTASMA_DEZ_20261205.md). Personalidade pendente: [Principal](../../arte/PERSONALIDADE_RACAS_20261206.md), [Goblin](../../arte/GOBLIN_PERSONALIDADE_20261206.md). Filas e fontes parciais não são sprites completos aplicados.

Reversão: somente trechos/perfis/imports/CSS desta integração, mantendo alterações anteriores e trabalhos posteriores; diferenças/hash e referências anteriores em .git/codex-evidence/integracao-frente2-20261206. Nenhum backup integral, stash, reset ou alteração na origem.

## Fechamento e resultados realmente executados

Integração local concluída e validada nesta Principal: Robô A, Boneco de Neve A e Fantasma B, dez classes cada. Passaram 78.720 desenhos com 25 armas nas 30 classes importadas, 21.600 poses de referência (70 origens preservadas da Principal + 30 da Frente 2), 19 regressões, 100 retratos únicos, transparência Ghost, integridade de fontes/arquivos e sintaxe dos 209 scripts carregados. Sete arquivos de regras e nove arquivos dos três Aventureiros Human/Goblin/Dragão preservados por SHA256. Origem preservada. Nenhum conflito de intenção encontrado. Sem playtest nativo, commit, push, publicação ou sincronização reversa.

- [Sprites/armas/consumidores](sprites-validacao.json): 30 classes, 78.720 desenhos, oito direções, oito fases laterais e 21.600 comparações de referência.
- [19 regressões](regressoes.json): ghost-opacidade, hud-retrato-camadas, render-recuperacao, isca-controlavel, origens-dez, criacao-atributos, inventario-acoes-continuas, segundo-plano, controles-mouse, pausa-nivel, habilidades, recarga-habilidades, regras-combate, bonus-equipamentos, titulos-integracao, instrucoes-tela, catalogo-menu, robot-fontes, ghost-fontes. Logs individuais em logs/.
- [Integridade](integridade.json): 1.907 cópias exatas antes dos testes, 1.814 arquivos exclusivos da Principal preservados, três documentos próprios atualizados intencionalmente; sete arquivos de regras e nove dos Aventureiros protegidos por hash; 209 imports sem duplicatas, arquivos presentes e sintaxe válida. Estado da origem conferido em 1.942 caminhos divergentes; nenhuma escrita na origem pela Principal.
- Conferida visualmente a prancha dos 100 retratos produzida nesta Principal. As fontes/atlas importados mantêm os mesmos hashes da entrega já revista na origem; novas validações de fontes de Robô/Fantasma passaram aqui.
- [Recibo incremental](recibo.json): fotografia da origem com 5.340 arquivos para futuras importações; não substitui nem finge sincronização bidirecional.

Tentativa de mesclagem interrompida por CRLF no marcador do teste HUD foi corrigida retomando somente o trecho faltante. Nenhuma alteração de gameplay ou flexibilização de critérios para aprovar; nenhuma falha nas 19 regressões finais. Fixtures históricas preservadas; fixture específica da união foi capturada antes de aplicar runtime.

Human/Goblin/Dragão personalizados continuam pendentes por cota/produção: nove mestras Human e seis fontes; nove mestras Goblin e nove fontes na origem; Dragão planejado. Não são classes novas completas. Integração de Robô/Snowman/Ghost resolveu a dependência de autorização do Human, preservando a tarefa de personalidade e os três Aventureiros.

Aviso de fonte preservado: Fantasma/Berserker, vista northeast, pose 7 tem margem superior de 7 px, sem corte. O teste de fontes registrou esse aviso; Robô não teve avisos. Nenhum critério foi relaxado para ocultar a margem curta.
