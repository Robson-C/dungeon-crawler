# Chaos Crawl · entrega de desenvolvimento de 13/12/2026

**Publicação confirmada no GitHub.** O avanço direto de `1439160` para [2791f3f](https://github.com/Robson-C/dungeon-crawler/commit/2791f3f08555db5e72800f3986c792486f63703f) foi verificado com `git ls-remote --symref origin HEAD refs/heads/master`. O hash remoto completo era `2791f3f08555db5e72800f3986c792486f63703f`, igual à Principal. A árvore local estava limpa após o envio dos 825 arquivos alterados. O commit seguinte apenas registra o recibo e atualiza os apontamentos de continuidade.

A Principal consolidou as duas frentes de casa para continuar no trabalho. Base Git comum `14391601ef4660b36f1690a2feef7977e83def13` mais o manifesto local de 11/12. Destino autorizado `origin/master`. [Como retomar em outro computador](../../../CONTINUAR_EM_OUTRO_PC.md).

## O que entrou

- A Principal trouxe criação de personagem com descrições, atributos, 35 posições de título, sorteios e dicas. Incluiu inventário com comparação por categoria, proteção e organização, controles por mouse, subida de nível C, placar final A, traduções e o [diagnóstico de combate até o andar 50](../../balanceamento/diagnostico-20261213/README.md).
- A Frente 2 trouxe o [painel para portais](../../interface/painel-portais-20261212/README.md), andar sob o minimapa e [habilidades em sete idiomas](../../habilidades/idiomas-partida-20261212/README.md). A entrega inclui o [visor](../../../visor-sprites.html), a [skill de revisão](../../../.agents/skills/chaos-crawl-revisao-sprites/SKILL.md), fontes e versões dos atlas, pegadas, sombras, comparativos e testes. Último aceite do jogador em Humano/Aventureiro, ataque norte 02. Seguir a [retomada de arte](../../arte/revisao-sprites/RETOMADA.md) para a lateral nos dois sentidos e depois diagonais. Restam cinco alertas históricos de apoio da corrida para inspeção.
- O [plano de Vigor e Poder](../../planejamento/BALANCEAMENTO_20261213.md) registra as simulações, hipóteses e pendências. A regeneração em combate e a nova escala ofensiva continuam somente no plano. Comparar especializações considerando também os equipamentos. Decidir a curva abaixo de 10 de Poder antes de implementá-la.

## Integração

A autorização cobre a documentação, a integração local e o envio da versão completa. Comparação por caminho e conteúdo com a base comum, incluindo trabalho local sem commit. Dos 530 caminhos diferentes do HEAD na Frente 2, um era o recibo comum já presente. Foram importados 519 arquivos por cópia, aproveitadas quatro adições documentais no topo das versões da Principal e conciliados quatro arquivos por comparação com a base. Os dois registros individuais da Frente 2 foram preservados em [histórico](../../frentes/20261213-historico/frente2/README.md). A origem ficou intacta e sem sincronização reversa. Não existe Frente 3 nesta máquina.

Em `index.html`, manter os scripts das duas frentes, a área do jogo e o comparador. Em `style.css` e `docs/arte/PADROES_INTERFACE.md`, combinar a apresentação do jogo com os painéis da Principal. Em `abilities.js`, preservar o comando vigente e usar as traduções da Frente 2. Esquerdo ativa uma habilidade ou abre a escolha no espaço vazio. Direito troca uma habilidade editável. Habilidade fixa não abre o seletor. Teclas 1–5 e 6 para Estudioso, I e Esc continuam disponíveis. A instrução antiga traduzida dizia o contrário, por isso foram atualizados também `ability-locales.js` e `validation/habilidades-idiomas.cjs`. Nenhuma divergência de intenção ficou aberta.

## Verificações realizadas na Principal

- Visor com 100 origens em oito direções, 832 transições de corrida e 800 de repouso. O primeiro ensaio esgotou o tempo na 90ª origem. A repetição com prazo maior terminou. Passaram ataque norte e sul, regressão da skill de sprites, opacidade do Fantasma, carregamento e empunhadura com 200.000 desenhos e 25 armas.
- Habilidades em sete idiomas com 210 fichas, gastos, recarga e mira. O teste antigo de habilidades fixas supunha cinco botões no DOM, origens desatualizadas e início síncrono. O ensaio atualizado aguarda o carregamento, distingue cinco ou seis visíveis e verifica as origens atuais. Passaram 100 combinações, 40 usos e 200 tentativas de substituir habilidades fixas.
- Passaram controles e ícones, menu, seletor de idioma, instruções, catálogo, ranking, criação (idiomas, dicas e sorteio), inventário (moldura, comparação, idiomas, proteção, organização e Tab), vendas, segundo plano, nível e fim de partida.
- O monitor passou em `node validation/performance-monitor.cjs --functional`. O modo histórico acusa divergência de hash de `game.js` em relação a 06/12, já presente antes da integração. Mantivemos a assinatura antiga para comparação. O teste funcional mede a correção do monitor e não o desempenho real.
- Verificação de sintaxe dos scripts alterados, leitura dos JSON e existência das referências de scripts e folhas de estilo das duas páginas.

Ensaios em Node com DOM simulado e Canvas. Parte dos testes usou redirecionamento de saídas para evidências privadas e carregamento reduzido de atlas de partida, sem preparar ou desenhar a sala em testes isolados. O ambiente usa texto alternativo quando falta FontFaceSet. O navegador interno esteve indisponível para conferência nativa deste conjunto. Faltam playtest, inspeção CSS e de fontes, persistência real de perfil e ranking e revisão linguística humana. O seletor de idioma de teste e registros de demonstração continuam nesta versão de desenvolvimento. Dados pessoais locais do navegador não seguem pelo Git.

## Continuidade e reversão

Ler o [índice](../../../DOCUMENTACAO.md) e a [skill do projeto](../../../.agents/skills/chaos-crawl-desenvolvimento/SKILL.md) no clone atualizado. Para investigar regressões, comparar os arquivos envolvidos com a base acima. A Principal manteve cópia privada dos trechos sobrepostos e hashes de origem. Para reverter uma parte, preservar primeiro qualquer trabalho posterior e revisar em conjunto o código, os recursos derivados, manifestos e testes correspondentes. Usar um novo commit autorizado, preservando o histórico compartilhado.
