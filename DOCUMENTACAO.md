# Chaos Crawl — referência interna dos sistemas

> **PUBLICADO NO GITHUB —04/12/2026:** versão integrada `b0c4e23` na master, com SHA remoto confirmado. [Recibo e limites](docs/entregas/PUBLICACAO_20261204.md). Avisos de publicação pendente abaixo descrevem etapas anteriores.

> **Entrega consolidada de 04/12/2026 — publicação autorizada:** a candidata da Principal reúne regras10×10,15habilidades,75itens/25armas,pool24tipos/1–50 e artes completas já integradas. Inclui o último corte concluído F2-ICONES-PAGINACAO (ícones sem nome/card e paginação centralizada) e Goblin/Aventureiro da Frente3 com retrato conciliado. [Retomada em outro PC](CONTINUAR_EM_OUTRO_PC.md), [snapshots das frentes](docs/frentes/README.md) e [status do envio](STATUS_FRENTE.md). Avisos anteriores de “não integrado/não publicado” são históricos; não descrevem novas pendências desta candidata. Evolução de Cura, arte final das cinco novas habilidades e animações dos demais trajes Goblin continuam planejadas.

> **Integração local de04/12/2026:** catálogo/correção de cantos/24retratos da Frente2 e Ferreiro/Estudioso/Monge/Acumulador humanos mais Goblin/Aventureiro da Frente3 aplicados à Principal. Quinze habilidades e regras10×10 atuais preservadas; catálogo agora usa8porpágina (duas páginas no filtro geral). Regras e localização na [matriz de estados](docs/referencia/ESTADO_DOS_SISTEMAS.md); sem sincronização reversa, commit ou push.

> **04/12/2026 — cinco novas habilidades ativas na Principal local:** regras, equipes/IA, modo opcional de testes e evoluções no [capítulo05](docs/referencia/05-habilidades.md#cinco-novas-habilidades--implementação-local-04122026). Orbes saiu da oferta; quinze habilidades. Validação local e detalhes no STATUS/revisão; sem publicação.

> **Isca Ilusória — atualização local de04/12/2026:** evolução implementada na Principal; [regra vigente](docs/referencia/05-habilidades.md#isca-ilusória--evolução-ativa-04122026). Este registro supera os estados anteriores desta habilidade. Responsabilidade/avanço no [STATUS](STATUS_FRENTE.md); demais revisões da tabela continuam planejadas. Sem publicação nesta etapa.

> **Pele de Ferro — atualização local de04/12/2026:** proteção física e evolução implementadas na Principal; [regra vigente](docs/referencia/05-habilidades.md#pele-de-ferro--proteção-física-e-evolução-ativa-04122026). Este registro supera os estados anteriores desta habilidade. Avanço/responsabilidade no [STATUS](STATUS_FRENTE.md); revisão numérica restante continua planejada. Sem publicação nesta etapa.

> **Antes de alterar — regra de 04/12/2026:** consultar as reservas das três frentes e registrar responsável, tarefa e arquivos no próprio status **antes de editar**. Seguir o [protocolo de coordenação e manutenção](docs/referencia/COORDENACAO_DE_TRABALHOS.md); interrupção não libera uma tarefa e documentação não comprova implementação.

> **Gancho de Guerra — evolução local de 04/12/2026:** arraste visível por até 1 s para perto da posição do herói no impacto, respeitando colisões. Com 50 Poder ao lançar, atordoa por 1 s após terminar o puxão, inclusive por obstáculo. Mantidos dano100%P físico, alcance100, custo15/recarga5s, nome/ícone. Tooltip laranja “Atordoa por 1s após puxar.”. Sete evoluções ativas na Principal; demais revisões planejadas. Este aviso/capítulo05 prevalecem sobre fotografias anteriores.

> **Prisão de Gelo — evolução local de 04/12/2026:** com50Poder efetivo, prisão densa de3s perde1s por impacto/pulso positivo, básico multicomponente conta uma vez. Normal quebra no próximo dano; ambas estilhaçam100%P ao terminar/quebrar/reaplicar. Venenos unificados, incluindo passivo Alquimista: P11 resolvida. Tooltip laranja “Gelo denso: golpes reduzem sua duração.”. Nome/ícone/alcance100/custo20/recarga7s preservados. Seis evoluções ativas na Principal; demais revisões planejadas. Este aviso/capítulo05 prevalecem sobre fotografias anteriores.

> **Frasco Venenoso — evolução local de 03/12/2026:** normal 4 s/8 pulsos; com 50 Poder efetivo, 6 s/12 pulsos e residual de metade do dano por até 2 s, limitado à poça evoluída que expôs cada inimigo. Poças não somam dano nem aceleram pulsos; veneno do Alquimista independente. Dano dinâmico por pulso; duração/versão no lançamento. Tooltip laranja “Poça duradoura e veneno persistente.”. Custo 22/recarga 6 s preservados. Duplo/Circular/Sopro/Corrente/Frasco são cinco evoluções ativas; demais revisões permanecem planejadas. Este aviso e capítulo 05 prevalecem sobre fotografias anteriores.

> **Corrente Elétrica — evolução local de 03/12/2026:** dano normal de 200/150/100/50% do Poder em até quatro alvos; com 50 Poder efetivo, 250/200/150/100%. Tooltip laranja “Descargas mais poderosas.” e danos por salto. Mantidos nome, ícone, animação, custo 20, recarga 5 s, alcance 110 e salto 50. Duplo/Circular/Sopro/Corrente são quatro evoluções ativas; custo 25/recarga 8 s e demais mudanças futuras não foram migrados. Este aviso e capítulo 05 prevalecem sobre fotografias anteriores.

> **Sopro de Fogo — evolução local de 03/12/2026:** com 50 Poder efetivo, alcance65→84,5 (+30%) e dano150→180% (+20%), mesma abertura60graus. Mira/chamas acompanham o alcance; tooltip laranja “Chamas mais longas e poderosas.”. Mantidos nome/ícone/custo18/recarga base4s/duração350ms. Duplo, Circular e Sopro são as três evoluções ativas; demais mudanças da tabela permanecem planejadas, inclusive recarga6s do Sopro. Este aviso e capítulo05 prevalecem sobre fotografias anteriores.

> **Ataque Circular — evolução local de 03/12/2026:** com 50 Poder efetivo, raio 30→45 e dano 150→180% do Poder por alvo. Mantidos nome/ícone/custo 18/recarga base 4 s/duração; tooltip laranja “Corte ampliado e mais poderoso.”. A fórmula baseada na quantidade de inimigos segue planejada. Duplo e Circular são as duas evoluções ativas; outras continuam pendentes. Conferir capítulo 05 e fechamento da tarefa antes de usar tabelas históricas.

> **Golpe Duplo — evolução local de 03/12/2026:** terceiro corte ativo com 50 Poder efetivo; mantém nome/ícone/custo 12/recarga base 3 s e dano atual por impacto. Tooltip mostra “Um golpe adicional.” em laranja; sequência evoluída dura 50% mais. Quantidade definida ao lançar, dano dinâmico preservado. Demais evoluções e revisão numérica continuam planejadas. Conferir capítulo 05 e fechamento/testes desta tarefa antes de usar tabelas históricas.

> **Integração local de 03/12/2026:** importadas as entregas concluídas das Frentes 2 e 3: pool de 24 tipos/1–50, catálogo/retratos/nomes e seis humanos (incluindo Curandeiro Hierofante). Preservadas regras 10×10/Poder/passivas/reforja/relógio/baús. Perfis novos base 1 e fallback legado após 50 são provisórios. Sem commit/push ou sincronização reversa. A matriz de estados da referência e o fechamento da integração prevalecem sobre fotografias anteriores de “não integrado” ou “Curandeiro apenas prévia”.

**Referência consolidada em 03/12/2026.** Descreve o código ativo da **Principal local**, suas regras/interações e a situação das entregas. Principal local, versão publicada no GitHub, Frentes 2/3 e planos são estados distintos. Produção hospedada permanece não conferida. A documentação não sincroniza código automaticamente.

## Por onde começar

1. [Estado dos sistemas e integrações](docs/referencia/ESTADO_DOS_SISTEMAS.md): veja primeiro onde a funcionalidade está ativa, se foi validada/concluída, integrada ou publicada.
2. Escolha o capítulo abaixo para comportamento, fórmulas, casos de borda e arquivos responsáveis.
3. [Mapa de interações](docs/referencia/MAPA_INTERACOES.md): siga entradas/saídas entre os sistemas envolvidos.
4. [Catálogos ativos e registrados](docs/referencia/CATALOGOS_ATIVOS.md): consulte 75 modelos de itens, tabelas de extras, 30 títulos e 24 tipos de inimigos, com disponibilidade explícita.
5. [Pendências](docs/referencia/PENDENCIAS.md) e [parecer/evidências](docs/referencia/REVISAO_FINAL.md): confira decisões, falhas conhecidas, integrações e limites da validação.

A fonte de intenção é [PLANEJAMENTO_COMPARTILHADO.md](PLANEJAMENTO_COMPARTILHADO.md); a regra implementada é conferida no código da cópia correspondente. Histórico de tarefas fica em [REVISAO_OPERACIONAL.md](REVISAO_OPERACIONAL.md) e [STATUS_FRENTE.md](STATUS_FRENTE.md). Nenhum plano autoriza implementação por si só.

## Páginas por sistema

A numeração é uma ordem de consulta. A arquitetura (14) localiza os responsáveis. Cada capítulo descreve a Principal local; a matriz distingue o código publicado e as versões das frentes. Estado documental revisado não significa ausência de bugs ou equilíbrio comprovado.

| Ordem | Página | Conteúdo documental | Revisão final |
| --- | --- | --- | --- |
| 01 | [Visão do jogo e fluxo da partida](docs/referencia/01-visao-e-fluxo.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 02 | [Atributos, recursos e recuperação](docs/referencia/02-atributos-e-recursos.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 03 | [Combate, dano e efeitos](docs/referencia/03-combate-e-efeitos.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 04 | [Raças, classes e títulos](docs/referencia/04-racas-classes-e-titulos.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 05 | [Habilidades, categorias e evoluções](docs/referencia/05-habilidades.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 06 | [Itens, equipamentos e geração de recompensas](docs/referencia/06-itens-e-equipamentos.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 07 | [Inventário, venda e reforja](docs/referencia/07-inventario-e-reforja.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 08 | [Inimigos, famílias e chefes](docs/referencia/08-inimigos-e-chefes.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 09 | [Mundo, geração e transição de andares](docs/referencia/09-mundo-e-andares.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 10 | [Progressão, pontuação e persistência](docs/referencia/10-progressao-e-perfil.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 11 | [Interface, controles e apresentação dos valores](docs/referencia/11-interface-e-controles.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 12 | [Tempo, simulação e estados da partida](docs/referencia/12-tempo-e-estados.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 13 | [Arte, animação e ligação com o jogo](docs/referencia/13-arte-e-animacao.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 14 | [Arquitetura, execução e validação](docs/referencia/14-arquitetura-e-validacao.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |

## Apoio à consulta

- [Cinco novas habilidades — decisões e números aprovados](docs/planejamento/NOVAS_HABILIDADES_20261204.md): implementadas na Principal local; o [capítulo05](docs/referencia/05-habilidades.md) é a referência das regras ativas. Ícones provisórios; arte final e Cura evoluída separadas e pendentes.
- [Estado dos sistemas](docs/referencia/ESTADO_DOS_SISTEMAS.md): matriz funcional/arte e condições de integração.
- [Catálogos](docs/referencia/CATALOGOS_ATIVOS.md): IDs, nomes, efeitos, distribuição de extras e disponibilidade.

- [Mapa de dependências e interações](docs/referencia/MAPA_INTERACOES.md): consultar a ordem dos fluxos e as combinações que exigem cuidado.
- [Glossário](docs/referencia/GLOSSARIO.md): termos usados pelo jogador, unidades e nomes internos.
- [Pendências e diferenças entre código e plano](docs/referencia/PENDENCIAS.md): distinguir falta de documentação, falta de decisão e falta de implementação.
- [Guia de preenchimento](docs/referencia/GUIA_PREENCHIMENTO.md): fontes, método e limites da etapa.
- [Revisão final](docs/referencia/REVISAO_FINAL.md): critérios para conferir a documentação preenchida.

## Como interpretar os estados

O **estado documental** é separado do **estado funcional do jogo**:

- Documentação: A PREENCHER → EM CONFERÊNCIA → PREENCHIDA, AGUARDA REVISÃO → REVISADA.
- Funcionalidade: ATIVA NA PRINCIPAL; CONCLUÍDA NA ORIGEM; EM ANDAMENTO; PRÉVIA; PLANEJADA; RESERVADA; ou NÃO CONFERIDA. Integração, validação e publicação são campos separados na matriz. Uma página pode conter várias situações, discriminadas por regra.

Implementado não significa testado, integrado ou publicado. Registrar validação, integração e publicação em campos separados quando pertinentes. Um item de planejamento não autoriza código novo.

## Referências de coordenação

- [Instruções](AGENTS.md), [coordenação das frentes](COORDENACAO.md) e [status local](STATUS_FRENTE.md).
- [Planejamento central](PLANEJAMENTO_COMPARTILHADO.md) e [próximas etapas registradas](PLANO_PROXIMAS_ETAPAS.md).
- [Testes disponíveis e bateria vigente](validation/README.md).

Os documentos anteriores e históricos permanecem preservados. Esta referência descreve a cópia local conferida e cita as fontes; foi revisada com os limites do parecer final. Havendo divergência, consultar o código, as decisões posteriores e PENDENCIAS.md, sem inferir autorização para corrigir o jogo.

## Histórico de preenchimento e fechamento

Preenchimento concluído por Codex gpt-6.1-sol, leitura estática da Principal/master em 02/12/2026, HEAD 6ecff3d com alterações locais. Manifesto-base e evidências no Git privado: codex-backups/referencia-preenchimento-20261202 e codex-evidence/referencia-preenchimento-20261202. Nenhuma integração, commit ou push. As outras frentes continuam com versões próprias.

Revisão final concluída em 03/12/2026, com autorização posterior para corrigir os trechos documentais e aprofundar o diagnóstico dos baús. [PENDENCIAS.md](docs/referencia/PENDENCIAS.md) registra P01 resolvido após correção aprovada e mantém P11. [REVISAO_FINAL.md](docs/referencia/REVISAO_FINAL.md) discrimina cobertura, testes novos e limitações. Não equivale a aprovação de equilíbrio ou validação visual do jogo.

## Consolidação por cópia — 03/12/2026

Matriz acrescentada após nova auditoria; regras e interações dos 14 capítulos ampliadas, catálogos completos de consulta gerados das definições e exemplos/estados conferidos. Código remoto confirmado em 6ecff3d, enquanto a Principal mantém mudanças locais. Frente 2 tem pool ligado mas tarefa sem fechamento; Frente 3 concluiu os cinco novos humanos e entregou conceitos estáticos de Curandeiro, sem integração. Ver a fotografia datada na matriz antes de decidir o próximo trabalho.

Para manter esta referência: após cada implementação ou integração, atualizar os capítulos afetados, a matriz, interações e pendências; registrar somente os testes executados daquela versão. Não repetir uma fórmula divergente em vários lugares nem usar uma seção histórica como regra vigente.
