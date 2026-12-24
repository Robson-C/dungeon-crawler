---
name: chaos-crawl-revisao-sprites
description: Revisar sprites de heróis de Chaos Crawl, inclusive antes de corrigir animações ou aceitar conteúdo novo. Investigar passadas, rigidez, troca de mão, arma piscando, proporção, camadas e transições entre corrida, repouso e golpe. Manter testes de defeitos que escaparam. Diagnóstico independente, sem criar arte ou alterar o jogo.
---

# Revisão de sprites do Chaos Crawl

Atue na cópia indicada pelo usuário. Consulte o capítulo 13 de `docs/referencia/`, o [registro de revisão](../../../docs/arte/revisao-sprites/REGISTRO.md) e a entrada ativa do jogo. Confira as regras de escopo e coordenação do projeto. Uma revisão não autoriza mudanças de arte, registro de mãos, renderizador ou combate.

## Guia de movimento antes da pintura

Para a lateral humana consultar [esqueleto mestre](references/esqueleto-humano.md). Executar scripts/teste-esqueleto.cjs antes da comparação visual. Preservar a separação entre proposta, guia aprovado e pintura conferida.

## Quatro revisões em ordem obrigatória

Seguir [figura final](references/figura-final.md), inclusive as contraprovas da 08 e do [joelho na diagonal 3:2](references/figura-final.md#perna-recolhida-na-diagonal). Para pintura sobre guia humano exigir cada pose desenhada inteira. Guardar evidência da anatomia antes de usar os marcos. Primeiro anatomia sem arma e sem guias, depois movimento, identidade e por último acabamento. A leitura visual deve ser independente das articulações previstas. Uma falha interrompe o avanço. Corrigir dentro do escopo e recomeçar pela primeira etapa. A ordem vale também quando se usar a lista de continuidade. Para a corrida lateral executar scripts/figura-final.cjs em cada novo atlas. Uma triagem limpa ainda exige revisão humana.

## Antes de qualquer correção

**Prioridade da corrida lateral.** Antes de acertar luz ou acabamento, seguir a [identidade das pernas](references/identidade-pernas.md). Cruzar a leitura independente com a biomecânica. Exigir que a perna recolhida avance pelo ar, alcance à frente e receba o peso. Não aprovar só porque as marcações alternam ou a deriva é pequena. Executar `node .agents/skills/chaos-crawl-revisao-sprites/scripts/teste-identidade.cjs` e guardar a leitura da folha candidata.

Em **toda revisão**, inclusive de quadros que passaram nos testes, seguir a [conferência da cabeça às botas](references/continuidade.md). Registrar referência, pose, visibilidade, diferenças por região e o que ficou inconclusivo. Repetir após cada nova geração. Nunca aceitar o conjunto só por ritmo, silhueta, cor média ou encaixe da arma.

1. Reproduzir na base anterior. Registrar o que se vê, direção, ação, poses, tamanho de jogo e versão. Se só houver uma captura, separar o que ela prova do que precisa de reprodução.
2. Investigar por que a revisão deixou passar. Distinguir dado que não era medido, limiar inadequado, sequência errada, validação só técnica e inspeção visual ausente. Conferir desenho sem equipamento, registro, camada e tempo antes de escolher a causa.
3. Quando a falha escapar, melhorar esta skill na própria frente antes de editar arte. Acrescentar teste que identifique o caso antigo e um controle legítimo que não deve ser condenado. Se a distinção for anatômica ou subjetiva, acrescentar exemplo e procedimento visual em vez de prometer detecção automática. Se já estiver coberta, registrar qual teste ou etapa precisa ser efetivamente executada. Respeitar o escopo autorizado para edições.
4. Guardar a versão anterior. Após uma correção autorizada, repetir os mesmos testes e a inspeção visual e comparar lado a lado. Não aprovar a próxima classe por semelhança. Registrar pendências separadas dos resultados técnicos.

Consultar [critérios e casos conhecidos](references/movimento.md) para interpretar medidas e confirmar anatomicamente. A revisão do projeto funciona sem instalação de skills externas. Rodar `node .agents/skills/chaos-crawl-revisao-sprites/scripts/regressao.cjs` na raiz para reavaliar os casos arquivados. Manter esses históricos intactos.

## Selecionar a evidência

- Para explicar uma captura ou avaliar material existente, faça apenas leitura. Identifique raça, classe, direção, ação e o quadro por `linha:coluna`, com índices desde zero. Compare as coordenadas com o registro atual. Não adivinhe a classe só pela roupa.
- Quando a geração dos diagnósticos estiver autorizada, use o Node com `@napi-rs/canvas` já usado pelo projeto. Execute na raiz, em sequência, apenas para os IDs do escopo. Um nome novo de revisão preserva as evidências anteriores.

```powershell
$dir = '.agents/skills/chaos-crawl-revisao-sprites/scripts'
node "$dir/revisar.cjs" --listar
node "$dir/revisar.cjs" demon-scholar revisao-02
node "$dir/conferir.cjs" demon-scholar revisao-02
```

A saída em `docs/arte/revisao-sprites/<revisao>/<id>/` contém o visor independente `revisao.html`, `marcadores.png`, `espada.png` e `medidas.json` com sequências, hashes e alertas. Compare hashes antes de atribuir uma evidência antiga ao jogo atual. Se o contrato do renderizador mudou ou faltam fontes, reporte a lacuna. Não regenere fixtures ou substitua uma origem por outra.

## Examinar o movimento

**Referencial do personagem, nas oito vistas.** O herói sempre ataca à frente dele. Estabelecer a frente pelo peito, ombros, quadril e pés. Projetar o mesmo corte à frente do peito em cada vista. Norte, sul e diagonais descrevem a câmera e o chão do mapa. Nunca converter norte em golpe sobre a cabeça, sul em golpe no chão ou diagonal em torção para trás. Rever a silhueta sem a espada antes de medir ângulos. Ver references/movimento.md.

**Golpe de costas.** Usar o protocolo dorsal de references/movimento.md. Conferir a projeção da ponta a partir do ombro, a mão no lado correto, o que a cabeça e a capa encobrem e a recuperação para cada passada e repouso. Consultar ombroNorte em medidas.json. Sem marcação anatômica para aquela folha, revisar manualmente.

**Ataques.** Identificar a mão armada na figura exibida, já espelhada. Marcar o ombro armado em cada pose sem olhar o marcador do cabo. Ele acompanha o tronco e conduz o arco. A direção orienta o golpe, sem impor passagem pelo centro da célula, cinto ou pés. Seguir ombro → cotovelo → punho → ponta. Conferir deslocamentos e recuperação além dos ângulos em medidas.json, como em references/movimento.md. Sem mão e ombro conferidos, manter a leitura anatômica pendente. Separar sempre o movimento do sprite da regra de acerto.

**Camadas, capa e coordenação.** Comparar as camadas em todas as passagens da corrida e na entrada do golpe a partir de cada pose. Conferir o balanço contralateral, o punho armado e a barra da capa conforme references/movimento.md, inclusive se a folha for espelhada. Um único quadro em outra camada pode simular uma troca de mão.

**Identidade e peso.** Antes de aceitar uma corrida, colocar repouso, ciclo completo, volta e corrida da direção vizinha na mesma escala de jogo. Alternar o primeiro quadro com cada um dos demais. Conferir rosto, volume do cabelo, broche, bolsa e roupa. Separar passagem de apoio e extensão em voo. Verificar quadril, joelho e bota de apoio nos pares opostos. Consultar a conferência de diagonal em references/movimento.md e registrar também o que exige julgamento visual.

**Corrida de costas.** Verificar primeiro se existem duas passadas diferentes. Se a base permanece de um lado ou os pés estão ocultos, exigir a leitura anatômica descrita em references/movimento.md antes de aceitar a ordem. Revisar também deslocamento e rotação simultâneos do punho na volta do ciclo.

**Ordem das passadas em cada origem e direção.** Conferir a ordem temporal efetiva, inclusive ao reiniciar o ciclo. Comparar a leitura direta e a inversa conforme references/movimento.md. Registrar as fases de cada perna e o resultado. A numeração da folha identifica desenhos e pode diferir da ordem de reprodução. Em origens sem marcação, a revisão de sentido fica pendente até inspeção visual.

Para pegada, verificar o centro dos dedos independentemente dos pixels opacos. Conferir o cabo em relação à mão e a trajetória da ponta entre quadros. Ver referências do piloto sul em references/movimento.md e scripts/pegada.cjs.

Quando houver cintilação, medir separadamente cabelo, couro, manga e capa (scripts/materiais.cjs). Para sombra, conferir a composição final no jogo e visor, incluindo faixa transparente em todo o perímetro (scripts/sombra.cjs). A extração da figura sem equipamento ignora o chão e não detecta cortes do gradiente. Consultar references/movimento.md antes de transportar as marcações.

Na corrida lateral, seguir separadamente as duas botas, desde o quadril, e conferir a troca de apoio de i para i+4 com a função alternancia de scripts/lateral.cjs. Conferir também a amplitude máxima e o retorno do braço livre, inclusive a emenda 7→0. Consultar `anatomy` em medidas.json quando disponível. Fazer a inspeção manual dos punhos e das botas descrita em references/movimento.md mesmo com zero alertas. Registrar as passagens examinadas.

No visor-sprites.html usar **Comparar meio ciclo** para verificar as pernas, **Sobrepor poses** e **Eixo e chão** para localizar saltos. Começar sem espada. Conferir contatos, passagens e retorno 4→1 ou 8→1 em ambos os sentidos. Rastrear quadril → joelho → bota e separar avanço, apoio e recuperação. Repetir armado para verificar encaixe, trajetória da ponta, camada e rigidez. Usar **Atacar** de cada passada afetada e do repouso. Conferir a preparação, contato, saída e retorno. **Ver retomada** compara a saída final com a origem escolhida e não simula a decisão de movimento do jogo. Verificar a partida se a falha depender da mudança de direção ou do tempo real.

1. Reproduza a ação na direção relatada a 1× e depois a ¼×. No visor, pause e use as setas para comparar anterior e atual. Confira a repetição último → primeiro. Se o navegador autorizado estiver indisponível, examine as pranchas e declare o limite. O teste do visor usa DOM simulado.
2. Siga ombro → cotovelo → punho com a espada oculta. Compare com o marcador ligado e desligado. Use a mão anatômica que inicia o gesto como referência na mesma direção. Um braço pode cruzar o peito e o conjunto pode ser espelhado. Um ponto verde sobre pixels opacos pode estar na mochila ou no outro punho.
3. Reponha a espada. Confira centro do cabo, rotação, cobertura dos dedos, posição à frente ou atrás do tronco e continuidade entre repouso, preparação, contato, saída do golpe e retorno. Confira também altura, apoio dos pés, alternância das pernas, cortes e saltos. Revise a direção espelhada quando aplicável.
4. A prancha reúne 45 poses mais oito laterais. Os desenhos 0:1–0:4 são referências fora do ciclo, reproduzidas separadamente. Use 5:0–5:7 para corrida lateral e as colunas 1–4 das outras linhas para os demais ciclos. Não trate as 53 células como uma animação contínua. O visor mostra oito direções do renderizador de partida e a espada inicial. Não estenda o resultado a outras armas ou habilidades.
5. Trate os alertas como triagem. Ausência de alerta não garante acerto. Compare mesmo quadros sem alerta, sobretudo o arco do golpe. Saiba distinguir troca de braço, balanço brusco da mesma mão e arma encoberta pelo corpo. Para limiares e limitações, consulte o registro.

## Biomecânica e ordem temporal

Antes de usar um personagem como referência, seguir o [protocolo de biomecânica](references/biomecanica.md). O Aventureiro lateral 04 tem uma aterrissagem a revisar em 5:4 → 5:5. Incluir a volta de 5:7 a 5:0. Conferir apoio em relação ao piso e identidade das pernas mesmo se os quatro pares opostos alternarem.

Conferir `biomecanica` em `medidas.json`, os avisos na lista principal e o painel `biomecanica.html` quando disponível. Sem marcações da folha, registrar a lacuna e fazer a leitura manual. Antes de produzir em lote, conferir o primeiro movimento completo com e sem arma, na escala de jogo e com os dois espelhos aplicáveis. Mostrar a prévia ao usuário antes de aplicar a correção.

Executar também `node .agents/skills/chaos-crawl-revisao-sprites/scripts/teste-biomecanica.cjs` para regressões temporais. Consultar o [comparador de exemplos históricos](../../../docs/arte/revisao-sprites/biomecanica-01/comparar.html).

## Figura completa na corrida lateral

Seguir [figura completa](references/figura-completa.md) antes de concluir sobre uma nova corrida. Ler o movimento no sprite final sem marcações, em seguida com arma. Conferir os quatro pares no contorno extraído dos pixels, o encaixe visual do tronco e membros e todas as transições. A montagem Aventureiro 05 reprovada é um caso de regressão. Executar também `node .agents/skills/chaos-crawl-revisao-sprites/scripts/silhueta.cjs`. A ausência de avisos de posição não aprova a figura.

## Espessura, iluminação e preservação da base

Em revisões localizadas, usar o [protocolo de proporção e luz](references/proporcao-luz.md) nas duas escalas. Rodar `node .agents/skills/chaos-crawl-revisao-sprites/scripts/proporcao-luz.cjs` para o caso Aventureiro 06 e repetir com a pasta da candidata compatível. Conferir joelho, volume, materiais e codificação. Comparar RGBA integral e reduzido das poses que precisam permanecer idênticas. Inspecionar também os avisos já existentes na base, sem exigir mudanças fora do escopo.

## Entregar o diagnóstico

Identifique direção, intervalo exato, evidência e confiança. Diferencie falha confirmada, suspeita, movimento esperado e pendência. Linke a prancha ou o visor. Quando autorizado, atualize somente as linhas examinadas no registro, com a revisão correspondente e o que ainda falta verificar. Mantenha aprovações restritas à ação vista. Registre a execução na própria frente. Correções precisam de escopo próprio.

## Guia humano em oito direções

Usar [o visor 02](../../../docs/arte/revisao-sprites/humano-esqueleto-02/README.md) como referência de movimento. Só a corrida lateral 01 tem aprovação prévia. Nunca considerar uma classe aprovada por coincidência com a projeção.

1. Antes de pintar, identificar cada cadeia quadril–joelho–tornozelo–sola no espaço do herói. Conferir com cores e depois sem cores. Comparar extensão, apoio, impulso e recuperação inclusive na emenda. Em quatro poses conferir também o percurso entre as amostras. Pé mais baixo na tela pode estar mais perto da câmera. Conferir altura em relação ao chão local.
2. Comparar frente e costas na mesma fase. Espelhar o conjunto inteiro, incluindo ombro armado, arco, apoios e mão de origem. A cor identifica a cadeia espelhada, não necessariamente a direita anatômica. Não inferir troca de perna pelo brilho.
3. Conferir preparo, contato, saída e retorno em planta e na projeção. Medir direção da mão e ponta relativas ao ombro armado. O contato segue a frente local. Testar saída distinta e retorno a partir de cada passada. Conferir encurtamento e oclusão real sem depender de transparência diagnóstica.
4. Separar aprovação da mecânica, da silhueta sem guias e da pintura. Se uma peça esconde apoio ou mão, revisar a arte sobreposta e o recorte antes de liberar. Conferir novamente anatomia, identidade, material e luz no tamanho de jogo. O guia não altera colisão nem fixa a aprovação de outras raças.

## Cabeça durante a corrida

Ao pintar ou revisar um ciclo, executar a [comparação de fase da cabeça](references/continuidade.md#fase-da-cabeça-na-corrida). Anotar o resultado também quando o esqueleto, a arma e os pés já passaram.
