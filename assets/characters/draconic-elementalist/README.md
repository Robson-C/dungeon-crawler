# Dragão / Elementalista — C Robusto

P-DRAGAO-DEZ-20261205. Escopo integral das dez classes autorizado pelo usuário, lotes3 + 3 + 3 + 1, conferências essenciais e revisão conjunta ao final. Ativo somente na Principal, posterior à base76fee44.

Identidade aprovada: approved-race.png, cópia exata de previews/races/dragon-20261205/c-robusto.png. Traje da classe: referência humana correspondente indicada em prompts.json; o Aventureiro usa a roupa da própria base C. Cabeça/escamas/chifres conservam identidade racial, sem asas/cauda. Mãos vazias nas fontes para armas separadas.

## Fontes e reprodução

Ferramenta integrada imagegen. prompts.json contém conjunto de prompts, referências, caminhos originais, cópias locais e SHA256. Sete fontes ativas: east/south/north/southeast/northeast3×3 e lateral-first/lateral-opposite2×2. Arquivos com -initial são somente proveniência, accepted=false, fora dos atlas. No Aventureiro três fontes ativas recuperadas após interrupção têm associação visual e especificação planejada declaradas, sem inventar recibo exato de pedido.

Cada fonte desenha o corpo inteiro por quadro. Preparação apenas isola/corta/escala uniformemente/registra os desenhos, sem articular membros. Atlas draconic-elementalist.webp2880 × 1440, lateral elementalist.webp2560 × 288, célula320 × 288, escala21/236, apoio264, âncora160. registration.js guarda45punhos e oito laterais medidos nas pranchas. Em corrida traseira com mão oculta, ponto estimado na continuidade do braço, arma atrás do corpo.

- node tools/prepare-draconic-classes.cjs prepare elementalist
- node tools/prepare-draconic-classes.cjs check elementalist
- node tools/prepare-draconic-classes.cjs integrate elementalist
- node validation/draconic-dez.cjs elementalist

O preparo preserva registration.js existente; fontes corrigidas exigem nova medição/conferência antes de integrar. Armas usam characterView/equippedWeapon compartilhados, com espelhamento único.25 armas existentes preservadas.

## Verificação e consumidores

Seleção/mundo/inventário/HUD/Isca usam o perfil draconic-elementalist. Bônus/atributos/habilidades preservados; Estudioso mantém sexta habilidade. Teste completo das dez aprovado:26.240 desenhos (2.624 por classe),25 armas/oito direções/repouso/corrida/golpe/golpe em movimento/sem arma;90 origens externas e6.480 poses preservadas. Prévia porclasse com seletor de arma/pausa, PNG/WebP16 quadros/recibo em previews/races/draconic-elementalist. Visão conjunta em previews/races/draconic-dez-20261205.

Pranchas e ciclos conferidos em Canvas. Navegador interno tentou abrir a prévia e retornou Local browser access is unavailable for this chat; não houve playtest nativo. Revisão, regressões realmente executadas e limitações em docs/arte/DRAGAO_DEZ_20261205.md e REVISAO_OPERACIONAL.md. Sem commit/push ou importação/edição da Frente2. Reversão seletiva do módulo/registros após conferir dependências, preservando trabalho alheio.
