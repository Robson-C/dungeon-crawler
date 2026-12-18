# P-CURA-50 · entrega da Frente 2 · 15/12/2026

Cura evoluída aplicada e validada somente nesta worktree, sobre `061b5682bdc7ccabf778c04c41097d893aeca72c`, branch `codex/chaos-frente-2`. Atribuição autorizada pelo usuário na Principal e retomada nesta conversa. Pronta para importação pela Principal; sem integração, commit ou publicação nesta entrega.

## Comportamento

Uma Cura bem-sucedida com Poder efetivo maior ou igual a 50 mantém a cura imediata e concede regeneração natural de Vida ×1,5 durante 5 segundos de simulação. O fator atua depois do teto e do multiplicador racial. Não muda Vigor, Energia, custo de 20 nem recarga base de 6 segundos.

- O limiar é conferido no lançamento; perder Poder, retirar o item ou perder acesso à habilidade depois disso não retira o bônus já aplicado.
- Reutilizar a evolução renova o prazo, sem acumular fatores. Uma Cura não evoluída não renova nem remove um bônus anterior.
- Guarda-se a janela no próprio personagem. Trocar de andar conserva o tempo restante; uma nova partida cria outro personagem e limpa o efeito.
- A janela segue o relógio de simulação: escolha de nível pausa, inventário e perda de foco não pausam. A parte ativa de um pulso é proporcional à interseção com a janela, inclusive o último pulso terminando na expiração.
- As recusas existentes de Vida cheia, Energia insuficiente, morte ou partida encerrada não ativam nem renovam o efeito.
- Fantasma continua pagando e animando Cura sem recuperar Vida ou Energia; o bônus não aumenta sua regeneração de Energia. Curandeiro dobra somente a cura direta. Monge abate primeiro a dívida de Vida. A sobrevida/capa do Boneco de Neve não recebe cura.

O tooltip do jogo e do ranking mostra a evolução laranja aos 50 de Poder pelo modelo compartilhado. O catálogo descreve o efeito sem “planejada”. Texto funcional conferido em português, inglês, espanhol, russo, chinês simplificado, alemão e francês; sem mudança de layout, artes ou CSS.

## Arquivos e conciliação

| Arquivo | Diferença desta tarefa |
| --- | --- |
| `abilities.js` | Limiar, cálculo do multiplicador, janela no cast e evolução do tooltip compartilhado. |
| `game.js` | Multiplicador independente apenas no ramo de recuperação natural de Vida de `regenerateActorResources`. |
| `catalog.js` | Evolução de Cura deixa de ser planejada. |
| `catalog-locales.js`, `ranking-tooltip-locales.js` | Traduções da evolução nos seis idiomas adicionais. |
| `validation/cura-evolucao.cjs` | Teste dirigido novo, com carregamento leve em memória e saída privada por padrão. |
| `validation/ranking-tooltips.cjs` | Inclui Cura na fixture renderizada, encontra definições pelo ID e aceita saída privada. |
| `validation/regeneracao.cjs` | Aguarda `startRun()` assíncrono antes de verificar o reinício. |
| `validation/catalogo-menu.cjs` | Atualiza somente a expectativa antiga que exigia Cura “Planejada”. |

A Principal possui o redutor de combate ×0,5 e outras mudanças de atributos ausentes nesta cópia. Na integração, preservar essas mudanças e compor o fator de Cura com os fatores existentes, sem substituir o ramo inteiro pelo arquivo da Frente 2. O teste dirigido verifica o contrato multiplicativo ×0,5 ×1,5 = ×0,75, mas não executa a implementação de combate da Principal. As referências centrais 02/05, estado, pendências e plano ainda devem ser consolidadas pela coordenadora ao importar; não foram editadas por esta frente.

O checkout é parcial. Arquivos ausentes não são exclusões. Foram incluídos somente os auxiliares de validação necessários, preservando o jogo e os cinco documentos locais de coordenação preexistentes. Integrar diferenças reais dos arquivos acima; não espelhar esta pasta sobre a Principal.

## Validação efetivamente executada nesta cópia

| Verificação | Resultado |
| --- | --- |
| `node validation/cura-evolucao.cjs` | Aprovados 24 cenários: limiar fracionário, equipamento real fornecendo 40 Poder e Cura, retirada da fonte, custo/recarga, recusas, pulsos parciais, renovação/expiração, andar/reinício, pausa/foco, Vampiro/Fantasma/Monge/Curandeiro/Boneco e texto do jogo/catálogo em sete idiomas. |
| `node validation/regeneracao.cjs` | Aprovados período/tick, frações, independência de FPS, limites, Energia, habilidade, andar/foco/reinício/morte. |
| `node validation/habilidades-idiomas.cjs` | Aprovados 210 cartões, 15 habilidades base/evoluídas nos sete idiomas, guardas, seleção, custo e preservação de estado. |
| `node validation/ranking-tooltips.cjs` | Aprovados 84 cartões imediatos em sete idiomas, 15 modelos e snapshots imutáveis, incluindo tooltip evoluído de Cura renderizado. |
| Sintaxe de nove JS/CJS alterados e `git diff --check` | Aprovados. |

O teste de regeneração inicialmente falhou porque examinava o reinício antes do término de `startRun()`. Corrigida apenas a espera no teste e repetida a execução com sucesso; não foi alterado o fluxo de início do jogo para acomodá-lo. A primeira construção do teste dirigido também corrigiu sua própria suposição sobre o retorno de `activate`, que não retorna sucesso; agora observa a mudança real da recarga.

Não executado o teste completo `catalogo-menu.cjs`, que gera composições de conteúdo não afetado; o novo teste dirigido exercitou o catálogo real de Cura em todos os idiomas. Não houve navegador, playtest manual, avaliação visual nativa nem teste da versão conciliada com a Principal. O ambiente simulado informa `FontFaceSet unavailable` e usa texto alternativo; os testes funcionais terminaram com código zero.

Evidências no Git privado desta worktree: `codex-evidence/P-CURA-50-20261215/`, com `result.json`, `translations.json`, `syntax.json`, logs e relatórios `ranking/validation.json` e `idiomas/validation.json`. As saídas dos testes de idiomas e ranking foram redirecionadas por `CHAOS_VALIDATION_OUT`, sem sobrescrever fixtures históricas.

## Preservação e retomada

Backup anterior às edições em `codex-backups/P-CURA-50-20261215/` no Git privado da Frente 2, incluindo os cinco arquivos de produção, três testes existentes e os próprios status/revisão. O teste novo e este relatório não substituem arquivos anteriores. Reversão seletiva: comparar os arquivos atuais com esses backups e retirar somente os trechos de P-CURA-50, preservando trabalho posterior e a documentação de coordenação já existente antes da tarefa.

Reserva liberada após a entrega. Próximo passo: Principal importar e conciliar os fatores de regeneração, executar a verificação correspondente na própria cópia e atualizar a documentação canônica. Publicação exige o fluxo autorizado próprio.
