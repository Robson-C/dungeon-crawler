# Boneco de Neve / Aventureiro — três identidades

F2-NEVE-PREVIA3-20261205, Frente 2, 05/12/2026. Atribuição expressa do usuário transmitida pela Principal e confirmada na fonte central `docs/arte/COORDENACAO_SPRITES_20261205.md` da Principal. Esta frente assume somente snowman; Demônio está reservado pela Principal.

**Estado: A — Clássico escolhida explicitamente pelo usuário (resposta a).** Arquivo/hash congelados em selection.json. Produção das dez classes autorizada e iniciada, sem novos gates por classe/lote. Detalhes em docs/arte/NEVE_DEZ_20261205.md e STATUS da Frente2. As três prévias permanecem intactas como histórico; não são atlas de animação.

| Opção | Construção e personalidade |
| --- | --- |
| A — Clássico | Cabeça de neve arredondada, olhos de carvão, sorriso pontilhado, corpo compacto e expressão curiosa |
| B — Glacial | Cabeça oval com planos de gelo, proporção mais esguia, pequenas cristas naturais de neve e olhar atento |
| C — Robusto | Cabeça mais larga de neve compacta, sobrancelhas marcadas, braços/torso fortes e expressão confiante |

Mesma pose neutra três-quartos para a direita, traje de Aventureiro, capa ferrugem/verde oliva/couro marrom e pintura 2D moderadamente estilizada. Neve nos rostos/braços/dedos expostos; sem pele ou cabelo humanos. Mãos vazias, arma será separada no runtime futuro. Nariz curto de cenoura e olhos escuros identificam a raça. As diferenças de corpo/rosto não representam novos atributos ou equipamentos.

Referência aprovada de roupa/pose/acabamento: `references/human-adventurer.png`, copiada da referência sincronizada de Esqueleto. Nenhuma arte racial snowman própria foi encontrada nos ativos: o runtime ainda usa fallback humano, que permanece intacto nesta etapa.

## Fontes e inspeção

Geração pelo `image_gen` integrado, uma chamada por variante, sem CLI/API/subagentes. Prompts completos, referência e função, caminhos originais de geração, hashes, dimensões, bounds e reduções em [prompts.json](prompts.json). Fontes finais `a-classico.png`, `b-glacial.png`, `c-robusto.png` copiadas exatamente dos resultados. Uma correção da B removeu névoa/fantasma indevido acima da cabeça; a tentativa rejeitada e o prompt de limpeza estão registrados, sem modificar corpos por código.

[Comparação A/B/C](comparacao.png). Reduções proporcionais de figura inteira em `reducoes/`, alturas 112/56/21 pixels. Recorte/escala/composição apenas: não desenhar, recolorir, deformar ou animar membros por script.

Inspecionados figuras completas e comparativo: pose, mesma roupa/paleta, cabeça/dedos de neve, personalidade, ausência de armas/partes humanas, ausência de cortes no topo/solas/capa, transparência e leitura reduzida. As três diferenças são visíveis na seleção; em 21 pixels os detalhes finos diminuem e a silhueta/paleta são a identificação principal.

```powershell
node previews/races/snowman-20261205/preparar.cjs
```

Passaram fonte grande/alfa verdadeiro/margens/figura não vazia, reduções proporcionais e preservação por SHA256 de nove arquivos ativos: index/gameplay-art/game/character-rules/items/abilities/inventory/catalog/style. [Recibo](validation.json) e [base efetiva](base.json). Sem runtime alterado, não há novo teste de animação/armas ou alegação de playtest. Navegador interno não utilizado; inspeção de PNG local não equivale a reprodução nativa do jogo.

## Continuidade após escolha

Congelar a escolha com arquivo/hash e produzir Aventureiro, Guardião, Elementalista, Alquimista, Berserker, Curandeiro, Ferreiro, Estudioso, Monge e Acumulador. Manter identidade racial e pelo menos um detalhe próprio de rosto/gelo/acessório em cada classe, sem esconder a raça ou alterar suas regras. Referências técnicas: ESQUELETO_DEZ_20261205 e DRAGAO_DEZ_20261205, empacotadores/atlases atuais.

Antes de aplicar, capturar preservação das outras 90 origens. Fontes inteiras por pose, 8 direções/45 poses/8 laterais; atlas 2880×1440 e 2560×288/células320×288; medir punhos anatomicamente e verificar contato com as 25 armas atuais. Integrar seleção/mundo/inventário/HUD/Isca com registros snowman mínimos. Ajustar `characterAppearance` somente para perfis snowman registrados, conservando fallback de classes ainda não prontas e robot/anomaly. Reservas e fechamento serão atualizados por etapa no STATUS próprio, consultando o da Principal.

Base: estado efetivo sincronizado P-SINCRONIZACAO-20261205 indicado por codex-integration-base.json, incluindo arquivos locais, não apenas HEAD76fee44. Nenhuma integração, commit ou publicação nesta tarefa; outras worktrees não foram editadas.
