# Painel para portais — Frente 2, 12/12/2026

## Escopo aprovado e resultado local

F2-PAINEL-PORTAIS-20261212. Usuário confirmou aplicar somente o painel do jogo, sem título externo nem fundo de página, com o andar abaixo do minimapa dentro da partida. A correção final do pedido mantém a ferramenta de idiomas visível por enquanto; removê-la na versão oficial continua uma preparação futura, não uma remoção já realizada.

- `index.html`: contêiner `game-viewport` envolvendo as telas; remoção do cabeçalho externo da partida; mesmo `floor-number` dentro do minimapa; ferramenta de idiomas fora desse contêiner e preservada.
- `style.css`: documento transparente, sem margens externas; painel limitado pela largura e altura disponíveis depois da faixa de desenvolvimento, preservando proporção e teto de 1160px; legenda abaixo do mapa e remoção da sombra externa da partida. Nenhum fundo/arte interno redesenhado.
- Regras, andamento, mira, inventário, artes, idiomas e armazenamento intactos. IDs e atualização do contador preservados. As folgas que sobrarem por proporção são transparentes, para o site hospedeiro; não há esticamento do cenário. O contêiner usa unidades CSS já usadas no projeto e `container-type: size` para conhecer também a altura disponível.

Base: 14391601ef4660b36f1690a2feef7977e83def13, sincronizada em11/12, mais históricos próprios. Hashes anteriores em `base.json`. Principal traduz a criação em outra cópia; seus trechos não foram importados nem editados. Para conciliar, preservar estas mudanças externas e combinar com os trechos internos de criação, sem substituir arquivos inteiros. Nenhum commit, integração, publicação ou modificação da Principal.

## Evidência executada nesta cópia

1. `node validation/menu-idiomas.cjs`: sete idiomas, persistência/fallback, foco, Escape, navegação e preservação do perfil/ranking aprovados.
2. Teste existente `idioma-externo-integracao.cjs` compilado em memória com saída redirecionada para esta pasta, sem sobrescrever o histórico: partida real preservada nas sete trocas, ranking aberto traduzido mantendo seleção/rolagem/equipamentos/registros. Acrescentadas verificações de `enterFloor(2)` atualizar `02` e `toggleInventory()` abrir/fechar o inventário real. Resultado em `integration.json`; nenhuma alteração do teste original. Uma primeira chamada adicional falhou porque usou `.open()` no nó DOM do diálogo; corrigida somente a chamada de validação para a API real. O runtime não precisou de correção. FontFaceSet ausente no harness usa fallback já documentado.
3. Auditoria HTML com HTMLParser: árvore balanceada, IDs únicos, HUD/inventário dentro da partida, andar dentro do minimapa, barra de idiomas fora do painel. Inspeção matemática de24casos (640×480 até1920×1080; barra ausente ou alturas hipotéticas50/80/110px) sem exceder o espaço. Isso não mede o layout renderizado. Evidência em `estrutura-geometria.json`.
4. Hashes de `game.js`, `menu-i18n.js`, `language-test.js/css` intactos; `git diff --check` dos arquivos da implementação aprovado.

## Limitações e retomada

O navegador interno foi consultado e a abertura do arquivo local foi recusada pela política de protocolo: somente HTTP/HTTPS autorizados. Nenhum servidor, navegador externo ou outra rota foi usado para contornar a recusa. Conferência visual CSS nativa e teste em portal real pendentes; não declarar aprovação visual nem compatibilidade certificada com algum portal. Publicação/empacotamento não fazem parte desta entrega.

Pronto para testar nesta Frente2 e importar seletivamente pela Principal quando solicitado. Reversão: remover apenas o diff desta tarefa em `index.html/style.css`, preservando trabalhos independentes e os registros anteriores; fontes originais estão no Git. Não usar restauração integral em arquivos com trabalho posterior.
