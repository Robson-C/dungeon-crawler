# Publicação e sincronização — 06/12/2026

**Código publicado e Frente2 atualizada.** Código consolidado publicado em origin/master no commit 359183c605eb00c64f9827bc3f0d7157084880ee. Três lotes de artes inativas e commit final enviados por avanço normal, com cada retorno conferido no remoto. Todas as fontes, mestras, animações, prévias, fixtures, ferramentas, testes, documentação e planejamento preservados no Git comum; semLFS, redução/exclusão de imagens ou reescrita. Frente2 recebeu a versão publicada, preservou branch/STATUS/REVISAO próprios e passou quatro verificações nesta cópia. Quatro verificações finais passaram naPrincipal; as11da integração e nove do balanceamento permanecem evidências anteriores da mesma versão funcional. Sem playtest nativo ou benchmark real.

## Versão e transporte

[Repositório](https://github.com/Robson-C/dungeon-crawler), branch **master**. [Commit consolidado do jogo](https://github.com/Robson-C/dungeon-crawler/commit/359183c605eb00c64f9827bc3f0d7157084880ee). O fechamento documental é um commit posterior sem mudança funcional.

O usuário autorizou publicar emlotes depois que o pacote único ultrapassou3,25GiB. Cada lote acrescentou somente caminhos ausentes na versão anterior; nenhum código/caminho existente foi substituído até o commit final. Conferência estática das35entradas de runtime antigas não encontrou referência aos6.258arquivos novos transportados. Lotes limitados a1GiB antes de compactar, com commits/retornos do remoto verificados; nenhuma versão intermediária representa a entrega final.

| Lote | Commit | Arquivos novos | Volume antes de compactar |
|---|---|---:|---:|
| 1 | `93ab6cb` | 1799 | 1024 MiB |
| 2 | `86c9f8d` | 2129 | 1024 MiB |
| 3 | `b7749cd` | 2330 | 855 MiB |

## Retomar no serviço

1. No GitHub Desktop, selecionar este repositório e **master**, usar Fetch origin e Pull origin. Preservar alterações locais antes de qualquer conciliação. Aguardar o download completo; todos os arquivos de desenvolvimento acompanham o Git normal, sem GitLFS ou pacote externo.
2. Abrir a pasta real do clone e ler CONTINUAR_EM_OUTRO_PC.md, AGENTS.md, DOCUMENTACAO.md, STATUS_FRENTE.md e o fechamento da REVISAO_OPERACIONAL.md.
3. Conferir o capítulo afetado e o planejamento. Consultar git worktree list para as frentes existentes naquele computador; caminhos destePC e snapshots não criam reservas ou worktrees vivas no serviço. Não substituir o jogo por uma cópia antiga da frente.
4. Abrir index.html para jogar. Node não é necessário para jogar; testes/ferramentas exigem os runtimes indicados em validation/README.md.

## Conferências executadas

NaPrincipal: origens-dez (100combinações), fim-partida-titulos, segundo-plano e progressao-inimigos. Resultados em [validacao-principal.json](validacao-principal.json) e logs-principal.

Na própria Frente2, após receber os arquivos: integracao-goblin-monitor (1.406arquivos protegidos,326imports e246scripts), performance-monitor, performance-monitor-integracao (novequadros com estado idêntico) e curva-inimigos. Resultados em [validacao-frente2.json](validacao-frente2.json) e logs-frente2, identificando a cópia onde ocorreram. As11verificações Goblin/monitor e nove do balanceamento são execuções anteriores, discriminadas nos relatórios próprios; não foram contadas como novas execuções aqui.

Igualdade de arquivos compartilhados: 8549arquivos iguais porSHA256; somente STATUS/REVISAO próprios diferem. STATUS_FRENTE.md e REVISAO_OPERACIONAL.md conservam identidade/histórico próprios por chat. A base efetiva de integração inclui arquivos locais e fica nos metadados privados após o fechamento; HEAD comum sozinho não substitui os hashes. Snapshots documentais daFrente2 estão em docs/frentes/20261206-publicacao e são históricos para outros computadores, não uma reserva viva.

Canvas/DOM, hashes e pranchas não substituem playtest nativo, benchmark de consumo ou avaliação de equilíbrio infinito. Publicação do código não significa implantação em site hospedado.

## Peso do repositório e pendências

O material de desenvolvimento ocupa aproximadamente3,96GB sem .git: fontes originais1,75GB, mestras/recortes/revisões1,15GB, prévias353MB, atlasWebP de personagens314MB e demaisrecursos/documentação388MB. Levantamento de referências/simulação encontrou cerca342MB deimagens no runtime e257MB solicitados na inicialização simulada; não é medição de download nativo. Não foi aplicada otimização nesta tarefa. Separar distribuição jogável, revisar carregamento de artes antigas e otimizar atlas permanece trabalho futuro, com escopo próprio.

Permanecem também as pendências já documentadas de conteúdo/pool51+ e evolução deCura. Nenhuma nova funcionalidade, raça ou classe foi atribuída por esta sincronização.
