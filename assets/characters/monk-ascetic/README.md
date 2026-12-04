# Humano/Monge A — Asceta

> **Principal local — integração04/12/2026:** este pacote completo foi importado da Frente3 e ligado a mundo/seleção/inventário/HUD, preservando fontes/atlas/registro de mãos. Os relatos abaixo descrevem a produção na origem7×7; não significam que a Principal voltou às regras antigas nem que o módulo continue isolado nesta cópia. Integração não implica publicação ou validação visual nativa. Referência atual: [arte](../../../docs/referencia/13-arte-e-animacao.md).

Arte e prévia isolada concluídas em 03/12/2026, no escopo confirmado pelo usuário. Traje A: túnica ocre cruzada, faixa marrom e ataduras claras; Humano aprovado, cabelo/rosto preservados, mãos disponíveis para arma separada.

## Arquivos e animação

- `human-monk.webp`: 2880×1440, nove colunas por cinco vistas (leste/sul/norte/sudeste/nordeste), células320×288. Colunas: repouso, quatro passadas, preparação/contato/continuação do golpe e recuperação.
- `monk.webp`: 2560×288, oito fases de corrida lateral. Corpo e arma são espelhados juntos para oeste; vistas espelhadas completam oito direções.
- `registration.js`: posições medidas dos punhos, ângulos e sequência de poses. Escala21/236, base264, âncora160. Ciclo lateral36unidades (4,5por fase), demais corridas9por fase.
- `renderer.js`: módulo isolado createMonkAsceticArt, que reutiliza characterView e equippedWeapon do jogo para as25armas. Pode desenhar sem arma e atacar em movimento; nenhuma arma é pintada no corpo. Seleção de golpes acompanha a sequência já usada nos demais humanos.
- `sources`: desenhos completos e referências. Preparadores tools/prepare-monk-ascetic-{atlas,lateral}.cjs só recortam,escalam uniformemente e registram a figura inteira. Não há articulação independente de membros.

## Geração e refinamento

image_gen integrado, sem CLI/API externa. Treze gerações iniciais completas mais quatro correções da segunda metade lateral para tornar a profundidade/alternância das pernas mais legível. Originais preservados. Fontes finais copiam bytes das saídas geradas; primeiras versões laterais4–7 em sources/first-pass e evidências privadas. Prompts completos, referências, caminhos originais e correções em [prompts.json](prompts.json), [lateral-correction-prompts.json](lateral-correction-prompts.json) e generated-*.json. Para correções, referenceSnapshots aponta para os arquivos originais usados, inclusive os anteriores à substituição. Prompts firstPass preservam as tentativas iniciais. Ferramenta integrada foi usada para todas17gerações.

## Prévia e validação

[Prévia offline com25armas/sem arma/pausa](../../../previews/classes/monk-ascetic/index.html), [animação WebP](../../../previews/classes/monk-ascetic/animacoes.webp), [prancha](../../../previews/classes/monk-ascetic/oito-direcoes.png) e [retrato](../../../previews/classes/monk-ascetic/retrato.png). WebP tem36quadros,100ms,loop contínuo. A página demonstra repouso,corrida,golpe e golpe em movimento nas oito direções.

Teste final `node validation/humano-monge-a.cjs` aprovado após reproduzir os dois atlas byte a byte:1800desenhos armados,600golpes em movimento,400laterais,72sem arma,72+16amostras de empunhadura,25armas,seleção vazia/pausa/retomada,dependências offline e fontes/alpha.1353arquivos preexistentes preservados porSHA256,excluídos só STATUS_FRENTE.md/REVISAO_OPERACIONAL.md autorizados. Inspector tools/check-monk-grips.cjs produz marcadores sobre as mãos;cinco coordenadas direcionais fora do punho e duas laterais sobrepostas à perna foram refinadas por inspeção,sem modificar o jogo para satisfazer testes.

Inspecionadas pranchas direcionais/ciclo lateral/punhos ampliados,composição com espada e retrato. Teste usa Canvas real e DOM simulado;registro sobre pixel sólido não prova anatomia ou naturalidade. Não houve conferência nativa do navegador;essa avaliação de movimento permanece com o usuário. A forma da corrida foi refinada,sem afirmar perfeição visual por testes automatizados.

## Estado e integração

**Arte/módulo/prévia concluídos e validados localmente; não integrados ao jogo ativo.** Esta base ainda possui7×7origens e não tem Monge funcional. Nenhum game.js,gameplay-art.js,style.css ou regra existente foi alterado nesta tarefa. Integração futura na Principal deve carregar registration.js/renderer.js,ligar somente human/monk e tratar seleção/retrato conforme suas regras10×10mais recentes;não substituir arquivos completos pela base antiga. Não dar nova passiva ou alterar atributos para encaixar arte. Outras raças não recebem este traje automaticamente.

Backup seletivo anterior dos dois registros e manifesto1355arquivos em codex-backups/humano-monge-a-20261203 no Git privado. Evidências em codex-evidence/humano-monge-a-20261203: reprodução,primeiras mãos/fontes,prompts,testes e verificação final. Reversão seletiva dos novos arquivos e trechos próprios dos registros após conferir dependências posteriores;preservar outros trabalhos. Sem commit,push,integração,escrita em outras worktrees,subagentes ou controle PC. Estudioso continua com quatro fontes laterais pendentes,fora desta entrega.
