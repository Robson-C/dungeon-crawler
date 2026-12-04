# Chaos Crawl — continuar em outro computador

## Recuperar a versão

O repositório é `https://github.com/Robson-C/dungeon-crawler`, branch **master**. No GitHub Desktop, selecionar esse repositório e essa branch, usar **Fetch origin** e **Pull origin** quando oferecido. Se houver alterações locais, preservá-las e conferir as diferenças antes de atualizar; não descartar nem forçar a atualização.

O jogo é estático: abrir `index.html` da pasta atualizada. Não precisa instalar Node para jogar. A pasta `Hack Slash` que contém outro Git sem commits não é o repositório do jogo.

## Entregar o contexto ao Codex

Abrir a pasta do clone atualizado como projeto e pedir:

> Leia AGENTS.md, CONTINUAR_EM_OUTRO_PC.md, DOCUMENTACAO.md, STATUS_FRENTE.md e a última entrada de REVISAO_OPERACIONAL.md. Confira Git e arquivos reais. Consulte as regras e o planejamento antes de propor a próxima etapa. Não implemente planos nem recrie worktrees automaticamente.

Ordem de consulta:

1. [Regras de trabalho](AGENTS.md) e [protocolo de alteração da documentação](docs/referencia/COORDENACAO_DE_TRABALHOS.md).
2. [Índice dos sistemas](DOCUMENTACAO.md), [estado das entregas](docs/referencia/ESTADO_DOS_SISTEMAS.md) e [status da Principal](STATUS_FRENTE.md).
3. Capítulo do sistema envolvido, [interações](docs/referencia/MAPA_INTERACOES.md), [planejamento](PLANEJAMENTO_COMPARTILHADO.md) e [pendências](docs/referencia/PENDENCIAS.md).
4. Código real e testes pertinentes. Planejamento, texto de catálogo e histórico não provam que uma regra está ativa.

## Caminhos e frentes

Os caminhos `C:/Users/robson.colaco/.codex/worktrees/...` dos registros identificam o computador de origem. Em casa, a referência central é **este clone atualizado da master**, não uma pasta que precise ter o mesmo nome absoluto. Resolver links internos a partir da raiz do clone.

Usar `git worktree list` para descobrir worktrees que realmente existam no computador atual. As Frentes 2 e 3 não são criadas nem atualizadas pelo pull da master. Se estiverem ausentes, registrar a indisponibilidade; consultar os snapshots em [docs/frentes](docs/frentes/README.md) como histórico, sem tratá-los como reservas vivas e sem bloquear a consulta ao jogo integrado. Não recriar frentes, editar cópias alheias ou disparar conversas automaticamente.

A master reúne o código integrado. Não substituir seus arquivos por cópias antigas das frentes: elas podem ainda ter sete raças/classes e onze habilidades, enquanto a Principal tem dez de cada e quinze habilidades.

## Testes e evidências

Consultar [validation/README.md](validation/README.md). Testes usam Node, `@napi-rs/canvas` e `sharp`; o ambiente original os fornece pelo runtime do Codex. Em outra máquina verificar a disponibilidade antes de executar. Não afirmar que o pull instala esse runtime ou que todos os testes históricos continuam sendo critérios da versão atual.

Fixtures, fontes, testes e documentação do jogo acompanham o repositório. Backups e logs privados em `.git/codex-backups` e `.git/codex-evidence` **não viajam no Git**; os resultados relevantes ficam na revisão operacional e no relatório versionado da entrega. Não usar ausência desses logs como prova de que a implementação não existe. Conferências Canvas/DOM não equivalem a teste visual nativo ou balanceamento de uma partida.

## Situação para a retomada

Dez raças, dez classes, quinze habilidades ativas, 75 modelos de itens/25 armas e pool de 24 tipos de inimigos até o andar 50. Há 14 evoluções aos 50 de Poder; a evolução de Cura permanece planejada. As cinco novas habilidades usam ícones provisórios. Goblin/Aventureiro está animado; os outros nove trajes Goblin são conceitos aprovados, ainda sem animações. Consulte a matriz e o status para o corte efetivamente publicado e as pendências.

Publicar no GitHub não comprova implantação em site hospedado. O histórico anterior de “não publicado” descreve cada entrega naquela data; o recibo de publicação mais recente prevalece para a versão integrada.
