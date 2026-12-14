# Subida de nível · opção C · 13/12/2026

**P-NIVEL-C-20261213** · Aplicada na Principal local sobre 1439160 e as edições anteriores da cópia. Autorização do usuário em “vamos com a C, pode aplicar”. Sem integração, commit ou publicação. A Frente 2 mantém a revisão de sprites separada.

## Interface

A placa de pedra tem quatro espaços em duas linhas. Força usa a manopla vermelha, Vigor o coração verde, Vontade a chama azul e Poder o cristal violeta. Passar o ponteiro pelo card acende a borda e revela a dica na faixa inferior da mesma coluna. Só o botão dourado + investe um ponto. O cabeçalho recebe o foco inicial sem destacar um atributo.

A arte sem textos foi produzida a partir da opção C pelo ImageGen e convertida para WebP com transparência em `assets/level-up/panel.webp` (1671 × 941, 340.784 bytes). O jogo continua visível sob o fundo escurecido com desfoque. A grade acompanha a proporção da placa em `level-up.css`. Título, contador, atributos, botões, dicas e aviso de pausa são elementos do `index.html`. A regra de fundo fica em `style.css`. O módulo `level-up.js` usa os nomes da criação, ajusta textos longos, atualiza os sete idiomas e explica a conversão de Vigor em Energia para Fantasma.

`game.js` mantém o cálculo de atributos sem itens, dois pontos livres por nível, possibilidade de repetição, bloqueio do cancelamento e pausa até o último ponto. A mudança liga a apresentação à abertura e à distribuição dos pontos. Combate, XP, equipamentos, títulos, perfil, placar e sprites preservados.

## Evidências e limites

- `node validation/nivel-interface.cjs` passou com o perfil descartável. Conferidos o WebP, a troca de idioma com a tela aberta, os quatro nomes e dicas nos sete idiomas, o mesmo atributo duas vezes e a exceção do Fantasma.
- `niveis.cjs`, `pausa-nivel.cjs` e `telas-progresso.cjs` passaram com o carregamento leve do ensaio de idiomas aplicado ao harness em memória. Sem pré-carga da arte geral, preparação da cena e desenho da sala. Os testes usam lógica e eventos do jogo em DOM simulado. Conferidos pontos acumulados, pausa de relógio, ataques e efeitos, inventário aberto, retomada sem compensar tempo, atributos próprios, reinício e placar. Os dois primeiros antes usavam a partida anterior por não aguardar o reinício assíncrono. Agora aguardam a promessa sem relaxar as asserções.
- Conferidas sintaxe dos scripts, diferenças de espaços e cobertura dos caracteres chineses nas fontes locais. O simulador não fornece FontFaceSet.
- [Composição auxiliar em português](canvas-pt-BR.jpg) em Canvas com textos da simulação. Inspeção também em russo. Fundo liso e realce ilustrativo. A política do navegador interno impediu abrir o arquivo local. Faltam a confirmação visual nativa de fonte, alinhamento, desfoque e dica ao passar o mouse e o teste de clique físico. Não houve uso de navegador externo.

Para conferir no jogo, subir um nível, passar pelos quatro cards, distribuir um ponto, verificar a pausa e investir o segundo no mesmo atributo. Conferir também pontos acumulados e dica de Vigor com Fantasma.

## Reversão

Reverter somente o bloco do diálogo, as referências aos arquivos novos, a regra de fundo e as chamadas de apresentação em `game.js`, restaurando os rótulos e estilos anteriores. Retirar os novos recursos exclusivos desta tela. Preservar as demais edições locais. Hashes iniciais e cópias anteriores dos dois testes de reinício estão na área privada de evidências desta reserva.
