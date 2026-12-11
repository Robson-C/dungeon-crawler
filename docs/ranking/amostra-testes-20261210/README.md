> **Atualização de11/12/2026:** este relatório registra a versão anterior nos trechos de paginação, ficha completa e scroll interno do loadout. A [entrega vigente](../rolagem-20261211/README.md) remove esses fluxos, mantém tooltips imediatos no resumo e fixa as duas fileiras. Resultados antigos permanecem históricos; não certificam a nova rolagem.

# Ranking — escala da amostra e15registros de teste

**Aplicado somente na Principal local em10/12/2026.** Usuário autorizou15registros fictícios por padrão, misturados ao histórico real, além de retratos/proporções/textos/ícones e plural corrigido. Sem publicação ou sincronização. [Regras atuais](../README.md). Backup seletivo no Git privado: codex-backups/ranking-amostra-testes-20261210/base.json.

## Interface e fidelidade

O painel conserva caverna/moldura, cabeçalhos clicáveis e5linhas por página; não restaura as abas descartadas. Texto da tabela passa25→30unidades na referência1672px; linhas60 e retratos96×58. Resumo30, títulos de atributos28, identidade30. Retrato inferior mostra rosto/busto e ocupa cerca de200×270, não mais o corpo inteiro pequeno.

ranking-portraits.js reutiliza o enquadramento do HUD: recortes de additionalCharacterProfiles/hudPortraitCrops e quadro estático tridimensional1,3 quando disponível. São as mesmas artes do jogo, não as ilustrações conceituais do dragão/elmos/armas da amostra. Linhas usam rosto/ombros; painel inferior usa busto. Fantasma conserva transparência0,7. Não cria sprites nem solicita atlas de animação.

Rodapé com identidade/atributos/loadout em proporção1,52/1,08/2;11valores preservados, leve ajuste tipográfico para RU/ES. Equipamentos70px e habilidades60px na referência, com6ou7equipamentos e5ou6habilidades. Título único “Equipamentos e habilidades”, como a referência; Ver ficha completa fica junto ao título para liberar largura à fileira de habilidades. Nomes usam quebra natural, sem reticências ou limite de duas linhas; builds traduzidas longas podem rolar internamente. Em tela de jogo menor que700px, versão compacta mantém ícones e nomes acessíveis/ficha, omitindo legendas visuais e retrato grande como adaptação já existente.

Textos continuam HTML em7idiomas, números inteiros e tradução sem reescrita de dados. Resumo tem singular apropriado, incluindo “1 partida salva”.

## Dados de desenvolvimento no próprio jogo

ranking-samples.js, rankingDevelopmentSamples.enabled=true. Lote **ranking-dev-20261210-v1**,15IDs estáveis com esse prefixo e rules=development-sample-20261210; not-a-playtest. Composições de raça/classe, dias, andares1–31 e pontuações70–7160 variados; equipamentos/habilidades do catálogo real, extras/dano gerados com RNG próprio determinístico. Não altera a seed/RNG da partida nem entrega recompensas de títulos. Estatísticas são demonstrativas, não builds validadas para balanceamento.

Como o usuário autorizou misturar, amostras entram nas mesmas ordenações, totais, máximos e campeões que partidas reais, e ficam no IndexedDB do perfil/origem. Uma partida real existente soma às15, sem substituição. seedOnce insere lote/marcador na mesma transação e evita duplicação entre recargas/abas. Se inserção por quota falha depois de ler histórico real, as runs reais permanecem consultáveis com aviso de gravação.

Banco chaos-crawl.runs passou versão1→2 acrescentando store **metadata**, preservando runs/índices/serial de registro. Modelo createPersonalRanking recebe initialSamples no game.js; testes comuns desabilitam o lote explicitamente, teste de entrada padrão usa o código completo com IndexedDB simulado.

## Retirar antes da versão definitiva

1. Desativar rankingDevelopmentSamples.enabled no código. Isso impede criar o lote em perfis novos, mas não apaga o que já foi salvo.
2. Executar na inicialização de uma versão de limpeza **await personalRanking.removeSamples(rankingDevelopmentBatch)** por origem/perfil. API já implementada; a chamada automática para uma versão final ainda não foi ativada.
3. A transação remove somente IDs com prefixo do lote e conserva marcador/tombstone para não reinserir. Partidas reais não são apagadas; nenhuma limpeza de perfil do jogador foi executada nesta entrega.
4. Conferir retornos/recordes, retirar imports/código de demonstração somente depois de conservar a migração de limpeza necessária. Não confundir desabilitar flag ou publicar código novo com limpeza dos bancos existentes em outros PCs.

A limpeza foi executada apenas em banco descartável dos testes, com uma run real simulada, para comprovar preservação. O usuário pediu os15presentes agora; eles permanecem habilitados nesta versão local.

## Testes executados e limites

- ranking-samples.cjs: lote15,15IDs, upgrade do banco1→2, amostras+real16, reload/abas sem duplicação, slots extras, limpeza seletiva/tombstone, flag desligada e quota da inserção preservando real.
- ranking-samples-entry.cjs: scripts reais do index,15padrão/3páginas, consulta sem títulos e morte real gerando16ºregistro.
- ranking.cjs e ranking-indexeddb.cjs: limite5.000, empates/reabertura/rollback/concorrência/erros; adaptador testado com fake-indexeddb6.2.9 em evidência privada, não dependência do jogo.
- ranking-integracao.cjs:100combinações reais, registro/morte, slots extras e navegação.
- ranking-idiomas.cjs:7idiomas×3ordens,11stats/ícones/7slots/6skills/ficha/páginas/imutabilidade e singular.
- idioma-externo-integracao.cjs, menu-idiomas.cjs e character-loading.cjs: regressões de partida viva, idioma, perfil, carregamento e fila30s.
- ranking-tabela-visual.cjs:140medidas com novos tamanhos de texto e548glifos locais.
- ranking-amostra-visual.cjs:100recortes estáticos e composiçõesCanvas PT/DE inspecionados, medidas aproximadas das15builds em7idiomas. PT/EN/ZH cabem nas estimativas; alguns nomes em ES/RU/DE/FR usam rolagem, sem truncar.

**Conferência nativa atual bloqueada:** tentativa de abrir no navegador interno retornou “Local browser access is unavailable for this chat”. Nenhum navegador externo/controlePC/subagente utilizado. As composições abaixo são Canvas de referência, não screenshots de CSS e não substituem conferência no jogo. Quebra/hifenização/scroll/foco/encaixe nativos desta alteração aguardam avaliação. Testes nativos da etapa anterior não certificam o novo layout ou upgrade2. Sem veredito formal da Impeccable; revisão inline proporcional feita pelo assistente.

[Composição PT](ranking-pt-canvas.png) · [Composição DE/Goblin](ranking-de-goblin-canvas.png) · [100retratos](100-retratos-canvas.png) · [Teste do lote](samples-validation.json) · [Entrada real](entry-validation.json) · [Métricas](visual-canvas.json)

## Reversão e próximo passo

Reverter apenas arquivos/trechos desta etapa pelo backup após comparação com mudanças posteriores; nunca resetar todo HEAD. Não apagar banco, histórico real ou perfil como reversão. Se desejar retirar amostras, usar limpeza seletiva acima e não excluir stores/DB. Versão2 deve permanecer compatível ao voltar ao código antigo que abre explicitamente1; uma reversão funcional precisa manter o adaptador2 ou uma adaptação própria, não tentar abrir a versão1 sobre banco já atualizado.

Próximo: usuário conferir o jogo preenchido, especialmente recortes/legendas em7idiomas. Antes de considerar os dados definitivos, desativar e limpar o lote por pedido próprio. Inventário e outras telas continuam fora desta entrega.
