# Humano/Aventureiro · corrida lateral 07

Prévia isolada da Principal sobre ac0c8ea. Robson autorizou preservar a 04 e substituir somente 5:0 e 5:4. Aguardando avaliação visual. O jogo continua com a 04.

[Abrir comparador](comparar.html) · [Normal, com espada](previa.gif) · [Lenta, sem espada](lento.gif) · [Folha comparativa](comparacao.png) · [Apoios](biomecanica.html)

Ver primeiro 5:7 → 5:0 → 5:1 e 5:3 → 5:4 → 5:5. Para avaliar nitidez e cor, preferir o comparador aos GIFs de paleta reduzida.

## Mudança e medidas

Dois desenhos de corpo inteiro em `fontes/alcance.png`, com 5:4 à esquerda e 5:0 à direita. A passada fica mais curta, com a perna de trás dobrada e o calcanhar dianteiro perto do piso. Aplicada a mesma referência de paleta da 04 nas duas células novas. As pegadas da espada foram ajustadas somente nessas duas poses e só em memória no comparador. O ciclo continua em 0,5 s.

| Medida no sentido direito, em pixels da folha grande | 04 | 07 |
|---|---:|---:|
| Recuo horizontal da bota da frente de 5:0 a 5:1 | 71 | 41 |
| Recuo horizontal da bota da frente de 5:4 a 5:5 | 77 | 45 |
| Larguras visíveis das coxas em 5:0 | 29,5 e 24 | 28,8 e 29,5 |
| Larguras visíveis das coxas em 5:4 | 27 e 29,8 | 29,3 e 29,5 |

O encurtamento mudou a posição dos dois joelhos traseiros. A coxa mais distante em 5:0 aparece mais larga do que na 04, embora as duas coxas tenham larguras próximas entre si. Na folha grande, a luminosidade média da manga de 5:0 passa de 116,4 para 111. Na reduzida, o percentil 90 do brilho no joelho próximo de 5:4 cai de 122 para 103,1. Os avisos de luz aqui indicam escurecimento. Medidas dependem da orientação das pernas e das dobras.

A análise de movimento deixou de sinalizar a chegada em 5:1 e 5:5 nos dois sentidos. Os avisos de articulação e deslizamento em 5:2 e 5:6 continuam como na base, com deriva de 2,01 e 1,56 unidades. A recuperação em 5:2 também segue sinalizada. O apoio exato na ponta em 5:3 e 5:7 permanece sem medição conclusiva. Preservados os seis quadros fora da revisão.

## Reprodução na raiz

```powershell
$a = 'docs/arte/revisao-sprites/aventureiro-lateral-07'
$s = '.agents/skills/chaos-crawl-revisao-sprites/scripts'
node "$a/preparar.cjs"
node "$a/render.cjs"
node "$a/conferir.cjs"
node "$s/proporcao-luz.cjs"
node "$s/proporcao-luz.cjs" "$a" 0,4
node "$s/silhueta.cjs" "$a/previa.webp" "$a/previa-50.webp"
node "$s/teste-biomecanica.cjs"
node "$s/regressao.cjs"
```

Dependências locais de Node, sharp e @napi-rs/canvas. A preparação e o comparador conferem a base 04 ativa contra as cópias históricas em `../aventureiro-lateral-05/base`. Os dados estão em `marcos.json`, `medidas.json`, `pixels.json`, `proporcao.json` e `silhueta.json`.

As duas folhas WebP são sem perdas. A comparação por pixel com a 04 ignorou apenas RGB invisível sob alfa zero nas duas versões. Comparação adicional dos desenhos no Canvas nas oito poses, com e sem arma, nos dois sentidos. Passaram 128 pares no visor, 48 ciclos em DOM simulado, controle de silhueta, regressão de biomecânica, proporção e luz e 16 capturas históricas. Dez hashes de produção conferidos sem alteração. Inspeção visual das pranchas nos dois sentidos. Sem sessão de navegador nativo disponível. Sem integração, publicação ou alterações na Frente 2. Para descartar a prévia basta manter o jogo como está.
