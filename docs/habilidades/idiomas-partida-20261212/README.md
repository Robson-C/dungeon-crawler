# Habilidades da partida e andar em sete idiomas

F2-HABILIDADES-ANDAR-IDIOMAS-20261212. Escopo apresentado e confirmado pelo usuário (“pode”): traduzir habilidades, seus controles/mensagens e o indicador de andar. Inventário reservado exclusivamente à Principal. Aplicado/testado somente nesta Frente2, sobre1439160mais o painelportais local. Sem integração, sincronização, commit ou publicação.

## Resultado e fontes de texto

pt-BR, en, es, ru, zh-CN, de e fr acompanham a escolha de idioma existente, inclusive quando tooltip, seletor ou mira já estão abertos. Tradução não reinicia ações, não fecha o seletor e não reaplica habilidade, custo ou recarga.

| Conteúdo | Fonte editável |
| --- | --- |
| Nomes das15habilidades | `ranking-content-locales.js`, mapa `skill`, pelo ID existente. Reutilizado, arquivo intacto. |
| Tipos, descrições curtas, notas, evoluções e nomes das medidas | `ranking-tooltip-locales.js`, mesmos textos parametrizados já usados noRanking. Reutilizado, arquivo intacto. |
| Andar, Energia/Recarga, seletor, acessibilidade, instruções e avisos de habilidade | Novo `ability-locales.js`, sete dicionários com parâmetros nomeados. |
| Aplicação somente à apresentação | Novo `ability-translation.js`: tradução de cópia do modelo, resolução porID, rótulo do andar e diagnóstico `liveAbilityText.missing()`. |

`describeAbilityTooltip()` e as definições das habilidades continuam exatas: modelo numérico emportuguês, somente leitura, sem depender do idioma. O módulo novo aplica a tradução à cópia destinada à partida. Ranking mantém seu próprio apresentador e passou regressão. Evolução deCura continua planejada: não foi implementada nesta tarefa. Custos, pisos, defesa, dano, duração, alcance, pulsos e cálculos permanecem iguais; unidades do texto mantêm a tradução já existente.

## Trechos e coordenação

- `abilities.js`: apresentação do tooltip, assinatura incluindo idioma/raça, rótulosARIA, textos do seletor e troca ao vivo; chamadas de aviso agora usam chave/parâmetros. Texto de aviso aberto é atualizado somente se ainda pertence à habilidade, preservando o instante de expiração e sem repetir `api.notice`. Nenhuma mensagem de outro sistema é traduzida por aproximação.
- `index.html`: dois imports imediatamente antes de `game.js`, ID do textoAndar separado do número, IDs dos dois rótulos do tooltip e aviso da faixa de desenvolvimento atualizado para indicar habilidades/andar. Painelportais da tarefa anterior preservado. Nenhuma região de inventário/criação modificada.
- `abilities.css`: fallback para fontes chinesas locais existentes e quebra de palavras compridas apenas nas habilidades da partida. Moldura, ícones, cores, tamanhos aprovados e regras de outros consumidores preservados. Não entrou arte ou fonte nova.
- `validation/habilidades-idiomas.cjs`: entrada/eventos reais com DOM/Canvas simulado e sem decodificar atlas alheios.

A Principal permanece dona do inventário e da criação emsua cópia. Para integrar, combinar os imports e regiõesHTML, preservando os demais trechos de criação/inventário; não substituir arquivos inteiros. Reutilização somenteleitura de traduções doRanking evita duas listas divergentes. Alterar uma descrição futura requer atualizar seu template traduzido; `liveAbilityText.missing()` registra lacunas de descrições emidiomas nãoPT.

## Validação realmente executada nesta cópia

- `node validation/habilidades-idiomas.cjs`:210fichas (15habilidades×base/evoluída×7idiomas), Cura doFantasma separadamente nos7idiomas, foco/seletor aberto, sexto slot doEstudioso, habilidadesfixas doDracônico/Alquimista e slotsemhabilidade. Preservação de estado de partida/equipamentos/perfil/ranking, custos/números/ícones, mira e expiração deavisos. Teste com Sopro confirma custo18 e bloqueio de segundo uso durante a recarga, inclusive alternando idiomas. Contador deandar atualizado pela função real para02e preservado nas trocas. Semtemplates ausentes. Resultado em `validation.json`, textos completos em `cards.json`.
- `tooltip-apresentacao-compartilhada.cjs`, compilado emmemória e com saída redirecionada para esta pasta:30fichas atuais/base/evoluídas, valores históricos explícitos intactos, inspeção somenteleitura, fechamento pormorte e hover/ícones doinventário preservados. Resultado em `live-tooltip.json`; teste/fixture históricos intactos.
- `ranking-tooltips.cjs`, compilado emmemória com saída em `ranking-regression`:84cartões imediatos,7idiomas/15habilidades, snapshots intocados, base/evoluções/Fantasma/Curandeiro e concessões deAcumulador aprovados. Nenhuma regravação do histórico.
- `node validation/menu-idiomas.cjs`: seteidiomas, persistência/fallback/foco/fechamento/navegação e preservação deperfil/ranking aprovados.
- MedidasCanvas com fontes locais:210fichas em308px, estimativa conservadora máxima356px de altura;28controles deEnergia/Recarga/cabeçalho do seletor/andar cabem nas áreas medidas. Referência deviewport540px. `layout-measurements.json` explica que émedição de texto/estimativa de caixas, não renderização deCSS real nem aceite visual.
- Integridade: nove arquivos protegidos inteiros (incluindo inventário, gameplay, regras, itens e traduções reutilizadas), modelo numérico original e markup doinventário intactos;261IDs únicos/269imports existentes. Sintaxe dos quatro scripts novos/alterados e `git diff --check` aprovados. `base.json` e `integrity.json` guardam evidências.

Duas expectativas do teste novo foram corrigidas durante a preparação: chinês reordena corretamente osparâmetros “4s/8pulsos”, então frases verificam o conjunto de valores, mantendo a ordem obrigatória emsequências dedano; ativação commorte é barrada pela guarda de recurso antes da mensagem específica deCura, comportamento anterior preservado. Nenhuma regra foi mudada para adaptar o teste. FontFaceSet indisponível noharness aciona o fallback de texto jádocumentado.

## Limites e reversão

Navegador interno bloqueou a abertura do protocolo local nesta sessão; sem servidor, alternativa externa ou contorno. Aplicação visualCSS nativa e revisão porfalantes nativos pendentes. Os testes não são playtest, benchmark ou aprovação linguística. Novas traduções do inventário e da criação daPrincipal ainda não estão nesta cópia por esta tarefa.

Reversão seletiva: retirar os dois imports/helper/dicionário e somente os trechos desta tarefa emabilities.js/css eindex.html, preservando o painelportais e trabalhos posteriores. Código anterior noGit e hashes deentrada preservados. Entrega pronta para importar pelaPrincipal quando solicitado; não declarar integrada/publicada.
