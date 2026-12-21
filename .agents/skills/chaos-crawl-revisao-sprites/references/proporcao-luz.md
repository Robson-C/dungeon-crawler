# Corrida lateral · proporção, luz e preservação dos quadros

Antes de gerar, identificar a versão que o jogador quer preservar e as poses autorizadas. Desenhar cada pose nova inteira. Conservar a folha de origem, as duas resoluções, a cadência e os pontos de empunhadura das demais células. Evitar passar o atlas inteiro por outra correção de paleta. Conferir a figura montada e o ciclo com arma e sem arma nos dois sentidos.

## Uso na raiz do projeto

```powershell
node .agents/skills/chaos-crawl-revisao-sprites/scripts/proporcao-luz.cjs
node .agents/skills/chaos-crawl-revisao-sprites/scripts/proporcao-luz.cjs docs/arte/revisao-sprites/aventureiro-lateral-07 0,4
```

O primeiro comando reproduz as diferenças entre o Aventureiro 04 e a tentativa 06. Inclui controles de alteração de 50% de espessura e de transparência. O segundo exige alterações somente nas duas células indicadas e WebP sem perdas em ambas as escalas. Mudanças de alfa contam sempre. O RGB sob alfa zero nas duas versões pode variar na codificação e é ignorado. Conferir também a renderização final, pois a arma e a posição no chão podem mudar sem alteração na folha.

O comparador da linha de comando usa a 04 guardada em `aventureiro-lateral-05/base`. A candidata precisa de `previa.webp`, `previa-50.webp` e `marcos.json` com `fullHash`, `sha256`, `poses` e, se as áreas de amostragem mudarem, `regions`. Para outra classe usar as funções exportadas `inspect`, `compare` e `changedCells` com as assinaturas, marcos anatômicos e materiais próprios. Nunca herdar a anatomia do Aventureiro sem conferir. As folhas têm oito células de 320 × 288 ou 160 × 144.

## Leitura dos avisos

- Anotar quadril, joelhos e botas sobre o desenho completo. Seguir cada perna pelo lado do corpo, inclusive no espelho. Em alcance ou voo, medir a largura visível de cada membro na perpendicular ao seu eixo. Há sete cortes na faixa de 57 a 81% da coxa e de 12 a 36% da canela. Usar a mediana dos cortes válidos com alfa ≥ 128 e largura inferior a 45 unidades. Menos de três cortes válidos exige inspeção manual.
- Conferir diferenças entre os lados a partir de 25% e variações acima de 20% na mesma perna em relação à base. Verificar se a dobra, a capa ou uma sobreposição entrou no corte. Um deslocamento horizontal do joelho relativo ao quadril acima de 18 unidades também pede revisão, especialmente ao modificar a passada.
- Ler a luminância do joelho em torno do marco, até 7 unidades por lado, com alfa ≥ 220. Rever diferenças absolutas acima de 12 na média ou 18 no percentil 90. Comparar com os vizinhos para distinguir brilho isolado, sombra e mudança de orientação.
- Conferir cabelo, couro, manga e capa em áreas equivalentes. Rever diferenças acima de 5 em luminância ou nos contrastes R−G e G−B. Se a área cair em outra peça de roupa, corrigir a anotação e registrar a razão.
- Repetir na escala reduzida. A própria 04 tem alerta de assimetria em 5:0 nessa escala. Documentar alertas antigos, os causados pela nova pose e o que ficou inconclusivo. A lista de avisos orienta a inspeção visual. A validação técnica sozinha não autoriza ativação.
