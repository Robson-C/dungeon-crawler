> **Atualização de11/12/2026:** este relatório registra a versão anterior nos trechos de paginação, ficha completa e scroll interno do loadout. A [entrega vigente](../rolagem-20261211/README.md) remove esses fluxos, mantém tooltips imediatos no resumo e fixa as duas fileiras. Resultados antigos permanecem históricos; não certificam a nova rolagem.

# Painel tabela e IndexedDB5.000 — entrega

Estado: Principal local/master b91ced1 + mudanças anteriores preservadas. Usuário aprovou a proposta1 e os11stats, depois o armazenamento5.000; na autorização final dispensou migração e autorizou implementar a tela e a gravação juntas. [Regras atuais](../README.md). Sem publicação/sync.

## Validação

Node: ranking.cjs (limite5000/5002inserções, persistência assíncrona em repositório simulado, cópias, duplicação, quota/erro, modo teste, ordenação/páginas e importação atômica); ranking-integracao.cjs (morte/registro real/100combinações, Goblin/Estudioso, modelo com adapter de memória explícito); ranking-idiomas.cjs (7idiomas×3ordens,11stats/7equipamentos/6habilidades, ficha completa e JSON imutável); idioma-externo-integracao.cjs (run viva preservada, ordens/seleção e traduções); menu-idiomas.cjs e character-loading.cjs (regressões pertinentes).

IndexedDB nativo: validation/ranking-browser.html usa scripts reais com banco exclusivo de teste, sete builds sintéticas e botão de ensaio de5.000. [Resultado observado](native-browser.json):5.003 inseridos,5.000retidos, campeões/reabertura/índices/duas escritas concorrentes passaram;1.674ms na execução observada. JSON esparso resultante3.813.392bytes, não tamanho físico do banco. Fixtures não são carregadas por index.html e não gravam no banco de produção.

Navegador interno antes indisponível voltou a funcionar nesta tarefa. Conferidos estado vazio, composição preenchida, cinco linhas sem rolagem residual, seleção/duas páginas, slots extras, ficha completa, fundo inerte e Escape; troca nos7idiomas. Screenshots inspecionados em PT/DE/RU/ZH/FR, geometria DOM984px sem overflow de stats/tabela/rodapé. Não são screenshots Canvas. Imagens não arquivadas do navegador; registros numéricos em native-browser.json. Sem instalação/uso de navegador externo ou controle do desktop.

Fontes: subconjunto Noto Serif SC403caracteres/147.388bytes, licença preservada. ranking-tabela-visual.cjs verifica548caracteres combinados Lora/Noto, bytes CSS iguais e140medidas em560/700/984/1160px. Medidas não certificam renderização nativa nesses quatro tamanhos. Testes anteriores ranking-placas.cjs/ranking-idiomas-visual.cjs são históricos do layout substituído e não devem validar o novo painel.

## Arte e decisões

[Brief medido](BRIEF.md): proposta1 aprovada com abas substituídas pelos cabeçalhos clicáveis, conforme revisão do usuário. Basalto sem texto gerado pelo built-in imagegen e preservado em background-source.png; assets/ranking/table-background.webp é apenas conversão lossless. Textos, retratos e ícones são elementos separados e dados reais. Prompt/procedência em asset-source.json. A ficha completa conserva todos os dados que não cabem no resumo.

Impeccable aplicada por guias/fallback: launcher já indisponível nesta sessão, sem repetir/instalar engine ou delegar; revisão inline proporcional com CUA e contratos do projeto. Nenhum detector/diff formal/finish-reviewer delegado foi executado. DESIGN.md documenta somente esta superfície, sem impor substituição às outras telas.

## Limites e reversão

Não validado: file:// nativo, outros motores/quotas reais de disco, revisão por falantes nativos, playtest de balanceamento ou duração de sessões extensas. Banco pode ser apagado pelo usuário ao limpar dados do site; não há conta/sync. Interface permanece cinco linhas e paginação sequencial. Favoritos/repetir partidas estão fora desta etapa.

Backup seletivo no Git privado codex-backups/ranking-indexeddb-5000-20261210/base.json, com arquivos/fontes/harness anteriores preservados. Reverter só trechos desta tarefa após comparar alterações posteriores; não restaurar HEAD nem apagar banco/idioma/perfil. Protótipo localStorage não é lido nem removido. Frentes2/3 lidas apenas, sem alterações/mensagens. Próximo: usuário avaliar o conjunto; inventário continua aguardando escopo próprio.

## Retomada e revisão final

Depois da interrupção, a revisão corrigiu dois casos internos: getAll do IndexedDB usa ordem de chave, então um serial privado preserva empates após reabertura; importação recusada não pode deixar entradas parcialmente válidas na fila de escrita. Ambos cobertos por testes locais. Nova tentativa CUA retornou “Local browser access is unavailable for this chat”; o resultado nativo anterior continua válido para layout e banco antes destes refinamentos, não certifica a versão final do adaptador.

A versão final do adaptador passou validation/ranking-indexeddb.cjs com fake-indexeddb6.2.9 isolado no Git privado, obtido do registro npm com SHA512 conferido, sem scripts de instalação ou dependência produtiva. [Resultado](indexeddb-api.json):5.003inserções/5.000retidos, reabertura/empates, metadados privados, rollback atômico, gravações concorrentes, quota/ausência/bloqueio/timeout/conexão fechada conforme bateria pertinente. Não é teste de navegador. Nenhum navegador externo foi usado como alternativa.

Revisão inline final da Impeccable foi proporcional e feita pelo próprio assistente, sem agente revisor independente. Capturas anteriores inspecionadas na conversa; sem pacote formal desktop/mobile/comp-diff, portanto não há veredito formal ship da skill. Estes limites não são convertidos em aprovação visual do usuário.
