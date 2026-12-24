# Corrida diagonal inferior · Prévia 05

[Comparador](comparar.html) · [Ciclo](corrida.gif) · [Lento](lento.gif) · [Referência, 04 e 05](painel.png) · [Espelhos](escala.png)

Estudo isolado solicitado para Humano Aventureiro e Guardião. A prévia 04 fixa os contornos e o movimento. A pintura de referência do jogo usa outras poses. A nova folha transparente fonte.png e prompt.txt preservam a criação artística. gerar.cjs registra a pintura por translação de cada célula sobre a máscara da 04, preservando as cores da base nas áreas sem cobertura. registro.json registra o deslocamento e cobertura. A folha de figuras é pintura inteira, sem peças articuláveis exportadas. A espada curta é separada, desenhada depois da roupa com abertura para a mão. Guia dourada no braço armado.

## Conferência

Executar em Node com sharp e @napi-rs/canvas disponíveis junto ao executável, na ordem gerar.cjs, testar.cjs, painel.cjs, visor.cjs e reuso.cjs. Testes locais passaram. 126 hashes, igualdade do alfa da figura com a 04, coordenadas de braços, pernas e capa, cobertura da espada sobre roupa, centro da mão preservado e 96 composições em dois tamanhos e sentidos. Visor simulado em 36 ciclos. Inspeção visual das folhas sem arma, armadas, reduzidas e espelhadas. A dobra do joelho no apoio 3:2 segue compacta. A lâmina permanece visível em 3:1 e 3:3. A capa e a armadura têm contraste maior que na pintura histórica. Sem execução no navegador ou no jogo.

## Limite do reaproveitamento

reuso.json registra 12 camadas do gerador da 04 com uma amostra de cores do Alquimista. Os dois braços e o par de pernas conservaram o alfa em cada pose. Não foi desenhada nem validada uma terceira roupa. Nas outras oito classes os punhos cadastrados da corrida antiga distam de 1,5 a 70,2 px dos novos na célula de 320 × 288. Isso mede diferença de pose, não erro na arte antiga. Reutilizar a geometria e os pontos de arma ao criar a nova pintura. Ainda é preciso adaptar tronco, roupa, acessórios e oclusões por classe. A lateral de oito poses exige outro ciclo. Sem alteração de produção.
