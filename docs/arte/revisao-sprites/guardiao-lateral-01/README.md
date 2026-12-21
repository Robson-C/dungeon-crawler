# Corrida lateral · Humano/Guardião

[Comparar antes e depois](human-guardian/comparar.html) · [1×](human-guardian/normal.webp) · [¼×](human-guardian/lento.webp) · [Visor do jogo](../../../../visor-sprites.html)

F2-GUARDIAO-LATERAL-01, base ac0c8ea. A pedido de Robson, revisar uma de cada vez. Primeiro movimento da primeira classe após o Humano/Aventureiro. Aplicação local na Frente 2 reprovada. [Arquivo histórico](arquivo/README.md) sem ativação na Principal. As prévias de ataque de 18/12 seguem inativas.

## O que observar

Assistir à passagem 5:6 → 5:7 → 5:0, às botas em 5:2 e 5:6 e ao braço livre sob a capa em 5:3. Comparar com e sem espada e com espelhamento. A perna próxima tem metal claro. A outra fica à sombra. A sombra do chão continua sendo desenhada pelo jogo.

O [diagnóstico anterior](../guardiao-lateral-antes/human-guardian/medidas.json) detectou salto de iluminação entre 3 e 4, ritmo desigual na emenda e espada fixa em −35°. A skill agora confronta as posições das duas botas em cada par de meias passadas. As marcações dependem da observação anatômica da folha ativa. A sequência aprovada do Aventureiro, um meio ciclo repetido e a ausência de dados servem de controles.

Na [revisão atual](human-guardian/medidas.json) os quatro pares alternam. O centro do cabo muda no máximo 10 pixels entre quadros no atlas de 320 × 288, ante 17,1. A inclinação varia de −32° a −39°. Oito fases de 62,5 ms. Ambos os sentidos ficaram sem alertas laterais. Os 11 alertas das outras vistas foram preservados. Aceite visual ainda pendente.

## Entrega técnica

- [Fontes, referências e recibos](../../../../assets/characters/human-guardian/sources/lateral-01/). A referência de movimento reúne as figuras inteiras do Aventureiro. A imagem de identidade é guardian-0.png da pasta sources do Guardião. Em 5:3 a segunda geração de figura inteira distingue a perna distante e melhora o balanço do braço livre. O empacotador não move partes do corpo.
- [Preparador](../../../../tools/pack-guardian-lateral.cjs) da folha guardian.webp e lateral-placements.json em human-guardian. Em registration.js, apenas lateralHands. Em renderer.js, leitura do ângulo de cada manopla lateral. Preservar a folha principal, demais poses e tempos.
- Em runtime-50, human-guardian-lateral.webp e o registro de guardian.webp no manifest.json e em character-resolution-data.js. Na integração, conciliar apenas esse registro com os demais da Principal.
- Na skill de revisão, SKILL.md, references/movimento.md e scripts lateral, revisar e regressao. Importar os diagnósticos guardiao-lateral-antes e guardiao-lateral-01, o teste e o preparador. A [base anterior](base/) preserva os arquivos para reversão seletiva. Recuperar só os trechos afetados e a entrada correspondente dos manifestos da base ac0c8ea, respeitando trabalho posterior.

## Verificações reproduzíveis

Executar da raiz, em sequência. O preparador só grava com a opção explícita de aplicação.

```powershell
node tools/pack-guardian-lateral.cjs
node validation/guardiao-lateral.cjs
node .agents/skills/chaos-crawl-revisao-sprites/scripts/regressao.cjs
node .agents/skills/chaos-crawl-revisao-sprites/scripts/conferir.cjs human-guardian guardiao-lateral-01
node tools/build-character-resolution.cjs --verify
```

Também passaram ensaios dirigidos em memória de empunhadura.cjs com o Guardião, 25 armas e 2.000 desenhos, e de visor-sprites.cjs com Guardião e Aventureiro, 80 entradas de corrida e 16 de repouso. Comparador testado por dois ciclos em cada sentido com e sem a espada inicial a 1× e ¼×, incluindo pausa e avanço manual. DOM simulado e Canvas. O aviso FontFaceSet pertence ao ambiente simulado. Sem teste nativo ou aprovação visual das 25 armas.
