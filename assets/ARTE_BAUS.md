# Baús de Chaos Crawl

Arte e primeira integração local autorizadas em 30/11/2026. Criadas com a skill imagegen e o imagegen integrado, sem CLI/API externa. Não houve substituição de arte anterior.

## Arquivo final

- `gameplay-chests.png`: atlas RGBA de 2172 × 724, quatro células horizontais iguais de 543 × 724. Baú fechado, tampa começando a abrir, abertura intermediária e aberto vazio. Madeira de carvalho escura, reforços de ferro gastos e fecho de latão; fantasia pintada compatível com o cenário.
- Origem preservada: `C:/Users/robson.colaco/.codex/generated_images/01a21e09-0c5d-7eb1-8b44-cb6dd1510a96/exec-b4e7585b-680a-49ce-8c31-f6f0db3c37c5.png`.
- O arquivo foi copiado integralmente, preservando alpha. Aproximadamente 59% dos pixels têm alpha zero; a maior parte do corpo tem alpha 252/253, conforme a saída do gerador. Não é uma pintura sobre fundo preto, não houve remoção de fundo por aproximação nem leitura de pixels no jogo.
- Prompt final integral e metadados em `../chest-art-production.json`.

## Recorte e desenho

`chests.js` usa os quatro recortes iguais sem alterar a imagem, com largura lógica 28 e linha de apoio em y=660 no atlas. A área pintada ocupa cerca de 21 unidades de largura; margens transparentes preservam o alinhamento do corpo entre os quadros. Abertura em 360ms: quadros nos tempos 0, 120, 240 e 360ms. O baú continua aberto e vazio no último quadro. O renderer acrescenta uma sombra elíptica discreta no chão e ordena o baú junto dos personagens pelo eixo y. Não há tesouro pintado na imagem: equipamentos são objetos reais do jogo, lançados pelo sistema de drops a partir de 240ms.

As prévias de `validation/baus.cjs` usam as funções reais de desenho do cenário, herói e baú em Canvas local, na pasta retornada por `git rev-parse --git-path codex-evidence/baus-20261130`. São composições locais do renderer, não capturas do navegador. A tentativa de abrir esta worktree no navegador interno retornou `Local browser access is unavailable for this chat`; nenhuma alternativa externa foi usada. A conferência interativa nativa permanece pendente.
