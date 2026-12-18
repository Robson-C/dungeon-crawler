# Vigor total do herói · 15/12/2026

Aplicado e testado na Principal local em `061b568` com a [redução de regeneração em combate](../regen-20261214/README.md). A [regra ativa](../../referencia/02-atributos-e-recursos.md) conta os dez primeiros pontos uma única vez. A Armadura vem das definições iniciais e dos bônus diretos. A Frente 2 e o GitHub não receberam esta etapa.

## Vitórias no andar 50 com exploração completa

Cada coluna conta séries vencidas de cinco inimigos comuns em 56 cenários. O intervalo é o tempo entre inimigos. O primeiro controle já inclui a redução de regeneração em combate.

| Distribuição | Antes, 1 s | Ensaio só nível, 1 s | Vigor total, 1 s | Antes, 10 s | Vigor total, 10 s |
|---|---:|---:|---:|---:|---:|
| Força | 19 | 19 | 1 | 43 | 33 |
| Vigor | 56 | 18 | 7 | 56 | 56 |
| Poder | 10 | 10 | 1 | 44 | 35 |
| Equilibrada | 35 | 17 | 3 | 56 | 42 |

O ensaio intermediário dava 5 de Vida e zero Armadura apenas por ponto de nível, preservando o rendimento antigo dos itens e das origens. Foi reproduzido em memória com os arquivos anteriores. A implementação aprovada considera o Vigor de todas as fontes. Mesmo sem investir pontos de nível em Vigor, Força e Poder passaram de 391 para 262 de recurso vital médio e de 38,55 para 33,29 de Armadura média nessa amostra. As quatro distribuições usam a mesma política de equipamento. A reserva do Fantasma é a Energia.

**Leitura para balanceamento.** A sequência rápida ficou especialmente difícil para as distribuições ofensivas. Vigor ainda completou todas as séries da rota completa com intervalo de 10 s. O equilíbrio segue em avaliação. Nenhuma compensação adicional foi aplicada.

## Método e limites

[Dados agrupados](comparacao.json) com sementes, origens, duas rotas e andares 1, 15, 30 e 50. Conferidos o pareamento das séries e a igualdade da progressão, alvos, níveis, arma, quantidade de habilidades, Força e Poder nos duelos. Mesma seleção de equipamento do [diagnóstico base](../diagnostico-20261213/README.md). Não há garantia de cinco habilidades, ao contrário do ensaio específico de Vontade.

O controle de 1 s e os duelos anteriores vieram dos arquivos de P-REGEN após o redutor. O controle de 10 s foi executado na versão anterior à edição. A versão nova produziu 39.424 duelos, 19.712 provas defensivas e 1.792 séries por intervalo. O diagnóstico projeta progressão até cada andar, com alvo parado, mira ideal e sem esquiva. Uma série não mede a probabilidade de concluir a partida. Sem teste manual.

Para repetir a versão ativa, executar na raiz do jogo:

```sh
node validation/diagnostico-50.cjs
node validation/diagnostico-50.cjs --series
node validation/diagnostico-50.cjs --series --rest10
node validation/diagnostico-50.cjs --report
```

Os resultados brutos ficam no diretório Git privado em `codex-evidence/P-VIGOR-20261215/after`. O relatório padrão usa 1 s. A opção `--rest10` grava `series10.json` em separado. As colunas históricas no JSON são uma fotografia dos controles desta entrega.
