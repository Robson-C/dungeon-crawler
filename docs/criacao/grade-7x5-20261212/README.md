# Seleção do herói em 12/12/2026

A Principal aplicou a prévia aprovada com a mudança solicitada para a última linha. [Composição em português](creation-pt-BR.jpg), [russo](creation-ru.jpg) e [chinês simplificado](creation-zh-CN.jpg). As imagens mostram o Robô Berserker com os 30 títulos liberados em perfil de teste. A ordem dos vizinhos dos seletores segue o jogo.

## Organização

- À esquerda, sete atributos e quatro resistências em duas colunas. O fundo mantém a arte anterior. A janela de cada resistência usa a faixa correspondente desse mesmo arquivo. Uma faixa escura sob os seletores oculta o quadro antigo no cenário.
- Raça e classe ocupam a largura do painel de títulos. A área clicável exclui as margens transparentes da arte, sem sobreposição dos controles.
- A grade tem quatro fileiras de sete e uma de cinco centralizada entre dois ornamentos. Os dois últimos títulos reais são Sobrevivente e Equilibrado. A prévia anterior com dois títulos isolados foi substituída a pedido do usuário.
- As três reservas têm o mesmo texto no nome e na descrição. São botões desabilitados sem ID de título, efeito, evento de seleção ou entrada no perfil. Não substituem os cadeados de títulos reais. Nome traduzido em `creation-locales.js` na chave `vacantTitle`.
- Ao acrescentar até três definições reais em `titleCatalog`, `title-view.js` completa somente as vagas restantes até 33. Para cada título novo, definir ID, efeitos, traduções e condições de obtenção e rever os testes da contagem. Acima de 33, rever a grade. Não há títulos futuros pré-cadastrados.

## Conferência local

Usei a skill do projeto e comparei a composição com a prévia de 1659 × 948. A conferência de área detectou margens sobrepostas dos seletores e uma fração de pixel no limite inferior do painel. Separei as áreas clicáveis e reduzi a moldura dos títulos em duas unidades da arte. Os vizinhos da seleção real substituem os exemplos da prévia. A grade de atributos, o centro da placa de cada resistência e a posição dos slots foram verificados em quatro larguras.

| Verificação | Resultado |
| --- | --- |
| criacao-alinhamento | [Geometria em 908, 925, 1160 e 1672 px](alignment.json). Onze linhas e 33 posições. |
| criacao-layout | [1.988 medidas](layout.json) nos sete idiomas sem erro. Composições em Canvas com os textos das vagas vindos da interface. |
| criacao-idiomas | [Estados e idioma](functional.json). Reservas inativas e traduzidas, seleção, perfil e partida preservados. |
| criacao-assets | [Cobertura das fontes](assets.json) sem glifos ausentes. Saída redirecionada em memória para preservar o histórico. |
| titulos | 30 recompensas e 270 verificações dos atributos, incluindo persistência e faixas. |
| titulos-visuais | 100 prévias e 9.000 combinações de descrições em português. Foco e ponteiro simulados, bloqueio, seleção, início, recompensa e esgotamento da faixa. Executado com pré-carga reduzida em memória, sem decodificar os atlas de combate. O teste antigo pressupunha Vida 100 para Humano Aventureiro e finalizava antes do carregamento assíncrono. A classe dá 11 de Vigor, ou 110 de Vida e 120 com Tenaz. Corrigidos o cenário e a espera do teste. |

A simulação de DOM usa texto de reserva quando FontFaceSet está indisponível. A composição separada usa as fontes locais. O navegador interno bloqueou a abertura da página local. CSS, interação nativa e aceite visual no jogo permanecem pendentes. Não houve integração, publicação ou mudança na Frente 2.
