# Humano/Estudioso C — Bibliotecário: concluído localmente

> **Principal local — integração04/12/2026:** este pacote completo foi importado da Frente3 e ligado a mundo/seleção/inventário/HUD, preservando fontes/atlas/registro de mãos. Os relatos abaixo descrevem a produção na origem7×7; não significam que a Principal voltou às regras antigas nem que o módulo continue isolado nesta cópia. Integração não implica publicação ou validação visual nativa. Referência atual: [arte](../../../docs/referencia/13-arte-e-animacao.md).

## Conclusão de 04/12/2026 — F3-ART-ESTUDIOSO-FINAL-20261204

Usuário pediu terminar os quatro quadros faltantes. Fontes laterais 1, 4, 5 e 6 concluídas pelo acesso normal da ferramenta image_gen integrada, sem refazer as nove fontes anteriores. As tentativas anteriores permanecem registradas abaixo e em `generation-interruption.json`; recuperação não apaga o histórico de falhas. Os originais das 13 fontes foram preservados, e as cópias locais são idênticas por SHA256, com transparência real.

Atlas direcional anterior `human-scholar.webp` preservado, com 45 poses em 2880×1440. Atlas lateral `scholar.webp` concluído: 2560×288, oito desenhos inteiros, células 320×288. Espelhamento de corpo e arma cobre os dois lados. O preparador lateral só recorta, escala uniformemente e registra cada desenho, sem articular membros. Ciclo de 36 unidades, 4,5 por fase lateral; demais vistas conservam a cadência anterior. Oito pontos de mão medidos na prancha `hand-check-lateral.png`; arma separada usa o mesmo renderer das 25 armas existentes.

Módulo `renderer.js`/`registration.js` permanece **isolado**. Ainda não existe Estudioso funcional nesta base antiga 7×7; a Principal já possui regras posteriores e deve integrar esta arte separadamente, preservando sua resolução de aparência e suas mecânicas. Não foram alterados jogo ativo, regras, atributos, habilidades, alcance ou outras classes/raças.

Prévia completa: `previews/classes/scholar-librarian/index.html`, com 25 armas, mãos vazias e pausa; `animacoes.webp` (36 quadros de 100 ms, loop contínuo), prancha `oito-direcoes.png`, `retrato.png` e `validation.json`. O aviso de preparação foi retirado somente após o teste completo passar. Artefatos parciais de 03/12 são históricos.

Validação: `node validation/humano-estudioso-c.cjs`, cobrindo 1.800 desenhos armados, 600 golpes em movimento, 400 desenhos laterais, 72 poses sem arma e 88 registros de mão. Verifica ainda oito quadros laterais distintos, 13 fontes/cópias/alpha, restauração das transformações, espelhamento e controles offline (Canvas real/DOM simulado). Alpha sólido confirma registro sobre pixels, não anatomia; naturalidade depende da avaliação do usuário. Não houve reprodução em navegador nativo, indisponível nesta conversa; não foi usado navegador externo ou controle do PC.

Backup seletivo e manifesto dos 1.546 arquivos anteriores: `git rev-parse --git-path codex-backups/estudioso-final-20261204`. Evidências de fechamento: `git rev-parse --git-path codex-evidence/estudioso-final-20261204`. O teste de preservação consulta esse manifesto privado, que deve acompanhar uma auditoria da retomada; não é dependência do jogo ou da prévia. Reversão seletiva dos quatro novos quadros, atlas lateral, registros de mão e trechos próprios de teste/documentação após conferir dependências posteriores. Preservar as nove fontes e o atlas direcional anteriores. Sem integração, commit ou push.

## Histórico de 03/12/2026 — etapa interrompida

Autorizado em 03/12/2026: repouso/corrida/golpes em oito direções, lateral de oito quadros, 25 armas separadas e prévia animada. Traje C aprovado: túnica ameixa, colete bege e bolsa com dois livros.

## Estado real

- Cinco pranchas de nove poses concluídas: leste, sul, norte, sudeste, nordeste. Espelhamento conjunto de corpo/arma cobre oito direções.
- Atlas direcional `human-scholar.webp`, 2880×1440, células320×288. Colunas: repouso, quatro passadas, preparação/contato/continuação de golpe e recuperação.
- Fontes laterais geradas: índices0,2,3,7. **Faltam1,4,5,6**; ainda não existe `scholar.webp` de oito quadros.
- Nove gerações integradas salvas em sources, com originais preservados. Prompts completos/referências/resultados em [prompts.json](prompts.json) e generated-*.json.
- Ferramenta image_gen integrada interrompeu quatro chamadas: revogação de permissão de rede e401de autenticação. Detalhes em generation-interruption.json. Nenhuma troca de provedor,CLI/API externa ou contorno da revogação.

## Código e limites

renderer.js e registration.js são módulo **isolado**, não carregado pelo jogo. Reutilizam characterView/equippedWeapon do renderer atual. Nenhuma classe funcional,atributo,habilidade,alcance ou código ativo modificado. Preparadores tools/prepare-scholar-librarian-{atlas,lateral}.cjs recortam/escalam/registram figura inteira,sem articular membros. Lateral prevista em4,5unidades por quadro/ciclo36,outras vistas9,escala21/236/base264. Empunhaduras laterais ainda provisórias,medir depois das quatro fontes faltantes. Módulo retorna false para corrida lateral sem atlas; não disfarça a falta usando o ciclo antigo de quatro poses.

## Validação parcial

`node validation/estudioso-direcional-parcial.cjs`: 1.600desenhos armados das25armas,600golpes em movimento,64empunhaduras direcionais e64poses sem arma.1279arquivos preexistentes preservados porSHA256 (exceto dois registros de continuidade previstos). Nove fontes com alpha real/cópias byte a byte. Dois pontos iniciais fora do punho corrigidos por inspeção das pranchas;45registros direcionais finais tocando pixels sólidos. Isto não comprova naturalidade ou anatomia. Pranchas/empunhaduras/retrato e composição com armas inspecionados. Sete sintaxes e git diff --check aprovados.

Prévia **parcial estática**: previews/classes/scholar-librarian/previa-direcional-parcial.png. Página index.html do mesmo diretório marcada EM PREPARAÇÃO: sem corrida leste/oeste até completar a lateral. Nenhuma animação final gerada. Teste final validation/humano-estudioso-c.cjs preparado,com bloqueio explícito se fontes/atlas incompletos; não executado como aprovação final. Sem navegador nativo ou teste de gameplay nesta etapa isolada.

## Retomada segura

Quando acesso normal da ferramenta voltar: conferir geração-interruption.json e prompts.json,reutilizar as nove fontes prontas,gerar somente lateral1,4,5,6,copiar para sources/scholar-*.png. Executar preparador lateral,inspecionar alternância das duas pernas,medir oito empunhaduras,rodar teste completo/corrigir se necessário,reproduzir atlas e fechar validação. Somente então retirar aviso EM PREPARAÇÃO e entregar animacoes.webp/prévia offline completa. Integração funcional na Principal é tarefa posterior própria.

Backup dos dois registros e manifesto1281arquivos no Git privado em codex-backups/humano-estudioso-c-20261203; evidências em codex-evidence/humano-estudioso-c-20261203. Reversão seletiva dos novos arquivos/trechos próprios após conferir dependências posteriores;preservar o jogo e demais alterações locais. Sem integração,commit/push,escrita em outras worktrees,subagentes ou controle do PC.
