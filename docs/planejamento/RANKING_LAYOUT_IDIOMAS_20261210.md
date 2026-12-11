# Plano executado: organização e idiomas do ranking

Estado em 10/12/2026: **aplicado e validado localmente na Principal**, por autorização explícita posterior do usuário. [Contrato final, implementação, testes e limites](../ranking/layout-idiomas-20261210/README.md). Sem publicação/sync. O conteúdo abaixo preserva o planejamento que orientou esta etapa; não representa uma nova reserva. Visual nativo ainda pendente por indisponibilidade do navegador interno.

## Direção visual e distribuição

Manter cenário, molduras e tamanho padrão da tela. Todo texto permanece separado da arte, com Lora, relevo discreto e alinhamento nas placas. Reutilizar português brasileiro, inglês, espanhol, russo, chinês simplificado, alemão e francês da infraestrutura inicial do menu, ampliando fontes e dicionários conforme os textos reais desta tela.

- Título/Voltar e três abas centralizados nos entalhes; Exportar/Importar com mesma família visual. Textos editáveis e nomes acessíveis acompanham o idioma.
- Painel esquerdo: lista de partidas com posição/data, raça/classe, andar e pontos. Cabeçalho, margens e linha selecionada alinhados, sem encostar na moldura.
- Painel direito, topo: retrato e identificação do herói à esquerda; resumo da pontuação à direita, usando o espaço livre atual. Andar, pontos, inimigos e parcelas de pontuação em linhas compactas, rótulos e valores próximos. Não esticar uma linha de nome/valor sobre toda a largura do painel.
- Abaixo, atributos finais em dois grupos lado a lado: recursos/atributos e resistências. Margens/colunas numéricas consistentes; rótulos longos quebram sem sobrepor valores.
- Equipamentos em grade de duas colunas: categoria/nome, nível/raridade e efeitos bem separados. Nome longo e muitos extras podem ampliar o cartão, sem truncar efeitos relevantes. Tratar seis slots e o acessório extra Goblin, preservando a categoria real.
- Habilidades em lista compacta após equipamentos; manter os cinco ou seis slots e indicação de inicial/vazio.
- Avisos de armazenamento/importação reservam espaço próprio; não sobrepor a build. Rolagem pertence ao conteúdo; cabeçalhos e abas permanecem acessíveis. Em largura pequena, reduzir para uma coluna quando necessário, em vez de esmagar textos.

Os mesmos detalhes de partida aparecem nas abas Pontuação, Profundidade e Histórico. Não construir layouts incompatíveis por aba.

## Tradução e dados existentes

Separar strings de apresentação de lógica de ranking. Usar chaves de tradução e parâmetros para números/data, sem concatenar gramática portuguesa fixa. Adaptar o subconjunto chinês antes de disponibilizar as novas palavras. Medir rótulos reais, inclusive alemão/francês/russo e mensagens de erro, com as fontes finais.

Não alterar pontuação, retenção, ordenação, desempates, importação/exportação nem os snapshots de build. Datas devem ser formatadas na apresentação a partir do timestamp preservado. Valores visíveis continuam inteiros arredondados para baixo. Não regravar históricos para traduzir nomes: preferir IDs conhecidos no renderizador e conservar o nome salvo como fallback para registros antigos/desconhecidos. Tratar nomes de raça/classe/item/habilidade/título sem misturar tradução de conteúdo com recálculo da run.

## Conferência prevista e conclusão

Validar lista vazia, muitas partidas, nomes longos, vários extras/slots, seis habilidades, alertas, importação, teclado e retorno ao menu. Conferir os sete idiomas em dimensões representativas e repetir ranking.cjs/ranking-integracao.cjs, proteção de dados e navegação. Revisão visual somente no navegador interno; se indisponível, informar a limitação e distinguir métricas/Canvas de teste nativo.

Na entrega, atualizar docs/ranking, capítulo de interface, matriz, pendências, STATUS e revisão da Principal, distinguindo local/frentes/publicado. Não iniciar a tela seguinte nem publicar automaticamente.
