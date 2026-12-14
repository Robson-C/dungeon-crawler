> **Atualização posterior:** [nitidez/dourado](../nitidez-dourado-20261212/README.md) altera somente o cabeçalho e o contorno do Entrar. Centros dos atributos continuam preservados. Composições gerais atuais usam baseline corrigida no teste e ficam na pasta nova; relatórios abaixo mantidos como evidência anterior.

# Alinhamento vertical dos atributos — 12/12/2026

P-CRIACAO-ALINHAMENTO-20261212, escopo confirmado pelo usuário após a [captura do problema](reference-reported.png). Aplicado somente na Principal, sobre a entrega local de idiomas. Sem integração, commit ou publicação.

## Correção

As grades anteriores dividiam o espaço em proporções 7:4,5, com espaçamentos em função da largura. Isso não coincidia com as divisões pintadas; o erro crescia de Vontade/Poder até as resistências. As medidas anteriores verificavam largura/overflow, mas não comparavam os centros com cada faixa. A captura do usuário comprovou essa lacuna de validação.

Agora [creation.css](../../../creation.css) posiciona as duas grades conforme a arte de 1659×948: atributos em y326–585 e resistências em y598–764. Alturas por faixa e intervalos são relativos à mesma altura da imagem, sem acumular diferenças entre grupos. Nome e valor compartilham a mesma linha e centralização vertical.

Fonte/tamanho, posição horizontal, valores, arte, quadro, cabeçalho, títulos e restante da seleção preservados. Nenhum HTML, regra, sprite ou arquivo da Frente 2 foi alterado nesta correção. [Hashes conferidos](preservation.json).

## Validação

- `node validation/criacao-alinhamento.cjs`: 231 verificações (11 linhas × 7 idiomas × 3 larguras: 925/1.160/1.672). Centros comparados às divisões da arte e altura do texto verificada; sem desvio nas coordenadas calculadas. Arte original conferida por hash. [Resultado](alignment.json).
- `node validation/criacao-layout.cjs`: 1.449 medidas passaram. O compositor de atributos acompanha a geometria atual; saídas novas nesta pasta, preservando as evidências anteriores em `idiomas-20261212`. [Resultado](layout.json).
- Composições do quadro com fonte/arte reais: [PT](attributes-pt-BR.png), [EN](attributes-en.png), [ES](attributes-es.png), [RU](attributes-ru.png), [ZH](attributes-zh-CN.png), [DE](attributes-de.png), [FR](attributes-fr.png). PT/RU/ZH inspecionadas durante o trabalho. [Composição geral PT](creation-pt-BR.png).

As composições são suplementares de Canvas, não capturas CSS nativas. O bloqueio do navegador interno para a página local permanece; não foi contornado. Aceite da aplicação no jogo ainda pendente. A captura original documenta o defeito anterior, não o resultado desta correção. Não houve repetição de testes de combate/carregamento ou de todas as combinações: os arquivos de comportamento permaneceram intactos.

Reserva encerrada. Próximo passo: conferir a aplicação real nesta Principal. A Frente 2 e a base comum privada permanecem intactas. O código atual de `creation.css` precisa acompanhar o conjunto quando houver futura integração/publicação. Reversão seletiva possível pelo registro privado de início e diff desta alteração; preservar a entrega anterior de idiomas e os demais trabalhos locais.
