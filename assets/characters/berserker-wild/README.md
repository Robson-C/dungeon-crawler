# Humano/Berserker A — Selvagem

Escopo confirmado em03/12/2026: traje A de `previews/classes/berserker-20261202/proposta-a.png`, somente human/berserker. Couro gasto, braços expostos, peles curtas no ombro e faixas. Nome, mecânicas e demais origens preservados.

`human-berserker.webp`:2880×1440, nove colunas×cinco vistas (leste/sul/norte/sudeste/nordeste); células320×288. Poses: repouso, quatro passadas, preparação/contato/continuação do golpe e recuperação. Espelhamento de figura/arma completa oito direções. `berserker.webp`:2560×288, oito desenhos laterais independentes, ciclo36unidades com4,5por quadro; outras vistas9por quadro. Escala mundial21/236/base264, armas separadas com tamanho/regras anteriores.

`sources/` contém13imagens geradas e referências; `prompts.json` preserva os prompts completos, entradas/fontes/estados. `generated-results.json` registra a primeira tentativa (nove fontes, quatro falhas de autenticação/permissão); `final-generated-results.json` registra a conclusão após retomada de image_gen integrado, sem CLI/API externa. Fontes copiadas byte a byte, originais mantidos.

Preparadores `tools/prepare-berserker-wild-atlas.cjs` e `tools/prepare-berserker-wild-lateral.cjs` apenas recortam/escalam uniformemente/registram figuras inteiras. Não há articulações independentes. Executar na raiz para reproduzir. Pranchas registration-* e berserker-registration mostram os desenhos; registration.json documenta mãos/ângulos/escala. preservation.json contém3.456poses das48outras combinações e13hashes protegidos pré-tarefa.

Validação: `node validation/humano-berserker-a.cjs`. Prévia offline `previews/classes/berserker-wild/index.html` oferece25armas, mãos vazias, pausa, oito direções de repouso/corrida/golpe parado/em movimento; animação WebP, prancha e retrato no mesmo diretório. Resultados/estado real em STATUS_FRENTE.md e REVISAO_OPERACIONAL.md. Canvas real/DOM simulado, sem comprovar playback nativo; navegador interno estava indisponível e não houve alternativa externa/controle do PC.

Backup seletivo em `git rev-parse --git-path codex-backups/humano-berserker-a-20261203`. Reversão somente dos trechos próprios e novos arquivos, conferindo dependências posteriores. Preservar os atlas antigos e artes anteriores. Nenhuma integração/commit/push nesta etapa. Na futura integração solicitada, a Principal já tem regras dez por dez e characterAppearance: importar as adaptações de arte sem substituir seus arquivos completos pela base antiga desta worktree.
