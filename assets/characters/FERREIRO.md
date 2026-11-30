# Ferreiro — etapa 1 nas sete raças

Arte criada pelo `image_gen.imagegen` integrado em 30/11/2026. Os sete prompts completos, referências e nomes das saídas originais estão em [blacksmith-prompts.json](blacksmith-prompts.json). As fontes RGBA ficam em `sources/*-blacksmith.png`; os arquivos usados no jogo são `human-blacksmith.webp`, `goblin-blacksmith.webp`, `skeleton-blacksmith.webp`, `draconic-blacksmith.webp`, `demon-blacksmith.webp`, `vampire-blacksmith.webp` e `ghost-blacksmith.webp`. Nenhuma arte anterior foi substituída.

Identidade visual: avental de couro escuro com rebites, camisa cinza com mangas arregaçadas, ombreira de aço e ferramentas presas ao cinto. Cabeça, pele e mãos mantêm os traços de cada raça. As mãos estão livres para a arma equipada, composta separadamente pelo renderer. Não há martelo fixo na mão, mudança de alcance ou nova articulação de membros. Resolução do jogo e escala dos personagens preservadas.

Cada atlas lossless tem 1440×720, nove colunas por cinco vistas, células 160×144. Vistas: lateral direita, frente, costas, diagonal frontal direita e diagonal traseira direita; o espelhamento fornece as outras direções. Colunas: repouso, quatro fases de corrida, preparação/contato/continuação do golpe e recuperação. A tabela `blacksmithGrips` registra as posições da mão nesta classe.

Reprodução a partir das fontes:

```powershell
node tools/prepare-blacksmith-atlases.cjs
```

O wrapper usa o preparador compartilhado anterior, sem modificar seu algoritmo ou os wrappers das outras classes. A separação por célula conserva a figura principal, remove ilhas isoladas de alpha e mantém a escala e a linha de chão derivada do repouso em cada vista.

Nesta etapa, o Ferreiro é selecionável, sorteável e jogável nas sete raças, sem modificadores de atributos ou habilidade fixa adicional da classe. Preserva Sopro de Fogo do Dracônico, Pele de Ferro do Demônio, Isca Ilusória do Fantasma e regeneração racial do Vampiro. As habilidades dos equipamentos funcionam normalmente. São sete raças e sete classes, 49 combinações.

A descrição informa: “Especialista em reforjar equipamentos. Reforja em breve.” O sistema de dados por extra, sacrifício e ressorteio não foi implementado nesta etapa. Suas regras conhecidas estão no plano do projeto; a segunda etapa requer escopo próprio aprovado. O código de itens, inventário, habilidades, custos, raridade e drops permanece preservado nesta etapa visual/jogável.

Validação específica: `validation/ferreiro.cjs` cobre sete raças, 448 poses em oito direções, 105 trocas de armas, 280 verificações de mão, sete casos reais simulados de movimento por clique/ataque básico, atributos, retratos, habilidades raciais, mochila vazia e reinício. Pranchas, animação e resultados em `codex-evidence/ferreiro-sete-racas-20261130` no Git privado da Principal. Canvas real e DOM/eventos simulados não substituem conferência nativa do navegador, ainda pendente pelo bloqueio de arquivo local já registrado.

Backup seletivo e hashes anteriores: `codex-backups/ferreiro-sete-racas-20261130` no mesmo Git privado. Reverter somente os arquivos/trechos desta etapa e retirar os arquivos novos listados no manifesto final, preservando as três raças, Berserker e Curandeiro anteriores ainda não commitados. Não restaurar a worktree inteira pelo HEAD. Sem commit/push, integração/exportação ou alteração de outras frentes nesta etapa.


Fechamento: dezenove suítes locais aprovadas, sintaxe de 99 scripts, 49 combinações nas verificações de origem e sete atlases reconstruídos com hashes iguais. Os 483 assets anteriores e o código dos sistemas de itens/inventário/habilidades foram preservados. Resultados e limitações completos na revisão operacional.
