# Revisão dos ícones do catálogo — 05/12/2026

> **Atualização posterior — fontes recuperadas:** quatro armas e15equipamentos tiveram detalhes/cartões reexportados das fontes originais, mantendo sprites e desenhos. Total26com fontes melhores registradas;49ainda pendentes de localizar originais maiores. [Resolução e versões leves — aplicação de 05/12/2026](../arte-itens/resolucao-20261205/README.md). As tabelas abaixo descrevem o diagnóstico inicial antes desta recuperação. Os cinco ícones provisórios de habilidade continuam sem alteração.


Frente 2, base76fee44mais entregas locais. Auditoria solicitada junto da aplicação das sete armas. [Dados medidos por arquivo](AUDITORIA_ICONES_CATALOGO_20261205.json).

## Aplicação concluída nesta cópia

As sete artes aprovadas estão ativas: espada curta, florete de cristal, machado de gumes em brasa, âncora mineral, montante de runas, martelo de pedra/ametista e alabarda de osso. Os nomes/IDs do jogo permanecem anteriores. Fontes mestras1024×640, sprites256×160, detalhes de até600×420diretos da mestra, com recorte alpha e cartões138×140. Empunhaduras medidas e registradas; moldura, atributos, alcance e regras preservados.

As outras18armas e os50equipamentos mantêm desenhos e arquivos ativos. A aplicação não resolve automaticamente as pendências abaixo.

## Atualização posterior — reconstrução das 49 fontes

Produção aprovada e concluída na Frente 2: [sete lotes, fontes e validação](../arte-itens/reconstrucao-49-20261205/README.md). As 14 armas e 35 equipamentos antes limitados agora usam novas pinturas maiores no catálogo, preservando os desenhos identificadores e os sprites de runtime. Os outros 26 itens ficaram intactos. O JSON desta auditoria conserva os campos históricos e atualiza currentDetailSize/sourceStatus/currentRegisteredSource, além do novo followUp. As pendências de fontes descritas abaixo são o diagnóstico anterior à entrega; não representam 49 itens ainda por fazer. Os 15 recortes antigos continuam nativos em 320×320. Habilidades e inimigos não foram alterados nesta produção.

## Pendência principal: cinco habilidades com arte provisória

| Habilidade | Arquivo provisório | Arquivo repetido | Resolução atual no catálogo |
| --- | --- | --- | --- |
| Bola de Neve | snowball.webp | ice.webp — Prisão de Gelo |128×128|
| Aura de Fogo | aura.webp | fire.webp — Sopro de Fogo |128×128|
| Veneno de Fraqueza | weakness.webp | poison.webp — Frasco Venenoso |128×128|
| Raiva | rage.webp | poison.webp — Frasco Venenoso |128×128|
| Controle Mental | mind.webp | decoy.webp — Isca Ilusória |128×128|

A repetição foi confirmada por SHA256dos arquivos, não apenas por semelhança visual. O catálogo usa essas cinco imagens de `assets/abilities/`, enquanto as outras dez usam artes próprias de512×512em `assets/catalog/skills/`.

Para completar o padrão das habilidades, faltam cinco desenhos próprios no estilo já aprovado, com fonte de qualidade, detalhe/ícone consistentes e identificação imediata da habilidade. Esta auditoria não autoriza sua geração ou substituição: a outra conversa pode estar trabalhando nas habilidades e a responsabilidade deve ser conferida antes de produzir.

## Itens: estilo consistente, detalhes antigos em resolução menor

| Grupo | Situação | Próximo trabalho possível |
| --- | --- | --- |
| Sete armas alteradas | padrão completo registrado e ativo | manter a preparação a partir da mestra |
| Peixe, cenoura, pá e frigideira preservados | existem fontes individuais1586×992; exportação antiga do detalhe passa pelo sprite256 | padronizar as mestras/derivados a partir das fontes existentes, sem redesenhar, se autorizado |
| Outras14armas preservadas | sprites256×160; detalhes com até256px; sem mestra individual em alta registrada no novo manifesto | localizar/verificar fontes antes de decidir qualquer produção adicional |
|50equipamentos preservados | ícones128×128e detalhes aproximadamente72–125px; mesma linguagem pintada e moldura | preservar os desenhos; levantar fontes melhores para detalhe ampliado em tarefa futura |

Os50equipamentos foram conferidos em prancha com as cinco categorias. Não há motivo identificado para redesenhar o conjunto por estilo. O limite é a nitidez quando ampliados: aumentar o arquivo pequeno para600pxnão cria uma fonte de maior qualidade. A auditoria não conclui que fontes maiores sejam inexistentes fora do repositório; registra que não estão identificadas individualmente no padrão atual.

## Inimigos

Os24retratos ativos do catálogo existem, têm arquivos próprios e não apresentaram duplicações por hash. Não surgiu nova pendência de ícone faltante nesta revisão. Isso não exige redesenho das artes aprovadas nem constitui nova validação de animação ou gameplay.

## Prioridade recomendada

1. Conferir a frente responsável pelas habilidades e produzir as cinco artes provisórias que faltam.
2. Reexportar detalhes de peixe/cenoura/pá/frigideira a partir das fontes grandes já disponíveis, mantendo os desenhos, em escopo aprovado.
3. Levantar fontes de qualidade das14armas antigas e dos50equipamentos. Tratar falta de fonte por item, sem redesenho geral automático.

Esta revisão não altera o layout, os ícones preservados, os atributos ou o trabalho de outras frentes. Nenhuma das pendências foi declarada corrigida sem implementação.
