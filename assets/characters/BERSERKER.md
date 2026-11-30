# Berserker — sete raças

Arte criada pelo `image_gen.imagegen` integrado em 30/11/2026. Os sete prompts completos, referências e nomes das saídas originais estão em [berserker-prompts.json](berserker-prompts.json). As fontes RGBA ficam em `sources/*-berserker.png`; os sete arquivos usados no jogo são `human-berserker.webp`, `goblin-berserker.webp`, `skeleton-berserker.webp`, `draconic-berserker.webp`, `demon-berserker.webp`, `vampire-berserker.webp` e `ghost-berserker.webp`. Nenhuma arte anterior foi substituída.

Identidade da classe: couro marrom com braços livres, pele de animal escura sobre um ombro, faixa e saiote vermelho escuro, botas e braçadeiras. Cabeça, cor de pele, mãos e traços raciais são próprios de cada raça. A arma continua sendo composta separadamente pelo renderer, incluindo oclusão dos dedos e espelhamento; as outras cinco categorias de equipamento continuam usando apenas ícone/status.

Cada atlas lossless possui 1440×720, nove colunas por cinco vistas, com células 160×144. Vistas: lateral direita, frente, costas, diagonal frontal direita e diagonal traseira direita. O espelhamento fornece as outras direções. Colunas: repouso, quatro fases de corrida, preparação/contato/continuação de golpe e recuperação. Não há articulação de membros separados. `berserkerGrips` registra a mão desta classe, sem reutilizar a posição das roupas antigas. O tamanho do personagem e a resolução do jogo são preservados.

Para reproduzir os sete atlases a partir das fontes:

```powershell
node tools/prepare-berserker-atlases.cjs
```

O preparador compartilhado mantém o algoritmo anterior de separação por célula, componente conectado principal, escala única e linha de chão derivada do repouso de cada vista. O novo wrapper pede somente a classe Berserker para cada raça. Os wrappers das três raças anteriores continuam pedindo as quatro classes originais.

O Berserker não concede habilidade fixa ou outros modificadores iniciais de atributos nesta etapa. As habilidades raciais continuam: Sopro de Fogo do Dracônico, Pele de Ferro do Demônio e Isca Ilusória do Fantasma. Vampiro mantém +50% regeneração de Vida. As demais habilidades continuam dependendo dos equipamentos.

Passiva: `2 − limitar(Vida atual / Vida máxima, 0, 1)` multiplica cada componente de dano bruto antes da defesa e do mínimo ofensivo. Vida cheia: ×1; metade: ×1,5; 10%: ×1,9. A consulta é feita a cada impacto, incluindo o segundo Golpe Duplo, veneno, projéteis/orbes e quebra do gelo. Cura, mudança da Vida máxima e regeneração alteram automaticamente a proporção. Títulos conservam seu bônus posterior à defesa. Não altera atributos, suporte, custo, recarga, alcance, animação ou dano recebido. Valores visíveis são inteiros para baixo, mantendo frações internas.

Validação específica: `validation/berserker.cjs` cobre sete origens, 448 poses, 105 trocas reais de armas, 280 verificações de empunhadura, retratos, habilidades raciais, mochila vazia e reinício. `validation/berserker-passiva.cjs` cobre 315 proporções/raças/máximos e 24 casos de combate, incluindo componentes, defesas, mínimo, títulos, efeitos atrasados/contínuos, equipamento e tooltip. Resultados e pranchas em `codex-evidence/berserker-sete-racas-20261130` no Git privado da Principal. Esses testes usam Canvas real e eventos/DOM simulados; não substituem conferência nativa do navegador, que permanece bloqueada para o arquivo local pela política de URL já registrada.

Backup seletivo e hashes anteriores em `codex-backups/berserker-sete-racas-20261130` no mesmo Git privado. Reverter apenas as mudanças desta etapa e os arquivos novos identificados pelo manifesto final, preservando Demônio, Vampiro e Fantasma anteriores ainda não commitados. Não restaurar o checkout inteiro a partir do HEAD. Sem commit, push ou alteração de outras worktrees nesta etapa.
