# Ornamento e posição dos cabeçalhos — 11/12/2026

P-CABECALHOS-ORNAMENTO-POSICAO-20261211. **Aplicado somente na Principal, validado localmente; aparência nativa/aceite da aplicação pendentes.** Confirmação do usuário: completar o ornamento inferior de Ranking/Como jogar e centralizar o conjunto na faixa acima de cada moldura. Supera apenas a posição/composição desses dois títulos da [entrega tipográfica](../tipografia-cabecalhos-a-20261211/README.md).

`screen-header.css` reutiliza `assets/catalog/skills/divider.png` sob as letras, sem gerar outra arte. O conjunto fica centralizado em relação à faixa de cabeçalho própria de cada fundo, acompanhando a altura real da tela: Ranking usa centro em5,58% da altura e grupo106unidades; Como jogar usa9,78% e grupo116. O título das instruções desce aproximadamente24px numa tela de1160px de largura; antes começava no topo. Retornos permanecem na posição anterior.

O Ranking tem uma faixa mais estreita: canvas decorativo em95% da escala anterior, preservando família, desenho e material da opçãoA. Essa redução discreta evita sobreposição do descendente de Rangliste com o diamante. Como jogar mantém a escala da fonte. Catálogo não alterado. Textos/traduções/JavaScript/fontes/ações/conteúdo e dimensões das telas preservados. Letras e ornamentos laterais continuam com o comportamento anterior; o novo detalhe inferior é somente decorativo.

## Evidência proporcional

`render.cjs` compõe os dois cabeçalhos com as fontes e renderizador reais, imagens ativas e escala de1160px. `validation.json`:14máscaras/sete idiomas, zero pixels opacos de sobreposição entre letras e ornamento; folga antes da moldura nas larguras560/700/984/1160. Composições `headers-*.png`, PT/DE/ZH inspecionadas. O verificador conferiu56fontes JS/CSS/HTML protegidos por hash e que a mudança no CSS se limita ao bloco adicional dos cabeçalhos. Fonte/material e lógica não mudaram; não houve repetição de testes de combate ou catálogos sem vínculo com este ajuste.

A primeira medição colocou o ornamento em coordenadas1x numa máscara2x e foi corrigida antes da avaliação. A checagem correta detectou sobreposição real emRangliste com a escala100%; corrigida para95% no Ranking e repetida nos sete idiomas. Não foi alterada expectativa para aceitar sobreposição.

São composições Canvas e inspeção do CSS, não capturas de navegador. O navegador interno permanece indisponível conforme tentativa da tarefa imediatamente anterior; não houve nova tentativa redundante ou contorno externo. Conferência nativa e avaliação do usuário continuam pendentes. Sua captura real anterior é a evidência do defeito corrigido.

## Continuidade e reversão

Backup seletivo8arquivos noGit privado, `codex-backups/cabecalhos-ornamento-posicao-20261211/base.json`; restaurar somente o bloco novo de screen-header.css e registros correspondentes após conferir alterações posteriores. Catálogo, fontes, scripts, artes e retornos anteriores preservados. `final-checks.json` identifica os hashes finais e manifesto jogável. Sem subagentes, sincronização das frentes, commit ou push.

Registro de padrão: CABECALHO/v3 complementa a composição com ornamento inferior e centralização na faixa real; TIPOGRAFIA-TITULO/v1 continua sendo a opçãoA. Não autoriza aplicar automaticamente a outras telas.
