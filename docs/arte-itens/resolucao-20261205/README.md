# Resolução dos itens e versões leves — 05/12/2026

> Relatório histórico da recuperação de 19 fontes. A produção posterior dos [49 restantes foi aprovada e concluída](../reconstrucao-49-20261205/README.md), sem alterar os 26 itens anteriores. Os números e pendências abaixo descrevem o fechamento anterior à reconstrução, não o estado final atual.

Frente 2, base `76fee44` mais entregas locais. Autorizado pelo usuário: fontes de qualidade para o catálogo, mantendo versões pequenas no jogo. Aplicação somente nesta worktree, sem integração ou publicação.

## Resultado efetivamente aplicado

| Grupo | Quantidade | Estado |
| --- | ---: | --- |
| Armas da revisão anterior | 7 | Fontes nativas e mestras 1024×640 já registradas; arquivos ativos preservados nesta etapa |
| Peixe, cenoura, pá e frigideira | 4 | Detalhes e cartões refeitos diretamente das fontes originais 1586×992, sem redesenho |
| Equipamentos recuperados do atlas original | 15 | Recortes de aproximadamente 216–257 pixels, superiores aos ícones antigos de cerca de 100 pixels; detalhe e cartão reexportados sem ampliar a fonte |
| Outros itens | 49 | Fonte maior ainda não localizada: 14 armas e 35 equipamentos. Desenhos, detalhes e sprites atuais preservados |

**Não estão todos em alta resolução.** O processo de exportação está definido para os 75, mas 49 continuam limitados pela fonte disponível. Uma interpolação para 600 pixels não resolveria essa limitação e não foi aplicada.

[Comparação das quatro armas](comparacao-detalhes.png) · [Comparação de equipamentos](comparacao-equipamentos.png) · [Integridade e peso](integridade-peso.json) · [Validação das fontes](resolucao.json).

## Separação entre fonte e jogo

- As fontes e mestras de produção são referências dos preparadores offline; as novas mestras não são solicitadas pelo jogo.
- Todos os 75 ícones de runtime ficaram idênticos por SHA256: armas 256×160, equipamentos 128×128. Nenhuma alteração na arma na mão, chão, inventário, empunhadura, animação ou alcance.
- A grade conserva cartões 138×140 e a moldura aprovada. Os 19 cartões atualizados usam o mesmo desenho de uma fonte melhor.
- O detalhe da ficha é WebP de até 600×420, com proporção preservada e recorte alpha curto. Os equipamentos recuperados conservam sua resolução nativa: não se esticam recortes de 250 pixels para fingir uma mestra de 1024.
- O atlas antigo `assets/inventory-items-painted.png` já fazia parte do projeto. Seus pixels aprovados foram recortados para recuperar 15 fontes, sem gerar nova pintura. Seu uso anterior na interface permanece intacto.

## Peso medido

Os 19 detalhes passaram de 293.004 para 578.102 bytes: acréscimo de **285.098 bytes, aproximadamente 278 KiB**, somando uma cópia de cada detalhe realmente usado pelo catálogo. Os quatro detalhes de armas, isoladamente, aumentaram cerca de 9 KiB.

Os 75 detalhes do catálogo somam 1.248.690 bytes, aproximadamente 1,19 MiB. Os 75 sprites usados pelo jogo continuam somando exatamente 1.136.236 bytes, aproximadamente 1,08 MiB, sem alteração nesta etapa. O repositório conserva também a cópia raiz dos detalhes para preparação, mas o catálogo referencia somente `assets/catalog/items/detail-<id>.webp`; não se deve contar as duas cópias como duas imagens distintas da ficha carregadas pelo jogador.

Esses valores são tamanho de arquivo, não uma medição de memória de imagem decodificada ou um benchmark de desempenho. Os scripts runtime/HTML/CSS foram preservados; não se adicionou um carregamento global das fontes grandes.

## Registro e reprodução

`catalog-item-sources.json` na raiz registra os 75 itens: fonte, status de recuperação, recorte quando aplicável, mestra disponível, SHA256, qualidade WebP e dimensões/bytes do detalhe. A lista explícita dos 49 limitados usa `higher-resolution-source-not-located`, evitando confundi-los com itens já corrigidos.

As 19 fontes recuperadas ficam em `docs/arte-itens/fontes-preservadas/mestras/`:

- Quatro mestras 1024×640 derivadas proporcionalmente das fontes individuais, sem ampliação.
- Quinze canvases 320×320 contendo os recortes nativos do atlas com folga transparente. O tamanho do canvas não inventa pixels no desenho.

```powershell
node tools/prepare-catalog-details.cjs --rebuild-masters
node validation/catalogo-resolucao.cjs
node validation/catalogo-menu.cjs
```

O preparador padrão atualiza somente os 19 recuperados; `--only=id1,id2` permite seleção. `--rebuild-masters` reproduz as fontes recortadas a partir dos originais locais e confere o hash esperado. Sem essa opção, confere e usa as mestras existentes. A opção de reconstrução é restrita às fontes recuperadas; as sete mestras aprovadas continuam sob o preparador específico da revisão de armas.

`prepare-catalog-items.cjs` usa o registro para selecionar a fonte melhor. Os caminhos legados `prepare-new-weapons.cjs` e `prepare-catalog-art.cjs` também respeitam o registro na preparação do detalhe, evitando restaurar a ampliação do sprite pequeno. Itens sem fonte melhor mantêm o caminho legado sem ampliação artificial.

## Verificações e limites

- Conferidos os 75 arquivos, dimensões, transparência, fontes, cópias do detalhe, cartões, SHA256 e ausência de ampliação.
- Quinze recortes comparados aos pixels do atlas, mantendo a pintura original. A preparação inicial por composição introduzia arredondamento de cores; foi substituída por recorte e padding, e a comparação passou sem mudar a fonte.
- 75 sprites, definições, código do jogo, CSS e as sete artes anteriores mantiveram seus hashes. Apenas 19 conjuntos de detalhe/cartão foram reexportados.
- A reconstrução das 19 mestras e de 57 arquivos de catálogo reproduziu os mesmos hashes.
- `catalogo-resolucao.cjs` passou e verifica também que os scripts runtime não referenciam as novas fontes de produção.
- O teste completo do catálogo foi executado após a preparação final; resultados no status/revisão da tarefa.
- Comparações locais de detalhe/grade foram inspecionadas. Canvas e DOM simulados não substituem playtest ou screenshot nativo do navegador.

Nenhum redesenho novo, habilidade, regra, nome, ID, atributo ou drop foi alterado. Para os 49 itens restantes, a próxima etapa depende de localizar os originais de maior resolução ou aprovar uma produção específica que preserve suas identidades; não há autorização automática para refazer todo o conjunto.
