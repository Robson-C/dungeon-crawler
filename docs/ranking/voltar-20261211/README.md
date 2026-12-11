# Voltar do ranking e conferência de dimensões — 11/12/2026

**Principal local, sem sincronização, commit ou publicação.** O pedido “confira isso e mude o botão para um padrão” confirma a proposta anterior de usar no Voltar a placa sem texto de Instruções. Conferir dimensões foi uma investigação separada; não alterou o tamanho da tela.

## Botão aplicado

Somente o estilo de `#ranking-back` em `ranking.css` mudou. Reutiliza **o próprio arquivo aprovado** `assets/menu/help-blank.png`, sem redesenhar ou alterar pixels. Proporção original454:84 preservada na caixa310×57,3568unidades do ranking; o botão antigo comprimido usava uma imagem688:112 em caixa245×64.

Texto HTML traduzido, Lora e fallback chinês existentes; relevo curto igual ao menu. Fundo e texto separados por pseudo-elemento. Hover/foco clareiam apenas a arte recortada, com o mesmo formato de Instruções; foco também sublinha o texto, sem outline retangular. Rótulos e funcionamento de Voltar não foram alterados. Imagens antigas preservadas no repositório, mesmo quando deixam de ser dependência do pacote jogável.

Não foram alterados menu, moldura/cenário, dimensões da tela, rolagem, seleção, dados, combate, outros botões ou outras frentes. Impeccable aplicada como refinamento da identidade existente, sem geração de arte ou execução de engine/subagentes.

## Conferência de dimensões — somente leitura

Ambos os painéis usam a mesma largura de `main`, limitada a1.160px,94vw e altura disponível. Em largura de viewport até375px, a regra comum passa a98vw; janelas baixas usam o mesmo ajuste de margem disponível. Não existe uma regra que estreite apenas o ranking.

As **alturas são diferentes**:

- Menu: `((largura − 12) × 4/7) + 12`, definida em style.css.
- Ranking: `largura × 941/1672`, proporção de sua imagem/painel em ranking.css.

| Largura comum | Altura do menu | Altura do ranking | Diferença |
| --- | --- | --- | --- |
|560px|325,14px|315,17px|9,98px|
|700px|405,14px|393,96px|11,18px|
|984px|567,43px|553,79px|13,63px|
|1.160px|668px|652,85px|15,15px|

São valores derivados das regras CSS atuais, não medidas de uma captura nativa. A moldura interna própria do ranking também ocupa parte da imagem; o menu usa fundo até a borda. Igualar alturas seria um ajuste de layout separado, não executado por este pedido de conferência.

## Validação e evidências

- [Validação do botão e dimensões](validation.json): proporção sem deformação,42medidas dos sete rótulos em seis larguras, alpha/shape compartilhado, hover/foco declarados, retorno ao menu nos sete idiomas e snapshots preservados.14arquivos/artes protegidos porSHA256.
- Comparação do CSS anterior/atual confirma alteração restrita ao botão; formato/altura/largura dos painéis e fileiras intactos.
- Ranking-idiomas(21vistas), ranking-rolagem(5.000registros/24linhas montadas) e ranking-tooltips(84aberturas/7idiomas) passaram após a troca.
- [Estados em Canvas](button-states-canvas.png): normal/hover/foco e sete idiomas com fontes/arte reais. [Ranking PT](ranking-pt-canvas.png), [Ranking DE](ranking-de-goblin-canvas.png) e [recibo Canvas](visual-canvas.json) usam a placa atual. Prévia aproximada, não screenshot de CSS.
- Sintaxe/diff-check,12backups e hashes/manifesto conferidos no fechamento em `final-checks.json`.

A conferência CSS nativa de hover/foco permanece pendente pelo bloqueio conhecido do protocolo local no navegador interno; não houve contorno por outro navegador, servidor ou controle do PC. Os testes locais e Canvas não substituem essa conferência.

## Retomada e reversão

Backup seletivo de12arquivos e14hashes de preservação no Git privado: `codex-backups/ranking-voltar-20261211/base.json`. Para reverter o botão, restaurar somente os seletores específicos anteriores depois de conferir alterações posteriores; não restaurar toda a worktree nem apagar assets históricos. Documentação/testes acompanham a entrega. Reserva encerrada no fechamento; próximo passo é avaliação visual local pelo usuário. Tamanho das telas permanece como diagnosticado.
