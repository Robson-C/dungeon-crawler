# Chaos Crawl · versão consolidada de 18/12/2026

Base de partida no GitHub e nas duas frentes em 061b568. A Principal mantém o projeto completo. A Frente 2 usa a mesma versão com checkout parcial e registros operacionais próprios. A presença deste arquivo identifica a entrega no histórico. Para confirmar o envio, compare a master local com a referência remota e confira a [versão do site](https://robson-c.github.io/dungeon-crawler/) separadamente.

## Conteúdo

- [Especializações](../../planejamento/ESPECIALIZACOES.md) e [indicador](../../interface/especializacoes-20261216/README.md), recursos, combate, Cura e Maestria.
- A [galeria das nove classes humanas](../../arte/revisao-sprites/humanos-golpes-01/README.md) entrou em be192c7 para avaliação. O [visor de sprites](../../../visor-sprites.html) já estava na versão anterior e exibe as animações ativas.
- [Cura e oito golpes do Humano Aventureiro](../../integracoes/cura-humano-20261215/README.md). As 120 entradas da entrega da Frente 2 coincidiram com o manifesto de origem. A espera assíncrona da regeneração já estava na Principal. [Histórico da origem](../../frentes/20261218-historico/frente2/REVISAO_OPERACIONAL.md).
- [Esqueleto e Fantasma](../../balanceamento/racas-20261217/README.md), [saque perto da escada](../../referencia/06-itens-e-equipamentos.md) e [fichas dos inimigos](../../referencia/08-inimigos-e-chefes.md). A skill do projeto agora orienta a conferência das bases e do crescimento entre andares.

## Validação na Principal

Passaram 21 verificações em Node com DOM e Canvas simulados. Elas cobrem especializações, atributos, regeneração, Cura, origens, indicador, idiomas, golpes diagonais, coleta, perfis, progressão e chefes. Os testes usaram pré-carga reduzida de imagens conforme o cenário. Registros privados em codex-evidence/P-SYNC-20261218. Sem partida manual ou avaliação da dificuldade dos andares seguintes.

## Sincronização da Frente 2

A [versão funcional bf18df1](https://github.com/Robson-C/dungeon-crawler/commit/bf18df12dcd1d49bc7690a24d49b625f1519e263) reúne 222 arquivos alterados. A Frente 2 avançou a partir de 061b568 na própria branch. Os 963 arquivos de execução coincidiram com a Principal, descontadas as terminações de linha. Foram preservados cinco documentos de trabalho, entre eles os registros próprios de status e revisão. O conjunto reduzido inclui o módulo e a imagem do indicador de especialização.

Passaram seis verificações na cópia reduzida com scripts da Principal. Inicialização e desenho de uma cena com Humano Aventureiro, especializações, Maestria, indicador, Esqueleto e Fantasma e pouso de itens perto da escada. A simulação da cena carregou 456 imagens. FontFaceSet indisponível no simulador, sem validação visual nativa.

A referência de produção é a master do [GitHub](https://github.com/Robson-C/dungeon-crawler). Para verificar a versão em outro PC, confira se bf18df1 é ancestral da master recebida. O registro do envio e do GitHub Pages fica no Git privado da Principal em codex-evidence/P-SYNC-20261218, separado dos resultados de teste.

## Continuidade

O [planejamento](../../../PLANEJAMENTO_COMPARTILHADO.md) orienta a avaliação dos andares 2–5, seguida de progressão, itens e títulos. As medições anteriores continuam datadas. Antes da versão definitiva, permanecem as [pendências](../../referencia/PENDENCIAS.md), incluindo a retirada das amostras de desenvolvimento do ranking.
