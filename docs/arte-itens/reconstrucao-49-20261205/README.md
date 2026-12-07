# Reconstrução das 49 fontes do catálogo — 05/12/2026

**Concluída e ativa somente na Frente 2.** Usuário confirmou a produção completa em sete lotes de sete, sem amostras ou aprovações intermediárias. Base `76fee4473b5abc149f717949411ddacdc630b4d8` mais entregas locais anteriores. Sem integração, commit ou publicação.

O problema era a fonte: o cutelo e outros 48 desenhos vinham de sprites pequenos. Igualar o canvas ou ampliar esses pixels não recuperava detalhes. Foram produzidas 49 pinturas maiores pelo `image_gen` integrado, usando cada desenho antigo como referência de identidade e estilo. Não são originais antigos recuperados nem cópias pixel a pixel.

## Aplicação

| Lote | Quantidade | Resultado |
| --- | ---: | --- |
| Armas A | 7 | Sabre, cristal, lança, adaga de osso, dois machados e maça |
| Armas B | 7 | Martelo, serrilhada, obsidiana, foice, tridente, lança de osso e cutelo |
| Elmos | 7 | Diadema, máscaras, elmo, capuzes e touca |
| Armaduras | 7 | Malha, escamas, brigantina, colete, ossos, manto e avental |
| Botas | 7 | Sete pares preservando a construção original |
| Colares | 7 | Cordões, correntes e pingentes preservados |
| Anéis | 7 | Materiais e engastes preservados |

Cada lote foi comparado visualmente com os originais no mesmo tamanho visível, antes de aplicar. Foram conferidos silhueta, proporções, paleta, materiais, detalhes identificadores, transparência e margens. Uma tentativa do colete carmesim trouxe uma fivela extra; foi rejeitada e refeita com duas fivelas acima da cintura e uma no cinto. O cutelo conserva os três rebites verdes e um furo; o tridente conserva três pontas; os colares/anéis mantêm seus componentes.

As 49 mestras são 1024×640 para armas e 1024×1024 para equipamentos, normalizadas proporcionalmente por redução. Fontes originais geradas, prompts completos, referências, hashes, normalização e inspeções estão em [producao.json](producao.json), `geracao-*.json`, `fontes/` e `mestras/`. O registro central é `catalog-item-sources.json`, status `faithful-reconstructed-master` com origem anterior preservada.

**147 arquivos ativos reexportados:** detalhe raiz, cópia do detalhe consumida pelo catálogo e cartão para cada um dos 49 itens. Detalhes WebP qualidade 92, limite 600×420, alpha e proporção preservados, sem ampliação. Cartões 138×140 mantêm a moldura e o posicionamento existentes.

**Preservados por SHA256:** todos os 75 sprites de runtime, todos os detalhes/cartões dos outros 26 itens e o código de jogo/HTML/CSS/definições registrado na base. Nomes, atributos, empunhaduras, itens no chão, inventário e armas na mão não foram alterados. Não foram produzidas habilidades ou sprites da Principal.

## Inspeção

[Grade final com os 75 cartões](grade-final.png) · [Cutelo comparado com cenoura/peixe e antes/depois](comparacao-final.png).

As sete pranchas `revisao-armas-a.png`, `revisao-armas-b.png`, `revisao-head.png`, `revisao-armor.png`, `revisao-boots.png`, `revisao-necklace.png` e `revisao-ring.png` mostram original à esquerda e reconstrução à direita. São evidências de inspeção local, não prévias pendentes de aprovação nem screenshots de navegador.

## Peso e carregamento

| Arquivos | Bytes |
| --- | ---: |
| 75 sprites de runtime, iguais à base | 1.136.236 |
| 49 detalhes antigos | 425.398 |
| 49 detalhes novos | 2.200.002 |
| 75 detalhes após a aplicação | 3.023.294 |
| 75 cartões após a aplicação | 2.855.618 |
| 49 fontes + mestras offline | 104.895.200 |

O catálogo passa a ter aproximadamente 2,88 MiB de detalhes no total, e o aumento dos 49 detalhes é de aproximadamente 1,69 MiB. As fontes/mestras maiores ficam na produção offline; não são solicitadas pelo jogo. As cópias raiz dos WebP são entradas da preparação, não uma segunda imagem referenciada pela ficha. Tamanhos de arquivos não medem memória decodificada/GPU ou desempenho.

## Verificação e reprodução

Passaram `validation/catalogo-resolucao.cjs`, `validation/catalogo-49-integridade.cjs`, `validation/catalogo-menu.cjs`, sintaxe dos preparadores/testes e `git diff --check`. A verificação de resolução percorre os 75 itens e reproduz em memória os 49 mestres e seus detalhes diretamente da fonte, conferindo hashes, dimensões, alpha e escala sem ampliação. A integridade compara 161 arquivos preservados e as 75 definições com a base anterior à tarefa. O catálogo completo percorre 75 itens, 15 habilidades e 24 perfis de inimigos, incluindo filtros, páginas, retorno e início de partida.

Resultados: [resolução](resolucao.json), [integridade e peso](integridade-peso.json), [catálogo](catalogo-menu.json). O teste de interface usa Canvas e DOM simulado. Navegador interno nativo indisponível; não se afirma playtest ou medição de layout nativo. Não foi necessário repetir poses de combate, pois sprites, empunhaduras e renderer permaneceram iguais por hash.

```powershell
node tools/prepare-catalog-details.cjs --rebuild-masters
node validation/catalogo-resolucao.cjs
node validation/catalogo-49-integridade.cjs
node validation/catalogo-menu.cjs
```

O preparador padrão agora cobre as 19 fontes recuperadas e as 49 reconstruídas; as sete armas da revisão anterior continuam no preparador específico. `--only=id1,id2` seleciona itens. `--rebuild-masters` usa os originais já copiados para o projeto e verifica o hash, sem depender do diretório pessoal de geração. Os scripts `preparar-lote.cjs` e `aplicar-lote.cjs` registram a produção por lote e exigem inspeção local antes de aplicar; não iniciam novas gerações automaticamente.

## Estado do conjunto e limites

Agora há 7 mestras da revisão de armas, 19 fontes recuperadas e 49 fontes reconstruídas. Não restam itens no status de fonte maior ausente. Entretanto, os 15 equipamentos antes recuperados do atlas conservam a resolução nativa de aproximadamente 216–257 pixels em canvas 320×320: não foram repintados nem promovidos artificialmente a 1024. Os 26 itens anteriores eram explicitamente fora deste escopo.

Integração pela Principal continua separada. Comparar com a base comum e importar a entrega concluída, preservando os registros próprios de cada frente. Reversão seletiva pelos 49 derivados, registro de fontes/preparadores e documentação desta tarefa; nenhum reset, stash, backup integral ou alteração de outra worktree foi realizado.
