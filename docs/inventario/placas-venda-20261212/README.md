# Placas e área de venda — 12/12/2026

P-INVENTARIO-PLACAS-VENDA-20261212. O usuário aprovou a padronização visual com “pode”. Principal local em 1439160, com alterações locais anteriores preservadas.

## Resultado

- Equipamento e Mochila usam a placa sem texto de Organizar, com Lora, texto editável e 319 × 61 unidades no painel de referência. Equipamento fica centralizado sobre os espaços da esquerda. Mochila acompanha a linha de Organizar.
- Na interface de PC, a área de venda mantém as 421 × 113 unidades de antes. A pedra rebaixada fica dentro de um bisel de bronze. O ícone decorativo e as bordas ignoram eventos do ponteiro. Um arrasto válido realça a borda e mostra o preço já calculado pelo jogo. Continuam valendo a proteção e os 30 espaços.
- [Amostra técnica em português](amostra.png) com a área em repouso e durante o arrasto de um item épico. [Textos longos](idiomas.png) com francês e russo. Composições em Canvas do trecho superior, usando as artes locais e dados ilustrativos. A revisão não teve acesso ao arquivo local pelo navegador interno. Faltam conferência visual nativa e aceite do usuário.

## Evidências e reversão

Ajustados inventory-desktop.css, assets/inventory-coin-pouch.svg e validation/inventario-moldura.cjs. A proporção original da placa é 608 × 116. O teste verifica a altura arredondada, a separação dos componentes e o tamanho da área de venda. Medidas em 632, 910 e 1298 px, 238 verificações de largura com sete idiomas, três preços e proteção. Verificada a cobertura de 369 caracteres chineses.

Passaram em Node inventario-moldura, venda-itens, inventario-organizar, inventario-protecao, inventario-idiomas e inventario-comparativo, todos em validation/. Sem mudanças nos eventos, nas regras, no tamanho do painel ou nos equipamentos. Sem publicação ou integração.

Para reverter, remover só o estilo desta etapa, seu ícone e os testes e registros correspondentes. Preservar os estilos anteriores da organização e da proteção. As assinaturas de entrada estão em .git/codex-evidence/inventario-placas-venda-20261212/before.json.
