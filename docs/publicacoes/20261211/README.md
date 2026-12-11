# Publicação consolidada — 11/12/2026

**PUBLICADO NO GITHUB em11/12/2026.** Código, artes, documentação, skill e históricos enviados por avanço normal na master, commit [`4e0c1c4`](https://github.com/Robson-C/dungeon-crawler/commit/4e0c1c4d216e4d0134b4b10e8ed85a8529390f35). Push concluído e `git ls-remote origin refs/heads/master` confirmou exatamente esseSHA. [Confirmação](remote-confirmation.json). O commit posterior registra apenas recibo/continuidade; não altera a versão funcional testada. GitHub Pages não foi conferido.

## Conteúdo desta versão

- Carregamento: seleção usa estáticos; ao iniciar carrega as duas folhas do herói escolhido e o cenário necessário, com tela e tratamento de falha/repetição. Fila serial das outras combinações começa após30s, prioridade à próxima escolha, cache de bytes quando suportado. [Contrato](../../desempenho/carregamento-20261210/README.md). Offline integral do site não foi implementado.
- Ranking pessoal: IndexedDB, até5.000registros; tabela com rolagem/ordenação/seleção,11atributos, equipamentos/habilidades emfileiras fixas e tooltips imediatos. Quinze registros falsos de desenvolvimento permanecem deliberadamente ativos por autorização para testes; limpar o lote antes da versão definitiva. [Regras](../../ranking/README.md).
- Menu, Ranking, Como jogar e Catálogo completos nos sete idiomas (pt-BR/en/es/ru/zh-CN/de/fr), textos separados das imagens. Instruções com17páginas. Catálogo75itens/24inimigos/15habilidades; filtros mantêm nomes íntegros emuma linha. [Catálogo](../../catalogo/idiomas-20261211/README.md), [filtros corrigidos](../../catalogo/filtros-linha-20261211/README.md), [padrões vigentes](../../arte/PADROES_INTERFACE.md).
- Referência aprovada dos títulos entalhados com texto traduzível; espaçamento/molduras de Ranking/Como jogar e botões do menu conforme iterações documentadas. Ranking/Como jogar foram aceitos pelo usuário com ressalva de não ter feito revisão profunda; filtros corrigidos receberam “perfeito”. Conferências automáticas não equivalem a aceite de todas as combinações de texto em navegador.
- Documentação, regras de alteração, planejamento, testes, fontes/mestras/derivados e skill portátil em `.agents/skills/chaos-crawl-desenvolvimento/SKILL.md`. Próxima etapa indicada pelo usuário: tradução/revisão da criação de personagem. **Não implementada nesta publicação.**

## Frentes 2 e 3

As worktrees reais deste PC (dc50 e329d, ambas6ecff3d com alterações locais) foram consultadas emmodo somente leitura. Seus status coincidem com os snapshots de04/12 já integrados na master. Não há nova entrega funcional nesses cortes. [Auditoria integral dos deltas](frentes-audit.json) compara a base comum, Principal e objetos do histórico da master; “review-required” é uma classificação inicial de hash, não um conflito funcional confirmado.

Para cada variante ainda exclusiva, foi preservada cópia exata: arquivos ausentes/inativos nos caminhos originais, variantes de caminhos já existentes em `docs/frentes/20261211-historico/frente2` ou `frente3`. São332arquivos/90.481.293bytes: prévias, ferramentas, testes/documentação antigos e variantes históricas. **Não carregados por index.html nem substituindo os arquivos ativos.** Não representam funcionalidades novas nem decisão de reativar versões antigas. [Mapa exato](imports.json). Os estados ativos são os da Principal/documentação vigente. Originais, branches e índices das duas frentes preservados; não houve sincronização reversa. [Hashes de preservação](preservation.json).

## Validação desta candidata

[Resultados atuais](tests.json):16verificações aprovadas, cada uma com log nesta pasta. Menu emseteidiomas; carregamento/prioridade/cache/falha; modelo e IndexedDB5.003inserções/retenção5.000/reabertura/concorrência/rollback; amostras e entrada real; ranking idiomático/rolagem5.000/tooltips/integração; seletor externo; apresentação compartilhada do tooltip;119páginas traduzidas das instruções;77filtros/231medidas/3larguras e798fichas doCatálogo;2.436blocos/210controles e regressão75/15/24.

O IndexedDB desta repetição usa fake-indexeddb instalado anteriormente como dependência exclusiva de teste, sem nova instalação ou uso no runtime do jogo. A ferramenta do host fornece Canvas/Sharp. [Saídas novas](generated/) foram redirecionadas para esta publicação; evidências históricas não foram regravadas. FontFaceSet indisponível no harness usa o fallback já documentado. Scripts de gameplay não relacionados, todas as100animações e balanceamento não foram retestados indiscriminadamente; artes anteriores e regras não sofreram nova alteração nesta publicação.

Sintaxe de fontes ativas/raiz e ferramentas pertinentes aprovada; [lista](syntax.json). Todos os arquivos do pacote jogável existem, fontes/arte/regras incluídas no fecho,936arquivos/171.481.050bytes. Prévia/arquivo histórico não entra nesse pacote; tamanho do repositório com fontes/evidências é maior. Candidata sem arquivo individual acima do limite de100MiB e sem padrão de credencial encontrado no exame textual dirigido. [Inventário antes do commit](candidate-files.json).

O navegador interno retornou indisponível nas etapas visuais anteriores. Não se usou navegador externo, agente externo ou controle doPC. CSS nativo, aparência emcada idioma, fluidez, ganho real emrede e equilíbrio de runs não foram certificados. Limitações conhecidas acompanham os contratos; publicação não transforma testeCanvas/DOM emplaytest.

## Retomada, proteção e reversão

Em casa usar Fetch/Pull na master do repositório, preservando trabalho local; [guia](../../../CONTINUAR_EM_OUTRO_PC.md). Abrir index.html do clone atualizado. BancoIndexedDB/localStorage/cache existentes destePC não viajam porGit. Amostras são criadas pelo código no banco doPC onde o jogo for aberto, uma vez por lote.

Backup seletivo dos registros anteriores noGitprivado `codex-backups/publicacao-20261211`; origens preservadas porhash. Metadados privados não acompanham oGit. Nenhuma limpeza de objetos/arquivos, reescrita/forcepush, troca debranch, exclusão deworktree ou intervenção emoutra cópia foi feita. Se precisar reverter após publicação, usar novo commit seletivo após conferir dependências, preservando histórico.
