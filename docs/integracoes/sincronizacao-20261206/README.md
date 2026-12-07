# Sincronização Principal e Frente 2 — 06/12/2026

P-SINCRONIZACAO-20261206. Usuário confirmou copiar código, artes, testes e documentação atuais da Principal para a Frente 2, preservando produção/filas Goblin e históricos próprios, e validar na cópia atualizada. **CONCLUÍDA E VALIDADA NAS DUAS CÓPIAS.** Sem publicação, commit, troca de branches ou conteúdo novo.

## Escopo e preservação

A integração anterior trouxe Robô/Boneco de Neve/Fantasma para a Principal. Esta operação devolve o conjunto consolidado, incluindo Demônio/Vampiro/Anomalia, para a Frente 2. Fontes de imagem, recibos, prompts, preparadores, testes e planos Human/Goblin/Dragon acompanham o código. STATUS_FRENTE.md e REVISAO_OPERACIONAL.md mantêm os históricos e a identidade de cada conversa; recebem apenas registro desta sincronização.

A Frente 2 confirmou janela sem edição, imagem ou testes. Comparação contra o recibo da importação anterior identifica alterações recentes; diferenças documentais próprias são mantidas. Código concorrente incompatível exige decisão do usuário. Não excluir arquivos exclusivos nem copiar metadados Git de uma worktree por cima da outra. Preservar branches distintas.

## Estado de conteúdo

As 100 combinações de dez raças/dez classes têm sprites ativos; a personalização adicional de nove classes de Humano, Goblin e Dragão continua INCOMPLETA, com Aventureiros intactos. Humano tem 6/63 fontes de animação e nove mestras; Goblin tem 9/63 e nove identidades; Dragão tem plano de nove classes. Mestras/fontes parciais não são pacotes completos nem são ativadas por esta sincronização. Principal continua responsável por Human/Draconic; Frente 2 por Goblin.

Estrutura básica jogável não equivale a acabamento/conteúdo equilibrado: cinco ícones de habilidades são provisórios, Cura evoluída permanece planejada, 19 perfis inimigos provisórios e curva após50/elementos/habilidades inimigas exigem revisão própria. Nenhuma dessas pendências é implementada por esta tarefa.

## Verificações previstas

Comparar SHA256 compartilhados, proteger produção Goblin, conferir scripts/recursos e executar na Frente 2: integração dos sprites (100 referências,30classes/25armas),100retratos,100origens,transparênciaGhost,recuperaçãoCanvas,Isca,inventário contínuo,catálogo,instruções,criação. Cada teste contará somente na cópia em que rodou. A Principal já tinha validação do conjunto anterior (19regressões/78.720desenhos), não atribuída automaticamente à Frente2.

Canvas/DOM e conferências por arquivo não equivalem a navegador/playtest nativo; navegador interno indisponível. Nenhum navegador externo, controle do PC, subagente ou API de imagem utilizado.

## Metadados e continuidade

Ao concluir, registrar a base sincronizada efetiva, incluindo arquivos locais, em codex-integration-base.json de cada Git privado, com hashes por cópia e caminhos reais. HEAD76fee44 sozinho não representa essa base. Não regravar fixtures históricas; as capturas Goblin anteriores às novas artes da Principal permanecem como história, e diferenças dessas raças são migrações intencionais acompanhadas pelo teste integrado atual. Futura validação Goblin deve conciliar essas referências sem esconder diferenças/recapturar para aprovar.

Evidências e reversão seletiva em .git/codex-evidence/sincronizacao-20261206, sem backup integral ou stash. Relatório de cópia, testes realmente executados e fechamento serão adicionados nesta pasta.

## Fechamento

Sincronização concluída em 06/12/2026: código, artes, testes e documentação compartilhada iguais nas duas cópias, mantendo branches e históricos próprios. Conjunto ativo: 100 combinações, incluindo Demônio/Vampiro/Anomalia da Principal e Robô/Boneco de Neve/Fantasma da Frente 2. Dez verificações foram executadas e passaram na própria Frente 2, incluindo 78.720 desenhos/25 armas, 100 retratos e 100 origens. Produção parcial Goblin, fontes/recibos/filas/fixtures mantidos. Human6/63 e Goblin9/63 fontes; Dragão planejado. Nenhuma classe personalizada incompleta ativada. Sem publicação, commit, geração de imagens, troca de branch ou conteúdo novo.

Foram copiados 1860 arquivos e 5304 já estavam iguais na cópia inicial. Nenhuma exclusão. Não houve alteração nova de código na Frente2 após a última importação; nenhuma divergência de intenção exigiu decisão. Seus dois históricos foram preservados e recebem apenas este fechamento.

[Dez verificações reais na Frente2](validacao-frente2.json) e [209 scripts sem duplicação/imports ausentes](sintaxe-frente2.json). O teste integrado confirmou 21.600 poses de referência nas100origens e78.720desenhos nas30classes importadas,25armas/oito direções/oito laterais. Origens-dez percorreu100combinações/4.000poses, HUD100retratos, transparênciaGhost40amostras, criação/inventário/Isca/recuperaçãoCanvas/catálogo/instruções passaram. A suíte de integração original foi executada novamente na Frente2, não apenas copiada como evidência.

Base efetiva sincronizada atualizada nos dois Git privados; somente históricos próprios diferem. A produçãoGoblin continua da Frente2; Human/Draconic da Principal. Não recapturar fixtures históricas para ocultar a migração intencional das outrasraças; usar as referências integradas atuais ao conciliar testes posteriores. A própria sincronização não inicia nova tarefa.

Sem playtest nativo; Canvas/DOM e hashes não comprovam responsividade/gestos no navegador. Sem publicação/commit/push ou geração. A cópia prévia antiga não foi duplicada nem criada em stash; reversão seletiva requer conferir os recibos/hashes e dependências posteriores.
