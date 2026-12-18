# Orientação das diagonais inferiores · prévia · 15/12/2026

Frente 2, sobre061b568 e trabalho local preservado. Usuário solicitou corrigir a orientação, mostrar prévia antes da aplicação e conferir se realmente parece diagonal. **Não aplicado ao jogo.** Quatro golpes retos aprovados preservados. Diagonal inferior01 continua reprovada quanto à orientação; não importar como aprovada.

## Falha anterior e regra existente

A skill já exigia definir a frente por peito, ombros, quadril e pés, observar a silhueta sem arma e inspecionar anatomia manualmente. O assistente não executou essa leitura de maneira suficiente e confundiu o rótulo SO do código com a orientação percebida. Os testes de arco, pegada e preservação de pixels não reconhecem a direção do corpo. A referência de repouso da linha3 era quase igual à lateral e perpetuou essa vista na geração.

Foi acrescentado à referência `references/movimento.md` um controle explícito: comparar lateral/frente aprovadas e candidata sem rótulos ou arma, conferir as fases inteiras e os espelhos, reprovar ambiguidade antes de qualquer aplicação. Não se atribuiu ao teste numérico uma capacidade de reconhecer anatomia que ele não tem.

## Prévia e conferência feita

[Orientação comparada](previa-orientacao.png): lateral esquerda aprovada, recuperação SO reprovada, candidata SO e frente aprovada, nessa ordem. A [prancha sem rótulos](conferencia-sem-rotulos.png) foi inspecionada antes da entrega. [Sequência dos dois lados sem arma](sequencia-sem-arma.png): repouso, preparo, contato, saída e recuperação; SE acima, SO abaixo.

Parecer visual do assistente: a candidata tem leitura diagonal frontal mais clara. As duas faces do tórax permanecem expostas, o cinto/quadril está oblíquo e concorda com o rosto; uma bota aparece mais próxima/abaixo e a outra mais distante/acima. As pontas encurtadas apontam para o observador e para o lado da direção. As quatro fases foram vistas sem equipamento, mantendo a projeção frontal inclusive na recuperação e no espelho. Na saída o braço cruza o peito, mas o tronco não vira perfil. Este parecer é qualitativo e visual do assistente, não um certificado automático nem aceite do usuário.

O objetivo desta prévia é a orientação do corpo. Não há arma, registro definitivo de mãos, animação integrada ou teste de acerto. A escala e o apoio foram normalizados apenas para composição isolada; não substituem o alinhamento e a validação que serão necessários se o usuário aprovar. A corrida ativa permanece fora da aplicação e sua transição precisará ser comparada com a nova vista antes de integrar um ataque definitivo.

## Fontes e limites

Imagegen integrado, sem CLI, gerou `repouso-candidato-01.png` a partir de frente/lateral aprovadas e `golpe-candidato-01.png` a partir da nova orientação. Os JSON adjacentes guardam os prompts exatos, referências, dimensões e hashes. Fontes são prévias isoladas; não estão em manifests nem são carregadas por `index.html`. Recorte de cada figura inteira, escala uniforme e espelhamento foram usados apenas para produzir as pranchas, sem deformar articulações.

`production-before.json` e `validation.json` conferem os hashes dos seis arquivos de atlas/registro/manifestações ativos antes/depois; todos preservados. Nenhum arquivo das outras frentes editado, nenhum commit, integração ou publicação. Não se executou regressão de gameplay para uma prévia que não altera o jogo. Não houve navegador ou controle do PC; inspeção de PNGs locais efetivamente feita. Backup dos registros e roteiro anteriores em `codex-backups/orientacao-diagonal-inferior-previa-20261215` no Git privado desta frente.

Próximo passo: usuário avaliar esta orientação e sequência. Aplicação exige aceite da prévia; preservar todos os golpes retos e não avançar às superiores nesta etapa. Principal avisada da reserva e do resultado.
