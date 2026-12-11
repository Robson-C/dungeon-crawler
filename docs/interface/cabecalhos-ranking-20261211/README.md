# Cabeçalhos comuns e moldura do ranking — 11/12/2026

**Principal local: aplicado e funcional testado. Aceite visual do usuário e CSS nativo pendentes. Sem sync, commit ou publicação.** Escopo confirmado: moldura do ranking na família Catálogo/Como jogar; cabeçalhos de ranking e instruções como o Catálogo, com Voltar à esquerda e título central sem placa grande. Informações e sete idiomas mantidos.

## Referências e aplicação

[Padrões vigentes](../../arte/PADROES_INTERFACE.md): CABECALHO/v2 e MOLDURA-PAINEL/v1. Títulos HTML em marfim/dourado, ornamentos laterais reaproveitando assets/catalog/skills/divider.png e sem letras na imagem. Voltar usa a placa sem texto do menu, na mesma posição e proporção nas duas telas. O Catálogo foi preservado; seu cabeçalho pintado serve como referência de composição, não como dependência das traduções. Não foram adicionadas abas às outras telas.

screen-header.css concentra o cabeçalho: título em left32%/width50%, eixo57% como no Catálogo, top1,2%/height10%, fonte70unidades; ornamentos têm ao menos60unidades e intervalos24. Voltar em left4,9%/top2,1%,284×52,5463unidades, proporção454:84. “Central” refere-se ao mesmo eixo do título do Catálogo, à direita do retorno. No russo, só a fonte do retorno passa de25para22 para caber. As funções de idioma, teclado e retorno não foram alteradas.

A placa grande title-basalt-v2.webp das instruções deixa de ser referenciada, mas fontes e artes anteriores permanecem. instructions.css perde apenas o bloco do título; corpo, lista, nota e paginação estão preservados. index.html ganha apenas o import do CSS compartilhado.

## Moldura do ranking e recuos

Nova assets/ranking/table-background-v2.webp,1672×941,285.886bytes: pedra/bronze espessos, duas regiões largas e divisória horizontal. O cabeçalho fica no cenário acima da moldura. Tabela e ficha conservam organização, informações e estilos internos. [Fontes e prompts finais](PROMPTS.md), [recibo da arte](art.json). O primeiro candidato tinha pouco espaço inferior; a segunda geração baixou a borda para acomodar retrato e equipamentos. Fonte1670×941 normalizada para1672×941; WebPquality95, sem blur. Arte antiga preservada.

Altura externa igual à do menu:668px em1160px de largura. Ajustes mínimos para a borda: lista de left5,7%/width88,6% para7%/86%; height40% para38,6%, afastando a divisória. Resumo top15% para16,2%; aviso top11,9% para8,8%, no cabeçalho. Ficha inferior, onze atributos, ícones, colunas, fontes, ordenação, rolagem e tooltips preservados. Sem alterações de dados, pontuação, IndexedDB ou combate.

## Evidências e limites

- [Cabeçalhos](header-validation.json): 55 hashes protegidos,14 medidas de títulos nos sete idiomas, sete retornos e snapshots preservados; geometria560/700/984/1160.
- [Rolagem](scroll-validation.json):5.000 registros, janela24linhas, extremos, teclado, seleção e idioma. Teste reaproveitado em memória com viewport da lista de370px, sem sobrescrever evidência antiga.
- ranking-idiomas21vistas e ranking-tooltips84cartões passaram. [Instruções](instrucoes/functional.json):119visitas, sete idiomas/17páginas, tema/página/foco preservados, sem RNG ou mutação.
- [Composição das instruções](instrucoes/layout.json):119 medições e folga mínima10,49unidades do corpo preservado. [Ranking PT](ranking/ranking-pt-BR-canvas.png), [Ranking DE](ranking/ranking-de-canvas.png) e [Instruções FR](instrucoes/composicoes/fr-hud.webp) inspecionados com artes atuais. São aproximações Canvas, não screenshots de CSS; os renderers históricos podem divergir da quebra e tipografia nativas.

Testes históricos ranking-voltar/instrucoes-padrao descrevem estilos anteriores e podem rejeitar substituições intencionais. Seus backups e expectativas não foram regravados para ocultar essa evolução. O teste novo cabeçalho verifica o padrão atual.

**Pendentes:** CSS nativo, estados, fundo e recuos na escala real; aceite visual do usuário e revisão linguística anterior. O bloqueio local conhecido do navegador interno não foi contornado. Referência aprovada e implementação testada não equivalem a aceite visual da aplicação.

## Continuidade e reversão

Backup de19arquivos em codex-backups/cabecalhos-ranking-moldura-20261211 no Git privado. Runtime alterado: ranking.css, instructions.css e index.html; novos screen-header.css e arte do ranking. Ferramentas de composição atualizadas e teste de cabeçalho acrescentado. Skill não alterada: consulta o registro que recebeu as decisões atuais.

Reversão seletiva desses trechos, imports e referências, com testes/documentação correspondentes, após conferir trabalho posterior; sem restauração global ou exclusão de fontes antigas. [Fechamento técnico](final-checks.json). Reserva encerrada. Próximo passo: usuário avaliar estas aplicações locais, sem ampliar ou publicar automaticamente.
