# Ranking: rolagem contínua e fileiras fixas — 11/12/2026

**Ativo apenas na Principal local; sem sincronização, commit ou publicação.** Esta entrega substitui a paginação e a ficha completa dos registros anteriores. Os tooltips imediatos continuam ativos.

Autorização: “confirmo, pode aplicar a rolagem no histórico, deixar itens e habilidades com altura fixa e remover a ficha completa, mantendo os tooltips”. Escopo: interface do ranking, testes e documentação; dados, combate, pontuação, armazenamento, amostras e artes preservados.

## Regras vigentes

- A tabela tem **rolagem contínua**, sem Anterior/Próxima/contador de páginas, em qualquer ordenação. Pontos, Andar e Data continuam clicáveis e alternam a direção. Cabeçalhos permanecem no topo durante a rolagem; a ordenação reinicia a lista no início.
- Selecionar uma partida atualiza o resumo inferior sem refazer as linhas ou voltar ao topo. Trocar idioma conserva a seleção e a posição da lista. Rolar sozinho não muda a build consultada.
- Históricos até 100 registros são montados integralmente. Acima disso, uma janela com folga monta as linhas próximas da área visível; espaçadores preservam a altura total. Com a proporção atual, o teste de 5.000 registros montou no máximo 24 linhas de partidas simultaneamente, além dos espaçadores. Isso não é paginação: todos os registros ocupam seu lugar na mesma rolagem.
- Retratos das linhas usam `loading="lazy"` e decodificação assíncrona. Continuam usando imagens estáticas existentes, sem carregar atlas de animação.
- Setas para cima/baixo, Home e End nos botões das linhas também atravessam a janela montada. A tabela informa o total e os índices das linhas por ARIA. Não se anuncia uma janela virtual como se fosse o total de partidas.
- Equipamentos e habilidades ocupam **duas fileiras fixas**, sem rolagem interna. Cabeçalho, fileira de equipamentos e fileira de habilidades têm espaços próprios no resumo. São preservados até sete equipamentos do Goblin e seis habilidades do Estudioso.
- Cada legenda reserva duas linhas, independentemente de seu comprimento; nomes maiores são limitados nesse espaço. Ícones e início da fileira seguinte não descem em razão do nome. O nome completo continua no rótulo acessível e no tooltip imediato. No layout compacto já existente, as legendas visuais continuam ocultas, com foco/tooltips disponíveis.
- Ficha completa, seu botão, painel, handlers e navegação foram removidos. Clicar no ícone não abre outra tela. Passar o mouse ou focar continua abrindo o cartão visual do jogo. Escape/Voltar retorna diretamente ao menu.
- Os sete idiomas e os 11 atributos/resistências do resumo permanecem. Nível, título, equipamentos e habilidades continuam visíveis; detalhes dos itens/habilidades estão nos cartões. Estatísticas extras antes exclusivas da ficha continuam gravadas no snapshot, mas não têm uma nova tela nesta etapa.

## Fontes responsáveis

`ranking-view.js`: lista contínua, janela de linhas, seleção, idioma e remoção da ficha. `ranking.css`: cabeçalho fixo, área de lista, espaçadores, fileiras e legendas limitadas. `ranking-portraits.js`: carregamento adiado/decodificação dos retratos. `index.html`: retirada da paginação e ficha. Tooltips/modelos/dicionários de tradução mantidos; as chaves antigas de tradução não utilizadas não alteram o funcionamento.

O modelo `ranking.js` conserva sua API interna de consultas com offset/limit e a configuração antiga de cinco resultados como padrão dessa API; **a interface não usa esse padrão nem exibe páginas**. Ela consulta até o limite existente de 5.000 e controla somente a montagem visual. Nenhuma migração ou limpeza de IndexedDB/localStorage foi necessária ou executada.

## Validação e limites

- [Rolagem com 5.000 registros](scroll-validation.json): extensão contínua, acesso ao meio/fim, janela limitada, navegação por teclado além da janela, seleção/idioma/rolagem, duas ordens, snapshots imutáveis e retirada da ficha/paginação. Cálculo de encaixe das fileiras em seis larguras, de 560 a 1.672 px. É DOM/math simulado, não benchmark de navegador.
- [Tooltips](validation.json): 84 aberturas em sete idiomas, campos e cálculos compartilhados preservados, ícones sem navegação para ficha, evolução e fechamento.
- [Entrada com amostras](entry-validation.json): scripts reais, 15 registros iniciais na mesma lista e morte real acrescentando o 16º, sem conceder títulos ao inserir/consultar amostras. IndexedDB de teste via fake-indexeddb; não modifica dados do jogador.
- Ranking/100 combinações, 21 vistas traduzidas, idioma externo com partida viva, modelo/retensão de 5.000, tooltip do jogo/inventário, menu e carregamento passaram. Comandos/resultados em `test-runs.json` e `core-test-runs.json`.
- [Canvas e medidas](visual-canvas.json): 100 retratos, exemplos PT/DE e dimensões fixas estimadas nos sete idiomas; [prévia PT](ranking-pt-canvas.png), [prévia DE com sete itens/seis habilidades](ranking-de-goblin-canvas.png). São aproximações com fontes/artes reais, sem alegar captura CSS.
- `final-checks.json`: sintaxe, diferenças, preservação, backup e manifesto da versão local.

Conferência nativa de rolagem, cabeçalho aderente e corte das legendas **pendente**. O navegador interno já bloqueou o protocolo `file:` nesta etapa de trabalho; não foi contornado por servidor, navegador externo, agente ou controle do PC. Os testes isolados não substituem essa avaliação visual. Skill Impeccable utilizada no refinamento, respeitando a arte aprovada e as restrições do usuário, sem nova engine ou subagentes.

## Backup e próximo passo

Backup seletivo de 25 arquivos no Git privado desta worktree: `codex-backups/ranking-rolagem-20261211/base.json`, com hashes. Preserva as entregas locais anteriores ainda não publicadas. Reverter somente trechos/arquivos desta tarefa após conferir dependências posteriores; não restaurar a worktree inteira ou alterar o banco do jogador.

Documentação central atualizada, reserva encerrada após testes. Próximo passo: recarregar a cópia local e avaliar a tabela rolável e as duas fileiras. Publicação e sincronização continuam dependendo de pedido próprio.
