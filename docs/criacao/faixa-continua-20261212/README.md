# Criação do herói em 12/12/2026

[Detalhe das faixas](seletores.png) · [Português](creation-pt-BR.jpg) · [Inglês](creation-en.jpg) · [Espanhol](creation-es.jpg) · [Francês](creation-fr.jpg) · [Alemão](creation-de.jpg) · [Russo](creation-ru.jpg) · [Chinês simplificado](creation-zh-CN.jpg)

## Escopo e implementação

A Principal aplicou o “pode” sobre 1439160 e o trabalho anterior. As três capturas do usuário mostravam divisões entre nomes, o título centralizado no painel de descrições e duas extremidades sem vagas. Esta versão substitui a composição por blocos da [etapa anterior](../faixas-dados-20261212/README.md).

- Em `index.html` e `creation.css`, ambos os seletores usam a mesma superfície contínua. Uma única região da pedra de `creation-title-panel.png` preserva a proporção da textura. A borda inteira vem de `assets/creation-localized/selector-rim.svg`. A posição e o comprimento dos nomes independem da superfície. Permanecem os cinco botões, as setas e o dado de cada faixa.
- A descrição do título começa à esquerda, na margem da raça. A classe e a raça continuam reservando o espaço do ícone quando têm habilidade fixa. A composição em inglês mostra Humano, Reforçado e Alquimista. A espanhola mostra a tela sem título selecionado.
- `title-view.js` cria 35 posições. `titles.css` coloca a última reserva na primeira coluna da quinta linha. Sobrevivente e Equilibrado permanecem nas colunas 2 e 3. As vagas usam a tradução existente e ficam desativadas. Títulos futuros consomem as vagas automaticamente. O catálogo, as recompensas e os dados salvos permanecem intactos.

## Evidência da Principal

- `node validation/criacao-alinhamento.cjs` conferiu [35 posições distintas em quatro larguras](alignment.json). `node validation/criacao-layout.cjs` passou em [3.444 verificações](layout.json) e produziu as composições nos sete idiomas. Revisão visual das duas faixas e da última linha em cada idioma. A borda foi corrigida após verificar a compatibilidade das referências internas do SVG.
- `node validation/criacao-idiomas.cjs` passou em [700 cliques simulados](functional.json), mais setas, dado, troca de título e cinco vagas localizadas sem alteração do perfil. `node validation/titulos.cjs` e `node validation/controles-icones.cjs` passaram.
- `validation/titulos-visuais.cjs` passou em 100 prévias e 9.000 verificações de espaço com a pré-carga reduzida em memória à arte do slot, sem desenho da masmorra ou carregamento dos atlas de combate. O teste agora verifica o retorno ao menu por Esc e reabre a criação antes de selecionar outro título. O comportamento do jogo foi preservado.
- O ambiente de DOM simulado informa ausência de FontFaceSet. As composições usam fontes registradas separadamente em Canvas e um perfil de teste com os 30 títulos liberados. A abertura local já havia sido bloqueada no navegador interno. Conferência nativa e aceite visual pendentes.

## Continuidade

Reserva encerrada na Principal. Sem integração, commit ou publicação. Para reverter, limitar a alteração aos trechos da criação e aos testes e registros desta entrega. Os hashes iniciais dos oito arquivos de código e teste estão em `.git/codex-evidence/criacao-faixa-continua-20261212/before.json`. Preservar o trabalho local anterior e as evidências de outras versões.
