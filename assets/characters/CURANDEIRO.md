# Curandeiro — sete raças e Cura

Criado pelo `image_gen.imagegen` integrado em 30/11/2026. Os oito prompts completos, referências e nomes das saídas originais estão em [healer-prompts.json](healer-prompts.json). As sete fontes RGBA ficam em `sources/*-healer.png`; os arquivos usados no jogo são `human-healer.webp`, `goblin-healer.webp`, `skeleton-healer.webp`, `draconic-healer.webp`, `demon-healer.webp`, `vampire-healer.webp` e `ghost-healer.webp`. Nenhuma arte anterior foi substituída.

Identidade visual: túnica clara com detalhes verdes, manto curto com capuz abaixado, bolsa de ervas/tecido, cinto, botas e mãos livres. Cabeça, pele e mãos conservam os traços de cada raça. As armas continuam sendo compostas separadamente; os outros equipamentos mantêm ícone e status. A resolução do jogo e a escala dos personagens foram preservadas.

Cada atlas lossless tem 1440×720, nove colunas por cinco vistas, células de 160×144. Vistas: lateral direita, frente, costas, diagonal frontal direita e diagonal traseira direita; o espelhamento fornece as outras direções. Colunas: repouso, quatro fases de corrida, preparação/contato/continuação de golpe e recuperação. A tabela `healerGrips` registra a mão desta classe. Não há nova articulação de membros separados.

Reprodução a partir das fontes:

```powershell
node tools/prepare-healer-atlases.cjs
```

O wrapper usa o preparador compartilhado anterior, sem modificar seu algoritmo ou as outras classes. Ele separa células, conserva o componente principal, usa a mesma escala e deriva uma linha de chão por vista. As fontes geradas podem conter ruído de alpha muito baixo fora da figura; a separação existente remove essas ilhas e o jogo usa somente o atlas preparado.

A arte integral da habilidade está em `assets/catalog/skill-heal.png`, e o ícone do HUD em `assets/abilities/heal.webp`. O ícone é a mesma arte redimensionada para 128×128 e codificada em WebP lossless. A reprodução usa Sharp já disponível no Node do host: `sharp('assets/catalog/skill-heal.png').resize(128,128).webp({lossless:true})`. Não foram instaladas dependências.

O Curandeiro começa com Cura fixa. A habilidade racial ocupa o primeiro slot, e Cura o seguinte quando houver ambas. Modificadores de atributos da classe são neutros provisórios. A identidade é receber o dobro de toda cura de habilidade, separadamente da regeneração natural. Vampiro mantém seu +50% de regeneração; esse bônus racial não multiplica cura direta.

Cura é imediata no próprio herói, sem mira: 100% do Intelecto, 20 Energia, recarga de 6s compartilhada pelas cópias da habilidade. O Curandeiro recebe 200% do Intelecto. O resultado respeita a Vida máxima, conserva frações internas e mostra somente inteiro arredondado para baixo no tooltip. Vida cheia não gasta Energia ou recarga; cura não revive. Bônus de dano, Armadura e resistências não entram na recuperação. O efeito de 600ms acompanha o corpo, com brilho suave e partículas, sem círculo envolvente.

Cura também participa do pool existente de habilidades dos equipamentos. A chance de um item receber uma habilidade continua em 20%; o sorteio entre as onze habilidades é uniforme e independente dos demais atributos do item. O catálogo informa Cura, alvo Próprio, custo/recarga/potência base e bônus da classe, sem executar efeitos ou alterar a partida.

Validação específica: `curandeiro.cjs` percorre sete raças, 448 poses em oito direções, 105 trocas reais de armas, 280 verificações de mão, retratos, origem e reinício. `curandeiro-cura.cjs` cobre 126 cenários nas 42 combinações, 21 comparações de regeneração, 31 guardas/casos de suporte e seis fases visuais. Evidências e pranchas ficam em `codex-evidence/curandeiro-sete-racas-20261130` no Git privado da Principal. Canvas real e DOM/eventos simulados não substituem a conferência nativa do navegador, ainda pendente pelo bloqueio de URL para arquivo local já registrado.

Backup seletivo e hashes anteriores: `codex-backups/curandeiro-sete-racas-20261130` no mesmo Git privado. Reverter apenas os arquivos/trechos desta etapa e retirar os arquivos novos listados no manifesto final, preservando as três raças e o Berserker anteriores ainda não commitados. Não restaurar a worktree inteira a partir do HEAD. Sem commit, push ou alteração de outras frentes nesta etapa.


Fechamento: 32 suítes locais aprovadas. A suíte geral de habilidades precisou separar as simulações lógicas da pintura repetitiva de cenário para conter retenção de memória nativa do Node/Canvas. Mantiveram-se todas as asserções anteriores e a fase visual com cenário real passou para onze habilidades, incluindo Cura. Não houve ajuste do código produtivo para contornar o teste. Os sete atlases foram reconstruídos com hashes iguais; os 465 assets anteriores foram preservados. A revisão operacional registra resultados, tentativas, limites e limitação de navegador.
