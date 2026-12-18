# Chaos Crawl — continuar em outro computador

## Começar aqui · 18/12/2026

Atualize a cópia de trabalho a partir da master do GitHub, preservando alterações locais. Confira a [versão de 18/12](docs/publicacoes/20261218/README.md) e siga a [coordenação](COORDENACAO.md) da máquina em uso. Os registros anteriores descrevem a situação nas respectivas datas.

As [especializações](docs/planejamento/ESPECIALIZACOES.md), a Cura com Maestria, os oito golpes do Humano Aventureiro e os ajustes de Esqueleto e Fantasma estão ativos. Rato e Slime Límpido usam [bases fixas em todos os andares](docs/referencia/08-inimigos-e-chefes.md). Próxima avaliação sugerida nos andares 2–5. Para arte, consulte a [retomada](docs/arte/revisao-sprites/RETOMADA.md) antes de iniciar outra classe.

## Histórico · 13/12/2026

O GitHub recebeu as duas frentes de casa no commit [2791f3f](https://github.com/Robson-C/dungeon-crawler/commit/2791f3f08555db5e72800f3986c792486f63703f). O commit seguinte acrescenta o recibo. Depois de atualizar, `git merge-base --is-ancestor 2791f3f HEAD` deve terminar com código 0. [Conferir versão e verificações](docs/publicacoes/20261213/README.md). As datas e caminhos mais antigos abaixo são históricos. A criação de personagem, o inventário, as habilidades, a subida de nível e o placar final já receberam as alterações desta rodada.

1. No computador do serviço, conferir `git rev-parse --show-toplevel`, `git status -sb`, `git worktree list` e `git remote -v`. Usar a Principal real do repositório `Robson-C/dungeon-crawler`. Preservar trabalho local ou divergente antes de integrar. Não copiar por cima de outra frente.
2. Em uma Principal limpa na branch `master`, executar `git fetch origin` e conferir `git log -3 --oneline origin/master`. Atualizar com `git merge --ff-only origin/master`. Se não for avanço direto, comparar as alterações e pedir decisão sobre intenções incompatíveis. Conferir `git rev-parse HEAD` e `git rev-parse origin/master`.
3. Ler [AGENTS](AGENTS.md), [documentação](DOCUMENTACAO.md), [planejamento](PLANEJAMENTO_COMPARTILHADO.md), [status](STATUS_FRENTE.md), [revisão operacional](REVISAO_OPERACIONAL.md) e a [skill portátil](.agents/skills/chaos-crawl-desenvolvimento/SKILL.md). Conferir quais frentes existem nesse PC. Não recriar as de casa. Abrir o [jogo](index.html) no clone correto. As preferências e pontuações pessoais ficam no navegador original.
4. Para balanceamento, começar pelo [plano de Vigor e Poder](docs/planejamento/BALANCEAMENTO_20261213.md). Nenhuma das mudanças simuladas está ativa. Comparar Força com itens de Força ou dano elemental, Poder e híbrido. Para arte, seguir o [guia de sprites](docs/arte/revisao-sprites/RETOMADA.md) e a [skill de revisão](.agents/skills/chaos-crawl-revisao-sprites/SKILL.md). Apresentar escopo antes de novas alterações.

## Revisão dos sprites · Frente 2 · 13/12/2026

[Retomar pelo Humano/Aventureiro](docs/arte/revisao-sprites/RETOMADA.md). O usuário aprovou o ataque de costas 02. O guia separa os aceites das próximas análises, aponta as skills locais e explica como conferir a versão recebida. Para publicação e base Git, vale o recibo mais recente da Principal.

## Retomada preparada em11/12/2026

Versão funcional publicada emmaster 4e0c1c4, comSHA remoto conferido; o commit documental seguinte apenas registra orecibo. Consultar primeiro o [recibo da publicação11/12](docs/publicacoes/20261211/README.md). Esta entrega inclui carregamento sob demanda/fila30s, rankingIndexedDB5.000 e menu/Ranking/Como jogar/Catálogo nos seteidiomas. Os15registros falsos do ranking continuam ativos por autorização para testes. Dados reais do navegador não viajam porGit. Próximo trabalho escolhido: criação de personagem (tradução/revisão), ainda não implementado.

A skill obrigatória acompanha oGit em [.agents/skills/chaos-crawl-desenvolvimento/SKILL.md](.agents/skills/chaos-crawl-desenvolvimento/SKILL.md). Consulte essa cópia portátil se a instalação global de casa estiver ausente; ela não depende dos caminhos doPC de origem. Documentação e código do clone continuam sendo a fonte das regras. Não instalar dependências de teste para jogar.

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

Recibos de integridade registram hashes dos arquivos da cópia onde foram executados. Em outroPC, diferenças de LF/CRLF, caminhos absolutos e bases históricas devem ser investigadas antes de tratar uma divergência como alteração do jogo. Não regravar fixtures/recibos antigos apenas para fazer um teste passar; distinguir os testes de comportamento e arte das verificações históricas de preservação.

## Situação para a retomada

Versão consolidada publicada em 06/12/2026: dez raças e dez classes, com as100combinações animadas. As27classes não-Aventureiro de Humano/Goblin/Dragão receberam detalhes próprios de personalidade; Aventureiros preservados. Quinze habilidades ativas,75modelos de itens/25armas e24tipos de inimigos no pool até o andar50. Os24perfis têm atributos completos e crescimento linear sobre a base:12%por nível em Força/Poder,6%em Vigor/Vontade e2%em Armadura. Recursos são10vezes Vigor/Vontade; o pool51+ ainda usa cinco tipos legados, apesar do cálculo de atributos continuar. Há14evoluções aos50dePoder; a evolução de Cura permanece planejada e cinco ícones novos seguem provisórios.

O monitor opcional é aberto/iniciado peloF8, permite ocultar sem parar e exportarJSON manualmente. [Uso e limites](docs/desempenho/README.md). Não mede RAMtotal/CPU%/GPU; heapJS é parcial. Consultar [publicação/sincronização vigente](docs/publicacoes/20261206/README.md), matriz eSTATUS para saber o que foi realmente enviado e conferido em cada cópia. Relatos anteriores de produção incompleta ou não publicada são históricos.

Publicar no GitHub não comprova implantação em site hospedado. O histórico anterior de “não publicado” descreve cada entrega naquela data; o recibo de publicação mais recente prevalece para a versão integrada.
