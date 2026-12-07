# Sete artes aplicadas — 05/12/2026

Frente 2 / Chaos Crawl 2, branch `codex/balanceamento-pool-inimigos`, base76fee44mais entregas locais. Aplicação confirmada explicitamente pelo usuário após aprovação do estilo v2e das seis identidades v3. **Ativa somente nesta cópia; ainda não integrada à Principal ou publicada.**

[Renderer do jogo com as armas](renderer-armas.png) · [Oito direções](oito-direcoes.png) · [Integridade](integridade.json) · [Reprodução](reproducao.json) · [Teste de armas](teste-armas.json).

## Artes ativas

| ID / nome ativo | Arte aprovada | Empunhadura no sprite256×160 |
| --- | --- | --- |
| short-sword / Espada de guarda reta | espada curtav2 |41,2 /80,275|
| florete / Florete | cristalazulv3 |41,2 /80,257|
| machado-de-batalha / Machado de batalha | aço escuro/gumesembrasav3 |47,4 /81,032|
| ancora-partida / Âncora partida | ferro/mineralverde-marv3 |88,733 /82,859|
| espada-montante / Espada montante | runasdouradasv3 |42,233 /79,371|
| martelo-de-guerra / Martelo de guerra | pedraescura/ametistav3 |41,2 /73,19|
| alabarda / Alabarda | osso/açov3 |29,317 /76,906|

Nome, ID e atributos ativos foram preservados, inclusive o nome original da espada inicial. A arte elemental não concede bônus fixo. Não há alteração emdano, escala, alcance, hitbox, velocidade ou animações.

As sete imagens substituem os caminhos originais, compartilhados por inventário, tooltip, drops e renderer. Cada arma mantém256×160e escala9,8/256no renderer, sem mudanças em `gameplay-art.js`. `weaponGrip` em `items.js` foi medido sobre o cabo e convertido da mestra para o sprite.

Os18modelos de arma preservados e os50equipamentos mantiveram definições e os272arquivos de ícone/detalhe/cartão auditados. Apenas28arquivos ativos de arte foram substituídos: sete sprites, sete detalhes raiz, sete detalhes do catálogo e sete cartões.

## Preparação reproduzível

O manifesto ativo é `item-art-standard.json` na raiz. Ele aponta para as fontes nativas e mestras aprovadas dos estudos, com SHA256, ponto de empunhadura na mestra, aprovação, detalhes e registro das saídas. Essas fontes agora são dependências do processo de preparação e devem acompanhar a integração.

```powershell
node tools/prepare-standard-weapons.cjs
```

O script prepara as sete armas e somente seus cartões. Os detalhes de até600×420e os cartões138×140vêm da mestra1024×640; o sprite256×160não é ampliado para produzir o detalhe. O catálogo registra a fonte específica em `assets/catalog/items/sources.json`.

`tools/prepare-catalog-items.cjs --only=id1,id2` permite atualizar apenas os itens escolhidos. Os demais cartões, molduras e dados de origem são preservados. A execução completa continua disponível e respeita as mestras registradas.

O preparador legado `tools/prepare-new-weapons.cjs` delega as seis armas revisadas ao padrão aprovado. Os outros quatro modelos desse lote conservam o caminho antigo. Fontes e metadados anteriores foram preservados; `weapon-art-production.json` registra a revisão e os valores anteriores em `previousProduction`. Não há novo sorteio de aparência/atributo no preparo.

Empunhaduras exibidas pelo preparador devem coincidir com `items.js`. O teste de armas verifica essa igualdade e a posição da arma no renderer; não substituir uma fonte aprovada sem atualizar sua aprovação, registro e validação.

## Verificações executadas

- `catalogo-menu.cjs`:75itens/15habilidades/24inimigos, filtros/páginas/foco/retorno e estado preservado.
- `novas-armas.cjs`:11casos de arte registrada (dez do lote anterior e espada inicial revisada), incluindo as sete novas;70.400poses em100combinações,88registros diretos,99casos de loot e11fluxos de arraste/equipamento. As14armas sem registro próprio continuam usando a empunhadura padrão.
- `origens-dez.cjs`:100combinações/4.000poses e regras das origens preservadas.
- `drop-animacao.cjs`:inventário/equipamento/andar, arco/quique, camadas, coleta e combate pelo mouse.
- Integridade:75definições preservadas exceto os sete `weaponGrip`;18armas e50equipamentos com arquivos idênticos; nomes/IDs/status/renderer/combate inalterados; dimensões, alpha e bordas dos sprites conferidos.
- Reprodução: preparador padrão e delegação seletiva do legado reproduziram os mesmos28arquivos de arte, sem restaurar os desenhos antigos.
- Sintaxe dos scripts alterados e `git diff --check` aprovados.

Pranchas do renderer, oito direções, composições do catálogo e drops foram inspecionadas. A validação usa Canvas real e DOM/eventos simulados. **Não é screenshot nem playtest nativo de navegador**; essa conferência permanece pendente. A importação pela Principal deve validar novamente as composições junto das artes de personagens daquela cópia.

## Auditoria adicional solicitada

[Revisão dos demais ícones](../../arte/AUDITORIA_ICONES_CATALOGO_20261205.md). A principal pendência são cinco habilidades com ícones provisórios repetidos de128×128. Equipamentos mantêm estilo coerente, mas fontes/detalhes antigos têm resolução menor. Há quatro armas preservadas com fontes grandes disponíveis para uma futura reexportação sem redesenho. Essas pendências não foram implementadas nesta tarefa.

## Encaixe do detalhe na ficha

A ficha usa object-fit:contain em um espaço largo e baixo (376×130na composição1672×941). A preparação ocorre em600×420, mas a exportação final recorta o alpha com4pxde margem. Conservar o canvas vazio inteiro encolheria artificialmente a arma. O recorte foi aplicado sem mudar CSS/layout ou sprites, conferido em [comparação do espaço real](ficha-detalhes.png), e catalogo-menu.cjs passou novamente após esse ajuste. Dimensões finais ficam no manifesto, limitadas a600×420.
