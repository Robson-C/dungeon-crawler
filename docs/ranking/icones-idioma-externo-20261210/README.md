> **Estado vigente após alteração aprovada — 10/12/2026:** [novas placas e cabeçalho simplificado](../../arte/ranking-placas-20261210/README.md). Título Ranking dentro do painel esquerdo, sem placa grande superior; só Voltar abaixo, Exportar/Importar retirados da interface. APIs e registros do modelo preservados, avisos não indicam mais exportação. Esta entrega supera as descrições/composições anteriores desses controles; demais funcionalidades continuam como documentadas. Aplicado somente na Principal local, sem publicação/sync.

> **Correção posterior — 10/12/2026:** [margens, abas, valores compactos, scrollbar e borda/largura comum](../margens-telas-20261210/README.md) foram aplicados em CSS. Os controles de idioma/ícones desta entrega continuam ativos e preservados; as composições abaixo representam a etapa anterior, não as novas coordenadas.

# Ícones, colunas de build e faixa de idiomas — 10/12/2026

Estado: **aplicado e validado na Principal local**, sem commit/push/sincronização. Escopo confirmado: equipamentos à esquerda e habilidades à direita, com ícones; faixa temporária de testes fora da tela do jogo para mudar idioma ao vivo, sem reiniciar partida ou perder seleção/rolagem. Skill frontend-design aplicada seguindo a arte e tipografia existentes.

## Ranking

Após atributos/resistências, a build tem duas seções paralelas: Equipamentos à esquerda e Habilidades à direita. Equipamentos ficam em uma lista vertical, cada um com ícone ao lado da categoria, nome, nível/raridade e todos os efeitos salvos. Habilidades mostram número do slot, ícone e nome/indicação de inicial. Slots vazios mantêm o número e um tile discreto. O conteúdo usa os sete dicionários já existentes; nenhuma palavra foi pintada nas imagens.

Os ícones são os assets atuais do jogo, não uma nova cópia nas partidas. Equipamentos do schema antigo são reconhecidos pelo nome português exato e associados ao ID do catálogo apenas para obter a arte. Habilidades usam ID conhecido de abilityCatalog. Não se usa texto importado para montar caminho arbitrário de imagem. Nome/efeito desconhecido permanece original e, se não houver ícone reconhecido, usa tile neutro. Arte atual do catálogo pode mudar futuramente, mas status do histórico continuam os salvos, sem recálculo.

As colunas passam a uma única coluna em detalhes com até450px: equipamentos primeiro, habilidades depois. Builds com muitos itens/efeitos continuam roláveis. O teste cobre sete equipamentos do Goblin e seis habilidades do Estudioso. Pontuação, retenção, dados, JSON e tela de morte não mudaram.

## Como testar idiomas

A faixa **Idioma · teste** aparece logo abaixo da área do jogo, fora de todos os cenários/painéis. Seu seletor mostra Português (Brasil), English, Español, Русский, 中文（简体）, Deutsch e Français. Pode ser usado com menu, ranking ou partida abertos. Tradução implementada por enquanto: menu e ranking; criação, jogo, instruções, catálogo e morte continuam em português.

Trocar na faixa ou na engrenagem usa o mesmo serviço `gameLanguage` em menu-i18n.js. Os dois seletores permanecem sincronizados e gravam a mesma chave `chaos-crawl.language`. Se o armazenamento negar gravação, a escolha vale nesta sessão e a faixa também mostra o aviso traduzido. O painel da engrenagem e seus controles normais permanecem como antes.

O ranking assina mudanças do idioma. Se estiver aberto, renderiza novamente os textos/detalhes, conserva a aba e ID selecionado e restaura os offsets de rolagem da lista e dos detalhes. Avisos atuais de importação/exportação/armazenamento são traduzidos junto. O foco continua no controle externo usado; não força abrir menu nem rouba foco para o ranking. O navegador pode limitar o offset ao novo máximo se o texto traduzido deixar a página menor.

A faixa não inicia outra run, não sorteia personagem e não chama handlers de combate. Não altera recursos, inventário, perfil ou histórico; a escolha do idioma é a única escrita. Simulação/foco do jogo continuam regidos pelo código existente, não há pausa ou reinício novo.

Esta faixa é **temporária para desenvolvimento, visível nesta versão local**, não configuração final do jogador. Para retirá-la futuramente, remover seu aside/imports (`language-test.js`/`.css`) após aprovação, mantendo gameLanguage e a engrenagem. Não foi criada flag oculta ou atalho que o usuário precise descobrir. Não remover automaticamente antes de nova publicação sem alinhar o escopo.

## Arquivos e contrato técnico

- menu-i18n.js expõe `get`, `set`, `saved` e `subscribe`; valida os sete códigos e informa assinantes após aplicar os rótulos. `subscribe` retorna função de cancelamento.
- language-test.js/CSS e o aside de index.html compõem a faixa externa.
- ranking-translation.js resolve somente ícones de itens/habilidades conhecidos.
- ranking-view.js monta as colunas e preserva contexto nas mudanças de idioma; ranking.css define ícones/colunas.
- Dicionários, fontes, cenários e regras do jogo foram preservados.

## Validação realmente executada

- `node validation/ranking-idiomas.cjs`: sete idiomas/21 abas, ícones locais e tiles vazios, sete itens/seis slots, sincronização com engrenagem, atualização ao vivo de erro de importação e preservação de aba/ID/rolagem/JSON. [Recibo](functional.json).
- `node validation/idioma-externo-integracao.cjs`: scripts da entrada real e DOM simulado, sete trocas com run viva sem alterar herói, andar, seed, inventário, perfil ou registros; depois, Histórico aberto traduzido sem reabrir, com seleção/rolagem preservadas e ícone da espada inicial. [Recibo](integration.json).
- `node validation/menu-idiomas.cjs`, `node validation/ranking-integracao.cjs` (100 combinações) e `node validation/character-loading.cjs` passaram.
- `node validation/ranking-idiomas-visual.cjs`: 294 medidas de controles e 533 caracteres com fontes locais, composições de referência com ícones e faixa. [Métricas](visual.json). A saída atual deste script fica nesta pasta; as imagens anteriores do layout continuam na pasta da etapa anterior.
- Sintaxe/diff-check e [proteção](protection.json): 16 arquivos/artes preservados por SHA, markup das telas intacto salvo ID da lista, aside/imports externos; mensagens de morte iguais. Manifesto jogável com918arquivos/167.364.440bytes (+5.537bytes), incluindo os dois arquivos da faixa. Não repetido teste completo de cópia do pacote.

[Composição de equipamentos/idiomas](equipment-pt-BR-composition.png) é Canvas com conteúdo fictício e dimensões de referência, **não screenshot de HTML/CSS**. Nova tentativa do navegador interno retornou `Local browser access is unavailable for this chat`; sem alternativa externa ou controle do PC. Aparência, encaixe, rolagem e foco nativos permanecem pendentes; os testes DOM verificam estado/offsets atribuídos, não comportamento de layout do navegador.

## Backup, reversão e continuidade

Backup seletivo `codex-backups/ranking-icones-idioma-externo-20261210` no Git privado, base b91ced1 e estado local anterior preservado. Reverter seletivamente ranking/menu-i18n/imports e a faixa a partir dele após conferir edições posteriores. Não restaurar HEAD ou apagar preferências, perfil e ranking. Reserva encerrada, sem outras frentes editadas/mensagens, subagentes ou publicação. Próximo seguro: usuário testar a mesma partida do histórico nos sete idiomas pela faixa abaixo do jogo.
