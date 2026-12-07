# Esqueleto B Esguio — dez classes com personalidade

P-ESQUELETO-DEZ-20261205, Principal. Usuário autorizou diretamente dez classes completas sem novas aprovações de prévias, a partir de B Esguio. Anatômico: ossos animados pela vontade, sem carne/músculos; roupa sobre estrutura óssea fina, sem volume humano inventado.

Detalhes: Aventureiro crânio esguio curioso; Guardião proteção craniana; Elementalista runa na testa; Alquimista óculos de lentes diferentes; Berserker grampos na mandíbula; Curandeiro broche de mãos; Ferreiro óculos levantados; Estudioso monóculo; Monge contas no antebraço; Acumulador amuletos no pescoço. Identidade racial e paleta mantidas, sem cabelo natural em crânio nu. São detalhes visuais, nunca novos equipamentos ou regras.

Produção: mestra porclasse para ancorar cabeça/detalhes; cinco vistas3×3 e dois meios laterais2×2, corpos inteiros porquadro. Mesmo pipeline de atlas/renderer separado das25armas. Conferência manual de punhos/direção/personalidade e testes porlote, revisão das dez ao final.

## Estado vigente

Dez classes concluídas, integradas e revistas localmente. Teste conjunto de 26.240 desenhos e 14 suítes de regressão aprovados, integridade e pranchas conferidas. Sem publicação/importação da Frente2 ou playtest nativo. Fonte de continuidade em STATUS_FRENTE/REVISAO_OPERACIONAL e .git/codex-evidence/skeleton-dez-20261205/final.json.

## Registros durante a produção

Os parágrafos seguintes descrevem etapas e problemas intermediários; o fechamento ao final registra o resultado vigente.

Preparadores próprios skeleton-atlas/lateral derivados dos empacotadores existentes: juntas ósseas podem ter espaço transparente, então conservar componentes desconectados significativos (ossos/acessórios) em vez de somente o maior componente. Descartar só ilhas mínimas de alpha; não desenhar/recolorir/animar partes. Empacotadores Goblin/Dragão preservados. Inspeção de cada prancha continua necessária.

Continuidade: dez identidades de classe inspecionadas e congeladas em identity.png/identity.json. Quatro mestras iniciais demoraram e foram repetidas; as quatro saídas/recibos foram salvos, mas o callback reportou Error por metadado de execução sem exit_code. Arquivos conferidos diretamente; não confundir esse erro de callback com falha na geração. Retries selecionadas para Ferreiro/Estudioso/Monge/Acumulador; respostas iniciais tardias podem permanecer como proveniência, sem substituir identity.png. Demais seis usam mestras originais.70fontes de animação em produção; nenhuma integrada ainda.

Primeira prancha Berserker revelou fragmentos do topo da cabeça do quadro da linha seguinte, pois a grade fonte aproxima cabeças das divisórias. Empacotadores ajustados para conservar componentes ósseos significativos dentro da faixa vertical da figura principal; fora dela somente partes substanciais, descartando tampas mínimas de quadro vizinho. Corpos completos não foram redesenhados/articulados. Reempacotar e conferir ausência desses fragmentos.

Berserker ligado e teste essencial aprovado:2.624desenhos/25armas/oito direções/90origens externas. Testes históricos Goblin e Dragão passam a excluir só a raça Skeleton intencionalmente substituída nesta tarefa e coberta por nova fixture própria, sem alterar hashes antigos. Dragão preserva80origens, teste próprio Esqueleto preserva90incluindo os dez Dragões atuais; os dois se complementam. Suites antigas ainda não executadas novamente nesta produção.

A revisão armada revelou fontes com linhas de altura levemente desigual: corte matemático em terços retirava topo de alguns crânios. Novo skeleton-grid.cjs localiza o espaço vazio entre linhas perto da divisão nominal, conservando os corpos inteiros; aplicado aos3×3e2×2. Sem redesenho ou animação por partes. Repreparar Berserker e conferir novamente mãos/cabeças/teste antes de contar como revisão final.

Seis classes ligadas: Aventureiro, Guardião, Alquimista, Berserker, Curandeiro e Estudioso. Cada registro de53punhos conferido antes de integrar. Teste Estudioso foi disparado após integração bloqueada por dois pontos transparentes e portanto falhou usando corpo antigo; pontos ajustados e integração feita, repetir no teste conjunto. Não é falha de arte em runtime aplicada. Curandeiro usa SE/NE de repetição fixadas em source-selection.json, que controla o preparo mesmo se os pedidos originais chegarem depois. Elementalista/Ferreiro/Monge/Acumulador ainda em produção.

## Fechamento — 05/12/2026

Dez classes completas, integradas e revistas na Principal. Teste conjunto node validation/skeleton-dez.cjs aprovado: 26.240 desenhos, 25 armas, oito direções e 90 origens externas/6.480 poses preservadas. IDs/atributos/habilidades mantidos, cinco slots por classe e seis no Estudioso. Seleção/mundo/inventário/HUD/Isca conferidos pelo renderer real em Canvas/DOM.

Passaram as 14 regressões: origens-dez, hud-retrato-camadas (61 aparências), render-recuperacao, isca-controlavel, draconic-dez (dez classes/26.240 desenhos/80 origens externas) e nove testes Goblin de Guardião a Acumulador. Suítes históricas excluem apenas as dez aparências Skeleton intencionalmente substituídas e cobertas pela fixture nova de 90 origens; fixtures/hashes de referência intactos. Contagens Goblin: Guardião71, Elementalista72, Alquimista73, Berserker74, Curandeiro75, Ferreiro76, Estudioso77, Monge78, Acumulador79. Teste novo Esqueleto preserva todos os dez Dragões e Goblins atuais. Falhas históricas Human/Adventurer na integração e Ice100 não foram repetidas ou declaradas corrigidas.

Integridade aprovada: 70 fontes ativas com cópias SHA256 exatas, referência B e identidade fixada por classe, 20 atlas sem pixels cortados na borda das células, 45 recortes de origem por classe sem corte de corpo no topo/rodapé, 50 scripts com sintaxe válida, 87 scripts HTML existentes, diff-check e sete arquivos protegidos inalterados (game.js, abilities.js, character-rules.js, items.js, inventory.js, catalog.js, catalog.css). Atlas de runtime somam 19.734.106 bytes (≈18,8 MiB); mestras só offline.

Inspecionadas dez pranchas armadas, 80 fases laterais, preparação/continuação/recuperação de golpes em três câmeras, retratos e visão conjunta, incluindo anatomia de ossos e acessórios. Dez WebP animados com 16 quadros conferidos. Prévia conjunta em previews/races/skeleton-dez-20261205, fontes/conjunto completo de prompts e papéis das referências em cada assets/characters/skeleton-CLASSE/prompts.json, geração integrada imagegen sem CLI/API. README por classe documenta reprodução e seleção de fontes.

Tentativa no navegador interno: Local browser access is unavailable for this chat. Sem playback/playtest nativo ou comprovação de naturalidade perfeita em partida longa. Fontes repetidas após atrasos ficam registradas, accepted=false quando não usadas; source-selection.json mantém explicitamente as seis repetições usadas sem substituição por respostas tardias. Quatro identidades usam master-retry.png congelada em identity.png. Callbacks com Error de metadado não descartaram arquivos/recibos já salvos, conferidos depois por hash. Um teste Estudioso disparado antes de integrar falhou no corpo antigo; após corrigir os punhos e integrar, específico e conjunto passaram.

Código e documentação da Frente2 permaneceram intactos, sem importar a tela Como jogar nem catálogo/armas da origem. Sem commit/push/publicação ou backup integral/stash. Base comum76fee44não avançada por esta tarefa. Reversão seletiva dos novos módulos/registros após conferir dependências e preservar trabalho alheio. Reserva encerrada; próxima raça/tarefa depende de atribuição.
