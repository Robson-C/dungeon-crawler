# Instruções: layout e sete idiomas — 11/12/2026

**Aplicado na Principal local. Funcionamento validado; aprovação visual nativa pendente. Sem sincronização, commit ou publicação.** Esta entrega supera o layout/idioma de padrao-20261211. A captura do usuário mostrou defeitos deUX que os testes anteriores de navegação e proporção não detectaram; “passou” naquela entrega não significava revisão visual concluída.

## Comportamento vigente

Sete temas e17páginas mantidos. Agora o idioma do menu/engrenagem/faixa externa traduz também título, Voltar, tópicos, corpo, notas, botões, contador e nomes de raridades nas instruções. Idiomas:pt-BR,en,es,ru,zh-CN,de,fr. Trocar idioma com a tela aberta conserva tema, página e foco; abrir novamente começa pelo primeiro tema como antes. Toda legenda éHTML; nenhuma nova letra foi pintada na arte. A faixa de teste passa a indicar menu, ranking e instruções; criação/catálogo/jogo ainda não estão traduzidos por esta entrega.

instructions-content.js continua como fonte portuguesa inalterada. instructions-locales.js associa traduções às páginas de IDs estáveis; listas de folhas são verificadas quanto a quantidade. localizeInstructions copia a estrutura e substitui texto sem modificar o original. XP, intervalos, chances, pontuação, venda, raridades e faixas de títulos vêm de instructionRules/regras ativas; não são snapshots traduzidos. O espaço fino usado pelo formatador francês foi normalizado para espaço inseparável coberto pela fonte. As traduções conservam os fatos e atalhos, com redação mais curta em alguns trechos longos. Revisão por falantes nativos ainda não realizada.

## Layout e área útil

Dimensões externas continuam iguais ao menu/ranking:668px de altura em1.160px de largura. Fundo e placas originais preservados.

- Temas com recuo real dentro da moldura: região começa em8,8% da largura, com preenchimento próprio; sete linhas em área reservada até74,2% da altura. Seleção e foco existentes mantidos.
- Nota do Catálogo em região própria:9,5%/77,4%, largura17,3%, altura8,1%. Verificada separação entre lista, nota e borda pintada; não usar o limite externo da imagem como limite útil de texto.
- Dica visual Esc/Setas ocultada; os atalhos continuam funcionando. Nenhum texto pequeno permanece sobre a pedra à esquerda dos botões.
- Paginação agrupada numa faixa escura de90,6% a97,3% da altura, dentro da área horizontal de leitura. Contador com cor clara, tamanho22unidades, separadores e números tabulares; ações laterais com placa245×45,3304unidades na proporção454:84. Estado desabilitado continua reconhecível e sem hover.
- Área de leitura com57,8% de largura/58,1% de altura, intervalos14unidades e filhos sem compressão flex. Termos e explicações têm colunas proporcionais. Textos não são reduzidos automaticamente para esconder overflow. Algumas traduções foram abreviadas mantendo os fatos após detectar falta de espaço.

## Fonte e offline

Noto Serif SC600 em subconjunto local das instruções,183.228bytesTTF. O CSS incorpora os mesmos bytes, licençaSIL OFL preservada e recibo em [font-source.json](font-source.json). Sem busca de fontes em runtime. Cobertura conjunta com Lora conferida para685caracteres usados nos sete idiomas, incluindo pontuação chinesa; [font-validation.json](font-validation.json). As fontes do menu/ranking não foram alteradas.

Pacote jogável recalculado:927arquivos,169.353.548bytes(161,51MiB), incluindo novo locale eCSS de fonte. TTF fonte separado continua no repositório; só os bytes incorporados aoCSS entram no pacote. Evidências de composição não são dependências do jogo.

## Evidências: o que foi e o que não foi validado

- [functional.json](functional.json):119visitas(17×7), idioma efetivo, títulos/corpo/tópicos, limites, setas/foco/Esc/Voltar, troca ao vivo sem reset, estado do jogo e fonte portuguesa imutáveis, semRNG. Teste de valores com entradas alteradas prova que chance, intervalo e pontuação não ficaram congelados nas traduções.
- [layout.json](layout.json):119composições medidas com fontes reais, texto latino/cirílico/chinês, recuos da lista, nota e controles. Folga mínima calculada10,49unidades na leitura. Primeira medição rejeitou três páginasRU/DE; nova redação e intervalos resolveram os casos no modelo. Cobertura geométrica não certifica layoutCSS.
- [Composições representativas](composicoes/fr-hud.webp):22imagensWebP deHUD/reforja/perfil nos sete idiomas e comandosPT. InspecionadasPT/FR/RU/DE/ZH, inclusive o problema reportado de idioma e rodapé. Canvas aproximaCSS; não é screenshot nativo nem prova universal deUX. Descartadas apenas119PNG preliminares geradas nesta tarefa, substituídas por evidências comprimidas; arquivos históricos anteriores preservados.
- menu-idiomas e ranking-idiomas passaram como regressões relacionadas à seleção compartilhada. Nenhuma suíte de combate sem vínculo executada.
- [skill-validation.json](skill-validation.json): validador oficial aceitou a skill atualizada. A melhoria pede área útil da moldura/recuos/rodapé/hierarquia/idioma efetivo e parecer visual separado do funcional. O validador confirma estrutura, não eficácia estética.

**Pendente:** conferênciaCSS nativa na escala real (margens, wrapping, foco/hover/disabled, contador e nota em todas as páginas) e revisão linguística. O acesso local do navegador interno permanece bloqueado; não houve servidor/navegador externo/controle dePC como contorno. A captura enviada pelo usuário descreve a versão anterior e não aprova esta revisão. Não declarar a tela visualmente concluída apenas pelos testes acima.

## Arquivos e reversão

Runtime alterado:instructions.css,instructions.js,index.html(imports e alcance do texto de teste). Novos:instructions-locales.js,assets/fonts/instructions-noto-serif-sc.{css,ttf}. Testes:validation/instrucoes-idiomas.cjs e instrucoes-layout-visual.cjs. Testes antigos instrucoes-padrao/instrucoes-tela representam bases anteriores e podem exigir recibos próprios; não regravar seus hashes/expectativas para ocultar evolução.

Skill local atualizada em C:/Users/robson.colaco/.codex/skills/chaos-crawl-desenvolvimento/SKILL.md; sua instalação não é distribuída por este Git. Backup da skill e13arquivos do projeto em codex-backups/instrucoes-idiomas-layout-20261211 no Git privado. Para reverter, restaurar somente trechos desta etapa, imports e referências correspondentes após conferir trabalho posterior; não substituir a worktree inteira. [Integridade e fechamento](final-checks.json). Reserva encerrada. Próximo passo: avaliação visual do usuário nesta cópia, sem avançar automaticamente a outra tela.
