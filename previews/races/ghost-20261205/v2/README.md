> **B Marcado pela luta escolhido:** dez classes completas e ativas nesta Frente2; relatório em docs/arte/FANTASMA_DEZ_20261205.md. As indicações de aguardar escolha abaixo são histórico da prévia, já superado.

# Fantasma V2 — persistência

Frente2, 05/12/2026. Escopo revisado e confirmado pelo usuário: transparência no corpo E roupas, expressão/postura de garra e apego à existência, traje gasto e silhueta de classe preservada. Três prévias concluídas; **aguardam escolha explícita**. Após escolha, dez classes completas já autorizadas; não iniciar antes.

| Opção | Identidade |
| --- | --- |
| A — Desafiador | Olhar firme, recusa em desaparecer |
| B — Marcado pela luta | Rosto marcado, desgaste visível e vontade intacta |
| C — Obstinado | Mandíbula cerrada, expressão mais dura |

`comparacao.png` mostra as três e reduções112/56/21px. `transparencia-fundos.png` mostra cada uma sobre fundos claro/escuro. Todas inspecionadas: figura inteira, mãos vazias, solas/cabelo/capa sem cortes, pintura comparável e expressões firmes. Leitura pequena preserva silhueta/contraste; microdetalhes faciais exigem retrato maior.

## Fontes e transparência

`prompts.json` contém prompts completos, referências, caminhos originais/locais e SHA256. Geração integrada, uma chamada por variante. Três edições adicionais de opacidade em `*-alfa.png` com prompt/recibos em `correcao-alfa-prompt.json`; nenhuma dessas fontes foi apagada. V1 permanece na pasta superior.

**Limitação constatada:** gerador entregou fundo transparente e bordas atenuadas, mas grandes interiores de roupa permanecem predominantemente opacos. A tentativa de edição não resolveu isso. Retidas as V2 originais pela pintura mais nítida. A transparência uniforme é demonstrada pela composição Canvas da figura inteira com opacidade0,7; pixels e alfa dos PNGs originais permanecem intactos. `render-policy.json` registra o tratamento previsto para os futuros renderers, ainda não aplicado ao jogo. Não confundir fonte intrinsecamente translúcida com alfa do desenho final, nem atenuar duas vezes. Revisar separadamente armas, retrato, inventário, mundo e multiplicação de Isca após escolha.

## Conferências executadas

- `node previews/races/ghost-20261205/v2/preparar.cjs`: três fontes/margens/alfa de fundo, nove reduções;104arquivos ativos e três fontesV1 preservados porSHA256.
- `node previews/races/ghost-20261205/v2/conferir-render.cjs`: todos os interiores/roupas finais parcialmente transparentes, alfa máximo179/255, fundos compostos sem alterar fontes.
- Sintaxe dos scriptsV2 e `git diff --check`.
- Inspeção visual das três figuras, comparação reduzida e prova claro/escuro.

`transparencia.cjs` é diagnóstico da fonte: **retorna falha esperada** porque exige alfa parcial no próprio PNG, inexistente de maneira ampla. `transparencia.json` guarda a medição da edição; `render-validation.json` é a validação do desenho final escolhido. Uma medição inicial tratou máscaraRGB como canal único, foi corrigida com greyscale e assert de comprimento antes de concluir; os números incorretos não são evidência de aprovação. Recibos ausentes foram recuperados após igualdadeSHA256 com originais gerados, não inventados.

Base efetiva sincronizada05/12 mais entregas locais Snowman/Robot, não somenteHEAD76fee44. Nenhum runtime/regra/arte ativa modificado, nenhuma animação ou teste25armas alegado, nenhum playtest nativo. Principal/Vampiro/Demônio preservados, sem integração/publicação/commit/push. Reversão seletiva somente pastaV2/registros próprios. Não reexecutar inicializadores/recebimentos históricos para trocar arquivos concluídos.
