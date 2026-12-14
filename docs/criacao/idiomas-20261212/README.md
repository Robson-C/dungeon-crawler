> **Correção posterior de12/12/2026:** o usuário mostrou desvio vertical nas linhas. [Contrato atual do alinhamento](../alinhamento-20261212/README.md) corrige o CSS e acrescenta comparação de cada centro com a arte. As evidências abaixo preservam a entrega anterior; composições atuais ficam na nova pasta.

# Seleção do herói: textos editáveis e sete idiomas

Tarefa P-CRIACAO-IDIOMAS-20261212, confirmada pelo usuário em 12/12/2026. Aplicada e testada somente na Principal de casa, sobre 14391601ef4660b36f1690a2feef7977e83def13 mais registros locais preexistentes. Sem sincronização, commit ou publicação. A Frente 2 permanece na base comum anterior.

## Entrega e limites

A criação acompanha pt-BR, en, es, ru, zh-CN, de e fr: cabeçalho, atributos/resistências, nomes e descrições das dez raças/dez classes, trinta títulos/efeitos/tooltips, seleção, sorteio, acessibilidade, ações, opção de teste e mensagens de carregamento/erro/retentativa. A troca não sorteia nem muda escolha, atributos, perfil, equipamentos ou partida. Títulos bloqueados continuam sem revelar nome/efeito.

As letras do cabeçalho e do quadro de atributos foram retiradas da arte. Os demais textos são HTML; o cabeçalho tem também uma decoração Canvas, calculada do mesmo texto e ignorada pela acessibilidade. Sem Canvas/fontes, o texto continua disponível. Os nomes podem ocupar duas linhas; não há reticências nem rolagem na criação. Grade 5×6, escolhas, IDs, regras, desbloqueios, números e sprites preservados. Carregamento mantém seus fluxos existentes.

## Onde editar no futuro

| Conteúdo | Fonte |
| --- | --- |
| Nome e efeito de título em português, bônus e ID | [titles.js](../../../titles.js); `name`, `description` e `effects` são campos distintos. |
| Nomes traduzidos de títulos/raças/classes | [ranking-content-locales.js](../../../ranking-content-locales.js), pelo mesmo ID usado pelo jogo e pelo Ranking. |
| Efeito traduzido de título | [creation-translation.js](../../../creation-translation.js): gerado dos bônus reais em `effects`, sem desenhar ou guardar o texto em um card. |
| Rótulos, mensagens e descrições traduzidas de origens | [creation-locales.js](../../../creation-locales.js). As descrições em português continuam em `character-rules.js`. |
| Aplicação ao DOM e troca de idioma | [creation-i18n.js](../../../creation-i18n.js), apresentação em `game.js`/`title-view.js`. |
| Encaixe e tipografia | [creation.css](../../../creation.css); cabeçalho usa `screen-headers.js`/`carved-lettering.js`. |

Mudar nomes ou efeitos exige editar texto/dados, sem gerar imagem. Ao mudar a descrição de uma origem, atualizar a linha de tradução correspondente: o apresentador detecta fonte divergente, usa a descrição atual como fallback e registra a ausência em `creationText.missing()`. Novos tipos de efeito precisam de apresentação/tradução própria; o teste denuncia o fallback. Isso evita mostrar silenciosamente um efeito antigo para uma regra nova. Alterar regra ou tradução no futuro continua exigindo escopo próprio.

## Arte, fontes e referência

Foi usado o editor de imagens integrado para preparar faces de pedra sem letras. [Ferramenta de preparo](../../../tools/prepare-creation-localized.cjs) recompõe apenas dois retângulos dessa fonte sobre o cenário original e exporta WebP lossless: cabeçalho 477,0 / 710×99 e atributos 152,251 / 341×548. **1.315.574 pixels fora dessas regiões são idênticos ao original**, incluindo altar/cenário. Fontes antigas e todos os sprites permanecem intactos. [Proveniência e hashes](../../../assets/creation-localized/source.json), mestra `textless-source.png` e derivado `background.webp` estão no mesmo diretório.

Referência TIPOGRAFIA-TITULO/v1: lettering A já aprovado, aplicado agora à placa existente da criação. Lora nos demais textos. Faltavam glifos chineses nas fontes disponíveis; entrou um subconjunto local Noto Serif SC, pesos 400/600/700/800, licença OFL e [proveniência](../../../assets/creation-localized/font-source.json) preservadas. CSS incorpora as fontes para funcionar também na abertura por arquivo; sem fonte remota durante o jogo.

Voltar/Entrar reutilizam `assets/menu/help-blank.png`, texto separado, extremidades por fatias e recorte da silhueta; hover/foco clareiam somente a placa. Mantiveram-se as placas próprias de seletores/títulos e o cenário da criação. **Não é uma adoção da geometria CABECALHO/v5 do Ranking**, nem uma revisão visual geral do jogo. Aplicação e aceite nativos ainda pendentes.

## Evidências desta cópia

| Verificação realmente executada | Resultado |
| --- | --- |
| `node validation/criacao-idiomas.cjs` | Sete idiomas, 20 origens/30 títulos, escolhas/perfil/atributos/run preservados, sem RNG de tradução, nomes/efeitos editáveis, bloqueio privado e controles. [Resultado](functional.json). |
| `node validation/criacao-layout.cjs` | 1.449 medidas nas larguras 925/1.160/1.672; nomes longos, bônus mais extensos, atributos e ações. Sem falhas nas medidas. [Resultado](layout.json). |
| `node validation/criacao-assets.cjs` | Glifos do conteúdo nos sete idiomas, 28 cabeçalhos, cache/fallback, quatro fontes locais e pixels protegidos. [Resultado](assets.json). |
| `node validation/menu-idiomas.cjs` | Persistência/erro/fallback de idioma, foco, navegação e preservação de perfil/Ranking aprovados. |
| `node validation/character-loading.cjs` | Fila/cache, nenhum carregamento de animação antes da escolha, início/erro/retorno, clique duplo e cem registros de combinação aprovados. Não são cem playtests/animações. |
| `node validation/titulos.cjs` | Trinta títulos/recompensas e 270 verificações do modelo aprovados. |
| `idioma-externo-integracao.cjs`, saída redirecionada em memória | Partida viva e Histórico abertos preservados na troca de idioma. [Resultado atual](regression-state/integration.json); evidência histórica não sobrescrita. |
| Auditoria e pacote conservador | Dez scripts com sintaxe válida, 298 imports presentes, 278 IDs únicos, oito fontes protegidas por hash. Os novos scripts/CSS/fundo/fontes entram nas 941 entradas do pacote. [Auditoria](audit.json) e [manifesto desta versão](playable-manifest.json); manifesto histórico intacto. |

Composições suplementares de Canvas com os assets/fontes reais: [PT](creation-pt-BR.png), [EN](creation-en.png), [ES](creation-es.png), [RU](creation-ru.png), [ZH](creation-zh-CN.png), [DE](creation-de.png), [FR](creation-fr.png). Usam títulos desbloqueados como fixture e combinações com descrições longas; não alteram o perfil real. PT/RU/ZH/DE inspecionadas durante o trabalho; as demais geradas/medidas.

**Limitação:** composições e métricas não são capturas de renderização CSS nativa. O navegador interno recusou o protocolo `file:`; não houve contorno por servidor/navegador externo. Os testes DOM usam o fallback de texto pela ausência de FontFaceSet no harness; o teste Canvas separado usa fontes reais. Conferência da aplicação no navegador, aceite visual e revisão linguística por falantes nativos permanecem pendentes. Nenhum playtest ou benchmark foi declarado.

## Continuidade

Reserva encerrada. Para testar a aplicação real, abrir o `index.html` desta Principal, escolher Jogar e trocar o idioma pela seleção existente. Avaliar placas/folgas, legibilidade, nomes longos, título bloqueado/desbloqueado/selecionado e carregamento. Próxima tela só por atribuição do usuário. A Frente 2 não recebeu estes arquivos; a base comum privada não foi avançada. Reversão seletiva deve conciliar estes imports e helpers em conjunto, preservando mudanças anteriores; não usar reset/limpeza da worktree.
