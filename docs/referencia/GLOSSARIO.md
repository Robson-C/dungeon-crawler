# Glossário do jogo e do código

**CONSOLIDADO — 03/12/2026**. [Índice](../../DOCUMENTACAO.md) · [Parecer final](REVISAO_FINAL.md).

| Termo | Significado no jogo/código | Referência |
| --- | --- | --- |
| Força / strength | atributo usado no físico cru do básico | [Combate](03-combate-e-efeitos.md) |
| Poder / power | potência das habilidades; substitui Intelecto como atributo vigente | [Habilidades](05-habilidades.md) |
| Vigor / stamina | capacidade e regen de Vida; contribuição para Armadura do herói | [Recursos](02-atributos-e-recursos.md) |
| Vontade / willpower | capacidade/regen de Energia e fator de recarga | [Recursos](02-atributos-e-recursos.md) |
| Valor base / bônus / total | origem ou definição; contribuição acrescentada; valor efetivo após composição | [Origens](04-racas-classes-e-titulos.md) |
| Máximo / atual | capacidade e montante presente do recurso | [Recursos](02-atributos-e-recursos.md) |
| Livre / comprometido | disponível para usar; parte verde ainda no total mas destinada a decair | [Tempo](12-tempo-e-estados.md) |
| Sobrevida / overlife | capa cinza separada, drenada antes do recurso vital, não curada diretamente | [Recursos](02-atributos-e-recursos.md) |
| Dívida de recurso / resourceDebt | parcelas do Monge com prazo próprio | [Combate](03-combate-e-efeitos.md) |
| Dívida de simulação / simulationDebtMs | tempo acumulado ainda não processado pelo loop | [Tempo](12-tempo-e-estados.md) |
| Dano cru / mitigado | antes/depois de Armadura ou resistência; título entra após defesa | [Combate](03-combate-e-efeitos.md) |
| Dano periódico / tick | aplicação repetida por intervalo; não é um novo ataque básico | [Habilidades](05-habilidades.md) |
| Pulso | intervalo padrão de efeitos periódicos: 500 ms = 0,5 s; dano por pulso não é dano por segundo | [Tempo](12-tempo-e-estados.md) |
| Resistência / ponto percentual | valor 20 representa 20% de redução; negativo amplifica; não multiplicar duas vezes por 100 | [Combate](03-combate-e-efeitos.md) |
| Armadura | defesa física na fórmula K=30; não é percentual direto | [Combate](03-combate-e-efeitos.md) |
| Potência / Utilidade | categorias para modificador de repetição; não definem a mira nem físico/elemental | [Habilidades](05-habilidades.md) |
| Recarga / duração | espera até novo uso; tempo de um efeito já lançado | [Habilidades](05-habilidades.md) |
| Nível / andar | progressão por XP do herói; profundidade do mapa, que define nível inimigo atual | [Progressão](10-progressao-e-perfil.md) |
| Nível do item | entrada da escala de atributos, não o andar exato nem raridade | [Itens](06-itens-e-equipamentos.md) |
| Modelo / instância | definição visual/catálogo; objeto sorteado que permanece ao mover | [Itens](06-itens-e-equipamentos.md) |
| Slot | posição de mochila/equipamento/habilidade: capacidades e regras diferentes | [Inventário](07-inventario-e-reforja.md) |
| Família / tipo | agrupamento de natureza; criatura individual. Funções/títulos legados podem ainda usar “família” para type | [Inimigos](08-inimigos-e-chefes.md) |
| Seed | semente da geração; não garante todos os sorteios de combate/loot | [Mundo](09-mundo-e-andares.md) |
| Unidade de distância / tile | uma célula do mapa56×56; equivale a16coordenadas internas. Distância/raio=valorInterno÷16, velocidade=valorInterno÷16porsegundo. Ex.:80→5unidades;120→7,5. Frações preservadas; zoom não altera a escala | [Mundo](09-mundo-e-andares.md) |
| Frame / ms / s | quadro de desenho; milissegundo; segundo. FPS não deve definir cadência lógica | [Tempo](12-tempo-e-estados.md) |
| Sprite / atlas | figura de um estado; imagem que reúne recortes/quadros | [Arte](13-arte-e-animacao.md) |
| Fallback / prévia / ativo | substituto visual; candidato para avaliar; arquivo efetivamente consumido pelo jogo | [Arte](13-arte-e-animacao.md) |
| Worktree / branch / commit | cópia de trabalho; linha de histórico; registro Git. Mudanças locais podem existir fora do commit | [Arquitetura](14-arquitetura-e-validacao.md) |
| Ativo na Principal | carregado pelo fluxo da worktree Principal; pode estar sem commit/push | [Estados](ESTADO_DOS_SISTEMAS.md) |
| Concluído na origem | entrega fechada e validada pela frente, ainda sem existir na Principal | [Estados](ESTADO_DOS_SISTEMAS.md) |
| Prévia / planejado / reservado | exemplo fora da partida; regra ainda não implementada; estrutura sem fluxo ativo | [Estados](ESTADO_DOS_SISTEMAS.md) |
| Publicado / produção | código no remoto confirmado; implantação em alvo hospedado, respectivamente. Produção não conferida | [Estados](ESTADO_DOS_SISTEMAS.md) |
| Categoria do catálogo | filtro visual Físico/Elemental/Utilidade; diferente da categoria mecânica do Acumulador | [Interface](11-interface-e-controles.md) |
| Integração / publicação | trazer trabalho de outra frente à Principal; enviar versão ao remoto conforme autorização | [Arquitetura](14-arquitetura-e-validacao.md) |

Nomes legados: draconic é ID do Dragão; beetle já foi chamado Carapaça; manaPearls continua saldo de Pérolas de Mana mesmo com recurso de habilidade chamado Energia. Não renomeados nesta tarefa.
