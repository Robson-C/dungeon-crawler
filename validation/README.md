## Inimigos · fichas únicas e crescimento · 17/12/2026

[Resultados e protocolo](../docs/balanceamento/inimigos-20261217/README.md). A referência [enemy-profiles.cjs](fixtures/enemy-profiles.cjs) mantém os 22 perfis inalterados de 06/12 e atualiza as duas bases de 17/12 sem modificar o registro histórico. Os testes curva-inimigos, progressao-inimigos, inimigos e perfis-inimigos conferem a mesma regra desde o nível 1. A curva cobre os níveis 1–501, incluindo o piso do Vigor antes do cálculo da Vida. O teste `chefe-andar` cobre multiplicadores, rota opcional, combate e saque. Os testes ficam em validation/ e usam a extensão .cjs.

## Raças e primeiro andar · 17/12/2026

Use `node validation/racas-desespero.cjs` para custo racial, mira, classes e idiomas. O [protocolo de simulação](../docs/balanceamento/racas-20261217/README.md) explica os modos de `validation/primeiro-andar-racas.cjs` e a comparação com a versão anterior.

## Pouso de itens perto da escada · 16/12/2026

Rodar `node validation/drop-escada.cjs` e `node validation/coleta-automatica.cjs`. O primeiro verifica o [pouso seguro](../docs/referencia/06-itens-e-equipamentos.md#drop-baús-e-coleta), simula cliques de coleta e testa uma descida intencional. O segundo confere as regras da mochila e da coleta automática, inclusive com um item inserido artificialmente sobre a saída. Ambos usam Node e DOM simulado, com carregamento de imagens dispensado.

## HUD de especialização · 16/12/2026

`node validation/hud-especializacao.cjs` verifica 42 combinações de dicas e idiomas, acertos, renovação e expiração de Ímpeto, empate, interação com o mapa e arte em escala. [Escopo e limites](../docs/interface/especializacoes-20261216/README.md).

## Integração da Cura e do Humano Aventureiro · 15/12/2026

Rodar `node validation/cura-evolucao.cjs` e `node validation/ataque-diagonal-superior.cjs`. A segunda suíte confere a versão atual com as quatro diagonais e 25 armas. O teste inferior isolado é histórico e espera o atlas anterior às superiores. Para separar saídas, definir `CHAOS_VALIDATION_OUT` por teste. [Cobertura e limites](../docs/integracoes/cura-humano-20261215/README.md).

## Especializações · 15/12/2026

`node validation/maestria.cjs` lança as 15 habilidades em 30 cenários, troca a liderança após cada uso e verifica a curva e os controles. Complementar com `cura-evolucao.cjs`, `sobrecarga.cjs`, `ranking-integracao.cjs`, `ranking-tooltips.cjs` e as suítes de idiomas. Definir `CHAOS_VALIDATION_OUT` por suíte de textos para preservar os relatórios anteriores. Os testes individuais antigos que exigem 50 Poder são históricos. [Comparação e comandos](../docs/balanceamento/maestria-20261215/README.md).

`node validation/sobrecarga.cjs` confere as 3.000 combinações com título, a capacidade por Vontade, trocas de equipamento, liderança, mira e custo, os bloqueios de 250/470/705 ms, Fantasma Monge e Esqueleto. `node validation/sobrecarga-30s.cjs` compara cinco distribuições com três habilidades, esperando ou antecipando a recarga.

`node validation/vitalidade.cjs` testa as curvas de Vida e Energia, as exceções de Vampiro e Fantasma, troca de atributo ao perder a liderança, equipamento, preservação do pulso, dívida do Monge, capa e regeneração inimiga. Complementar com `regen-combate.cjs`, `regeneracao.cjs` e `criacao-atributos.cjs`. Para testar apenas as regras em `origens-dez.cjs`, usar `node validation/origens-dez.cjs --rules`. A execução padrão desse último também carrega os sprites e exige mais memória.

`node validation/impeto.cjs` exercita a colisão do ataque básico, os três níveis, troca de alvo, morte, golpes sem contato, limite exato de 5 s, componentes elementais, passivas, habilidades, pausa de nível, inventário, liderança, andar e nova partida. Usa DOM e relógio simulados.

`node validation/diagnostico-50.cjs --series` simula 1 s entre alvos. Acrescentar `--rest10` para 10 s. Cada execução grava 3.584 séries de oito distribuições em `codex-evidence/P-MAESTRIA-20261215/after/series.json` ou `series10.json` no Git privado, substituindo a saída correspondente. Acrescentar `--wait` para aguardar as recargas com a curva nova em `wait`. O controle em `before` foi medido com os scripts anteriores. Comparar diretamente os JSON para incluir os híbridos. [Resultados de Sobrecarga](../docs/balanceamento/sobrecarga-20261215/README.md). `--control` desativa apenas o redutor de combate. [Resultados e limites](../docs/balanceamento/vitalidade-20261215/README.md). A comparação histórica de Ímpeto usou as pastas anteriores P-VIGOR-20261215 e P-IMPETO-20261215.

`node validation/especializacoes.cjs` confere liderança única, empates no topo, título, equipamento, Raiva, distribuição ponto a ponto, andar e reinício. Usa DOM simulado e dados descartáveis. O título Erudito ativa Maestria no início e Poder alto isolado na ficha sem liderança própria não ativa o terceiro corte. Ver [plano vivo](../docs/planejamento/ESPECIALIZACOES.md).

## Vigor do herói · 15/12/2026

`node validation/vigor.cjs` confere curva, ganho por nível, títulos, troca de itens, Fantasma, Monge, capa e crescimento de inimigos. `niveis.cjs` e `nivel-interface.cjs` cobrem os controles. [Comandos e limites do diagnóstico](../docs/balanceamento/vigor-20261215/README.md). O simulador usa a mesma função de nível do jogo. Os arquivos privados de `comparar-regen.cjs` continuam sendo os da análise anterior.

## Visor local de sprites — Frente 2, 12/12/2026

`node --expose-gc validation/visor-sprites.cjs` executa o [visor](../visor-sprites.html) com DOM simulado e Canvas real. Carrega apenas arquivos locais e não grava imagens, perfis ou fixtures. Confere 100 combinações, oito direções, troca de origem, marcadores, reprodução, duração e entrada no ataque a partir de repouso e corrida. No Humano/Aventureiro verifica todas as passadas. Nas demais combinações usa uma passada por direção. Ver [instruções](../docs/arte/revisao-sprites/REGISTRO.md).

## Habilidades da partida e andar — 12/12/2026

`node validation/habilidades-idiomas.cjs` percorre210fichas/7idiomas e testaCura doFantasma, habilidadefixa, slotvazio/Estudioso, seletor/foco/mira, recarga/custo real, mensagens e contador. Entrada real/DOM-Canvas simulado sem atlas alheios; saída emdocs/habilidades/idiomas-partida-20261212. [Contrato e limites](../docs/habilidades/idiomas-partida-20261212/README.md). Inventário/regras não alterados.

## Regeneração em combate · 14/12/2026

`node validation/regen-combate.cjs` cobre a janela de 3 s, impactos, veneno, aliados, autoveneno, recuperação, raças, classes, relógio e reinício. Executar também `node validation/regeneracao.cjs` e `node validation/balanceamento-curvas.cjs`. Os três usam o ambiente leve de simulação, sem carregar os atlas. As expectativas vigentes incluem Armadura limitada a 90 no cálculo, Energia pela curva de Vontade e dois e três golpes nos dois duelos do nível 9. As contagens antigas abaixo são históricas.

O [comparativo até o andar 50](../docs/balanceamento/regen-20261214/README.md) descreve os comandos de controle, simulação e comparação. `--report` grava no Git privado e preserva o [diagnóstico de 13/12](../docs/balanceamento/diagnostico-20261213/README.md).

> **13/12/2026 · Subida de nível C** — Grade 2×2 com quatro botões +, dicas localizadas e pausa até o último ponto. [Implementação e limites dos testes](../docs/progressao/nivel-c-20261213/README.md).

## Fim da partida — 13/12/2026

`node validation/fim-tela.cjs` confere os textos das 210 combinações de título e idioma, os quadros de 100 heróis, recordes, avisos, perfil, retorno e reinício. [Entrega e validação](../docs/fim-partida/placar-20261213/README.md).

## Criação do herói — dicas dos controles em 12/12/2026

`node validation/criacao-dicas.cjs` verifica as 49 combinações de idioma e controle no DOM simulado e mede as dicas em Canvas. [Entrega e validação](../docs/criacao/dicas-20261212/README.md).

## Criação do herói — abertura animada e dado geral em 12/12/2026

`node validation/criacao-sorteio-geral.cjs` verifica seleção conjunta com 0, 1, 5 e 30 títulos liberados. Os relatórios de criação e idiomas estão na [pasta do sorteio geral](../docs/criacao/sorteio-geral-20261212/README.md).

## Criação do herói — sorteio animado em 12/12/2026

`node validation/criacao-rolagem.cjs` usa o relógio simulado para exercitar sorteios, duração e interrupções. O relatório de `criacao-idiomas.cjs` está na [pasta da rolagem](../docs/criacao/rolagem-20261212/README.md).

## Criação do herói — faixa contínua e cinco vagas em 12/12/2026

Os testes `criacao-layout.cjs`, `criacao-idiomas.cjs` e `criacao-alinhamento.cjs` gravam na [pasta da faixa contínua](../docs/criacao/faixa-continua-20261212/README.md). O teste `titulos-visuais.cjs` cobre cinco posições livres e reabre a criação após Esc.

## Criação do herói — faixas e dados em 12/12/2026

Os testes `criacao-layout.cjs` e `criacao-idiomas.cjs` gravam agora na [pasta das faixas](../docs/criacao/faixas-dados-20261212/README.md). O primeiro confere também os encaixes e as dimensões dos símbolos.

## Criação do herói — descrições e seletores em 12/12/2026

`node validation/criacao-idiomas.cjs` exercita as cinco posições por seletor. `node validation/criacao-layout.cjs` mede o encaixe das opções e descrições em sete idiomas. [Resultados e limites](../docs/criacao/tracos-seletores-20261212/README.md).

## Inventário e venda — 12/12/2026

`node validation/inventario-moldura.cjs` confere também as posições dos títulos, a placa comum, a área de venda, os três preços e o aviso de proteção. [Amostras e limites](../docs/inventario/placas-venda-20261212/README.md).

## Organização da mochila — 12/12/2026

Rodar `node validation/inventario-organizar.cjs` para modos, inversões, preservação das cópias e bloqueios. `node validation/inventario-moldura.cjs` mede as legendas e testa a cobertura de glifos. [Evidências](../docs/inventario/organizacao-20261212/README.md).

## Proteção de equipamentos — 12/12/2026

Rodar `node validation/inventario-protecao.cjs` para a proteção por cópia e sua interação com venda, reforja e reinício. `node validation/inventario-moldura.cjs` inclui o aviso na área de venda nos sete idiomas. [Evidências](../docs/inventario/protecao-20261212/README.md).

## Controles por mouse e comparação simultânea — 12/12/2026

Rodar `node validation/controles-icones.cjs`, `node validation/inventario-tab.cjs`, `node validation/inventario-comparativo.cjs` e `node validation/segundo-plano.cjs`. Para conferir a operação do monitor sem comparar o código atual com a integração de 06/12, usar `node validation/performance-monitor.cjs --functional`. O comando sem opção mantém a comparação histórica. [Resultados e limites](../docs/inventario/controles-comparativo-20261212/README.md).

## Teclado e dicas dos espaços — 12/12/2026

`node validation/inventario-tab.cjs` verifica o cancelamento dos eventos de Tab na criação e na partida, as exceções do navegador e os rótulos dos espaços no DOM simulado.

## Comparativo de equipamentos — 12/12/2026

Execute `node validation/inventario-comparativo.cjs` e `node validation/inventario-comparativo-visual.cjs` a partir da raiz. [Evidências, regressões adicionais e limites](../docs/inventario/comparativo-20261212/README.md).

## Inventário em sete idiomas — 12/12/2026

Execute `node validation/inventario-idiomas.cjs`, `node validation/inventario-moldura.cjs` e `node validation/venda-itens.cjs` a partir da raiz. [Evidências, regressões adicionais e limites](../docs/inventario/idiomas-20261212/README.md).

## Criação do herói — painel e grade de títulos em 12/12/2026

[Referência aplicada e validação](../docs/criacao/grade-7x5-20261212/README.md). A grade de cinco colunas e seis linhas foi substituída por quatro linhas de sete e uma de cinco, com três reservas visuais. Atributos e resistências ficam lado a lado. Comparação em Canvas, aceite nativo pendente.

## Criação do herói — encaixe de Entrar e do título em 12/12/2026

[Contrato e evidências](../docs/criacao/encaixe-20261212/README.md). Os testes criacao-nitidez-dourado.cjs, criacao-resolucao.cjs e criacao-layout.cjs gravam agora na pasta desta revisão. O teste antigo de preservação do centro sob uma segunda borda foi substituído após a rejeição da montagem.

# Criação: resolução e ornamento — 12/12/2026

`node validation/criacao-resolucao.cjs` testa 63 casos em sete idiomas/três larguras/três densidades: raster físico, resize, reabertura, mudança de DPR, cache, encerramento e 21 cabeçalhos não afetados por hash. Confere o asset ativo e pixels fora da edição. `criacao-layout.cjs` agora acompanha fundo do HTML/resolução atual; saídas em [ornamento-resolucao-20261212](../docs/criacao/ornamento-resolucao-20261212/README.md), sem regravar históricos. Tamanho/eventos injetados com fontes/Canvas reais; não certifica CSS nativo/aceite.

# Criação: nitidez e contorno dourado — 12/12/2026

`node validation/criacao-nitidez-dourado.cjs` compara 21 cabeçalhos não afetados com renders prévios, confere sete idiomas/três larguras, cache, recorte e centro da pedra intacto sob a borda dourada. `node validation/criacao-layout.cjs` acompanha o acabamento de produção e grava as composições atuais em [nitidez-dourado-20261212](../docs/criacao/nitidez-dourado-20261212/README.md). Ambos passaram. Regressões assets/idiomas executadas com saída redirecionada em memória; evidências anteriores preservadas. Métricas/Canvas não certificam nitidez CSS nativa ou aceite visual.

# Criação: centros das faixas — 12/12/2026

`node validation/criacao-alinhamento.cjs` verifica onze centros/altura de texto contra a arte em sete idiomas/três larguras (231casos), conferindo hash e gerando composições do quadro. `node validation/criacao-layout.cjs` agora usa a geometria atual nos atributos e grava a saída em [alinhamento-20261212](../docs/criacao/alinhamento-20261212/README.md), preservando os relatórios anteriores. Ambos passaram; métricas/Canvas não certificam CSS nativo ou aceite visual.

# Criação: textos editáveis e sete idiomas — 12/12/2026

`node validation/criacao-idiomas.cjs` exercita seleção, tradução, títulos, carregamento e estado preservado. `node validation/criacao-layout.cjs` mede 1.449 casos em três larguras de PC e gera composições atuais. `node validation/criacao-assets.cjs` confere glifos/fontes, quatro cabeçalhos e pixels do cenário preservados. Saídas somente em [idiomas-20261212](../docs/criacao/idiomas-20261212/README.md); usam Node/DOM/Canvas, sem certificar CSS nativo. Regressões relacionadas: menu-idiomas, character-loading e titulos; idioma-externo-integracao executado com saída redirecionada para esta entrega. Não executar testes de snapshots históricos para regravar suas expectativas como se fossem atuais.

## Catálogo: filtros emuma linha — 11/12/2026

`node validation/catalogo-filtros-linha.cjs` confere77rótulos em925/1160/1672px, nomes completos, largura útil flex/padding e fallback oculto versus geometria simulada visível. Executa também798fichas com saída separada. Depois executar `catalogo-idiomas-layout.cjs` com CATALOG_EVIDENCE_DIR=docs/catalogo/filtros-linha-20261211. [Evidências e limites](../docs/catalogo/filtros-linha-20261211/README.md). Filtros agora exigem uma linha; a validação antiga aceitava quebra e foi contradita pelas capturas do usuário.

## Catálogo completo em sete idiomas — Principal, 11/12/2026

`node validation/catalogo-idiomas.cjs` percorre798fichas e verifica idioma/números/estado/foco/RNG. Depois, `catalogo-idiomas-layout.cjs` mede2.436blocos/210controles com fontes reais; `catalogo-idiomas-regressao.cjs` reutiliza os testes funcionais existentes75/15/24 sem atlas alheios; `catalogo-idiomas-composicao.cjs` gera cabeçalhos/painéis de texto atuais. [Evidências e limites](../docs/catalogo/idiomas-20261211/README.md). Zero ausências/overflow nas medidas, sem conferirCSS nativo. Nenhuma fixture histórica foi regravada. Notas anteriores de tradução futura do Catálogo são históricas.

## Escala da amostra e registros de teste —10/12/2026

[Contrato/resultados/limites](../docs/ranking/amostra-testes-20261210/README.md). Novos: node validation/ranking-samples.cjs <pacote-fake-indexeddb> (seed15/upgrade/limpeza segura) e ranking-samples-entry.cjs <pacote> (entrada padrão/3páginas/morte16); pacote6.2.9 em evidência Git privada, não no runtime. ranking-amostra-visual.cjs gera100recortes e2composiçõesCanvas, não screenshots. ranking-tabela-visual.cjs mede tipografia atual, ranking-idiomas.cjs também confere singular. Testes comuns de combate desligam amostras no harness; a verificação de entrada padrão usa código real com amostras ligadas e IndexedDB simulado. Navegador interno indisponível: conferência visual nativa atual pendente.

## Ranking tabela e IndexedDB5.000 — Principal local,10/12/2026

[Contrato vigente](../docs/ranking/README.md) · [Entrega e testes](../docs/ranking/indexeddb-5000-20261210/README.md). Tabela única, cabeçalhos Pontos/Andar/Data com duas ordens, cinco linhas/página e resumo inferior completo11stats, ícones reais e ficha completa. IndexedDB até5.000snapshots; protege recordes e completa com recentes. Migração do protótipo dispensada explicitamente. Sete idiomas; textos separados da arte. Node/DOM/100combinações e IndexedDB nativo5.003inserções/reabertura/concorrência passaram; navegador interno voltou a funcionar. Ativo só nesta Principal, sem sync/publicação. Os registros anteriores de abas,50/50/30, chave localStorage do ranking e navegador indisponível são históricos superados para esta superfície. A retomada acrescentou serial privado para desempates e corrigiu importação interna atômica; testes locais finais passaram, repetição nativa desses dois ajustes ficou bloqueada pela indisponibilidade posterior do navegador. Detalhes na entrega vinculada.

# Placas e ranking simplificado — 10/12/2026

`node validation/ranking-placas.cjs` verifica novas artes/alpha, interior da seleção intacto, região do fundo preservada e quatro controles. ranking-idiomas.cjs/ranking-integracao.cjs agora verificam a ausência dos botões Exportar/Importar; APIs do modelo continuam em ranking.cjs. ranking-idiomas-visual.cjs grava a saída atual em [ranking-placas-20261210](../docs/arte/ranking-placas-20261210/README.md):210medidas/535caracteres e composiçõesCanvas. As evidências antigas com título superior/7controles são históricas. Sem certificação CSS nativa.

# Margens e tamanho comum — 10/12/2026

[Recibo de CSS/medidas/testes e limites](../docs/ranking/margens-telas-20261210/README.md): ranking-idiomas, idioma-externo-integracao e ranking-integracao passaram; instruções DOM foi reaproveitada em memória (17 páginas e catálogo abrir/voltar), sem regravar composições antigas. Medidas de 294 controles, respiro/valores e largura comum estão em layout-metrics.json. Não certificam CSS/scrollbar nativos; composições das etapas anteriores não representam as coordenadas desta correção.

# Ícones e idioma ao vivo — 10/12/2026

`node validation/idioma-externo-integracao.cjs` testa a entrada real com run viva preservada em sete trocas e depois Histórico aberto sem reabrir. `node validation/ranking-idiomas.cjs` cobre ícones/vazios/colunas, sincronização com engrenagem, aba/seleção/offsets/avisos/JSON. A saída atual desses testes e de ranking-idiomas-visual.cjs está em [icones-idioma-externo-20261210](../docs/ranking/icones-idioma-externo-20261210/README.md). DOM/Canvas não substituem renderização nativa. As fontes/composições das etapas anteriores foram preservadas.

# Ranking reorganizado e traduzido — 10/12/2026

`node validation/ranking-idiomas.cjs` testa sete idiomas/21 abas, build completa, vazio, datas, erros/importação e JSON imutável. `node validation/ranking-idiomas-visual.cjs` mede 294 rótulos de controles, verifica glifos/bytes das fontes locais e gera composições de referência; não certifica CSS/rolagem nativos. [Contrato, evidências e limites](../docs/ranking/layout-idiomas-20261210/README.md). Manter ranking.cjs/ranking-integracao.cjs, menu-idiomas.cjs e character-loading.cjs como regressões relevantes.

# Menu em sete idiomas — 10/12/2026

`node validation/menu-idiomas.cjs` testa scripts reais: rótulos/ARIA, sete idiomas, persistência/reload, erro de armazenamento, valor inválido, foco/Escape/clique fora/navegação e preservação de perfil/ranking. `node validation/menu-idiomas-visual.cjs` mede 28 rótulos em sete larguras com fontes locais reais e gera composições Canvas, sem certificar renderização CSS/navegador. [Contrato e limites](../docs/menu/idiomas-20261210/README.md).

# Ranking pessoal — 10/12/2026

`node validation/ranking.cjs` confere persistência/ordenação/retenção/importação/recordes e títulos preservados. `node validation/ranking-integracao.cjs` usa os scripts reais com DOM simulado para morte/build/exportação/importação/menu e100combinações. Regressores: character-loading.cjs, performance-monitor-integracao.cjs e character-resolution-package.cjs. [Contrato e evidências](../docs/ranking/README.md). Sem certificação visual nativa.

# Carregamento do personagem — 10/12/2026

`node validation/character-loading.cjs` testa escolha prioritária/100 fábricas, fila30s, cache, preempção, falhas e início real com DOM simulado. `character-resolution-production.cjs` preserva a regressão de geometria/estáticos. `character-resolution-package.cjs` testa o pacote local com a entrada assíncrona. O teste do monitor isola prontidão de arte por ser sem decode; não mede carregamento. [Contrato e evidências](../docs/desempenho/carregamento-20261210/README.md).

## Comparação local Humano/Guardião — 07/12/2026

`node validation/guardiao-resolucao.cjs`: valida seletorF7, atlas75/50 e preservação da empunhadura/Original. Escopo, tamanhos, limites e uso em [prévia](../previews/humano-guardiao-resolucao-20261207/README.md). O teste usa históricoGit2fd9537 como rendererOriginal, e grava somente evidências privadas. Não executa o carregamento/decodificação completo das100origens.

# Integração Goblin + monitor — Principal,06/12/2026

Integrados e validados nesta Principal: nove classes Goblin não-Aventureiro e monitor opcional F8. Auditoria encontrou somente essas duas entregas; demais arquivos são documentação, ferramentas, testes e evidências correspondentes. Humano/Dragão, demais origens,25armas e balanceamento dos24inimigos preservados. Passaram 11 verificações:23.616desenhos com25armas,21.600poses de referência composta (91origens desta Principal+9da origem),63fontes/477células,1.406arquivos protegidos/326imports exatos/246scripts, monitor determinístico/on-off e seis regressões de HUD/inventário/Isca/Canvas/catálogo/curva. Canvas/DOM e pranchas; sem playtest nativo nem benchmark real. Origem intacta; integração unilateral, sem sincronização reversa, commit ou publicação.

`node validation/goblin-personalidade.cjs` usa agora a fixture composta capturada antes desta integração, sem regravar fixtures históricas. `node validation/goblin-personalidade-integridade.cjs` consulta o recibo da integração quando presente, preservando o modo histórico da origem. `node validation/performance-monitor.cjs` mantém os testes de funcionamento e usa os dez hashes revistos do recibo quando presente; base-medidores.json original intocada. `node validation/performance-monitor-integracao.cjs` confere estado idêntico e restauração em nove quadros de código real com DOM simulado. `node validation/integracao-goblin-monitor.cjs` verifica1.406arquivos,326imports e246scripts. Bateria realmente executada em [validacao.json](../docs/integracoes/goblin-monitor-20261206/validacao.json); relatos abaixo de outras tarefas são históricos e não novas execuções.

# Perfis e crescimento dos inimigos — 06/12/2026

node validation/curva-inimigos.cjs verifica24perfis até501, atributos/recursos/limites inteiros, resistências/fraquezas, bônus únicos e spawns reais. progressao-inimigos, perfis-inimigos e pool-50 conservam seus cenários de recursos/combate/mapas com expectativas12/6/2 atualizadas. O comando `node validation/simular-balanceamento-inimigos.cjs` compara 96 trajetórias numéricas com as bases vigentes. A saída vai para CHAOS_VALIDATION_OUT ou docs/balanceamento/inimigos-20261217/simulacao.json. A simulação mede tempo de combate sem medir sobrevivência. Comandos/resultados/limites em docs/inimigos/balanceamento-20261206/README.md.

Os testes crescimento-vida.cjs e balanceamento-curvas.cjs descrevem os ajustes históricos de30/11 (Vigor nos pares/K30/regen anterior de Energia); não representam a curva atual. Suas fontes, comparações e fixtures anteriores são preservadas. A suíte atual deste escopo é tools/check-enemy-balance.cjs mais curva-inimigos.cjs.

# Personalidade de Humano e Dragão — 06/12/2026

`node validation/human-personalidade.cjs` e `node validation/draconic-personalidade.cjs` verificam as nove classes não-Aventureiro de cada raça: 23.616 desenhos, 25 armas, oito direções, oito fases laterais e consumidores do jogo. Cada produção usa sua própria referência de 91 origens capturada antes de mudar o runtime. As substituições intencionais das nove classes não devem ser ocultadas regravando fixtures anteriores. Um ID de classe permite verificar apenas aquela classe; isso não conclui o lote inteiro.

Fontes e mãos: `node tools/check-personality-sources.cjs human` ou `draconic-personalizado`. Regras, três Aventureiros, fontes sincronizadas fora das nove substituições Human autorizadas e sintaxe dos imports: `node tools/check-personality-protected.cjs`. O teste do HUD usa a folha registrada de cada origem; não presume que um arquivo novo tenha o nome legado. Mantém 100 retratos distintos, cache, ausência de armas e RNG, além dos controles do inventário.

Resultados efetivamente executados, limites e fila restante em `STATUS_FRENTE.md` e [relatório de personalidade](../docs/arte/PERSONALIDADE_RACAS_20261206.md). Testes da integração abaixo descrevem a fotografia anterior às substituições Human/Dragão; referências históricas ficam preservadas. Canvas/DOM e pranchas não substituem playtest nativo.

# Integração dos sprites da Frente 2 — 06/12/2026

`node validation/integracao-sprites-20261206.cjs` verifica a composição de 70 origens anteriores da Principal e 30 da Frente 2, com referências capturadas antes da mesclagem (21.600 poses), e exercita as 30 classes importadas com 25 armas, oito direções e oito fases laterais. A fixture nova não substitui fixtures históricas; suítes antigas por raça descrevem bases anteriores e podem rejeitar substituições posteriores intencionais. `ghost-opacidade.cjs` verifica a política de transparência e `hud-retrato-camadas.cjs` exige 100 retratos independentes. Resultados realmente executados e limites no [relatório](../docs/integracoes/frente2-20261206/README.md).

# Validação local

## Anomalia C Núcleo caótico — dez classes, Principal, 05/12/2026

node validation/anomaly-dez.cjs cobre26.240desenhos/25armas/oito direções/oito laterais e seleção/mundo/inventário/HUD/Isca. Fixture capturada antes da mudança preserva as outras90origens.17regressões atuais passaram (HUD77),fontes/530mãos/atlas/pranchas revistos. O teste pode receber IDs de classes. [Fontes,comandos,limites e tentativas](../docs/arte/ANOMALIA_DEZ_20261205.md). Canvas/DOM e pranchas não substituem playtest nativo. O lote paralelo com dois encerramentos vazios foi preservado e repetido isoladamente;nenhuma mudança de regra feita para contorná-lo.

## Vampiro B Predador — dez classes, Principal, 05/12/2026

node validation/vampire-dez.cjs cobre as dez classes atuais (26.240 desenhos, 25 armas, oito direções, oito laterais, seleção/mundo/inventário/HUD/Isca) e preserva as outras 90 origens pela fixture anterior à mudança. Pode receber IDs de classes para verificação parcial. Fontes/mãos/atlas foram revistos; dezesseis regressões passaram, HUD67. Limites e comandos de reprodução em [VAMPIRO_DEZ_20261205](../docs/arte/VAMPIRO_DEZ_20261205.md). Canvas/DOM e pranchas não substituem playtest em navegador.

## Tela de instruções — Frente 2, 05/12/2026

`node validation/instrucoes-tela.cjs` percorre sete temas/17 páginas usando os scripts reais do HTML: abertura/retorno, limites da paginação, troca e reinício de tema, setas, Esc/foco, recusa abrir sobre catálogo/run e fluxo até iniciar uma partida. Bloqueia RNG durante a consulta e compara run/perfil antes e depois. Confere textos numéricos ligados às regras, IDs/referências e arte; compõe as 17 páginas com fontes e dimensões do CSS para verificar espaço sem scroll. A leitura e seus efeitos são independentes do teste de composição; Canvas/DOM simulado não comprova layout nativo ou playback. Passou também o catálogo completo após a mudança. [Resultados, arquivos e limites](../docs/instrucoes/README.md).

## Bateria vigente para dez raças/classes — 02/12/2026

A etapa funcional usa as tabelas aceitas no planejamento compartilhado: 100 combinações, Poder, passivas, recurso comprometido, slots adicionais e arte provisória. `origens-dez.cjs` cobre regras especiais e as poses; `criacao-atributos.cjs` cobre painel, seletores/sorteio, recursos e partida; `titulos-integracao.cjs` cruza 100 origens com 30 títulos. Os comandos abaixo são a bateria desta versão, com DOM/Canvas locais; não comprovam CSS/eventos em navegador nativo.

```powershell
$checks = @(
  'origens-dez',
  'criacao-atributos',
  'ferreiro-reforja',
  'segundo-plano',
  'controles-mouse',
  'inteiros-golpe-duplo',
  'regeneracao',
  'reacao-jogador',
  'pausa-nivel',
  'inventario-acoes-continuas',
  'habilidades',
  'recarga-habilidades',
  'curandeiro-cura',
  'berserker-passiva',
  'isca-controlavel',
  'cancelamento-mira',
  'tooltip-habilidades',
  'habilidades-equipamentos',
  'regras-combate',
  'resistencias-negativas',
  'bonus-equipamentos',
  'niveis',
  'pontuacao',
  'drops',
  'drop-animacao',
  'coleta-automatica',
  'baus',
  'fantasma-baus',
  'combate-inicial',
  'catalogo-menu',
  'integracao-frentes',
  'titulos-integracao',
  'hud-retrato-camadas'
)
foreach ($check in $checks) {
  node (Join-Path validation ($check + ".cjs"))
  if ($LASTEXITCODE -ne 0) { throw "Falhou: $check" }
}
```

Os testes de regras/tabelas de origem anteriores (`demonio`, `vampiro`, `fantasma`, `berserker`, `curandeiro`, `ferreiro` e `habilidades-fixas`) e registros abaixo correspondem às entregas históricas de sete origens e não são critérios desta rodada: dependiam de estatísticas neutras, Pele de Ferro racial do Demônio, Isca racial do Fantasma e/ou sete sprites distintos por classe. Foram preservados como histórico, sem ajustar expectativas para declarar artificialmente sucesso. As regras atuais são verificadas pelas três suítes citadas e pelas regressões de cura/passiva/reforja. Não confundir seus números antigos com o conteúdo ativo.

## Regressão baús/Fantasma — 03/12/2026

`fantasma-baus.cjs` valida abertura por clique nas dez classes com Fantasma, espera de 240 ms, dois itens independentes, entrega única, pouso/coleta e bloqueio por morte/encerramento. Também cobre Humano com Energia zero. A suíte falhou na versão anterior e passou após as duas guardas de baús adotarem actorAlive. Bateria acima passa a listar 33 suítes; nesta correção foram executadas fantasma-baus, baus e coleta-automatica, não a bateria completa.

## Integração das Frentes 2 e 3 — 03/12/2026

A bateria de 33 suítes acima continua aplicável às regras atuais. A integração acrescenta o pool de 24 tipos/1–50, 11 retratos aprovados/navegação de quatro Mortos-vivos e cinco Slimes e seis aparências humanas. Executar também os comandos abaixo, em série. Os resultados efetivamente executados, tentativas e limites ficam na revisão operacional e em codex-evidence/integracao-frentes-20261203; esta lista descreve cobertura disponível.

```powershell
$integrationChecks = @(
  'pool-50', 'familias-tipos', 'chefe-andar', 'perfis-inimigos',
  'progressao-inimigos', 'catalogo-retratos', 'titulos-familias',
  'baus-colisao', 'mapas-organicos', 'alerta-patrulha', 'natural-animacoes',
  'undead-animacoes', 'slime-animacoes', 'scorpion-animacoes',
  'ghost-animacoes', 'construct-animacoes', 'crescimento-vida', 'inimigos',
  'humano-explorador', 'humano-guardiao-aco', 'humano-elementalista-b',
  'humano-alquimista-c', 'humano-berserker-a', 'humano-curandeiro-a',
  'corrida-lateral-oito'
)
foreach ($check in $integrationChecks) {
  node (Join-Path validation ($check + ".cjs"))
  if ($LASTEXITCODE -ne 0) { throw "Falhou: $check" }
}
```

São 58 suítes distintas no conjunto. Testes importados usam Poder e preservam os IDs das criaturas. pool-50 conserva a fixture histórica do gerador, migrando apenas a chave de Intelecto ao comparar os cinco perfis anteriores. progressao-inimigos usa fixture controlada para isolar recursos e duelos, com a curva comum de Energia e relógio contínuo; origens-dez verifica as tabelas das 100 combinações reais. Os testes de arte preservam os hashes históricos de assets e pixels; hashes de código da origem são históricos, pois as regras da Principal foram combinadas deliberadamente. A integridade funcional é conferida contra o backup da Principal e pelas regressões atuais. Nenhum snapshot histórico de fonte foi reescrito para declarar preservação artificial.

Testes de poses geram pranchas/animações locais. Esses arquivos não comprovam CSS, eventos ou playback de navegador nativo. O resultado de dificuldade permanece provisório mesmo quando todos os testes funcionais passam.

## Golpe Duplo — evolução aos 50 Poder, 03/12/2026

`node validation/golpe-duplo-evolucao.cjs` verifica o terceiro corte aos 50 Poder efetivo, inclusive equipamento; versão fixada ao lançar com dano dinâmico por impacto; animação 470/705 ms; uma cobrança de Energia/recarga; cliques repetidos e movimento; Fúria/título/Armadura; Goblin/Acumulador; Fantasma/Monge; tooltip laranja e limpeza. Usa Canvas real/DOM simulado, sem afirmar playback nativo. É uma suíte adicional às 58 da integração; não modifica as expectativas históricas do Duplo normal. Resultados desta etapa ficam em codex-evidence/golpe-duplo-evolucao-20261203, no Git privado.

## Ataque Circular — evolução aos 50 Poder, 03/12/2026

`node validation/circular-evolucao.cjs` cobre o requisito por Poder efetivo/equipamento, raio 30→45 com inclusão do corpo, paredes, alvos mortos, dano 150→180% e ausência de multiplicador por quantidade. Verifica Fúria/título/Armadura, Acumulador/Goblin, Fantasma/Monge, um custo/recarga por ID, tooltip laranja e raio do efeito preservado ao trocar itens. Compara cinco desenhos normais com hashes anteriores em `validation/fixtures/circular-normal-render.json`; a fixture pública permite repetir sem depender do Git privado. Mudanças futuras deliberadas nessa aparência exigem revisar as amostras com sua fonte, sem atualizar hashes para ocultar erro. Há 60 suítes disponíveis incluindo essa e a do Duplo; resultados desta tarefa e limites ficam na revisão operacional. Canvas/DOM local não é playback de navegador.

## Sopro de Fogo — evolução aos 50 Poder, 03/12/2026

`node validation/sopro-fogo-evolucao.cjs` cobre seis limiares de Poder efetivo, oito direções, alcance65→84,5 incluindo raio corporal, cone de60graus inalterado, paredes e mortos. Confere dano150→180%, resistências positivas/negativas e teto75, Armadura ignorada, Fúria/título/Acumulador, Fantasma/Monge, Energia revalidada, recarga compartilhada, equipamento antes/depois de mirar/lançar, tooltip e limpeza. Compara mira normal e cinco fases de chama com hashes pré-mudança em `validation/fixtures/sopro-normal-render.json`; não depende de backup privado. Disponíveis 61 suítes incluindo as três evoluções; isso não afirma execução de todas. A regressão de tooltip das duas evoluções anteriores passa a usar Corrente como habilidade ainda sem evolução, sem remover suas demais verificações. Evidências no Git privado em codex-evidence/sopro-fogo-evolucao-20261203; Canvas/DOM simulados não comprovam playback nativo.

## Corrente Elétrica — evolução aos 50 Poder, 03/12/2026

`node validation/corrente-eletrica-evolucao.cjs` cobre seis fronteiras de Poder efetivo, quatro acertos decrescentes200/150/100/50% ou250/200/150/100%, início no alvo clicado, próximo mais perto vivo/sem repetir, limites110/50, paredes/mortos/recompensa e alcance além do inicial por saltos. Confere resistência elétrica por alvo/Armadura ignorada/mínimo, Fúria/título/Acumulador, Fantasma/Monge, Energia revalidada/custo único/recarga compartilhada, equipamento/mira/tooltip e limpeza. Cinco fases visuais comparadas aos hashes anteriores em `validation/fixtures/corrente-normal-render.json`. Layout pequeno de valores em linha própria com quebra, só para Corrente, conferido em código/CSS/DOM; não equivale a navegador nativo. Disponíveis62suítes incluindo quatro evoluções; não afirma execução de todas. Testes anteriores passam a usar Gancho como exemplo ainda sem evolução; expectativas numéricas da Corrente foram ajustadas somente para a regra explicitamente aprovada. Evidências no Git privado, codex-evidence/corrente-eletrica-evolucao-20261203.

## Frasco Venenoso — evolução aos 50 Poder, 03/12/2026

`node validation/frasco-venenoso-evolucao.cjs` cobre normal4s/8 pulsos, evoluída6s/12 pulsos, fator30%/residual15%, seis fronteiras, entrada/saída/reentrada, sobreposição defasada sem soma/aceleração, mistura de versões e prazos por alvo sem extensão por poça distante. Confere passos16/50/125/1000ms, resistência/teto/mínimo/Armadura ignorada, Poder/Fúria/Acumulador/título dinâmicos, passiva do Alquimista independente, rota Gelo, pausa de nível sem repetição, recursos/equipamento/tooltip/limpeza. Seis fases da animação normal preservadas por hashes em `validation/fixtures/frasco-normal-render.json`. Disponíveis63suítes incluindo cinco evoluções; não afirma execução de todas. Evidências no Git privado em codex-evidence/frasco-venenoso-evolucao-20261203. Canvas/DOM local não é playback nativo nem prova de equilíbrio de runs.

## Prisão de Gelo — evolução aos 50 Poder, 04/12/2026

`node validation/prisao-gelo-evolucao.cjs` cobre seis fronteiras, 3s normais/densos, −1s por impacto, básico de cinco componentes uma vez, cortes individuais, pulsos Frasco cheio/residual e passivo Alquimista, dano zero sem impacto, término/reaplicação/letalidade sem repetição de XP/loot/números vazios. Confere versão e Poder×potência guardados versus modificadores atuais, resistência/Armadura ignorada, pausa entre expirações, recursos/equipamento/mira/tooltip/limpeza. Seis fases de cristais normais comparadas à fixture pré-mudança `validation/fixtures/gelo-normal-render.json`. Os testes de habilidades/Frasco atualizam somente as expectativas autorizadas de expiração natural e veneno unificado. Disponíveis64suítes incluindo seis evoluções; execução real discriminada na revisão, sem afirmar bateria completa. Canvas/DOM local não comprova playback nativo. Evidências: codex-evidence/prisao-gelo-evolucao-20261204 no Git privado.

## Gancho de Guerra — evolução aos 50 Poder, 04/12/2026

`node validation/gancho-guerra-evolucao.cjs` cobre seis fronteiras de Poder, dano físico, arraste proporcional de até1s sem teleporte, destino no impacto, oito direções e varredura por paredes/corpos/baús/herói/chefe. Confere colisão do primeiro vivo, stun1s após chegada/interrupção, bloqueio real de IA/ataque, dano durante arraste/morte, recast/Gelo, pausa/foco/inventário, Poder dinâmico no impacto versus evolução ao lançar, Utilidade/recarga, Fantasma/Monge, equipamento/mira/tooltip/limpeza. Cinco quadros do voo/corrente anteriores preservados na fixture pública `validation/fixtures/gancho-normal-flight.json`. Testes das evoluções anteriores usam Pele como exemplo ainda sem evolução, mantendo demais verificações. Disponíveis65suítes; execução real no fechamento, sem alegar bateria completa ou playback nativo. Evidências em codex-evidence/gancho-guerra-evolucao-20261204 no Git privado.

## Histórico das etapas anteriores

Integração da Principal em 30/11/2026: 49 combinações de personagem, 75 itens (25 armas) e 11 habilidades. `habilidades-equipamentos.cjs` usa os tamanhos reais dos catálogos, cobrindo 825 combinações. `novas-armas.cjs` percorre agora todas as sete raças e sete classes: 31.360 poses das dez armas recebidas. As contagens menores em registros anteriores descrevem as etapas de origem.

`titulos-familias.cjs` compara os cinco títulos antigos aos 24 tipos registrados, incluindo inimigos gerados com o novo campo de família; mantém exatamente os alvos antigos, sem ampliar os bônus às variantes. `familias-tipos.cjs` confere também a família do chefe e mantém separadas as expectativas dos inimigos comuns. Os dezenove inimigos novos com animações continuam exclusivos das prévias; o jogo mantém cinco tipos ativos em quatro famílias do catálogo.

`familias-tipos.cjs` verifica as seis famílias, os 24 tipos, sua ordem aprovada e disponibilidade (cinco ativos, 19 candidatos com arte em prévias), carregamento offline e ausência de atributos fictícios para os tipos pendentes. Compara 1.920 escolhas por seed com o algoritmo anterior até o andar 30 e confere família, tipo e atributos de 48 inimigos gerados em quatro andares. `catalogo-menu.cjs` cobre o agrupamento em quatro famílias disponíveis e a navegação Rato/Besouro sem sair de Monstros; as famílias sem membros ativos ficam fora da consulta.

`caminhada-setores.cjs` verifica 128 casos de seleção de direção, incluindo os dois lados dos limites de cada setor e voltas completas. Compara 4.096 desenhos reais de corpo/arma com as poses centrais de seus setores, nas dezesseis combinações, em repouso, quatro fases de corrida e três fases de golpe. Também percorre 17 destinos por eventos de clique simulados, conferindo trajetória contínua, chegada e orientação final. Usa o mesmo Canvas/DOM local do harness; não valida eventos ou layout em navegador nativo.

Estes testes vieram das validações já usadas na conversa principal. Agora resolvem os arquivos a partir da raiz desta worktree e podem validar cada frente sem consultar a cópia original.

Executar da raiz do repositório com o Node do host Codex, que já oferece @napi-rs/canvas e sharp. Não há instalação nova de dependências nesta etapa.

`resistencias-negativas.cjs` cobre fraquezas nos quatro elementos, dano fracionário, teto de resistência e mínimo ofensivo, parcelas dos equipamentos no ataque básico, Sopro de Fogo, Corrente Elétrica, quebra única do gelo e oito pulsos de veneno. Confere também a exibição com sinal na criação/ficha, arredondamento para baixo e troca de equipamento sobre uma resistência negativa, sem alterar o catálogo ou as origens de produção. A regra vale para qualquer alvo consultado pelo cálculo compartilhado; este teste não adiciona ataques elementais novos aos inimigos.

`catalogo-menu.cjs` percorre75itens,15habilidades e24tipos de inimigos nas seis famílias do catálogo. Confere filtros, paginação, seleção, nível consultado, valores das regras atuais, teclado/foco, Esc/retorno, ausência de RNG/mutação e início de nova partida após a consulta. O painel de habilidades usa medidas/fontes do CSS aplicado para conferir nome/ícone quadrado, resumo/descrição antes das quatro métricas e evolução após o divisor original, sem reduzir a explicação quando há evolução. Testa texto de evolução preenchido/vazio para todas as habilidades e identifica Cura como planejada. As composições de arte/legibilidade ficam em `.git/codex-evidence/catalogo-menu-20261129` e `catalogo-habilidades-paginacao-20261129`; usam Canvas e DOM simulado, não são capturas do navegador nem validam layout CSS nativo. Detalhes e fontes das artes: `docs/CATALOGO.md`.

`catalogo-retrato-camadas.cjs` é a verificação dirigida do retrato: navega pelas15habilidades nas duas páginas, compara imagem/cobertura com a galeria e confere as classes/camadas compartilhadas no HTML/CSS, sem inset alternativo. Na composição RGBA, os quatro cantos devem continuar transparentes e os pixels opacos da cobertura prevalecer sobre o ícone. Mantém o ícone112no cabeçalho vigente. Gera `quinze-retratos.png` em `codex-evidence/catalogo-retrato-camadas-20261204`. Não valida o render CSS nativo.

Alvos em catalogo-menu.cjs: verifica cobertura dos15IDs no mapa semântico e a tabela aprovada de rótulos visíveis, incluindo Aura/Pele/Cura/Raiva=Próprio e Circular=Ao redor, sem derivar o destino do modo técnico de ativação. Testes de imutabilidade de habilidades permanecem cobrindo a consulta; isso não testa um sistema de idiomas, que ainda não foi implementado.

Unidade pulso: catalogo-menu.cjs confere Dano por pulso/valor separado no Frasco e Aura, duração8pulsos(4s)e ausência da antiga abreviação na ficha. tooltip-habilidades.cjs cobre os15tooltips sem a abreviação, e frasco-venenoso-evolucao.cjs verifica8/12pulsos(4/6s)e1pulso=0,5s. Identificadores pcMs/durationPC e intervalo500ms são internos e preservados. No host de casa, a comparação com a fixture antiga de seis imagens do Frasco diverge também com o código/teste originais76fee44; não atualizar a fixture para esconder a diferença. O fechamento F2-UNIDADE-PULSO-20261204 distingue as suítes aprovadas, o diagnóstico funcional e essa limitação visual preexistente.

`catalogo-cabecalho.cjs` confere15habilidades em925/1160/1672pixels: nome/tipo cabem ao lado do ícone112e o separador fica abaixo do cabeçalho e acima do corpo. Confere respiro no topo, regra que impede centralização herdada do tipo, ausência de padding global, fonte real, aspecto proporcional, origem/SHAdo separador e transparência suficiente para não sobrepor faixa de textura. Mede também as duas descrições padronizadas em25unidades/cor/entrelinha idênticas, margem de8antes das informações e pelo menos12antes do divisor pintado, mantendo a posição da evolução. Confere rótulos dourados/linha superior e evolução laranja em negrito. Gera cabecalhos.png/layout.json em codex-evidence/catalogo-cabecalho-20261204. O render de catalogo-menu.cjs verifica as colunas1,1:1/rótulos18/valores20e a evolução com peso700para garantir que os quinze textos cabem. São composições Canvas e medidas de CSS, sem afirmar validação nativa.

```powershell
node validation/criacao-atributos.cjs
node validation/demonio.cjs
node validation/vampiro.cjs
node validation/fantasma.cjs
node validation/berserker.cjs
node validation/berserker-passiva.cjs
node validation/curandeiro.cjs
node validation/curandeiro-cura.cjs
node validation/ferreiro.cjs
node validation/ferreiro-reforja.cjs
node validation/foco-jogo.cjs
node validation/catalogo-menu.cjs
node validation/titulos.cjs
node validation/titulos-integracao.cjs
node validation/titulos-visuais.cjs
node validation/previa-criacao.cjs
node validation/fim-partida-titulos.cjs
node validation/popup-dano.cjs
node validation/combate-inicial.cjs
node validation/regras-combate.cjs
node validation/resistencias-negativas.cjs
node validation/balanceamento-curvas.cjs
node validation/gosma-balanceamento.cjs
node validation/perfis-inimigos.cjs
node validation/progressao-inimigos.cjs
node validation/chefe-andar.cjs
node validation/crescimento-vida.cjs
node validation/status-elementais-inimigos.cjs
node validation/reacao-jogador.cjs
node validation/seletores-cursor.cjs
node validation/drops.cjs
node validation/coleta-automatica.cjs
node validation/baus.cjs
node validation/baus-colisao.cjs
node validation/armas-aleatorias.cjs
node validation/novas-armas.cjs
node validation/acessorios-aleatorios.cjs
node validation/hud-minimapa.cjs
node validation/hud-retrato-camadas.cjs
node validation/inicio-sem-leitura-pixels.cjs
node validation/mapas-organicos.cjs
node validation/mapa-56x56.cjs
node validation/navegacao-tolerante.cjs
node validation/textura-fora-mapa.cjs
node validation/transicoes-terreno.cjs
node validation/piso-continuo.cjs
node tools/prepare-floor-seams.cjs
node validation/tochas-animadas.cjs
node validation/drop-animacao.cjs
node validation/controles-mouse.cjs
node validation/caminhada-setores.cjs
node validation/inventario-acoes-continuas.cjs
node validation/habilidades.cjs
node validation/habilidades-fixas.cjs
node validation/tooltip-habilidades.cjs
node validation/inimigos.cjs
node validation/familias-tipos.cjs
node --max-old-space-size=256 validation/undead-animacoes.cjs
node --max-old-space-size=256 validation/scorpion-animacoes.cjs
node --max-old-space-size=256 validation/ghost-animacoes.cjs
node --max-old-space-size=256 validation/slime-animacoes.cjs
node --max-old-space-size=256 validation/construct-animacoes.cjs
node validation/busca-inimigos.cjs
node validation/alerta-patrulha.cjs
node validation/esqueleto-recuperacao.cjs
node validation/animacoes-repouso.cjs
node validation/vida-dano-flutuante.cjs
node validation/drops-visuais.cjs
node validation/telas-progresso.cjs
node validation/pontuacao.cjs
node validation/detalhes-cenario.cjs
node validation/integracao-frentes.cjs
node validation/efeitos-ferro-circular.cjs
node validation/regeneracao.cjs
node validation/miras.cjs
node validation/inteiros-golpe-duplo.cjs
node validation/recarga-habilidades.cjs
node validation/elementos-visuais.cjs
node validation/veneno-visual.cjs
node validation/cancelamento-mira.cjs
node validation/isca-controlavel.cjs
node validation/niveis.cjs
node validation/xp-relativo.cjs
node validation/pausa-nivel.cjs
node validation/venda-itens.cjs
node validation/habilidades-equipamentos.cjs
node validation/equipamentos-categorias.cjs
node validation/bonus-equipamentos.cjs
node validation/escala-itens.cjs
node validation/integracao-ui-sistemas.cjs
```

criacao-atributos confere os modificadores aprovados nas 49 combinações, atributos da criação, ficha e partida, foco do Elementalista em fogo/gelo/elétrica, dano e regeneração com os valores iniciais, setas, dados independentes, sorteio ao entrar e reinício. popup-dano cobre a exibição dos itens, arraste e a conta física de dano. seletores-cursor cobre clique nos nomes, estados da luva, cancelamento da captura e medidas dos textos com a fonte Lora distribuída. Também cobre 59 combinações de alvo/evento do bloqueio global de menu nativo, seleção, arraste e selecionar tudo; confere que os outros atalhos, o arraste próprio dos itens e o botão direito para cancelar a mira permanecem funcionais. Os eventos delegados são simulados; não representam execução real do navegador.

O tooltip usa o cabeçalho separado para nível e raridade, imagem/nome centralizados, status com ícones metálicos em linhas curtas e habilidade somente com ícone e nome no final. Normal é branco, Raro azul e Épico amarelo sem efeito adicional. Custo, recarga e descrição não aparecem nesse painel. `popup-dano.cjs` cobre a troca entre as três raridades, limpeza do cabeçalho ao passar para a espada inicial, status repetidos, inteiros na apresentação, rasterização dos ícones de escudo/livro e ausência de habilidade em itens sem fonte. `habilidades-equipamentos.cjs` verifica o nome/ícone da habilidade separados do dano da arma e a ausência de atributos inventados em itens sem status. `armas-aleatorias.cjs`, `acessorios-aleatorios.cjs` e `equipamentos-categorias.cjs` verificam seus status separados do cabeçalho novo.

Na ficha, Vida e Energia mostram somente o máximo arredondado. Criação, regeneração, níveis e inteiros conferem essa exibição enquanto os testes de barras, consumo, dano e recuperação continuam verificando os valores atuais e as frações. `habilidades-fixas.cjs` confere os ícones de cada origem e nomes acessíveis nas 49 combinações. `habilidades-equipamentos.cjs` confere oito ícones simultâneos (duas origens e seis equipamentos), além dos cinco slots de uso, seus nomes ao passar o mouse e a remoção imediata ao vender uma fonte. O CSS dimensiona e permite quebrar a linha sem scroll; o harness não comprova layout nativo do navegador.

A integração de sorteios mantém a habilidade como última linha, depois da base e de todos os extras. `habilidades-equipamentos.cjs` cobre também 1.200 gerações combinadas, com as seis categorias, formas sem status e com vários status, raridades e tentativas independentes de habilidade. Os status ficam idênticos quando só o sorteio da habilidade muda. Cada grupo determinístico permite as dez habilidades e conserva o limiar de 20%, sem usar isso como exigência de proporção exata em uma partida real.

drops confere a chance de 50% por morte, os 65 itens do pool, ausência de duplicação ou novo sorteio no mesmo monstro, acerto sem morte, dano mínimo após Armadura, morte com dano excedente, combate pelo mouse, duração limitada ao andar, reinício, mochila cheia e desenho dos ícones. Passar pela célula do item durante o voo preserva a animação; permanecer nela após a queda recolhe sem ordem de coleta. O teste gera uma prévia local na pasta retornada por git rev-parse --git-path codex-evidence/drop50-20261127, sem acrescentar arquivos ao jogo.

`coleta-automatica.cjs` percorre bordas de célula, células vizinhas, caminhada através de vários itens sem interromper a ordem, clique de aproximação, queda junto a parede e destino inacessível. Cobre espera de voo/quique, mochila cheia sem avisos repetidos, liberação de uma vaga por venda, instância preservada no chão, ataques e inventário em andamento, pausas/fim/morte e coleta antes da escada. Usa o frame real e os eventos de mouse/inventário em Node/Canvas com DOM simulado; não modifica o layout nem usa perfil real.

`baus.cjs` confere limites exatos das chances 50/40/10, sessenta mapas/andares com posições alcançáveis, área livre e distâncias, repetição determinística e preservação integral de mapas/inimigos anteriores. Exercita aproximação por clique, abertura única, emissão de exatamente dois itens, regras de nível/categoria nas seis categorias e andares 1/15/30, ausência de XP/pontos, mochila cheia, coleta posterior, paredes, cancelamento/prioridades, inventário, pausa, morte e troca de andar/reinício. A arte é verificada por alpha e quatro recortes temporizados sem RNG/mutação no desenho. A prévia usa o renderer real em Canvas local em codex-evidence/baus-20261130 no diretório Git da worktree, sem representar captura nativa do navegador.

`baus-colisao.cjs` verifica bloqueio da célula inteira, aberto/fechado, folga do corpo e varredura exata nas quinas. Exercita movimento pelos lados/diagonais, tentativa direta de atravessar, caminhos do herói, perseguição/patrulha dos inimigos e movimento/posicionamento da Isca. Abre a partir de oito direções, recolhe ambos os equipamentos caminhando fora da célula bloqueada e simula um baú artificialmente cercado sem perder/ressortear itens. Quinze mapas conferem conectividade e acesso à escada após aplicar o bloqueio físico. `baus.cjs` também exige desvio físico na caminhada que passa pelo baú.

A mochila tem 30 slots, em cinco fileiras de seis, disponíveis em toda nova partida. `drops.cjs` e `drop-animacao.cjs` conferem capacidade inicial e reinício; os cenários de mochila cheia usam os trinta espaços. `venda-itens.cjs` percorre os seis slots novos, rejeita o 31º item e confere venda sem alterar as quatro fileiras antigas, reposição, equipamento a partir do slot 25, movimento para o slot 30, tooltip por foco e venda desse item. A ampliação visual prioriza PC, sem scroll. A ficha usa a extensão esquerda para fonte maior e linhas mais altas; cálculos locais de geometria e métricas da fonte não substituem conferência nativa do navegador.

armas-aleatorias confere os oito exemplos de faixa de nível, mínimos/máximos inclusivos e todos os inteiros dessas faixas; limites exatos de raridade 60/30/10 e das quantidades de extras; 729 combinações de três extras com repetição; chances iguais das seis categorias e nove extras exclusivos das armas; alcance das 65 aparências; instâncias e faixas independentes, sem modificar o catálogo ou a espada inicial. Uma amostra com seed de 60 mil drops confere as frequências combinadas com tolerâncias explícitas. O fluxo real simulado cobre morte/XP único, coleta por clique, tooltip com fogo repetido, arraste, troca/desequipamento, andar e reinício, sem ressorteio. Confere também que o dano obrigatório já é consultado pelo combate e os extras são aplicados ao personagem quando equipados. Regras e pontos de configuração em `ITENS_E_DROPS.md`.

equipamentos-categorias confere a geração completa de elmos, armaduras e botas: Armadura obrigatória, tabela Épica 30/50/20, pesos exatos dos extras, repetição, dez aparências por categoria, nível, raridade e tooltip real após coleta/equipamento. Os valores são registrados, exibidos e aplicados ao personagem ao equipar; a suíte própria de bônus cobre acúmulo, remoção e máximos sem cura gratuita.
> bonus-equipamentos verifica a aplicação efetiva dos seis slots: soma de bases/extras repetidos, atributos, máximos, resistências e faixas elementais. Confere troca idempotente, remoção sem duplicação, preservação dos recursos atuais ao aumentar o máximo, limitação ao reduzir, resistência correspondente e dano elemental junto do ataque físico.
> escala-itens verifica a fórmula de escala nos níveis 1–30, a faixa física das armas, valores de atributos, resistências, recursos máximos, dano elemental e Armadura obrigatória nas categorias geradas.
> status-elementais-inimigos verifica as resistências das cinco famílias e a mitigação correspondente do dano elemental de equipamentos, mantendo os perfis físicos, pool, velocidade e cadência.

acessorios-aleatorios confere colares e anéis, existência da base em 60/40 para cada quantidade de extras, limites exatos do sorteio, base vazia com três extras e base presente sem extras. Confere a distribuição da base e 1º extra em 20/4/1 por opção, 2º em 15/8/2 e 3º em 10/10/5, sem renumerar posições por ausência da base; três níveis de raridade dos status separados da raridade do item; limites entre grupos; raridades/quantidades compartilhadas; níveis inclusivos; vinte aparências; 1.728 combinações ordenadas de três extras e repetição do status da base. As instâncias não alteram regras ou catálogo. Uma amostra com seed de 60 mil acessórios confere frequências, incluindo existência da base em cada contagem de extras. Três cenários com eventos reais do harness cobrem coleta, tooltip, teclado/foco, equipar, trocar, desequipar, andar e reinício, incluindo um item sem nenhum status e fogo repetido com base vazia. Os bônus são aplicados ao equipar; a suíte bonus-equipamentos cobre acúmulo, remoção, máximos sem cura e resistência elemental. Os testes não comprovam layout nativo do navegador.

hud-minimapa confere a ordem do novo HUD no HTML, portrait sincronizado com raça/classe, barras únicas de Vida/Energia empilhadas, proporções fracionárias e um canvas de mapa de 224×128. O mapa 56×56 usa escala uniforme e fica centralizado nesse espaço transparente, sem ser achatado; piso, buraco e marcador compartilham escala/deslocamento. Confere o marcador nas posições (800,400) e (800,800) e a margem lateral transparente. Desenha somente a silhueta do piso acessível, textura variada, bordas naturais, buraco de descida e jogador; verifica movimento sem regeneração e redesenho ao mudar de andar. A validação é local por DOM/eventos e Canvas; não comprova o layout final em navegador.

mapas-organicos gera 2.100 combinações de seed/andar no mundo de 56×56 blocos (896×896 unidades, 3.136 células). Confere conectividade, ligação de áreas largas sem gargalo de um bloco, spawn e buraco em áreas largas caminháveis, buraco fora do quarto protegido de 25%, oito a quinze inimigos no piso, quatro estilos de estrutura, cinco máscaras de sala, spawns fora de cantos, caminhos longos e regiões de materiais variados. Verifica reprodução da seed em setenta casos e centros de biomas/inícios nas linhas novas, abaixo do antigo limite de 512 unidades. Não substitui conferência visual no navegador.

`mapa-56x56.cjs` confere bloco, zoom e Canvas de jogo preservados, movimento por clique nas linhas novas, limites da câmera nos extremos, colisão exterior e avanço pela descida situada na região inferior. Quatro composições do renderer real verificam 1.376.256 pixels opacos/detalhados nas novas linhas, sem alterar o andar durante a pintura. Compara os pixels de detalhes visíveis contra um pintor de referência que percorre o mapa inteiro, em quatro enquadramentos (inclusive bordas e deslocamento fracionário): limitar o trabalho à câmera não pode retirar decoração visível. A exposição dos pintores privados existe somente na VM de teste. Gera andares.png e parte-inferior.png em git rev-parse --git-path codex-evidence/mapa-56x56-20261129. Renders e medições de CPU são locais, não representam captura HTML/CSS nem FPS no navegador. Os dados auxiliares render-benchmark.json comparam a versão anterior, a ampliação e o recorte de trabalho visível; o cache inicial cresce com a área e não houve redução de resolução/texturas para ocultar esse custo.

textura-fora-mapa renderiza uma máscara com borda côncava e quatro materiais regionais. Confere textura detalhada e opaca em todos os pixels externos, preservação de 2.048 pixels do piso interior ao trocar somente a máscara, layout/entidades intactos e ausência de sorteios do jogo durante a pintura. Compara quadros e reconstrução do cache por pixels, inclusive chegada tardia da imagem de rocha, e verifica variação com outra seed visual. Gera `materiais.png` na pasta retornada por `git rev-parse --git-path codex-evidence/textura-fora-mapa-20261128`, usando o renderer real do jogo com Canvas local. Não é captura de navegador.

transicoes-terreno compara o piso misturado com renders de cada material isolado. Confere cores intermediárias na faixa da divisa, contorno irregular, nitidez preservada nas regiões puras e ausência de pixels transparentes ou costuras escuras no encontro de três materiais. Inclui repetição de frames/cache novo, mudança de seed, preservação do estado do andar e ausência de RNG do jogo na pintura. Simula uma textura regional chegando depois do primeiro frame e verifica a reconstrução do cache no mesmo andar. Produz `materiais-misturados.png` em `git rev-parse --git-path codex-evidence/transicoes-materiais-20261128`, com quatro combinações desenhadas pelo renderer local. Não comprova apresentação ou desempenho no navegador.

`piso-continuo.cjs` verifica as oito amostras dos quatro atlas: a diferença de cor nas bordas repetidas deve permanecer próxima da variação natural dentro da textura, sem formar uma grade artificial. Confere opacidade de todos os recortes, 7.200 pixels interiores idênticos à arte original (sem desfoque global), determinismo e escolha de variantes por seed nos sete materiais, sem RNG do jogo. Expõe os compositores privados apenas dentro do teste, sem acrescentar API ao jogo. As comparações visuais desta correção ficam em `git rev-parse --git-path codex-evidence/piso-continuo-20261128`, no arquivo `comparacao-corrigida.png` (antes à esquerda, corrigido à direita). São renders locais, sem captura nativa do navegador.

`tools/prepare-floor-seams.cjs` reproduz os recortes de encaixe de `gameplayFloorSeams` a partir dos atlas existentes. A leitura de pixels ocorre somente nessa ferramenta offline; a partida usa caminhos pré-calculados e `clip`/`drawImage`, inclusive em `file://`. O comando padrão apenas confere os dados e não escreve arquivos. Ao alterar as artes ou seus recortes, `node tools/prepare-floor-seams.cjs --print` imprime novos metadados para revisão e atualização em `gameplay-art.js`; os períodos escolhidos estão no início da ferramenta. Rodar novamente os testes e conferir visualmente antes de aceitar os dados novos.

tochas-animadas confere duas tochas desenhadas pelo renderer: recorte/posição/transformação do suporte metálico constantes, raiz da chama presa ao braseiro, ponta oscilando mais que a base, fases distintas por posição e variação da luz no chão. Compara o mesmo instante após sequências diferentes de quadros, preserva câmera/mapa e recusa qualquer consumo de RNG do jogo na pintura. Exercita os fallbacks de atlas e desenho geométrico. Produz `tochas-animadas.gif` de 1,8 segundo e `fases.png` em `git rev-parse --git-path codex-evidence/animacao-tochas-20261128`. São prévias de Canvas local, sem comprovar reprodução no navegador.

drop-animacao confere a saída do item da posição do inimigo, trajetória por tempo, quique, posição final estável, camadas de desenho, transição curta de morte e aterrissagem bloqueada. Também verifica mochila inicial/reiniciada vazia, apenas a espada inicial equipada, catálogo de testes e equipamento preservado entre andares. Gera drop-animado.gif de 1,6 segundo e fases.png na pasta retornada por git rev-parse --git-path codex-evidence/drop-animado-20261127. Os testes de popup e cursor acrescentam seus próprios itens de teste; não dependem mais de uma mochila inicial preenchida.

controles-mouse cobre clique com Canvas redimensionado e câmera deslocada, chegada ao ponto exato, desvio de paredes e inimigos, destino inacessível, mudança de destino, novo obstáculo, aproximação de alvo móvel, golpes repetidos e seu cancelamento, ausência de golpe através de parede, morte do alvo, coleta após aterrissagem, ausência de duplicação, mochila cheia, abertura/fechamento do inventário pelo botão e por I sem repassar o clique ao chão, cancelamento por Escape/perda de foco, remoção de WASD/Espaço, troca de andar e reinício. Confere que segurar I não alterna repetidamente, modificadores não acionam o atalho, catálogo e morte impedem a abertura e a mira é cancelada ao abrir. Também confere as proporções das barras de vida e energia e valores acessíveis sem texto numérico visível. A geometria final e os cliques reais no navegador permanecem fora da capacidade do harness.

`inventario-acoes-continuas.cjs` reproduz a interrupção antiga e verifica caminho e chegada com inventário aberto, cliques no painel, rearranjo/venda sem mudar a ordem, preservação de golpe iniciado e ataques repetidos a cada 700ms. Confere fechamento por I/Esc/clique fora/botão sem cancelar golpe ou trocar destino, morte do alvo, XP, reação ao agressor, coleta já selecionada, cancelamento da mira não confirmada e conclusão do Golpe Duplo sem reiniciar a recarga. Também exige pausa completa durante escolha de nível com inventário aberto e retomada da mesma rota sem contar o tempo pausado. Usa eventos/loop reais no harness, sem comprovar interação nativa do navegador.

`reacao-jogador.cjs` confere que um golpe conectado seleciona o agressor somente com jogador parado, sem ordem, mira ou seletor bloqueando combate. Exercita o dano real do contra-ataque, intervalo de 700ms e recarga já em andamento, preservação de movimento/rota bloqueada/coleta/outro alvo e ausência de reação guardada para depois. O inventário permite a reação e o dano; catálogo, nível e seletor de habilidade continuam bloqueando a seleção. Também cobre mira, novos cliques/Esc, dois agressores, golpe absorvido pela armadura, erro do inimigo, morte do jogador e fim da ordem ao morrer o alvo. Usa o loop real e eventos simulados, com desenho dispensado nos cenários de tempo; não valida interação nativa de navegador.

`busca-inimigos.cjs` cobre memória da última posição realmente vista, jogador oculto que muda de posição/sai do alcance, busca ao redor de uma esquina, chegada sem reencontro e parada, nova detecção e atualização da memória. Também verifica visão durante a preparação do ataque sem girar o golpe travado, limites de agressividade/busca preservados, primeira detecção impedida por parede, destino selado, memória independente por inimigo e prioridade da Isca Ilusória. Cada passo mantém colisão e velocidade. A simulação local não substitui interação e desempenho nativos no navegador.

`gosma-balanceamento.cjs` usa inimigos realmente gerados e seis duelos com clique/loop real: gosma 70 de Vida, 2 de Armadura e 21 de Força; esqueleto em 40/5/27. Com Humano/Aventureiro e a espada inicial, confere 6–7 golpes para derrotar a gosma, contra 4–5 para o esqueleto, e 10,5 contra 13,5 de dano recebido com Armadura 10. Exercita os danos mínimo/médio/máximo da espada, os dezesseis pares de origem, XP e barra proporcional com Vida fracionária. Não mede layout ou interação nativos do navegador.

`perfis-inimigos.cjs` usa spawns reais de Rato, Carapaça e Armadura possuída nas primeiras profundidades elegíveis (3/5/7), com bases 30/1/23, 50/6/24 e 70/7/30 em Vida/Armadura/Força no nível 1. Os spawns recebem os incrementos dos andares 3/5/7. Nove duelos com Humano/Aventureiro de nível 1 e espada inicial isolam o impacto desse crescimento, com regeneração inimiga real e prazo de até 60s; não representam equipamento esperado nesses andares. Apenas nesses duelos, a Vida do jogador é elevada a 1000 para medir todos os golpes sem encerrar antes por morte; dano, Armadura, cadência e regeneração dos monstros permanecem reais; a regeneração do jogador é zerada somente nessas fixtures. Confere 48 pares de origem/perfil, XP, barras proporcionais com frações e conservação de Armadura, resistências, velocidade, alcances e cadência. `inimigos.cjs` exige os cinco perfis explícitos nas cem seeds de geração. A validação usa DOM/eventos e loop local; não comprova interação nativa do navegador.

`navegacao-tolerante.cjs` cobre cliques em parede/tocha/borda a até duas células do piso válido, curvas, ponto exato já caminhável, obstáculos vivos, lado acessível de uma parede, rejeição de uma volta longa, falta de piso próximo, coordenadas inválidas e bloqueio surgido após planejar a rota. Confere todos os passos sem teleporte ou colisão. Mede larguras exatas de dois a cinco blocos, incluindo largura par, pontas e curvas. `mapas-organicos.cjs` acrescenta conectividade usando uma área de 2×2 células nas 2.100 combinações, incluindo spawn e descida: áreas largas não podem depender de um gargalo de um bloco. Os testes usam eventos simulados e geometria real, sem comprovar interação nativa do navegador.

habilidades percorre as dez habilidades da Frente 2, cinquenta escolhas nos cinco slots, ativação numérica, custos e recargas, escalas por Força/Intelecto sem dano de arma, armadura e resistências, congelamento/quebra, veneno, gancho, corrente, orbes, isca e armadura temporária. Na Principal usa o controlador de clique aprovado, com mira interceptando o clique e cancelamentos sem gasto. Confere 28 cenários de energia nas sete habilidades de mira: zero, um ponto abaixo do custo, custo exato e perda de energia entre abertura/confirmação. Também cobre seleção insuficiente sem parar movimento, ausência de mira residual ao trocar habilidade e teclado numérico. Gera validation/output/habilidades.png pelo Canvas real.

inimigos cobre as cinco famílias da Frente 3, 200 quadros de origem, 720 desenhos em oito direções, repouso/corrida/ataque, orientação espelhada, transparência, movimento pela distância, preparação/impacto/recuperação, esquiva, bloqueio por paredes, morte por espada e reprodução de cem seeds. Também confere as faixas do pool por profundidade, as entradas e pesos positivos, a ausência de famílias prematuras e a chegada de cada família na faixa prevista. Confere o perfil do esqueleto com Vida 40, Força 27 e Armadura 5, a Vida máxima de cada inimigo e de 8 a 15 inimigos por andar. tools/preview-enemies.cjs produz docs/inimigos/oito-direcoes.png e animacoes-oito-direcoes.webp como prévias locais dos desenhos.

integracao-frentes cruza as cinco famílias com nove caminhos de dano/morte, totalizando 45 cenários. Confere drop único por golpe básico, habilidades e quebra de gelo, limiar de 50%, ausência de duplicação, transição de morte nas novas artes, mira sem ordem de movimento, barra dourada consumida/restaurada, inventário cancelando mira, coleta do drop de habilidade, transição de andar e reinício.

efeitos-ferro-circular confere Pele de Ferro em 48 poses (16 combinações em repouso, corrida e golpe), perda de saturação sem acrescentar uma forma visível fora da silhueta e restauração do filtro do Canvas. Também confere bônus/duração de armadura preservados, volta completa da arma, desenho atrás/à frente do corpo nas 16 combinações, uma única arma equipada sem duplicação, as 15 aparências de arma, dano único e limpeza. Aceita apenas arredondamento de alpha de 1/255 nas bordas transparentes do filtro. Gera ferro-circular.gif de 1,6 segundo, fases-circular.png e dezesseis-combinacoes.png na pasta retornada por git rev-parse --git-path codex-evidence/ferro-circular-20261127. São capturas do renderer local, sem comprovar execução no navegador.

regeneracao confere períodos de 10s, vinte ticks de 0,5s, porcentagens de Vigor/Vontade sobre a Vida/Energia máximas, frações, independência de FPS, resto de tempo, máximos, ausência de reserva extra, mudança de atributo, combate, inventário, foco, andar, reinício e morte no mesmo quadro. Na Principal confere também as barras sem texto numérico, os valores inteiros do inventário com precisão interna preservada e a mira que permanece bloqueada antes de um tick recuperar energia suficiente. O teste de habilidades zera a regeneração apenas nos seus cenários isolados de custo/dano; os atributos reais do jogo são preservados.

miras confere origem no centro do corpo, cone e efeito alinhados nas quatro direções, ausência de circunferência pontilhada, faixa do gancho interrompida por parede, elos e ponta metálica, locais distantes com piso e visão direta, recusa sem custo em parede/piso inválido e alcance de habilidades de alvo preservado. Produz validation/output/miras-centrais.png pelo Canvas real.

inteiros-golpe-duplo verifica 22 cenários de confirmação repetida nos cinco slots, com intervalos de até 400 ms, contagens de clique 0/1/2/3 e pequenas mudanças de posição. Confere dois cortes, custo/recarga únicos e ausência de ordem de ataque básico durante a execução. O bloqueio depende do estado do golpe. Movimento continua disponível e um novo ataque básico é aceito após a animação, mesmo durante a recarga da habilidade. Confere limpeza por Escape, foco, andar e reinício. Também verifica inteiros arredondados para baixo na criação/ficha e preservação de frações em regeneração, barras e cálculo de dano.

recarga-habilidades verifica as dez habilidades em todos os cinco slots, com 200 tentativas bloqueadas desde o instante do uso até uma fração de milissegundo antes do prazo. Confere bloqueio antes de abrir a mira e na confirmação, prazo compartilhado entre slots, custo único, ausência de novos efeitos/dano ou reinício da animação, movimento preservado ao recusar e reutilização no instante exato do fim da recarga. Reposição de Energia, troca de slot, inventário e mudança de andar preservam a recarga; somente uma partida nova a reinicia.

elementos-visuais verifica no Canvas os acabamentos de fogo, raio e gelo. O Sopro renderiza línguas curvas, núcleo em camadas e brasas; a Corrente renderiza núcleo branco, brilho azul, segmentos irregulares e ramificações; a Prisão de Gelo renderiza sete cristais facetados com gradientes, brilho e linhas internas. A suíte confere dano/encadeamento/prisão e quebra sem alterar as regras, e gera a prévia em .git/codex-evidence/elementos-visuais-20261127/elementos-visuais.png.

veneno-visual confere voo/impacto, animação determinística, cobertura da poça dentro do raio, ausência de alteração de estado ao desenhar, restauração do Canvas, custo/recarga, resistência, borda exata do raio, saída/retorno, cinco ticks e limpeza por expiração/andar/reinício. Gera veneno.gif de 5,85s, veneno.png e fases.png na pasta retornada por git rev-parse --git-path codex-evidence/veneno-20261127, usando o renderer, piso e personagens reais. Informa tempos locais de desenho, sem medir GPU/fluidez do navegador. A imagem versionada de habilidades e a de miras não são a prévia nova desta etapa.

A poça inteira, com bolhas e vapor, usa `abilities.drawGround(ctx)` imediatamente depois do piso e antes dos atores. O frasco em voo e os demais efeitos continuam em `abilities.draw(ctx, point)`, depois dos atores. `veneno-visual` verifica essa sequência no loop real da partida, exige que a poça não pinte na passada da frente e gera a prévia com jogador e esqueleto dentro da área. As prévias manuais devem chamar as duas passadas nessa ordem. `habilidades` também usa a passada de chão na montagem de suas cenas.

cancelamento-mira cobre as sete habilidades com mira, com 26 casos inválidos, sete usos válidos e catorze cancelamentos por botão direito/Esc. Confere pixels vermelhos de mira, alvos ausentes/mortos/distantes/bloqueados, piso inválido, direção sem extensão e perda de Energia após seleção. Um clique inválido fecha a mira, apaga o destaque, não gasta Energia nem inicia recarga e não emite movimento, ataque ou coleta; outro clique deliberado após o cancelamento pode mover normalmente. Os testes de habilidades e miras também esperam esse cancelamento. Cliques fora do Canvas continuam ignorados.

isca-controlavel confere 64 poses nas 16 combinações de raça/classe, corpo/arma com alpha de 50% (tolerância de um nível na rasterização), integração ao quadro real e arma copiada preservada. Usa o slot 5 livre para coexistir com habilidades fixas. Cobre movimento independente por clique direito, chegada exata, desvio e replanejamento em paredes, novo destino, destino inválido/inacessível, mira com prioridade, inventário, bloqueio de novas ordens durante a escolha de nível e controle anterior sem isca. Nas cinco famílias, verifica dois impactos sem dano ao jogador, golpes errados sem consumo, raio 90 e bloqueio de atração por paredes, custo/recarga/duração e limpeza por andar, morte e reinício. Gera isca.gif de 2,4s, isca.png e combinacoes.png em git rev-parse --git-path codex-evidence/isca-controlavel-20261127. São renderizações locais do jogo, sem comprovar interação de navegador.

venda-itens cobre venda dos 65 modelos sem raridade explícita como normais e 36 combinações das três raridades, seis categorias e níveis 1/99. Confere Normal 1/Raro 2/Épico 3 na prévia, crédito, saldo e mensagem, incluindo extras/atributos altos/habilidade sem aumento do preço. Exercita os seis slots de equipamento e um elmo épico com mochila cheia, sem mutar o catálogo, duplicar crédito ou exigir espaço para vender. Mantém os sete cancelamentos (fora, pointercancel, perda de captura, foco, fechamento, Esc e outro botão), gesto sem arraste, ponteiros alheios, troca normal, recusa de crédito com restauração, morte e bloqueio na escolha de nível. O saldo permanece entre andares e zera na próxima partida. A verificação é por DOM/eventos locais; layout e arraste nativos permanecem fora da capacidade do harness.
niveis verifica 1.000 XP por nível, XP inteiro/excedente e recompensa única após a morte. Usa uma fixture explícita de 100 XP no mesmo nível, isolando os testes de distribuição de pontos da aleatoriedade real, coberta por xp-relativo. Confere dois pontos livres por nível, aplicação imediata pelo +, repetição no mesmo atributo, seis pontos acumulados, bloqueio de cliques excedentes, valores da tela e reinício do saldo. Cada ponto concede +1; Vigor acrescenta 10 à Vida atual/máxima e Vontade acrescenta 10 à Energia atual/máxima. Também cobre +20 ao repetir esses atributos, frações de recursos, ficha/barras e regeneração sobre o máximo novo.

`xp-relativo.cjs` cobre os 61 valores de base de 70–130, média exata 100, 2.501 casos de diferença de nível, arredondamento/limites de 10–300 e níveis extremos. Exercita morte real e repetição sem novo XP/sorteio, nível efetivo do alvo, aleatoriedade separada dos drops, seed/reinício/andar, barra/ficha em 1.000, duas mortes por ataque de área atravessando uma evolução, pausa/pontos e excedente inteiro. A simulação de mil sequências de inimigos do mesmo nível verifica ritmo aproximado, sem substituir balanceamento em partidas. Dano/recursos fracionários e baús sem XP permanecem preservados.

`crescimento-vida.cjs` cobre 2.505 perfis das cinco famílias até nível 501: Vigor base + floor(nível/2), aumento apenas nos pares, demais atributos anteriores, resistências, Energia e variantes. Compara 150 duelos ofensivos entre a curva antiga e a nova em três seeds, físico/mágico, cinco famílias e andares 1/5/15/30/50, com equipamentos gerados de andares anteriores e progressão pelo XP relativo. O herói é invulnerável nesses modelos; não são partidas completas nem medição de sobrevivência. Dez duelos no frame real com clique e Sopro conferem a integração nos mesmos andares. Evidências detalhadas em codex-evidence/vigor-pares-20261130/comparacao.json no diretório Git, incluindo os diagnósticos 50/100/200/500 e suas hipóteses. Direção futura em BALANCEAMENTO_ATE_50_E_INFINITO.md. progressao-inimigos/perfis-inimigos refletem a nova Vida; balanceamento-curvas mantém K=30/regeneração anteriores e confere quatro/cinco golpes nos seus duelos controlados do andar 9.

As regressões que precisam abrir a escolha de nível concedem experiencePerLevel (ou seu múltiplo), evitando depender da escala antiga. Os testes de morte comparam o XP creditado ao experienceReward registrado no alvo, mantendo a asserção de recompensa única; a fórmula e o sorteio são conferidos independentemente na suíte de XP. `inteiros-golpe-duplo.cjs` mantém todas as 22 combinações e as verificações numéricas, desenhando atores/efeitos sem repintar cenário/minimapa que não fazem parte de suas asserções. `habilidades.cjs` também evita essa pintura durante os testes de estado/comandos, restaurando as funções reais antes de compor as dez cenas visuais. Esses ajustes ficam somente nos testes: não alteram renderer ou desempenho do jogo. As tentativas originais e os encerramentos nativos do Node/Canvas, com histórico das repetições, estão registrados na revisão e nas evidências de XP.

pausa-nivel verifica pausa do relógio e do mundo durante a distribuição: inimigos, golpes, projéteis, efeitos, gelo, isca, drops, regeneração e recargas. Exercita escolha parcial, seis pontos no mesmo atributo, Esc bloqueado, retomada sem contar o tempo real decorrido, nível ganho num golpe antes de um impacto inimigo letal no mesmo quadro, pulso de veneno sem repetição e segundo corte do Golpe Duplo preservado uma única vez. Confirma que o inventário continua permitindo tempo, dano e regeneração. Usa DOM/eventos e simulação locais; não comprova layout ou interação nativos do navegador.

A barra de XP no HUD é verificada pela mesma suíte: atualização imediata sem inventário aberto ou quadro de animação, 90%, passagem de nível para zero, excesso de 5%, vários níveis, reinício, quantização de 325,5 recebido para 325 XP e excedente de 125, além da continuidade entre andares. Confere preenchimento proporcional e valores acessíveis. A apresentação tem 12 px de altura e rótulo fixo XP acima do preenchimento, legível também com a barra vazia, sem contador numérico visível. A largura continua definida pela coluna do botão Inventário e a das cinco habilidades, excluindo a coluna vazia de equilíbrio; `--hud-height` reserva os 12 px da barra e os 5 px de separação para o inventário e demais painéis. Clique, I, repetição/modificadores, Esc e bloqueios continuam em controles-mouse. A prancha conjunto-hud.png de hud-inventario-xp-20261128 é um registro anterior à mudança de altura, não uma captura da versão atual. O harness não comprova o layout nativo do HTML/CSS.

harness.cjs carrega os scripts e imagens reais da worktree usando DOM simulado e Canvas local. O desenho segue o código da partida. Os testes não comprovam layout, clique real, GPU ou comportamento do navegador. As comparações textuais com backups de etapas antigas ficaram nos scripts originais fora do repositório, pois eram guardas de revisão dessas alterações, não requisitos de comportamento para futuras funcionalidades.

Títulos: `titulos.cjs` valida 30 definições de pontuação sem reservas de missão, faixas inclusivas 0–1000/1001–3000/3001+, chances iguais entre faltantes, esgotamento sem migração, efeito separado do requisito e imutabilidade. Exercita perfil versionado, gravação apenas ao concluir, seleção sem gravar tentativa, recarga, campos futuros de raça/classe, IDs inválidos/repetidos e falhas de leitura, quota e versão futura sem sobrescrita. Confere 270 valores de atributos, máximos vinculados ao Vigor/Vontade e multiplicadores fracionários. Verifica que os antigos IDs de missão foram removidos e continuam rejeitados, e que um perfil version=1 existente conserva seus títulos de pontuação e seleção válidos sem gravação ao carregar. `titulos-integracao.cjs` cobre 480 combinações de origem/título, os 30 títulos em heróis iniciados, seleção bloqueada em partida, efeito fixo entre andares, equipamentos/níveis/regeneração, 44 verificações dos caminhos de habilidades e a arma física/elemental, dano recebido intacto, troca de título e perfil recarregado. `harness.cjs` carrega titles.js e title-view.js antes do jogo e oferece profileStorage em memória, sem acessar o perfil real do usuário. Catálogo e contrato da interface estão em TITULOS_E_PERFIL.md.

O teste titulos-visuais.cjs cobre a grade atual, três reservas, cadeados, foco, seleção, 100 prévias de origem, 9.000 combinações de descrições e o fluxo de recompensa. Saída privada em codex-evidence/criacao-grade-7x5-20261212. O relatório de 12/12 acima registra a execução com pré-carga reduzida e os limites.

`previa-criacao.cjs` é uma ferramenta auxiliar de composição, não uma suíte de layout nativo. Usa o cenário com piso livre, o painel contínuo, o sprite da prévia, a placa de slot, textos reais do DOM e medidas dos estilos para gerar criacao-925.png/criacao-1160.png na mesma pasta, com desbloqueios parciais/completos. Desenha as placas originais de Voltar/Entrar nas novas caixas dos próprios botões, preservando sua arte e alinhamento. Não modifica o perfil real, o catálogo do jogo ou assets; seus dados são somente fixtures em memória. Permite conferir herói/altar elevados, bônus centralizados, cabeçalho separado da grade, 30 estados de títulos na grade 5×6 e descrições curtas. Essas imagens não substituem uma captura de navegador.

`fim-partida-titulos.cjs` cobre o ciclo integrado: pontuações 0/1000/1001/3000/3001/282 por avanço, abates de arma e vendas; morte real por golpe inimigo; faixa correta, uma recompensa faltante e uma gravação por resultado; repetição do encerramento sem novo sorteio; apresentação e seleção na criação seguinte; bônus no próximo herói. Confere reinício pelos dois caminhos, tentativa zerada preservando os desbloqueios, descarte de tentativa incompleta com pontuação e recarga do perfil em processo novo com os scripts reais. Nenhum dado do perfil real é lido ou gravado; usa DOM/eventos/Canvas e armazenamento simulado. O armazenamento nativo do navegador ainda requer conferência.

`tooltip-habilidades.cjs` confere o painel próprio das dez habilidades nos slots e na seleção: descrição curta, ícone, custo, recarga, dano calculado pelos atributos atuais e valores visíveis arredondados para baixo. Cobre dano por corte/segundo/alvo/orbe, dano ao quebrar gelo, bônus de armadura e isca sem dano. Verifica atualização após mudar atributos, ausência de mutação de estado, remoção de title nativo, associação acessível, mouse/foco, saída/clique/Esc/scroll/perda de foco, arraste, bordas e resize com retângulos simulados, perda da fonte equipada, origem fixa, morte e reinício. `habilidades-fixas` conserva as instruções acessíveis e exige ausência da dica nativa. Gera `paineis.png` em `git rev-parse --git-path codex-evidence/tooltip-habilidades-20261128`, usando textos do DOM, atributos de teste, ícones, fonte Lora e moldura distribuídos no jogo. A prancha é uma composição de apresentação em Canvas; não é captura nativa do HTML/CSS, e o layout real permanece para conferência no navegador.

`esqueleto-recuperacao.cjs` confere a remoção do fragmento vizinho na retração do braço. Exercita oito direções, oito poses e os estados normal/atingido: oito combinações corrigidas e 120 desenhos intactos. Compara pixels antes/depois e exige que somente a faixa do fragmento isolado seja alterada, preservando corpo e transformação da câmera. Executa também o gerador real com todas as escritas interceptadas em memória e confere que os metadados regenerados incluem a mesma correção, sem regravar os atlas. Gera `recuperacao-oito-direcoes.png` e `golpe-oito-direcoes.gif` em `git rev-parse --git-path codex-evidence/esqueleto-recuperacao-20261128`. A validação usa o renderer real em Canvas local, sem reprodução nativa no navegador.

`animacoes-repouso.cjs` confere a segunda etapa visual: respiração do jogador nas dezesseis combinações de raça/classe, pés ancorados e ausência de alteração na pose em movimento; além de cinco famílias de inimigos em oito direções, com fases independentes e determinísticas. Movimento, preparação e recuperação dos inimigos não recebem balanço. Gera `repouso.png` em `git rev-parse --git-path codex-evidence/animacoes-repouso-20261128`, usando o renderer real em Canvas; a imagem é uma prancha de verificação, não uma captura nativa do navegador.

`vida-dano-flutuante.cjs` confere a terceira etapa visual: barra única proporcional à Vida máxima, barra escondida na morte e números de dano inteiros para golpe básico, habilidade e ataque inimigo. Verifica cores físico/elemental/jogador, pintura e fade do número, ausência de mutação ao desenhar, expiração em 700 ms e limpeza ao trocar de andar. Gera `vida-dano.png` em `git rev-parse --git-path codex-evidence/vida-dano-flutuante-20261128`, usando o renderer real em Canvas; a prancha não substitui a conferência nativa do navegador.

`drops-visuais.cjs` confere a quarta etapa visual: cores de normal/raro/épico, halo, pulso e pequena flutuação após o pouso, preservação da sombra, imutabilidade do item/drop e restauração do transform. Gera `drops.png` em `git rev-parse --git-path codex-evidence/drops-visuais-20261128`; `drops.cjs` continua cobrindo coleta, chance, pool, mochila cheia, morte, andar e reinício. A prévia usa Canvas local e não substitui a conferência nativa.

Após a revisão visual, `drops-visuais.cjs` também garante que a raridade não desenhe contorno retangular e que o halo circular continue com aproximadamente 50% de transparência. O item permanece destacado somente pelo círculo colorido, sombra e pulso.

`telas-progresso.cjs` confere o acabamento integrado: painel de nível com dois pontos livres, repetição pelo + e pausa, resumo de morte com andar máximo, inimigos derrotados e pontuação final, bloqueio do Inventário, reinício e retorno ao menu. Os contadores usam os eventos reais de andar e morte, sem duplicar uma derrota. A apresentação dos títulos liberados é coberta por `titulos-visuais.cjs`. A validação usa DOM/CSS local; layout nativo do navegador permanece pendente.

`integracao-ui-sistemas.cjs` cruza as duas frentes: equipamento gerado de nível 11 nos 30 slots, bônus efetivos e tooltip de item/habilidade, máximos sem recarga gratuita, pausa do dano flutuante no nível, dois pontos no mesmo atributo e venda preservando pontos permanentes da partida. Também cobre dano básico elemental com resistência e Armadura, apresentação de dano real sem excedente de morte, contadores únicos e soma de avanço/abates/vendas na tela final.

`pontuacao.cjs` verifica início no andar 1 com zero pontos, 100 por andar atravessado, abates valendo 10 vezes o andar da derrota e 1 ponto por Pérola de venda. Cobre reentrada de andar, morte repetida do mesmo alvo, abate sem drop, XP independente da profundidade, itens não vendidos, venda real liberando espaço, gesto repetido, manutenção das parcelas entre andares, dano básico/habilidade e encerramento pelo ataque inimigo real. Confere soma e detalhamento, resultado final imutável em runStats.result, ausência de pontos por tempo, eventos posteriores à morte e reinício pelos dois fluxos. O exemplo integrado resulta em 282 = 200 + 80 + 2; Normal + Raro + Épico também são vendidos pelo fluxo real e somam 6 à parcela de vendas. Regras em runScoreRules e composição em calculateRunScore, em game.js. Usa DOM/eventos e simulação local; não comprova a disposição nativa do painel no navegador.

`detalhes-cenario.cjs` confere a sexta etapa visual: rachaduras determinísticas em pisos/paredes, manchas de desgaste, pontos de detrito e variações sutis de musgo/umidade conforme o material. Verifica repetição exata da mesma seed, mudança com seed diferente, quatro materiais, preservação do layout/colisão e ausência de `Math.random`. Gera `detalhes.png` em `git rev-parse --git-path codex-evidence/detalhes-cenario-20261128`. As suítes de textura externa, transições de materiais e mapas orgânicos continuam cobrindo opacidade, cache, geometria, conexões e regiões; a prévia é Canvas local e não captura nativa.

`hud-retrato-camadas.cjs` confere as prioridades CSS do inventário acima de Vida/Energia, minimapa e painel de habilidades, sem a sobrescrita antiga da versão desktop. Exercita os 28 retratos reais de raça/classe, nomes acessíveis, cache entre quadros, imagem atrasada e retorno à seleção anterior, sem arma ou RNG. Confere abertura não modal, `I`, `Esc`, clique fora e avanço do tempo com a ficha aberta. Gera `retratos-28.png` e `hud-aplicado.png` em `git rev-parse --git-path codex-evidence/hud-retrato-camadas-20261128`. As pranchas combinam a arte aprovada com o canvas real dos retratos; não são capturas do navegador e não comprovam layout ou sobreposição nativa.

`inicio-sem-leitura-pixels.cjs` cobre a regressão de tela vazia ao clicar em Jogar. Bloqueia `getImageData` em todos os contextos Canvas com um `SecurityError`, simula a imagem do personagem chegando antes do primeiro quadro ou somente no segundo e executa os callbacks realmente agendados por `requestAnimationFrame`. Confere pintura do terreno/personagem e reagendamento do quadro seguinte, sem clique no mundo ou leitura de pixels durante a partida. A versão anterior falha no primeiro callback; a versão corrigida passa quatro callbacks em duas partidas. Gera `primeiros-quadros.png` do renderer real em `git rev-parse --git-path codex-evidence/inicio-sem-leitura-pixels-20261128`. O bloqueio de origem é simulado; não representa execução nativa de `file://` no navegador. Os recortes fixos em `hudPortraitCrops` de `game.js` devem acompanhar alterações de arte, pose, raça ou classe.

Os cenários genéricos do harness começam como Humano/Aventureiro, com cinco slots editáveis inicialmente vazios. Os testes de combate equipam explicitamente itens que concedem a habilidade em teste, usando os eventos reais do inventário pelo helper `equipAbility`; ele não libera escolhas fora das fontes equipadas. Os testes de origem selecionam explicitamente as 49 combinações antes de iniciar. `habilidades-fixas.cjs` confere Sopro de Fogo do Dracônico, Pele de Ferro do Demônio, Isca Ilusória do Fantasma Frasco Venenoso do Alquimista e Cura do Curandeiro, as duplas raça/classe, limite de cinco slots, substituições recusadas e lançamentos por teclado com custo e efeitos reais, recarga compartilhada com itens, ficha e continuidade entre andares/reinício. A validação de Pele de Ferro e Ataque Circular usa um slot livre e reaplica os slots depois de definir a origem de cada cena.

`habilidades-equipamentos.cjs` confere o limiar de 20%, os pesos iguais e 650 combinações dos 65 itens com as dez habilidades, sem alterar os modelos do catálogo. Exercita também as sessenta combinações entre categoria equipada e habilidade, tooltip com habilidade/dano, itens na mochila sem conceder poderes, cinco slots com seis fontes, escolha entre habilidades excedentes, preservação dos slots escolhidos, fontes duplicadas/fixas, recargas após troca/venda/reequipamento, cancelamento da mira ao perder a fonte, venda recusada com restauração e efeitos já conjurados. Confere sorteio único e identidade do item no drop, coleta, movimentos, equipamento e fixtures locais, além de andar/morte/reinício. O teste usa intervalos determinísticos para conferir probabilidades; não exige uma proporção exata numa amostra aleatória real.

`combate-inicial.cjs` usa os cliques e o ciclo real de quadros para conferir o intervalo básico de 700ms e o ciclo inimigo de 1,2s em cinco frequências entre 10 e 100 FPS. As chamadas de desenho da sala e dos personagens são omitidas nessa verificação de tempo. Cobre cliques repetidos, cancelamento, troca de alvo, foco, andar e reinício. Confere os cinco resultados possíveis da espada, seis duelos com Força 10/12 e dano mínimo/intermediário/máximo, XP único na morte e preenchimento proporcional da barra de Vida. Os duelos isolam o ataque básico e desativam a regeneração para contar golpes e dano diretamente.


O teste completo de conteúdo com 65 itens e 15.360 desenhos foi executado antes do commit da base. Os scripts originais e backups permanecem em C:/Users/robson.colaco/Downloads/CODEX/Hack Slash. Não usar esses scripts antigos para validar outra worktree sem ajustar os caminhos, pois eles apontam para o checkout original.

`regras-combate.cjs` cobre a fórmula física K=10 nos dois lados, mínimo de 1 por componente ofensivo, componentes ausentes, soma de fontes do mesmo elemento da arma e acessórios, cinco cores/linhas distintas, excesso de dano, XP/morte única e as habilidades físicas/mágicas. Confere pulso compartilhado com regeneração, quinze combinações de família/cadência de quadros para oito pulsos, resistência, mínimo por pulso, saída/reentrada, atraso na expiração e ausência de repetição. As regressões de pausa, recarga, bônus e integração foram atualizadas para a nova regra; erros e paredes continuam sem dano.

`progressao-inimigos.cjs` confere as cinco bases inteiras, nível igual ao andar, +1 nos quatro atributos e Armadura, recursos dez vezes Vigor/Vontade e resistências constantes até nível 500. Confere bônus aditivos de evolução sem mutar a família, 200 mapas/2.271 spawns determinísticos, recursos iniciais de origem, equipamento/troca/remoção/venda sem cura gratuita, níveis, pulso compartilhado de regeneração de herói/monstros, frações, máximos, morte, pausa, inventário e foco. Nove duelos de nível 1 com regeneração real verificam Esqueleto 4–5 golpes, Gosma 6–7 e Carapaça 5–7. A base continua 70/50 para as duas últimas, sem subir para 80/60. O teste de cadência combate-inicial desativa a regeneração apenas na sua fixture para isolar contagem/tempo; esta suíte cobre o combate com regeneração.

Alerta e patrulha (29/11/2026): validation/alerta-patrulha.cjs usa os caminhos reais de dano de espada, fogo, corrente, veneno e quebra de gelo. Confere raio 92 por 2s, expiração exata, renovação por dano contínuo, dano fracionário, resistência total, mortos, paredes e alerta individual. Exercita os limites do sorteio de 50%, dez segundos entre verificações, fases independentes e reproduzíveis pela seed, ausência de sorteios acumulados e preservação do RNG de combate/drops. Verifica percursos de 1–3 blocos, retorno em até 2 unidades, bloqueio por outro inimigo, desvio ao voltar e cancelamento seguro de rota selada. Cobre percepção durante patrulha, prioridade do combate/isca, congelamento, pausa por nível e descarte do estado ao mudar de andar. São simulações locais com callbacks reais do loop; não substituem observação nativa no navegador. Configuração centralizada em enemyBehaviorRules, no início de game.js.


Integração de 29/11/2026: títulos usam a mesma escala de 10 Vida/Energia por Vigor/Vontade do restante do jogo. As expectativas de dano importadas foram atualizadas para K=10, mínimo de 1, parcelas separadas e bônus do título por componente. A suíte de alerta conserva zero/fração como notificações diretas e verifica que resistência de 100% ainda causa o mínimo. Catálogo e títulos são carregados simultaneamente pelo harness. Resultados da bateria integrada em .git/codex-evidence/integracao-chaos2-20261129/results.json.

No cenário final de regeneracao.cjs, o piso é explicitamente livre antes do ataque letal. Isso isola a prioridade morte/regeneração da geometria aleatória do mapa 56×56; as expectativas de zero Vida e partida encerrada permanecem iguais.


Foco e segundo plano (regra atual de 01/12/2026): foco-jogo.cjs é a entrada de segundo-plano.cjs. Cobre relógio comum RAF/timer, callbacks atrasados, perda de foco/visibilidade sem pausa, regen parcial, ordens em andamento, inimigos/retaliação/morte, veneno/recargas, baús/coleta, troca de andar, menus/mira ativos, suspensão longa com dívida limitada por lote, ausência de dupla contagem e ciclo de reinício/encerramento. Somente a distribuição de atributos pausa, sem acumular o tempo parado. Mantidas as verificações de comandos sem foco, rodapé/gerador/R removidos e avisos transitórios. O harness oferece relógio e callbacks de fundo controlados, além de temporizadores reais separados para o hover da reforja; não liga timers de simulação reais durante testes.

Títulos têm agora cinco entradas em 0–500 e cinco em 501–1.000, sem passagem de faixa ao esgotar. titulos.cjs confere a composição dos grupos, os limites 500/501/1000/1001, sorteio uniforme, esgotamento e carregamento de desbloqueios antigos sem revogação. fim-partida-titulos.cjs percorre oito conclusões nos totais 0/500/501/1000/1001/3000/3001/282 com os fluxos reais de pontuação, recompensa e recarga do perfil. Os testes de cancelamento por blur retornam o foco explicitamente antes de seguir a próxima cena. Evidências desta etapa: .git/codex-evidence/foco-rodape-titulos-20261129.


Escolha de nível (29/11/2026): niveis.cjs cobre valores próprios sem equipamentos para os quatro atributos, mantendo título/origens e pontos investidos. Usa fontes equipadas reais com bônus repetidos, verifica totais integrais no inventário/herói e a estabilidade após item inferior, venda, remoção e novos níveis. Somente os números da escolha de nível mudam; textos, visual e atributos efetivos permanecem iguais.

`balanceamento-curvas.cjs` confere K=30 em 56 pares de dano/Armadura, curva de Vida em 12 valores de Vigor (incluindo zero e acima de 100), máximos extras, frações, pulsos, limite de 12s para curar 60%, herói/cinco famílias e Energia preservada. Compara 18 duelos numéricos estacionários antes/depois em níveis 1/9/20 e distribuições de pontos em Força/Vigor/Intelecto. Esse modelo usa as funções reais de dano/regeneração e as cadências, mas não simula movimento, IA, habilidades, equipamentos aleatórios ou partidas completas; complementa os duelos reais por quadro de combate-inicial/gosma/perfis/progressao-inimigos.

Além do modelo numérico, balanceamento-curvas executa ordens reais de clique e o frame de produção em dois duelos do andar 9, conferindo 6 golpes no Esqueleto e 7 na Carapaça com Força 28, arma média do nível e regeneração dos dois lados. Resultado desta etapa: 64 suítes aprovadas; histórico de ajustes/repetições em .git/codex-evidence/armadura-regen-20261129/final-results.json.

Integração da criação (29/11/2026): grade de 5 colunas × 6 linhas com 30 títulos de pontuação, sem reservas de missão. Mantidas as quatro faixas 0–500/501–1000/1001–3000/3001+, recursos 10 por Vigor/Vontade, K=30, curva de Vida limitada a 5%/s, foco corrigido, inventário contínuo e escurecimento dos ícones sem Energia. titulos.cjs mantém os casos de migração das faixas e acrescenta os casos da remoção de missões; os dois cenários de perfil têm variáveis distintas. previa-criacao.cjs consulta explicitamente os onze campos da criação e inclui a faixa 501 na prévia com todos os títulos liberados, sem alterar o perfil real. Evidências desta integração em .git/codex-evidence/integracao-criacao-titulos-20261129; as composições 925/1160 foram inspecionadas, mas não são capturas nativas do navegador.

Integração concluída: 65 comandos aprovados, incluindo a composição da criação repetida após ajustar o mapeamento de recursos. Sintaxe de 82 scripts e preservação de metadados/faixas/núcleo conferidas. Resultados e limites em .git/codex-evidence/integracao-criacao-titulos-20261129/final-results.json e verification.json.

`demonio.cjs` cobre a etapa funcional do Demônio nas sete classes atuais: sete classes, atributos raciais neutros provisórios e Pele de Ferro fixa, sem resistência/fraqueza racial nova. Desenha 448 poses nas oito direções, confere 105 trocas entre as quinze armas, quatro quadros distintos de corrida por vista, mãos/retratos, seleção e reinício. Evidências em `git rev-parse --git-path codex-evidence/demonio-quatro-classes-20261130-144745`, incluindo `demonio-oito-direcoes.png`, `demonio-retratos.png`, `corrida-golpe-quadros.png` e `demonio-animacoes.gif`. São desenhos reais em Canvas com DOM simulado, sem comprovar o navegador. Fontes/prompts e preparação em `assets/characters/DEMONIO.md`.

`vampiro.cjs` cobre as sete classes do Vampiro, 448 poses em oito direções, 105 trocas de armas, retratos, descrição, ausência de habilidade fixa racial e reinício. Valida comparações de regeneração para todos os valores de Vigor/raças definidos no teste, o bônus apenas na Vida depois do teto comum, preservação da Energia/outras raças, máximo e mortos, pulsos, equipamento/Vigor, nível, foco e andar. Fontes/prompts e preparação em `assets/characters/VAMPIRO.md`; evidências em `git rev-parse --git-path codex-evidence/vampiro-quatro-classes-20261130-151644`. A preparação compartilhada também é conferida para preservar os quatro atlases do Demônio. Testes locais não substituem a conferência nativa do navegador.

`fantasma.cjs` cobre sete classes do Fantasma: 448 poses em oito direções, 105 trocas de armas, empunhadura, retratos/atributos, seleção, Isca racial fixa com custo/recarga/cópia/controle/dois impactos, mochila vazia e reinício. As regressões de origem trabalham com sete raças/sete classes (49 combinações). `isca-controlavel.cjs` percorre também Fantasma, Demônio e Vampiro na comparação pixel a pixel da cópia de corpo/arma a 50% de opacidade; sua prancha dimensiona linhas/colunas pela lista atual. Fontes/prompts em `assets/characters/FANTASMA.md`; evidências em `git rev-parse --git-path codex-evidence/fantasma-quatro-classes-20261130-161213`. A abertura do arquivo local no navegador interno foi bloqueada pela política de protocolo; sem contorno por servidor, navegador externo ou controle do PC.


Berserker: `berserker.cjs` verifica as sete raças, 448 poses em oito direções, 105 trocas reais de armas, 280 verificações de mão, seleção, retratos, habilidade racial preservada, ausência de habilidade fixa da classe, mochila e reinício. `berserker-passiva.cjs` cobre 315 proporções e 24 cenários de dano antes da defesa, físicos/mágicos/elementais, títulos, mínimo, segundo corte, gelo, veneno, equipamento, cura e tooltip. Criação/atributos, habilidades fixas, seletores e retratos abrangem agora 49 combinações. As regressões específicas de Demônio/Vampiro/Fantasma foram ampliadas para sete classes, preservando suas asserções anteriores. Pranchas/resultados em codex-evidence/berserker-sete-racas-20261130 no Git privado da Principal; limitações nativas de navegador continuam registradas.


Curandeiro: curandeiro.cjs percorre sete raças, 448 poses, 105 trocas reais de armas, 280 verificações de mão, retratos, Cura fixa junto da habilidade racial e reinício. curandeiro-cura.cjs cobre 147 cenários nas 49 combinações, 21 verificações de regeneração, 31 guardas/casos de suporte e seis fases visuais. Confere custo/recarga compartilhada, Vida cheia/morte/Energia insuficiente, frações, equipamento e remoção, ausência de bônus de dano na cura e regeneração racial preservada. Pool de itens mantém 20% e cobre as onze habilidades sem limitar categoria ou raridade. Evidências em codex-evidence/curandeiro-sete-racas-20261130 no Git privado da Principal; testes e pranchas usam DOM/eventos simulados e Canvas, sem substituir conferência nativa de navegador.


A suíte geral `habilidades.cjs` executa a lógica completa de movimento/combate/tempo durante suas simulações, dispensando somente a pintura repetida do cenário nesses trechos. Ela restaura o pintor real na fase visual e desenha as onze habilidades, incluindo Cura, com cenário/personagem/efeitos reais. As asserções anteriores de estado, tempos e controles foram preservadas. Essa separação limita a retenção de snapshots nativos de terreno no Node/Canvas; não altera a pintura do jogo nem comprova comportamento do navegador. Diagnósticos e tentativas anteriores estão preservados nas evidências do Curandeiro.


Ferreiro, etapa 1: `ferreiro.cjs` cobre sete raças, 448 poses em oito direções, 105 trocas reais de armas, 280 verificações de mão e sete casos de movimento por clique/ataque básico, além de atributos, retratos, habilidades raciais, mochila vazia e reinício. Não concede bônus ou habilidade fixa de classe; a descrição marca a reforja como futura. Criação, seleção, retratos, títulos e habilidades fixas agora percorrem 49 combinações. As regressões de Cura passaram a incluir a nova classe, com 147 cenários nas 49 combinações, sem duplicar cura no Ferreiro. Evidências em codex-evidence/ferreiro-sete-racas-20261130 no Git privado da Principal. Pranchas e GIF usam o renderer real em Canvas, com DOM/eventos simulados; não substituem conferência interativa nativa.

Chefe de andar: chefe-andar.cjs confere 840 mapas em sete profundidades até 100: chefe extra, maioria/desempate, seed repetível, preservação dos comuns/baús, distância inicial de 2–6 células, Vida em dobro, outros atributos normais e rota real até a escada com ele vivo. Exercita cinco descidas por movimento real, colisão ampliada incluindo parede central entre cantos do corpo, seleção por clique, dano recebido normal, regeneração proporcional, mortes por espada/Sopro/veneno, 1–3 drops garantidos, recompensa única e coleta com mochila cheia. Compara a escala 1,5 no renderer em cinco direções das cinco famílias e gera familias-normal-chefe.png em .git/codex-evidence/chefe-andar-20261130. É Canvas local com DOM simulado; não é captura nativa. crescimento-vida.cjs mantém sua comparação anterior restrita aos inimigos comuns, excluindo explicitamente os chefes do modelo de XP/loot.


Ampliação para 75 itens (30/11/2026): novas-armas.cjs confere as dez armas adicionadas, 25 armas/50 equipamentos, IDs/arquivos/alpha/transparência e empunhadura sobre parte sólida. Exercita 10.240 desenhos (dez armas × dezesseis origens × oito direções × oito poses de repouso/corrida/golpe), oitenta registros de ponto/rotação/espelhamento, noventa casos de loot por profundidade/raridade e dez trocas reais com recusa de slot incompatível e preservação da instância/status. Confere ausência da arma removida, registro anterior das quinze armas legadas, cartões/detalhes dos 75 itens e gera armas-no-jogo.png/golpes-oito-direcoes.png em .git/codex-evidence/dez-armas-20261130. As pranchas usam o renderer real; não são screenshots do navegador. armas-aleatorias, drops, drop-animacao e habilidades-equipamentos passam a esperar 75 itens e 750 combinações de item/habilidade; as regras probabilísticas permanecem anteriores.


Reforja: `node validation/ferreiro-reforja.cjs` cobre 324 combinações de categoria/raridade e 558 casos de sorteio nas tabelas de extras, três posições e três níveis. Percorre exclusividade de classe, dado por extra, acesso ao popup sem fechar inventário, travessia do mouse, drop antes do clique capturado, cancelamento simples/fora do painel, reserva sem remoção, rejeição de material, confirmação dupla, RNG apenas na confirmação, item/extra obsoleto, morte/pausa/menu/foco/reinício, falhas de RNG e atualização, resultado idêntico permitido, alvo equipado, habilidade e máximos de recursos. O harness fornece os temporizadores padrão; o teste liga explicitamente a ancestralidade estática relevante, pois seu parser de IDs não constrói uma árvore HTML nativa. São eventos simulados; não comprovam layout/eventos nativos.


`node validation/foco-jogo.cjs` exercita o novo relógio contínuo. As expectativas antigas de cancelar golpes/ordens em blur e congelar baús/coleta foram substituídas por continuidade. pausa-nivel.cjs mantém eventos concorrentes no mesmo passo de física (até 50ms), sem pressupor que o motor salte vários ataques anteriores em um quadro longo. As composições gráficas dos demais testes usam o mesmo renderer; regras temporais usam relógio controlado. Não houve mudança de layout nem dependência de navegador nesta etapa.

Naturais (01/12/2026): `node --max-old-space-size=256 validation/natural-animacoes.cjs` cobre os três tipos, 120 quadros RGBA, margens livres, quatro passos/três poses de ataque distintos por vista e 216 seleções reais de pose/direção/espelhamento. Confere seis casos dos modos da prévia, ambas as escalas, arquivos offline, duração/loop e isolamento dos candidatos em relação ao pool ativo. Preparação por `node tools/prepare-natural-atlases.cjs`; composição por `node --max-old-space-size=384 tools/preview-naturals.cjs`. Prévia em `previews/naturals/index.html`, fontes/prompts e limites em `docs/inimigos/ANIMACOES_NATURAIS.md`. São Canvas/VM locais; os controles HTML não foram testados em navegador nativo. `familias-tipos.cjs` preserva os cinco tipos ativos, 1920 casos de seed e 48 inimigos gerados. Os 24 tipos têm arte preparada, mas dezenove continuam fora das partidas.


## Integração das Frentes2/3 —04/12/2026

`integracao-frentes-20261204.cjs` usa fixture capturada do renderer da Principal antes da importação:80aparências/5.760poses preservadas,100combinações de seleção e os três consumidores mundo/inventário/HUD das cinco artes novas. Fixture em `validation/fixtures/integracao-frentes-20261204.json`; SHA do renderer anterior documentado nela, sem exigir backups privados para rodar o teste normal.

Novas verificações específicas: `humano-ferreiro-c`, `humano-estudioso-c`, `humano-monge-a`, `humano-acumulador-a`, `goblin-aventureiro`. Seis regressões humanas anteriores continuam ativas; somente aparências substituídas deliberadamente saem de suas expectativas legadas. Recibos de preservação do checkout7×7 pertencem à origem e não exigem restaurar regras antigas na Principal. Aqui, a fixture80/100 e os testes funcionais verificam preservação atual. Fontes/atlas/alpha/mãos/25armas continuam testados.

Entrega validada em41suítes distintas (11visuais +30funcionais/integração),55tentativas registradas e última execução de todas aprovada. Bateria ampla com fontes fixas, seguida de repetições dirigidas após somente nomes de apresentação/crop do Goblin e plaquinha do catálogo; nenhum cálculo de combate foi alterado para passar. Sintaxe61arquivos e git diff --check aprovados. Logs/hashes/limites no Git privado `codex-evidence/integracao-frentes-20261204`, revisão operacional da Principal. Canvas/DOM não substituem navegador nativo, playtest ou aprovação estética.

Comandos centrais: `node validation/integracao-frentes-20261204.cjs`, `node validation/catalogo-menu.cjs`, `node validation/catalogo-retratos.cjs`, `node validation/familias-tipos.cjs` e os cinco testes de arte acima. Usam o runtime/dependências já descritos neste guia. Catálogo atual:15habilidades/oito por página/duas páginas gerais e24inimigos. Registros datados abaixo são históricos quando superados.


## Cinco habilidades e equipes — versão local de04/12/2026

`novas-habilidades.cjs`:23casos,500ativações em100combinações, cinco tooltips; limiares49/50Poder, números/captura/modificadores, pulsos/reaplicação, defesa/recursos/Fantasma/Monge, equipamento/repetições, teste livre, paredes e transições. `controle-mental.cjs`:31cenários de seleção/clique/dano sem fogo amigo, projéteis/áreas/venenos anteriores, Gelo/Gancho/Fraqueza, IA/follow/linha de visão, imunidade de chefe, mortes/XP/drop únicos, expiração/andar/run/pausa/segundo plano.

Comandos: `node validation/novas-habilidades.cjs` e `node validation/controle-mental.cjs`, usando o runtime/dependências descritos abaixo. A bateria final desta entrega executou41suítes seriais sobre hashes fixos dos seis arquivos de produção alterados:41/41passaram. Relação completa, tentativas e logs em `codex-evidence/cinco-habilidades-implementacao-20261204` no Git privado e fechamento `P-SKILLS5-IMPL-20261204` da revisão operacional. Renderizações Canvas inspecionadas; navegador nativo/playtest não executados.

Consumidores atualizados: quinze habilidades/75ações no seletor,1125pares item/habilidade, três páginas do catálogo e264mortes tipo×habilidade na integração. Orbes foi trocada por Aura nos casos ativos. Expectativa legada da Corrente em resistência negativa corrigida para os200%P já existentes antes desta tarefa, sem mudança desse dano. Imagem rastreada de validação restaurada ao estado anterior após arquivar a nova evidência. As baterias datadas abaixo continuam registros das etapas anteriores.
## Pele de Ferro — revisão e evolução de04/12/2026

`node validation/pele-ferro-evolucao.cjs`: limiar50Poder, proteção fixa após Armadura/zero/frações, isolamento elemental, captura/reaplicação/expiração, sobrevida/Fantasma/Monge, Utilidade, equipamentos/andar/reset, pausa/segundo plano, tooltip e seis referências Canvas anteriores. A fixture visual usa as fontes anteriores preservadas no backup da tarefa, replay isolado com a suavização high do jogo. Canvas/DOM simulados não comprovam reprodução em navegador nativo nem equilíbrio de uma run inteira. Resultados realmente executados/evidências ficam na revisão operacional.

O roteiro histórico `efeitos-ferro-circular.cjs` conserva expectativas do antigo bônus de Armadura e não foi executado nesta etapa. A suíte específica acima é a referência atual para a proteção e sua evolução; as seis imagens anteriores foram reproduzidas das fontes preservadas, sem reescrever arte.

## Isca Ilusória — evolução de04/12/2026

`node validation/isca-ilusoria-evolucao.cjs`: seis limiares de Poder, impactos conectados/errados dos24tipos, simultâneos, duração/reaplicação, Poder/equipamento ao confirmar e após lançar, atração/movimento, Utilidade/recarga/recursos/Fantasma-Monge, troca de fonte/limpeza, pausa/segundo plano e tooltip laranja. Compara quatro poses normais/evoluídas pelo mesmo renderer sem mudar sprite/opacidade. `isca-controlavel.cjs` continua cobrindo caminhos/controles e100combinações atuais. Canvas/DOM simulado não comprova playback/layout nativo nem equilíbrio de run completa. Resultados reais no fechamento da revisão operacional.


## Goblin / Guardião — Principal de casa, 04/12/2026

`node validation/goblin-guardiao.cjs` verifica99origens/7.128poses preservadas, atlas320×288, oito quadros laterais,25armas/mãos e consumidores. Fixture anterior em validation/fixtures/goblin-guardian-preservacao.json. Produz PNG/animação e recibo em previews/races/goblin-guardian. A regressão integracao-frentes-20261204 conserva sua fixture histórica de80entradas e passa a comparar79, excluindo somente Goblin/Guardião deliberadamente substituído, agora coberto pelo teste específico. Testes/Canvas/DOM não comprovam navegador nativo ou preferência estética. Execuções reais no fechamento da revisão.

Nesta execução do Guardião, o teste específico e quatro regressões passaram. O teste histórico de integração falhou no hash de human/adventurer, também reproduzido com suas fontes originais76fee44 em memória. Fixture antiga preservada e causa não confirmada; não tratar esse teste como aprovado. A captura anterior à mudança deste host em goblin-guardian-preservacao.json confirma as99origens. Detalhes no fechamento operacional e PENDENCIAS.


## Recuperação da renderização — 04/12/2026

`node validation/render-recuperacao.cjs` simula terreno sem repintura, estado alterado do contexto e buffers descartados/restaurados. Verifica remoção de pixels anteriores, recomposição do terreno e dos dois canvases do retrato, restauração principal, movimento e34quadros de gelo49/50Poder. A primeira asserção falha no código anterior à correção. Usa Canvas real e eventos DOM simulados; o gatilho intermitente relatado no navegador continua sem confirmação. Execuções reais e limites na revisão operacional.

Fechamento desta etapa: render-recuperacao, hud-retrato-camadas, segundo-plano e goblin-guardiao aprovados. prisao-gelo-evolucao chegou à comparação de imagem e falhou em Ice renderer at100; falha idêntica reproduzida com index/game/gameplay-art originais76fee44 em memória. Imagens de referência preservadas. Não se declara aprovação dessa suíte nem reprodução do gatilho nativo.


## Goblin / Elementalista — 04/12/2026

`node validation/goblin-elementalista.cjs` verifica99origens/7.128poses preservadas,1.824desenhos com25armas,45poses/oito fases laterais e consumidores. Fixture pré-mudança em validation/fixtures/goblin-elementalist-preservacao.json. No teste do Guardião, a exclusão nova é exclusivamente Goblin/Elementalista, deliberadamente substituído; o novo teste preserva Guardião. A fixture antiga continua99entradas e o teste do Guardião compara98origens. Integração histórica exclui Guardião/Elementalista da preservação legada, sem regravar hashes. HUD de carregamento atrasado usa agora Alquimista, ainda com atlas legado. Evidências e execuções reais no fechamento; DOM/Canvas não equivalem a navegador nativo.


## Goblin / Alquimista — 04/12/2026

node validation/goblin-alquimista.cjs compara 99 origens/7.128 poses com captura anterior à troca, incluindo Guardião e Elementalista novos. Verifica 1.824 desenhos, 25 armas, 45 poses/oito fases laterais, mãos/espelhos, seleção/inventário/HUD/renderer da Isca e atributos. Gera prévia PNG, WebP animado de 16 quadros e validation.json em previews/races/goblin-alchemist. Fixture nova em validation/fixtures/goblin-alchemist-preservacao.json.

Fixtures históricas permanecem intactas. Guardião agora compara 97 origens (exclui Elementalista/Alquimista substituídos depois); Elementalista compara 98 (exclui Alquimista). Integração histórica compara 77 de suas 80 origens, excluindo somente os três Goblins substituídos deliberadamente. As falhas visuais históricas previamente documentadas não foram reexecutadas nem declaradas resolvidas. HUD com carregamento atrasado usa agora Fantasma/Guardião legado, preservando as asserções de atraso/retrato/troca.

Nesta etapa passaram Alquimista, origens-dez, hud-retrato-camadas e render-recuperacao. Uma tentativa específica encontrou 106 contatos transparentes repetidos nas mãos de dois quadros laterais; coordenadas medidas novamente e os quatro punhos da metade oposta centralizados antes da execução aprovada. Nove scripts passaram sintaxe, 35 scripts referenciados pelo index existem e diff-check passou. Sete arquivos protegidos de combate/itens/inventário/catálogo preservados por SHA256. Evidências privadas em codex-evidence/goblin-alquimista-20261204/final.json e logs. Canvas/DOM simulado e conferência das pranchas não comprovam playback nativo ou balanceamento de uma run completa.


## Goblin / Berserker —04/12/2026

node validation/goblin-berserker.cjs compara99origens/7.128poses com captura anterior à ligação, incluindo Guardian/Elementalist/Alchemist atuais. Verifica1.824desenhos/25armas,53pontos de punho,45poses/oito fases laterais, espelhamento, seleção/inventário/HUD/renderer da Isca e atributos Goblin/Berserker Força12/Vigor7. Fixture em validation/fixtures/goblin-berserker-preservacao.json. Prévia PNG/WebP16quadros/recibo e página offline com25armas em previews/races/goblin-berserker.

Fixtures históricas preservadas. Guardião agora compara96origens, Elementalista97, Alquimista98; excluem exclusivamente aparências substituídas depois e cobertas por testes novos. Integração histórica compara76de80, excluindo os quatro Goblins substituídos deliberadamente. As falhas históricas documentadas não foram reexecutadas nem declaradas resolvidas. Testes antigos de arte não foram repetidos nesta etapa; a fixture nova verifica a preservação atual.

Passaram específico, origens-dez, hud-retrato-camadas e render-recuperacao. Uma expectativa de teste para Vigor leu a posição de Poder da tabela; corrigida para7 após conferir originStats, sem mudar atributos do jogo. Checagem offline inicial encontrou punho traseiro de preparação em região transparente, medido novamente antes da integração;53pontos finais e todas as armas passaram. Nove scripts/37referências de scripts/diff-check aprovados. SHA256 de sete arquivos protegidos preservados, sete cópias das fontes imagegen idênticas e referência aprovada exata. Resultados em .git/codex-evidence/goblin-berserker-20261204/final.json. Canvas/DOM simulado e inspeção das pranchas não comprovam playback nativo ou run completa.


## Goblin / Curandeiro —04/12/2026

node validation/goblin-curandeiro.cjs compara99origens/7.128poses com captura anterior à ligação, incluindo as cinco classes Goblin novas anteriores. Verifica1.824desenhos/25armas,53pontos de punho,45poses/oito fases laterais, espelhamento, seleção/inventário/HUD/renderer da Isca e atributos Força9/Vigor9. Fixture em validation/fixtures/goblin-healer-preservacao.json. Prévia PNG/WebP16quadros/recibo e página offline com25armas em previews/races/goblin-healer.

Fixtures históricas intactas. Guardião agora compara95origens, Elementalista96, Alquimista97 e Berserker98, excluindo só aparências substituídas depois e cobertas pelos testes novos. Integração histórica compara75de80, excluindo os cinco Goblins deliberadamente substituídos. Essas suítes de imagem antigas não foram repetidas nesta etapa; falhas históricas documentadas permanecem sem declaração de correção. O teste novo preserva as outras99aparências atuais.

Passaram específico, origens-dez, hud-retrato-camadas e render-recuperacao na primeira execução de cada um nesta tarefa. Dez scripts/39referências de scripts/diff-check aprovados. Sete arquivos protegidos mantidos por SHA256, sete cópias de fontes imagegen idênticas e referência aprovada exata. Resultados em .git/codex-evidence/goblin-curandeiro-20261204/final.json. Canvas/DOM simulado e pranchas não comprovam playback nativo ou equilíbrio de run completa.


## Goblin / Ferreiro —05/12/2026

node validation/goblin-ferreiro.cjs compara99origens/7.128poses com captura anterior à ligação, incluindo as seis classes Goblin novas anteriores. Verifica1.824desenhos/25armas,53pontos de punho,45poses/oito fases laterais, espelhamento, seleção/inventário/HUD/renderer da Isca e atributos Força10/Vigor8. Fixture em validation/fixtures/goblin-blacksmith-preservacao.json. Prévia PNG/WebP16quadros/recibo e página offline com25armas em previews/races/goblin-blacksmith.

Fixtures históricas intactas. Guardião agora compara94origens, Elementalista95, Alquimista96, Berserker97 e Curandeiro98, excluindo só aparências substituídas depois e cobertas por testes novos. Integração histórica compara74de80, excluindo os seis Goblins deliberadamente substituídos. Essas suítes antigas não foram repetidas nesta etapa; falhas históricas documentadas permanecem sem declaração de correção. O novo específico preserva as outras99aparências atuais.

Norte/diagonal traseira iniciais foram rejeitados por direção incorreta, refeitos antes da integração e mantidos somente como proveniência accepted=false; atlas usa as fontes corrigidas. Nove pedidos imagegen/sete fontes ativas, cópias exatas e referência aprovada verificados. Comandos/resultados efetivamente executados e limites no fechamento operacional e .git/codex-evidence/goblin-ferreiro-20261205/final.json. Canvas/DOM/pranchas não comprovam playback nativo ou equilíbrio de run completa.

Fechamento Ferreiro: específico, origens-dez, HUD e recuperação aprovados na primeira execução após aceitação das fontes. Sintaxe11scripts,41scripts referenciados no index e diff-check aprovados; sete arquivos protegidos preservados. Sem navegador nativo/playtest.


## Goblin / Estudioso —05/12/2026

node validation/goblin-estudioso.cjs compara99origens/7.128poses com captura anterior à ligação, incluindo as sete classes Goblin novas anteriores. Verifica1.824desenhos/25armas,53pontos de punho,45poses/oito fases laterais, espelhamento, seleção/inventário/HUD/renderer da Isca, perfil próprio, sexta habilidade e atributos Força9/Vigor8. Fixture em validation/fixtures/goblin-scholar-preservacao.json. Prévia PNG/WebP16quadros/recibo e página offline com25armas em previews/races/goblin-scholar.

Fixtures históricas intactas. Guardião agora compara93origens, Elementalista94, Alquimista95, Berserker96, Curandeiro97 e Ferreiro98. Excluem só aparências deliberadamente trocadas depois e cobertas por testes novos. Integração histórica compara73de80, excluindo os sete Goblins substituídos. Essas suítes antigas não foram repetidas nesta etapa; falhas históricas de hash não foram regravadas ou declaradas corrigidas. A fixture nova preserva as outras99aparências atuais, inclusive os demais substitutos.

Passaram específico, origens-dez, hud-retrato-camadas e render-recuperacao. HUD inicialmente esperava52aparências únicas; agora são53 porque Goblin/Estudioso possui arte própria. Expectativa exata atualizada, casos/as­serções preservados e repetição aprovada. Treze scripts/43scripts referenciados no index, diff-check, sete arquivos protegidos e sete cópias de fontes imagegen conferidos. Evidências/tentativas em .git/codex-evidence/goblin-estudioso-20261205/final.json. Canvas/DOM e pranchas não comprovam playback nativo ou equilíbrio de run.


## Goblin / Monge —05/12/2026

node validation/goblin-monge.cjs compara99origens/7.128poses com captura anterior à ligação, incluindo as oito classes Goblin novas anteriores. Verifica1.824desenhos/25armas,53pontos de punho,45poses/oito fases laterais, espelhamento, seleção/inventário/HUD/renderer da Isca, perfil próprio, cinco habilidades e atributos Força9/Vigor11. Fixture em validation/fixtures/goblin-monk-preservacao.json. Prévia PNG/WebP16quadros/recibo e página offline com25armas em previews/races/goblin-monk.

Fixtures históricas intactas. Guardião agora compara92origens, Elementalista93, Alquimista94, Berserker95, Curandeiro96, Ferreiro97 e Estudioso98, excluindo só aparências deliberadamente trocadas depois e cobertas por testes novos. Integração histórica compara72de80, excluindo os oito Goblins substituídos. Essas suítes antigas não foram repetidas nesta etapa; falhas históricas de hash não foram regravadas ou declaradas corrigidas. O novo específico preserva as outras99aparências atuais.

HUD passa a esperar54aparências únicas: dez humanas, nove Goblin e cinco outras raças com sete visuais. Expectativa exata atualizada antes da execução; todos os casos de desenho/cache/atraso/RNG/controles preservados. Resultados efetivos/tentativas/limites no fechamento operacional e .git/codex-evidence/goblin-monge-20261205/final.json. Canvas/DOM/pranchas não comprovam playback nativo ou equilíbrio de run.

Fechamento Monge: específico, origens-dez, HUD e recuperação aprovados na primeira execução. Sintaxe14scripts/45scripts referenciados no index, diff-check, sete arquivos protegidos e sete cópias de fontes aprovados. Sem navegador nativo/playtest.


## Goblin / Acumulador e lote completo —05/12/2026

node validation/goblin-acumulador.cjs compara99origens/7.128poses com captura anterior à ligação, incluindo as nove classes Goblin novas anteriores. Verifica1.824desenhos/25armas,53pontos de punho,45poses/oito fases laterais, espelhamento, seleção/inventário/HUD/renderer da Isca, perfil próprio, cinco habilidades e atributos Força8/Vigor8. Fixture em validation/fixtures/goblin-accumulator-preservacao.json. Prévia PNG/WebP16quadros/recibo e página offline com25armas em previews/races/goblin-accumulator. Os dez perfis Goblin estão registrados na Principal.

Fixtures históricas intactas. Guardião agora compara91origens, Elementalista92, Alquimista93, Berserker94, Curandeiro95, Ferreiro96, Estudioso97 e Monge98. Excluem só aparências deliberadamente trocadas depois e cobertas por testes novos. Integração histórica compara71de80, excluindo os nove Goblins substituídos. Essas suítes antigas não foram repetidas nesta etapa; falhas históricas de hash não foram regravadas ou declaradas corrigidas. O novo específico preserva as outras99aparências atuais.

HUD passa a esperar55aparências únicas: dez humanas, dez Goblin e cinco outras raças com sete visuais; expectativa exata atualizada antes de executar, preservando todos os casos. Oito pedidos imagegen/sete fontes ativas, com uma correção removendo pedras inexistentes na alça das costas da diagonal traseira. Input original preservado como northeast-initial.png/accepted=false para proveniência. Resultados efetivos/tentativas/limites no fechamento operacional e .git/codex-evidence/goblin-acumulador-20261205/final.json. Canvas/DOM/pranchas não comprovam playback nativo ou equilíbrio de run.

Fechamento Acumulador: específico, origens-dez, HUD e recuperação aprovados na primeira execução após aceitar a arte. Sintaxe15scripts/47scripts referenciados no index, dez perfis Goblin, diff-check, sete arquivos protegidos e oito cópias de fontes (sete ativas) aprovados. Sem navegador nativo/playtest; lote completo somente na Principal.


## Dragão C Robusto — dez classes /05/12/2026

node validation/draconic-dez.cjs verifica as dez classes; argumentos opcionais limitam ao lote/classe. Fixture própria anterior de90origens/6.480poses não Draconic. Verifica26.240desenhos (2.624porclasse),25armas/oito direções/repouso/corrida/golpe/golpe em movimento/sem arma,45poses/oito laterais distintos, contato dos53punhos, restauração de Canvas, seleção/inventário/HUD/renderer Isca, atributos e cinco slots (seisEstudioso). Gera pranchas/WebP16quadros/recibos porclasse. Resultado conjunto público em previews/races/draconic-dez-20261205/validation.json.

Passaram o conjunto, origens-dez, hud-retrato-camadas (58aparências), render-recuperacao, isca-controlavel e nove suítes Goblin. Goblins agora excluem os dez Draconic intencionalmente trocados/cobertos pela nova fixture, sem alterar seus hashes: Guardião81, Elementalista82, Alquimista83, Berserker84, Curandeiro85, Ferreiro86, Estudioso87, Monge88, Acumulador89origens. As falhas históricas Human/Adventurer na integração e Ice100 permanecem documentadas, sem regravação de fixtures ou declaração de correção.

Pranchas e consumidores conferidos,45scripts/67referênciasHTML/integridade/fontes/alpha/diff-check aprovados. Navegador interno indisponível; não houve playtest nativo. Conjunto de prompts e referências em cada assets/characters/draconic-CLASSE/prompts.json, produção com imagegen integrado sem CLI. Detalhes/resultados/tentativas em docs/arte/DRAGAO_DEZ_20261205.md e revisão operacional.


## Esqueleto B Esguio — dez classes / 05/12/2026

node validation/skeleton-dez.cjs verifica as dez classes; argumentos opcionais limitam ao lote/classe. Fixture própria anterior em validation/fixtures/skeleton-dez-preservacao.json preserva 90 origens/6.480 poses externas, inclusive os dez Dragões/Goblins atuais. Verifica 26.240 desenhos (2.624 por classe), 25 armas, oito direções/repouso/corrida/golpe/golpe em movimento/sem arma, contato dos 53 punhos, poses/ciclos distintos, restauração do Canvas, seleção/inventário/HUD/renderer Isca, atributos/IDs e cinco slots (seis no Estudioso). Gera PNG/WebP16quadros/recibo porclasse. Resultado conjunto público em previews/races/skeleton-dez-20261205/validation.json.

Passaram conjunto e 14 regressões: origens-dez, hud-retrato-camadas61, render-recuperacao, isca-controlavel, draconic-dez e nove suítes Goblin. Suítes anteriores excluem Skeleton intencionalmente trocado, sem alterar fixtures; Dragão preserva80origens, Goblin71–79, novo Skeleton preserva90. Falhas históricas Human/Adventurer e Ice100 não declaradas corrigidas.

Integridade/sintaxe50scripts/87referênciasHTML/fontes/alpha/recortes/diff-check e sete arquivos protegidos passaram. Pranchas das dez, ciclos, golpes e retratos inspecionados. Navegador interno indisponível, sem playtest nativo. Reprodução dos atlas: tools/prepare-skeleton-classes.cjs; detecção de espaços entre linhas e conservação de ossos desconectados nos preparadores próprios, sem alterar preparadores Goblin/Dragão. Fonte escolhida em source-selection.json quando repetida; identidade congelada em identity.json. Conjunto de prompts em cada classe, geração integrada imagegen. Detalhes e tentativas em docs/arte/ESQUELETO_DEZ_20261205.md.
Unidades de distância (F2-UNIDADE-MAPA-20261204): catalogo-menu.cjs verifica crescimento5/alcance7,5/velocidade5da Bola, saltos3,125da Corrente, atração5,625da Isca e raios1,375/1,875da Aura. tooltip-habilidades.cjs confere equivalência do conversor com tileSize, grade56×56, frações exatas e tooltip normal/evoluído; catalogo-cabecalho.cjs mede15fichas em três larguras. Regras internas não são convertidas. Resultados efetivamente executados ficam no status/revisão da tarefa.

## Aplicação das sete artes —05/12/2026

novas-armas.cjs agora inclui as dez armas com registro próprio do lote anterior e a espada inicial revisada:11casos,70.400poses/100combinações,88registros diretos,99casos de loot e11transferências. Continua conferindo75itens/25armas e as14empunhaduras legadas restantes. Todos os sete registros são cruzados com item-art-standard.json/weapon-art-production.json e a arte ativa. Passaram também catalogo-menu, origens-dez e drop-animacao. [Resultados e limites](../docs/arte-itens/aplicacao-20261205/README.md). Preparadores padrão/legado tiveram reprodução idêntica dos28arquivos; fontes/hash/PNGalpha/bordas e detalhes recortados de até600×420/sprites256×160conferidos. Os testes Canvas/DOM não substituem playtest nativo.

## Fontes do catálogo e runtime leve —05/12/2026

`node validation/catalogo-resolucao.cjs` percorre 75 itens: formatos de runtime/cartões, fontes/mestras e hashes, reprodução do WebP direto da fonte sem ampliar, cópias de detalhe iguais, recortes de 15 itens do atlas sem repintar e ausência de referência às mestras novas nos scripts runtime. Após a produção autorizada dos 49, espera 7 mestras anteriores, 19 recuperadas e 49 reconstruídas, sem fonte ausente. Reproduz em memória as 49 mestras a partir dos originais locais e confere origem, inspeção, estado aplicado e escala sem ampliação. Os 15 recortes continuam nativos, não mestras 1024.

`node validation/catalogo-49-integridade.cjs` compara a base de hashes capturada antes da produção: 161 arquivos preservados, incluindo 75 sprites e os 26 conjuntos anteriores; 147 derivados dos 49 itens atualizados; 75 definições/nomes/atributos/empunhaduras iguais. Confere sete lotes aplicados e grava pesos atuais. A base portátil contém hashes e bytes, sem duplicar arquivos antigos. `tools/prepare-catalog-details.cjs --rebuild-masters` cobre as 19 recuperadas e as 49 reconstruídas; as sete armas anteriores usam o preparador próprio. `--only=...` seleciona itens.

Catálogo completo passou após terminar as escritas, com 75 itens, 15 habilidades e 24 perfis. Composições locais de comparação e grade final também foram inspecionadas. Canvas/DOM simulado, sem playtest ou navegador nativo. [Resultados, bytes e limites atuais](../docs/arte-itens/reconstrucao-49-20261205/README.md); [resultado histórico das 19 fontes](../docs/arte-itens/resolucao-20261205/README.md).


## Sincronização das duas frentes —05/12/2026

validation/sincronizacao-20261205.cjs verifica100corpos/7200poses sem arma anteriores à integração e60000desenhos com25armas/100origens/8direções/3estados; consumidores seleção/mundo/HUD/inventário. historicalShortSword no harness lê a espada publicada em76fee44em memória somente para as fixtures antigas; novos testes e contatos de mãos usam artes atuais. Fixtures antigas intactas. O harness não decodifica fontes/mestras/provas offline dos personagens; continua carregando todos os atlas ativos. Para o recibo histórico dos49itens na versão integrada: node validation/catalogo-49-integridade.cjs --integration=docs/integracoes/sincronizacao-20261205/merges.json (158iguais e3arquivos integrados autorizados). Sem recibo compara a entrega original, anterior a instruções/sprites. Resultados/limites efetivos: docs/integracoes/sincronizacao-20261205/README.md e validacao-principal.json.


## Demônio A Devastador —dez classes,05/12/2026

node validation/demon-dez.cjs:dezclasses/26.240desenhos/25armas/oito direções e estados/53mãos/45poses/8laterais/consumidores/atributos/slots;fixture90anterior preserva6.480poses externas. Aceita nomes declasses para lote. Fixtures antigas intactas;testes Goblin/Dragão/Esqueleto excluem apenas demon substituído e coberto pelanova90. HUD atual64. Passaram15regressões atuais,incluindo raças anteriores,origens,Hud,recuperação/Isca. Teste legado demonio.cjs continuaexigindo7raças/7classes e falha perante10atuais desdeHEAD76fee44;não tratado como sucesso. Não confundir com demon-dez.cjs. Relatório/resultados/limites:docs/arte/DEMONIO_DEZ_20261205.md.


## Personagens a 50% — 07/12/2026

Uso atual: `node validation/character-resolution-production.cjs` e `node validation/character-resolution-package.cjs` (após `node tools/package-playable.cjs`). Relatório em docs/desempenho/resolucao-20261207/README.md. O teste guardiao-resolucao detecta promoção e encaminha para a cobertura geral; seu ramo antigo só testa a versão experimental F7, já retirada do entrypoint. Fontes e fixtures históricas preservadas.

## Execução vigente — ranking tabela/IndexedDB

Bateria: node validation/ranking.cjs, ranking-integracao.cjs, ranking-idiomas.cjs, idioma-externo-integracao.cjs, menu-idiomas.cjs, character-loading.cjs e ranking-tabela-visual.cjs. Adaptador: node validation/ranking-indexeddb.cjs <pasta-do-pacote-fake-indexeddb>, versão6.2.9 test-only, sem dependência produtiva. Neste PC o pacote está no Git privado/codex-evidence/ranking-indexeddb-5000-20261210/test-runtime/package; procedência/integridade no origin.json.

Teste nativo separado: abrir validation/ranking-browser.html no navegador interno e usar Testar5.000registros; banco exclusivo, sem dados do jogador. Última execução nativa anterior aos refinamentos finais está no recibo; indisponibilidade posterior registrada. Testes antigos ranking-placas.cjs e ranking-idiomas-visual.cjs descrevem o layout substituído, não são critérios vigentes. Evidências históricas mantidas.


## Tooltips imediatos no ranking — 11/12/2026

- `node validation/ranking-tooltips.cjs`: hover/foco imediato, sete idiomas, campos salvos, Acumulador, Cura/Fantasma, evolução, ficha, fechamento/posição e snapshots imutáveis.
- `node validation/tooltip-apresentacao-compartilhada.cjs`: entrada real com DOM/relógio isolados sem decodificar atlas; 15 habilidades base/evoluídas, valores conhecidos e tooltip do inventário.
- `node validation/ranking-tooltips-visual.cjs`: cobertura das fontes locais e composição Canvas aproximada, sem equivaler a CSS/hover nativos.

Evidências e limites em [tooltips do ranking](../docs/ranking/tooltips-20261211/README.md). Não escreve no perfil do jogador; utiliza fixtures/adaptadores de teste existentes.


## Ranking com rolagem — 11/12/2026

`node validation/ranking-rolagem.cjs` verifica lista real da view com5.000fixtures, extensão/linhas limitadas, extremos/teclado/idioma/seleção, ausência de ficha/paginação e geometria fixa das fileiras. `ranking-idiomas.cjs`, `ranking-tooltips.cjs`, `ranking-samples-entry.cjs` e `ranking-amostra-visual.cjs` foram atualizados para o fluxo sem ficha/páginas; o modelo mantém seus testes de consultas internas offset/limit. As novas evidências ficam em docs/ranking/rolagem-20261211; relatórios anteriores são históricos, não comprovam a nova interface. Canvas não substitui rolagem/CSS nativos.


## Botão Voltar do ranking e dimensões — 11/12/2026

`node validation/ranking-voltar.cjs`: verifica42medidas/7idiomas, proporção original da placa, seletores de hover/foco, ação de retorno, dados preservados,14hashes e diagnóstico matemático das dimensões. Produz prévia Canvas dos estados; não é conferência de CSS nativo. `ranking-amostra-visual.cjs` agora gera composições com o botão vigente em docs/ranking/voltar-20261211, preservando relatórios históricos anteriores. Sem alteração de tamanho das telas. Ver [entrega](../docs/ranking/voltar-20261211/README.md).


## Altura comum do ranking — 11/12/2026

ranking-voltar.cjs agora verifica altura explícita igual à do menu e preservação dos demais estilos/retorno. ranking-rolagem.cjs calcula a folga inferior com a altura vigente e borda descontada. Ambos gravam evidências em docs/ranking/altura-skill-20261211; evidências anteriores preservadas. Idiomas e tooltips executados como regressões relacionadas; sem suites de combate. [Contrato e limites](../docs/ranking/altura-skill-20261211/README.md).


## Instruções no padrão do menu — 11/12/2026

`node validation/instrucoes-padrao.cjs`: navegação real por17páginas, limites/foco/Escape/retorno, consultas sem mutação/RNG, proporções/altura dos controles e56hashes protegidos. Harness adaptado só em memória para dispensar atlas alheios à tarefa e aguardar entrada assíncrona. Gera evidências em docs/instrucoes/padrao-20261211. O teste histórico instrucoes-tela.cjs/composições anteriores conservam a geometria antiga; para esta entrega ele foi reaproveitado em memória com altura/placa atuais, sem regravar fontes/fixtures. [Contrato/limites](../docs/instrucoes/padrao-20261211/README.md). Não certificaCSS nativo.


## Instruções: sete idiomas e área útil — 11/12/2026

`node validation/instrucoes-idiomas.cjs`:119páginas localizadas, troca ao vivo com estado/foco preservados, valores das regras, ausência deRNG/mutação e navegação. Gera states.json para `node validation/instrucoes-layout-visual.cjs`, que mede119composições e guarda22WebP representativas. Script visual usa fontes reais e modeloCanvas aproximado, nãoCSS nativo; geometria/layout.json e imagens devem ser inspecionados, não convertidos automaticamente em aprovação visual. Sem atlas animados decodificados no teste funcional. menu-idiomas e ranking-idiomas são regressões do seletor compartilhado. [Contrato e pendências](../docs/instrucoes/idiomas-layout-20261211/README.md). Testes anteriores instrucoes-padrao/instrucoes-tela conservam suas bases e evidências históricas.


## Placa e paginação do Catálogo nas instruções — 11/12/2026

instrucoes-idiomas.cjs e instrucoes-layout-visual.cjs agora geram resultados em docs/instrucoes/placas-catalogo-20261211. Conferem119visitas, setas acessíveis e três spans de contador, classes compartilhadas e nova arte separada. Canvas usa cenário/placa novos, filter/badge e medidas originais do Catálogo. tools/prepare-instructions-title.cjs normaliza fontes imagegen e prova preservação pixel a pixel fora da região do título. Nenhuma expectativa/fixture histórica foi sobrescrita. [Contrato/limites](../docs/instrucoes/placas-catalogo-20261211/README.md); nova placa não está automaticamente aceita porque testes passaram.


## Cabeçalhos e moldura — 11/12/2026

`node validation/cabecalhos-ranking.cjs`: cabeçalho CSS compartilhado, 14 medidas de títulos/7 retornos, dados preservados e hashes de componentes protegidos. ranking-idiomas e ranking-tooltips passaram. ranking-rolagem foi reaproveitado em memória com viewport da lista de370px e evidência nesta tarefa; não sobrescreveu a anterior. instrucoes-idiomas e instrucoes-layout-visual agora escrevem em docs/interface/cabecalhos-ranking-20261211/instrucoes; 119 páginas/idioma e nova composição sem placa grande. ranking-amostra-visual escreve em ranking nessa pasta e usa moldura/cabeçalho atuais. Modelos Canvas não são CSS nativo; testes históricos de estilos anteriores não devem ter expectativas regravadas para esconder substituições intencionais. [Contrato](../docs/interface/cabecalhos-ranking-20261211/README.md).


## Tipografia A dos cabeçalhos — 11/12/2026

`node validation/tipografia-cabecalhos.cjs` testa21títulos/sete idiomas usando fontes reais e o renderizador de produção; troca de idioma/textContent, máscara sem corte, acessibilidade/fallback, ausência de loops/repaint redundante, hashes/caminhos e preservação de botões. Gera composições dos cabeçalhos em docs/interface/tipografia-cabecalhos-a-20261211; não equivale aCSS nativo. Depende do backup privado desta entrega para a conferência dos hashes. `node validation/tipografia-telas.cjs` reaproveita só a parte funcional do Catálogo existente, sem decodificar atlas ou sobrescrever pinturas históricas;75itens/15habilidades/24inimigos/filtros/páginas/teclado/retorno/estado. O antigo cabecalhos-ranking.cjs descreve geometria/fontes anteriores e é histórico nessa parte; não regravar expectativas para tratar o novo contrato como se fosse o antigo. [Contrato vigente](../docs/interface/tipografia-cabecalhos-a-20261211/README.md).


## Espaçamento Ranking/Catálogo — 11/12/2026

[Contrato/evidências](../docs/interface/ranking-catalogo-respiro-20261211/README.md): ranking-idiomas passou21vistas e ranking-rolagem foi executado em memória com alturas251/126 para lista normal e205/103 para caso com avisos; resultados nessa entrega,5.000registros. Composições/medidas emcinco larguras e14máscaras de títulos,60fontes protegidos, estilos efetivos doComo jogar preservados. Fonte/fontes/ficha idênticos; testes antigos de geometria anterior não descrevem esta revisão. tools/prepare-ranking-header-space.cjs compõe arteimagegen acima da divisória579 e prova pixels inferiores preservados. Conferência Canvas não equivale aCSS nativo.
