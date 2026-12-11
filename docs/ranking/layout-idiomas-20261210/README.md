> **Estado vigente após alteração aprovada — 10/12/2026:** [novas placas e cabeçalho simplificado](../../arte/ranking-placas-20261210/README.md). Título Ranking dentro do painel esquerdo, sem placa grande superior; só Voltar abaixo, Exportar/Importar retirados da interface. APIs e registros do modelo preservados, avisos não indicam mais exportação. Esta entrega supera as descrições/composições anteriores desses controles; demais funcionalidades continuam como documentadas. Aplicado somente na Principal local, sem publicação/sync.

> **Atualização posterior — 10/12/2026:** [ícones e colunas de build, faixa externa de idiomas e troca ao vivo](../icones-idioma-externo-20261210/README.md) já aplicados na Principal local. A engrenagem e a faixa usam o mesmo gameLanguage; ranking aberto atualiza conservando contexto. Este documento preserva a entrega anterior; o contrato no link descreve o comportamento vigente.

# Ranking: organização e sete idiomas — 10/12/2026

Estado: **aplicado e validado localmente na Principal**, sem commit/push/sincronização. Escopo aprovado pelo usuário e retomado após o limite: aplicar o layout planejado e traduzir o ranking em pt-BR, en, es, ru, zh-CN, de e fr, mantendo texto separado da arte e regras/dados intactos. Skill frontend-design aplicada à família visual existente.

## Apresentação vigente

O ranking mantém cenário, molduras, dimensões do jogo e três abas. Título e controles são texto HTML; as placas são camadas CSS sem letras. Hover/foco iluminam a própria imagem, com sublinhado no foco dos controles. Nenhuma imagem foi regenerada ou recebeu palavras novas.

A lista permanece no painel esquerdo, com margens internas e indicação de posição/data, raça/classe, título, andar e pontos. À direita, resumo/avisos usam espaço próprio acima da área rolável, sem sobrepor a build. No topo dos detalhes, retrato e identificação ficam à esquerda e a pontuação à direita: seis linhas com total, andar, inimigos e parcelas dos pontos. Rótulos e valores ocupam a coluna do resumo, não toda a largura do painel.

Atributos finais e resistências estão em dois grupos paralelos. Equipamentos usam duas colunas, com categoria, nome, nível/raridade e efeitos separados. Habilidades vêm abaixo em lista compacta com slots vazios e indicação de inicial. O slot extra Goblin e os seis slots do Estudioso são exibidos sem regras próprias novas. Em área de detalhe de até 450px, os grupos passam a uma coluna; nomes e efeitos longos podem quebrar. Rolagem continua necessária para uma build extensa; nenhuma informação foi removida para caber no primeiro quadro. O detalhe é focável para rolagem por teclado; selecionar outra partida reinicia sua rolagem e conserva foco na linha selecionada.

Os mesmos detalhes são usados em Pontuação, Profundidade e Histórico. Só a ordem/lista de cada aba segue seus critérios existentes.

## Idioma e fontes

O ranking lê o `lang` aplicado em `#menu` pela engrenagem, inclusive quando o navegador negou persistência e a escolha vale apenas na sessão. Abrir/reabrir ou renderizar a tela aplica esse idioma em `#personal-ranking`. Não há segunda preferência de idioma. Documento, criação, jogo, catálogo e instruções continuam no idioma anterior (português). Os avisos do ranking na tela de morte também permanecem como antes: esta etapa traduz a tela de consulta, não a tela de fim de partida.

- `ranking-locales.js`: 49 chaves da interface, mensagens/erros e modelos com parâmetros para números.
- `ranking-content-locales.js`: nomes por IDs das 10 raças, 10 classes, 15 habilidades, 75 itens e 30 títulos, além de atributos, resistências, categorias e raridades.
- `ranking-translation.js`: seleção do idioma, interpolação, formatação de data, tradução de nomes e efeitos conhecidos apenas na exibição.
- `ranking-view.js`/`ranking.css`: montagem/alinhamento dos detalhes e controles.

Os dicionários são a fonte de edição desta tela. Não alterar IDs, snapshots, valores ou definições do jogo para traduzir nomes. A data exibida usa `Intl.DateTimeFormat` do idioma escolhido e o fuso do navegador; timestamp salvo é preservado. Números continuam inteiros arredondados para baixo, sem decimais visíveis. `Seed` é rótulo traduzido; o identificador técnico de regras permanece literal.

Lora existente cobre os rótulos latinos e cirílicos. Noto Serif SC complementa o chinês em família própria `Ranking Noto Serif SC`, restrita ao ranking. Subconjunto de 388 caracteres CJK/pontuação, fonte TTF de **141.324 bytes**, CSS com os mesmos bytes embutidos e licença OFL integral, compatível com file://. [Procedência/hash](font-source.json). Não há rede para buscar fontes durante o jogo, instalação no Windows ou dependência nova. Não é uma fonte chinesa completa: ampliar o subconjunto ao criar mais conteúdo.

## Históricos e compatibilidade

O modelo `ranking.js`, o gerador de snapshot em `game.js` e o JSON versionado não foram alterados. Pontuação, ordenação, retenção 50/50/30, campeões por combinação, importação/exportação e chave de armazenamento continuam os mesmos. Traduzir/consultar não faz escrita no perfil ou no ranking.

Raça/classe, habilidade e título usam os IDs já salvos. Itens antigos não possuem ID no snapshot: a exibição reconhece o nome português exato dos 75 itens atuais e o associa ao dicionário. Detalhes reconhecem apenas rótulos conhecidos com o sufixo numérico preservado e `Habilidade: nome`. Não recalculam os atributos atuais do item para representar uma partida antiga.

Nomes, efeitos e habilidades desconhecidos conservam o texto salvo. Isso pode manter um trecho em outro idioma em registros legados ou importados sem correspondência; é preferível a inventar tradução ou perder informação. Nenhuma migração/regravação de históricos foi executada. Dados exportados continuam com seus nomes/efeitos originais, independentemente do idioma de consulta. Renderização usa `textContent`, sem interpretar nomes importados como HTML.

Erros conhecidos de validação/importação são traduzidos na apresentação; falha inesperada de leitura recebe mensagem genérica traduzida. Limite de 8MB e atomicidade dos conflitos não mudaram. A interface mantém avisos distintos para dados ilegíveis preservados, falha de gravação e importação apenas na sessão.

## Validação e limites

- `node validation/ranking-idiomas.cjs`: sete idiomas nas três abas (21 combinações), estado vazio, labels/ARIA, datas, resumo/grupos, sete equipamentos/seis habilidades, nomes/efeitos legados, exportação imutável, importação válida/inválida/conflitante, erros traduzidos, perfil e dados preservados. [Recibo](functional.json).
- `node validation/ranking.cjs`: modelo real de pontuação, empates, retenção, persistência, reload e conflitos atômicos.
- `node validation/ranking-integracao.cjs`: entrada real, encerramento de 100 combinações, build/Goblin/Estudioso, navegação/importação/exportação.
- `node validation/menu-idiomas.cjs` e `node validation/character-loading.cjs`: regressões do menu e carregamento.
- `node validation/ranking-idiomas-visual.cjs`: 294 medidas de encaixe dos sete controles em seis larguras (320,375,600,900,1160,1672), cobertura local de 533 caracteres distintos dos dicionários e igualdade da fonte embutida com o TTF. [Métricas](visual.json).
- Sintaxe, diff-check e [proteção](protection.json) de 16 arquivos/artes, menu, demais telas e avisos de morte conferidos. Dependências novas incluídas no manifesto jogável; não repetido o teste completo de cópia/100 retratos do pacote.

As composições [sete idiomas](seven-languages-reference.png) e [equipamentos](equipment-pt-BR-composition.png) usam conteúdo fictício para referência, não são screenshots HTML/CSS nem prova de rolagem nativa. A tentativa de navegador interno retornou `Local browser access is unavailable for this chat`; não usado navegador externo/controle do PC. Renderização CSS/foco/rolagem nativos e revisão das traduções por falantes nativos permanecem pendentes. Não declarar playtest aprovado.

## Reversão e continuidade

Backup seletivo do estado local anterior em `codex-backups/ranking-layout-idiomas-20261210`, no Git privado desta worktree. `base.json` registra base b91ced1, arquivos e hashes. Reverter apenas trechos/imports desta tela e restaurar seu CSS/view pelo backup, após conferir mudanças posteriores; não usar reset/checkout de HEAD nem apagar perfil/ranking/preferência de idioma. O menu multilíngue e as tarefas anteriores continuam preservados.

Reserva encerrada; entrega somente na Principal local. Frentes 2/3 consultadas por leitura, sem mensagens, edições ou sincronização. Nenhum subagente. Próximo seguro: usuário avaliar o ranking local; novas telas/traduções e publicação exigem tarefa própria.

Recibo final: [validation.json](validation.json). Manifesto jogável: 916 arquivos / 167.358.903 bytes, +265.926 bytes sobre o menu multilíngue anterior. São arquivos de distribuição, não medição de tráfego inicial nem RAM.
