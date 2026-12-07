# Títulos e perfil

Implementado em duas etapas aprovadas em 29/11/2026 na Chaos Crawl 2: catálogo, regras, sorteio, perfil e efeitos; depois, interface baseada na amostra aprovada. titles.js contém o sistema funcional; title-view.js e titles.css apresentam a seleção e a recompensa sobre as artes existentes. Nenhuma imagem foi substituída por uma captura estática da amostra.

## Desbloqueio por partida concluída

Ao morrer, finishRun registra o resultado final e chama titleProgress.completeRun uma vez para aquele objeto de resultado. Não ocorre sorteio por andar, nível, venda, entrada no menu ou abandono. Cada partida completa concede no máximo um título ainda faltante da faixa exata da sua pontuação:

| Grupo | Pontuação final inclusiva | Quantidade |
| --- | --- | --- |
| Inicial: atributos | 0–500 | 5 |
| Inicial: famílias | 501–1.000 | 5 |
| Intermediário | 1.001–3.000 | 10 |
| Avançado | 3.001 ou mais | 10 |

As chances são iguais entre os títulos ainda bloqueados daquela faixa. Não há sorteio de títulos já liberados nem migração para outra faixa. Se a faixa estiver completa, o resultado é exhausted e não concede título novo. Inclusive uma morte com zero pontos concede um inicial enquanto houver faltantes. Pontos não são gastos e não se acumulam como moeda entre partidas.

Divisão aprovada em 29/11/2026: a faixa 0–500 contém Braço forte, Tenaz, Resoluto, Erudito e Reforçado (initial). A faixa 501–1.000 contém Quebra-ossos, Caça-ratos, Racha-cascos, Dissolve-gosmas e Exorcista (initial-family). As faixas seguintes e os efeitos não mudaram. Morrer repetidamente no primeiro andar permite esgotar somente os cinco primeiros; esgotar essa faixa não passa o sorteio para a seguinte. IDs, ordem dos 30 títulos de pontuação e schema do perfil permanecem iguais. Títulos já desbloqueados, inclusive os que mudaram de faixa, são preservados e continuam selecionáveis; nenhuma migração apaga ou revoga desbloqueios.

## Catálogo inicial

| ID estável | Nome | Efeito |
| --- | --- | --- |
| quebra-ossos | Quebra-ossos | +30% de dano contra a família Esqueleto. |
| caca-ratos | Caça-ratos | +30% de dano contra a família Rato. |
| racha-cascos | Racha-cascos | +30% de dano contra a família Carapaça. |
| dissolve-gosmas | Dissolve-gosmas | +30% de dano contra a família Gosma. |
| exorcista | Exorcista | +30% de dano contra a família Armadura possuída. |
| braco-forte | Braço forte | +1 Força. |
| tenaz | Tenaz | +1 Vigor. |
| resoluto | Resoluto | +1 Vontade. |
| erudito | Erudito | +1 Intelecto. |
| reforcado | Reforçado | +2 Armadura. |

## Catálogo intermediário

| ID estável | Nome | Efeito |
| --- | --- | --- |
| piromante | Piromante | +20% de dano de fogo. |
| glacial | Glacial | +20% de dano de gelo. |
| toxicologista | Toxicologista | +20% de dano de veneno. |
| condutor | Condutor | +20% de dano elétrico. |
| resistente | Resistente | +20 Vida máxima. |
| canalizador | Canalizador | +20 Energia máxima. |
| guarda-brasas | Guarda-brasas | +15 de resistência a fogo. |
| sangue-frio | Sangue-frio | +15 de resistência a gelo. |
| antidoto | Antídoto | +15 de resistência a veneno. |
| isolante | Isolante | +15 de resistência elétrica. |

## Catálogo avançado

| ID estável | Nome | Efeito |
| --- | --- | --- |
| berserker | Berserker | +3 Força e −2 Armadura. |
| arquimago | Arquimago | +3 Intelecto e −2 Força. |
| colosso | Colosso | +3 Vigor e −2 Vontade. |
| oraculo | Oráculo | +3 Vontade e −2 Vigor. |
| bastiao | Bastião | +5 Armadura e −2 Força. |
| elemental | Elemental | +10 nas resistências a fogo, gelo, veneno e elétrica. |
| duelista | Duelista | +15% de dano físico. |
| devastador | Devastador | +10% em todo dano causado. |
| sobrevivente | Sobrevivente | +2 Vigor e +2 Vontade; −2 Força e −2 Intelecto. |
| equilibrado | Equilibrado | +1 Força, Vigor, Vontade e Intelecto. |

## Aplicação dos efeitos

Um título selecionado é copiado para player.titleId ao criar o herói. A escolha fica fixa durante a tentativa; mudar a preparação de outro personagem não altera o herói atual. initialCharacterStats(raça, classe, título) calcula os atributos a partir da base original, sem acumular aplicações repetidas. O terceiro argumento é opcional e usa null por padrão, preservando chamadas antigas sem título.

Os bônus/penalidades de Vigor dos títulos acrescentam/retiram 10 de Vida atual e máxima por ponto; Vontade faz o mesmo com Energia. Isso ocorre uma vez na criação. A regeneração lê os atributos e máximos efetivos existentes. Vida/Energia máximas diretas acrescentam seus valores ao recurso inicial. Na integração aprovada de 29/11/2026, títulos, origens, níveis, equipamentos e inimigos compartilham a regra de 10 por atributo. `initialCharacterStats` passa `resourcesPerAttribute` para `statsWithTitle`, cujo parâmetro opcional também usa 10 nos cálculos isolados. As descrições dos seis títulos afetados foram atualizadas, sem mudar os pontos de atributo concedidos. A apresentação usa apenas os atributos (+1 Vigor, +1 Vontade etc.); os efeitos derivados de recursos/regeneração continuam aplicados. Bônus diretos, como +20 Vida máxima, permanecem descritos.

Porcentagens de dano multiplicam o valor depois da mitigação por Armadura ou resistência. A integração mantém a curva física K=30, mínimo de 1 por componente ofensivo presente e pulso de 0,5 s; um elemento ausente não ganha parcela. Frações permanecem nos cálculos internos. Uma chamada com zero continua zero. O bônus é aplicado uma única vez por componente: físico e cada elemento da arma, cortes, circular, gancho, sopro, veneno, corrente, orbes e quebra de gelo. As parcelas mantêm suas cores e números separados. Não multiplica ataques recebidos. Para títulos de família, o identificador usado é target.family quando existir, ou target.type nas famílias atuais. Isso permite variantes futuras de Esqueleto continuarem na mesma família.

A função calculateDamage genérica foi preservada. A aplicação ocorre nos caminhos de dano causado pelo herói: titleDamage no golpe físico/elementos de game.js e callback modifyDamage no dealDamage compartilhado de abilities.js. Novas habilidades devem usar esse caminho e informar kind (physical/magic) e element quando houver. O dano adicional da quebra de gelo é um componente ice próprio. Os tooltips de habilidades continuam calculando o dano base pelos atributos atuais; não antecipam modificadores percentuais situacionais contra cada alvo. O efeito percentual do título aparece no seu próprio tooltip e na descrição selecionada.

## Perfil permanente

Chave local: chaos-crawl.profile. Schema version=1:

```json
{
  "version": 1,
  "unlockedTitles": ["quebra-ossos"],
  "selectedTitle": null,
  "unlockedRaces": [],
  "unlockedClasses": []
}
```

A gravação ocorre somente na conclusão de uma partida. Abrir o jogo, ler dados, selecionar título, iniciar, descer ou abandonar não escreve o perfil. A seleção fica na sessão e será salva ao concluir outra partida; abandonar antes disso mantém a última seleção gravada. Novos títulos não são selecionados automaticamente.

unlockedRaces e unlockedClasses são campos reservados e preservados para conteúdo futuro; as raças/classes atuais não passaram a ser bloqueadas. Não são gravados herói, equipamento, mochila, andar, seed, HP, energia, XP ou relógio. Não existe continuação de partida. O armazenamento é local ao navegador/origem; não há conta, servidor ou sincronização.

O carregamento remove IDs inválidos/repetidos e seleção não liberada. Perfis de versão desconhecida, dados ilegíveis ou leitura bloqueada não são sobrescritos. A partida continua em memória se armazenamento estiver indisponível ou a gravação falhar; receipt.saved=false apresenta na tela final que o perfil não pôde ser salvo e os desbloqueios continuam na sessão. Não há reset silencioso nem perda proposital de perfil legível. A gravação falha não repete o sorteio no mesmo resultado.

As doze reservas de missão foram retiradas do catálogo e da tela em 29/11/2026. Permanecem os mesmos trinta IDs de pontuação, com efeitos e faixas intactos. A versão do perfil continua 1; carregar um perfil existente preserva desbloqueios e seleção válidos sem gravá-lo. Se houver IDs antigos missao-01 a missao-12 nos dados, são tratados como IDs indisponíveis pela sanitização existente, sem retirar títulos de pontuação ou os campos futuros de raça/classe.

## API e interface

- titleCatalog: 30 definições imutáveis de pontuação, com id, name, group, available, description, effects e unlock. description contém só o efeito; o tooltip NÃO deve acrescentar requisito.
- titleProgress.listTitles(): definições com flags unlocked e selected para construir os 30 botões.
- selectHeroTitle(id) / selectHeroTitle(null): selecionar um desbloqueado ou nenhum antes da próxima tentativa. Retorna false durante partida viva ou para título bloqueado.
- initialCharacterStats(raça, classe, id): prévia pura dos atributos com título, usada pela criação e pelo início da tentativa.
- titleProgress.getProfile(): snapshot imutável do perfil em memória.
- runStats.titleReward: recibo da conclusão, com status, band, titleId e saved. Não ler isso para sortear novamente.
- titleProgress.storageStatus(): ready, saved, unavailable, read-failed, write-failed ou unsupported-version.
- getTitleDefinition(id): consulta de efeito/nome pelo ID do recibo ou do herói.
- titleScoreBands: fronteiras configuráveis; os requisitos permanecem internos aos dados.

createTitleView liga os 30 botões ao sistema existente. A grade tem cinco colunas por seis linhas, sem scroll, com nomes em uma linha nas larguras de PC verificadas. A moldura e o fundo formam um único painel ilustrado baseado na arte antiga, com cabeçalho em texto real; os espaços usam uma placa escura ilustrada. O painel mantém 38,6% da altura, reserva 1,1cqw adicionais depois do cabeçalho e conserva a fonte clamp(8px,1.1cqw,13px). As ações permanecem em 90,3% (Entrar) e 91,2% (Voltar). A arte de cada ação pertence ao próprio botão clicável; o cenário não contém cópias antigas dessas placas. Herói/altar e seletores mantêm as posições elevadas da etapa anterior. O painel de bônus fica centralizado em relação ao conjunto herói + altar, usando top:25,5% e translateY(-50%); sua posição acompanha a altura da própria descrição. Liberados mostram somente o nome em texto claro; o selecionado tem destaque dourado. Não liberados mostram somente um ícone de cadeado dourado, desenhado por uma máscara SVG no CSS, e ficam desabilitados, sem nome ou efeito em texto visível, tooltip ou rótulo acessível: aria-label usa somente Título bloqueado. Não há espaços de missão ou marcas ?. O cursor permanece a luva mesmo nos desabilitados. A validação do sistema continua recusando a escolha bloqueada. Após um desbloqueio, refresh troca o cadeado pelo nome e habilita a seleção e consulta do efeito.

Somente os títulos liberados têm tooltip, contendo exatamente description: somente o efeito, sem requisito, pontuação ou texto de desbloqueio. Fica junto ao botão com limite nas bordas da janela e fecha ao sair, perder foco, clicar, rolar, usar Esc ou sair da criação; seu conteúdo é esvaziado ao fechar. Mouse e foco em um espaço bloqueado não mostram informações. O painel de vantagens mostra raça, nome/efeito do título e classe, nessa ordem. Sem seleção, as duas linhas do título são ocultadas. Clicar no título ativo retira a escolha; clicar em outro liberado substitui a anterior. A ficha de atributos se atualiza pelo mesmo cálculo usado ao iniciar, sem acumular bônus.

Na conclusão, showReward lê runStats.titleReward sem sortear nem gravar de novo. O resumo mostra nome e efeito do título concedido, ou informa que a faixa já está completa. Não seleciona a recompensa automaticamente. O painel final foi compactado para acomodar a recompensa e os dois botões existentes; andares, inimigos e parcelas da pontuação permanecem. Não altera HUD, inventário, combate ou o fluxo de pausa por nível.

## Validação e continuidade

node validation/titulos.cjs cobre catálogo/faixas exatas, intervalos equiprováveis, faltantes, esgotamento, ausência das reservas de missão, idempotência, perfil, seleção, recarga e falhas de armazenamento, 270 comparações de atributos e cálculos de dano fracionário. Confere ainda que os IDs removidos não podem ser consultados/selecionados e que um perfil version=1 existente mantém títulos e seleção válidos sem gravação ao carregar. node validation/titulos-integracao.cjs cobre 480 combinações de origem/título, os 30 heróis reais, gravação no fim, bloqueio de seleção em partida, equipamentos/níveis/regeneração, 44 verificações de habilidade e componentes físicos/elementais.

node validation/titulos-visuais.cjs verifica os 30 estados, cadeado dos bloqueados, ausência de reservas de missão/marcas ?, ocultação de nomes/efeitos inclusive nos rótulos acessíveis, recusa de tooltip e seleção bloqueados, transição após liberação, efeito dos liberados, seleção única/remoção, 16 prévias de origem, herói real, recompensa no encerramento, perfil, esgotamento e aviso de falha. Confere 5 colunas/6 linhas, nomes em uma linha e encaixes nas larguras de PC 800/925/1160, incluindo 1.440 combinações raça/título/classe, separação entre o painel ampliado e as ações inferiores, margem de tela para as ações e reserva vertical do resumo final. Evidências atuais ficam em git rev-parse --git-path codex-evidence/titulos-30-sem-missoes-20261129. node validation/previa-criacao.cjs gera composições completas criacao-925.png/criacao-1160.png com artes e textos reais, em estados parcial e completo de títulos. As evidências anteriores permanecem nas pastas titulos-42-centralizados-20261129/titulos-fundo-altura-20261129/criacao-titulos-5x8-20261129/titulos-ocultos-20261129/titulos-visual-20261129. São DOM/eventos, métricas e composições em Canvas local; não são capturas nativas do HTML/CSS. O navegador interno foi tentado na reorganização anterior e retornou indisponibilidade, mantendo a conferência nativa pendente. Nenhum navegador externo ou controle do PC foi usado.

node validation/fim-partida-titulos.cjs verifica oito conclusões reais por golpe inimigo, com totais 0/500/501/1000/1001/3000/3001/282. Avanço, abates de arma e vendas alimentam o mesmo resultado e a faixa correta. Confere um sorteio/gravação por conclusão, recompensa ainda faltante, apresentação e seleção na próxima criação, herói seguinte, reinício direto zerando a tentativa e preservando desbloqueios, descarte de tentativa incompleta e recarga do perfil em outro processo com todos os scripts reais. O reinício direto mantém a escolha atual; o título recém-obtido pode ser escolhido voltando ao menu e abrindo a criação. Não existe seleção automática de recompensa, salvamento da tentativa ou soma de pontuação entre tentativas. Persistência e interface são simuladas pelo harness, sem acessar o perfil real do jogador.

Preservar as integrações anteriores de pontuação, Pérolas 1/2/3, alerta/patrulha, níveis e habilidades. A integração na Principal continua explícita. Esta etapa não sincroniza outras conversas nem publica arquivos.
