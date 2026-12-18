> **Publicação11/12/2026:** consultar [recibo eSHAconfirmado](../publicacoes/20261211/README.md) para o estado de envio desta versão completa. O marcador de “sem publicação” na entrega abaixo descreve o fechamento original local. Regras e15amostras temporárias mantidas.

# Ranking pessoal — regras vigentes

**15/12/2026 · Principal local.** Novas partidas gravam o booleano `mastery` em `score-100-10-1/balance-20261215`. A ficha usa a [potência das habilidades](../referencia/05-habilidades.md#maestria-de-poder) com os atributos finais e a Maestria registrada. Valores de atributos salvos continuam arredondados para baixo. Sem esse campo, inclusive nas amostras antigas, a ficha usa a regra histórica de 50 de Poder com potência linear. A leitura dispensa migração e mantém os registros originais. A pontuação e a ordenação continuam iguais.

**Principal local,11/12/2026:** histórico com rolagem contínua, cabeçalhos clicáveis, resumo inferior com fileiras fixas de itens/habilidades e tooltips imediatos. **Sem paginação, sem scroll nos itens/habilidades e sem ficha completa.** Até5.000registros no IndexedDB;15amostras temporárias misturadas por autorização. [Interface vigente, testes e limitações](rolagem-20261211/README.md). [Amostras/limpeza futura](amostra-testes-20261210/README.md). Ativo/testado localmente, sem sincronização, commit ou publicação; visual nativo atual pendente. As entregas anteriores são históricas nos pontos substituídos: [tabela/IndexedDB original](indexeddb-5000-20261210/README.md), [tooltips](tooltips-20261211/README.md), [até as placas antigas](historico-ate-placas-20261210.md).

## Botão Voltar e tamanho — 11/12/2026

Voltar fica à esquerda; o título central com ornamentos tem faixa superior ampla e margens perceptíveis acima/abaixo. [Distribuição vigente](../interface/ranking-redistribuicao-20261211/README.md): painel inteiro e dados transladados para cima, mantendo dimensões da etapa anterior e criando margem inferior. Título centralizado no espaço restante. A moldura usa pedra/bronze mais espessos, mantendo tabela acima e ficha abaixo. Tamanho externo continua igual ao menu. Título usa [TIPOGRAFIA-TITULO/v1](../interface/tipografia-cabecalhos-a-20261211/README.md), opção A, textoHTML traduzível nos sete idiomas com canvas decorativo. [Contrato vigente](../interface/cabecalhos-ranking-20261211/README.md). Supera o cabeçalho antigo com título à esquerda e retorno à direita. Aplicado/testado na Principal local, sem publicação; aceite visual/CSS nativo pendentes.

## Consulta

Pontos, Andar e Data ordenam nas duas direções; Pontos é a ordem inicial. Lista rolável com cabeçalho fixo, scrollbar discreta e montagem apenas das linhas próximas para históricos acima de100. Selecionar preserva a posição e mostra raça/classe/título/nível, sete atributos, quatro resistências, equipamentos e habilidades. Setas/Home/End dos registros permitem atravessar a janela de linhas. Voltar/Escape retorna ao menu.

Equipamentos e habilidades ficam em duas fileiras fixas; até7equipamentos para Goblin e6habilidades para Estudioso. Legendas têm espaço de duas linhas; nomes maiores são cortados nesse espaço, sem mudar a altura ou criar scroll. Nome completo, nível, raridade e valores dos itens aparecem nos tooltips imediatos ao passar o mouse ou focar; clicar não abre ficha. Slot vazio não inventa tooltip. Layout compacto mantém as legendas visuais ocultas e os nomes acessíveis, como antes. Artes separadas dos textos.

## Tooltips e dados históricos

[Contrato dos cartões](tooltips-20261211/README.md), com a retirada posterior da ficha registrada na entrega atual. Mesmo material/estrutura do jogo e apresentação compartilhada; sete idiomas, custo/recarga/potência/evolução das habilidades. Item usa status salvos, sem recriá-los pelo catálogo. Habilidade usa atributos finais salvos e regras atuais: não inventa recursos correntes, bônus de Vida perdida ou efeitos ausentes do snapshot. Alterar idioma preserva seleção/rolagem/ordenação, fecha o cartão antigo e não regrava dados. Demais telas não foram traduzidas por esta etapa.

## Registro e pontuação

Partidas reais registram a morte/encerramento normal, uma vez por ID. Temporariamente, por autorização explícita,15amostras identificadas pelo lote ranking-dev-20261210-v1 são inseridas uma vez no mesmo banco; contam nos totais/recordes até a limpeza seletiva futura. Elas não geram títulos ou alterações no personagem da run. Fechar aba/menu não salva partida incompleta; modo de teste de habilidades é excluído de todo ranking/histórico. Nenhum replay, mochila completa ou personagem ressuscitável. Snapshot copia atributos efetivos finais (inclusive temporários naquele instante), equipamentos e habilidades; não recalcula build conforme catálogo futuro.

Pontuação existente:100 por andar descido,10×andar por inimigo derrotado e saldo de Pérolas de Mana×1. Sem punição por tempo. Ordenação por pontos desempata por andar e inimigos; por andar desempata por pontos e inimigos; empate competitivo completo mantém primeira entrada no conjunto. Data usa término, com desempate pela entrada mais recente. Ordem ascendente inverte a lista correspondente. Igualar valor não é novo recorde numérico.

## Banco, retenção e falhas

IndexedDB local **chaos-crawl.runs**, versão2, stores **runs** e **metadata**, chave id, índices date/score/depth. Serial privado __rankingOrder preserva a ordem de registro nos empates após reabrir o banco; esse campo não aparece nos snapshots exportados. Cada snapshot é um registro; gravar uma run não regrava os outros snapshots. A transação lê o conjunto para conciliar IDs e retenção, insere os novos e exclui só os expirados; confirma salvamento somente no oncomplete. Gravações de duas abas são conciliadas pela serialização das transações. Não existe atualização ao vivo entre abas; uma nova gravação ou reabertura da página recupera o conjunto do banco.

Limite de5.000 snapshots no total. Ao ultrapassar, protege o campeão global por pontos/andar e os campeões de cada combinação pelos dois critérios. Completa os5.000com as partidas mais recentes e remove as demais antigas. Campeões não geram cópias duplicadas nem excedem o limite. Com100combinações, no máximo200snapshots de campeões protegidos, frequentemente menos. Não há favoritos nesta entrega.

Modelo carrega o conjunto uma vez em memória e ordena/pagina nele; índices já existem no banco, mas a UI não executa consultas indexadas por página. Armazenamento e carregamento são assíncronos. Início da run espera a prontidão finita do ranking junto com os sprites; falha do banco não impede jogar. Mensagem Salvando dura até a confirmação da transação; erro/quota/indisponibilidade mantém resultados da sessão, sem afirmar que persistiram. Em nova gravação, falha anterior de escrita é tentada novamente junto com a nova run. Falha de leitura torna a sessão protegida, sem sobrescrever dados desconhecidos.

Upgrade IndexedDB1→2 preserva runs e índices e cria metadata para inserir o lote de testes uma vez. removeSamples(batch) permite excluir só o lote mantendo marcador para não voltar; não foi chamada em bancos do jogador. **Antes da versão definitiva, desligar a flag e ativar a limpeza seletiva nos perfis existentes**; procedimento no contrato atual.

Não migra nem apaga **chaos-crawl.personal-ranking** do protótipo: usuário explicitamente dispensou preservar histórico experimental. Idioma e títulos continuam nas próprias chaves localStorage, sem alteração. Dados são por navegador/perfil/origem; não sincronizam PCs; limpar dados do site pode apagá-los. Funciona offline quando os arquivos do jogo estão disponíveis. Em file:// a disponibilidade/persistência depende do navegador; falha mostra aviso.

APIs internas exportText/importText foram preservadas para testes e manutenção, sem botões ou transporte automático para o usuário. Limite de entrada100Mi caracteres/5.000 registros e6.000caracteres por snapshot; não é promessa de exportação gráfica. Importação valida versão, IDs, números/datas/origens/slots e coerência de pontuação; conflitos e dados inválidos recusam a entrada antes de alterar memória. Textos são exibidos com textContent; caminhos de imagem vêm dos mapas conhecidos.

## Interações e estado

Arquivos: ranking-store.js (IndexedDB), ranking.js (validação/retencão/consulta/recordes), ranking-view.js/CSS/HTML (tabela/fichas), ranking-locales.js/content/translation (exibição), game.js (prontidão e registro de morte). Perfil de títulos, combate, RNG, inimigos, inventário e carregamento30s preservados. Banco registra builds para consulta, sem recriar a partida.

Ranking público, sincronização entre PCs, favoritos, repetir combinação/seed e temporadas continuam futuros. Publicado no remoto ainda é a base anterior: esta entrega está só na Principal. Frentes2/3 não receberam código nesta tarefa.
