# Biomecânica e ordem temporal

## Antes de gerar ou aplicar

1. Separar identidade, movimento, orientação e tempos. Registrar o que o jogador aprovou por ação. Uma folha de quatro desenhos permite avaliar aquela vista. Para verificar os oito golpes, inspecionar cinco vistas originais e três espelhos, cada uma com preparo, contato, saída e recuperação.
2. Conferir primeiro uma sequência completa ampliada e na escala e velocidade de jogo. Comparar com a fonte da própria classe e a direção vizinha. Alternar arma e sobreposição. Evitar replicar um defeito do modelo em outras classes.
3. No golpe, acompanhar ombro, cotovelo, punho e ponta. Sem espada, observar peso, rotação do peito e continuidade do mesmo braço. Com espada, conferir se o arco inicia antes do contato, atravessa a frente do personagem e tem saída coerente. Um punho que apenas estica e recolhe na mesma linha requer inspeção. Rever emenda com repouso e cada passada, mão encoberta, capa e camada. Em `biomecanica.golpes.direcoes`, consultar sinais de arco, contato e mudanças de camada. Os ângulos não certificam a anatomia.
4. Na corrida, seguir as pernas pelo quadril e joelhos. Distinguir alcance, aterrissagem, transferência do peso, passagem e impulso. Identificar a bota plantada e a que retorna pelo ar. Verificar voo, flexão, braço oposto e elevação da bacia. Rever em ambos os sentidos a 1× e ¼×, incluindo entrada, saída e emenda. Para figuras flutuantes, descrever a trajetória própria e dispensar critérios de sola.
5. Se a ordem estiver errada, houver troca de membros ou uma região relevante estiver inconclusiva, deixar a avaliação pendente. Identificar o par exato, distinguir observação e hipótese, repetir o teste após correção. Não mudar tempos, alcance ou número de quadros por dedução automática.

## Marcar uma nova corrida lateral

O painel segue as oito poses na ordem lida do renderizador. A marcação usa a figura original voltada para a direita, célula 320 × 288, âncora (160,264), escala 21/236. A esquerda usa o espelho já desenhado pelo jogo. O avanço é 4,5 unidades por pose, com duração de 62,5 ms a 72 unidades/s. Rever constantes quando o renderizador mudar. As outras direções usam quatro poses e exigem revisão própria.

Preparar um objeto conforme uma entrada de [marcos-laterais.json](marcos-laterais.json), com id, sha256 do WebP lateral runtime-50 e poses. Conferir a fonte e ocultar a espada para marcar cada célula 5:n.

- `phase` identifica a fase observada, de 0 a 7. O alcance da perna próxima é 0 e o da distante é 4. Identificar as demais pela anatomia, independentemente da ordem de reprodução.
- Pontos [x,y] em pixels originais. `near` e `far` são centros das botas próxima e distante. `kneeNear`, `kneeFar`, `hip`, `shoulder`, `elbow` e `free` são joelhos, quadril, ombro e cotovelo do braço armado e mão livre. O cabo vem de `grip`. As articulações são estimativas visuais. Usar nulo quando incertas ou encobertas. Não transferir pontos entre classes.
- `support` vale `near` ou `far` para apoio, `flight` para voo reconhecível ou `reach` para alcance com contato ambíguo. Marcar `sole` no mesmo ponto físico da sola plantada em quadros consecutivos. Usar nulo na saída pela ponta ou oclusão. Nessas fases a estimativa de deriva fica pendente.

Para experimentar marcações autorizadas em uma revisão existente, usar um arquivo de saída inédito. O parâmetro final é opcional para imagens já cadastradas.

```powershell
$dir = '.agents/skills/chaos-crawl-revisao-sprites/scripts'
node "$dir/painel-biomecanica.cjs" "$pastaDaRevisao" "$saidaHtml" "$marcosJson"
```

O painel local extrai só a corrida dos filmes existentes. Para cadastro permanente, preservar exemplos anteriores e conferir a assinatura do atlas. Versão divergente exige nova marcação.

## Interpretar a triagem

- O sentido do contorno de cada bota independe do quadro inicial. Conferir inversões, repetições e ordem, incluindo a emenda. O critério lateral não vale de frente.
- Avanço = velocidade × duração em segundos. Deriva estimada = avanço + deslocamento horizontal do mesmo ponto da sola × escala, no sentido canônico. Calcular apenas em apoio contínuo. O recuo ao aterrissar e a deriva durante o apoio são sinais distintos. A mesma linha inferior em todas as imagens tampouco garante contato.
- Tolerâncias iniciais em múltiplos do avanço por quadro. Recuo ao aterrissar acima de 1,25, percurso da bota acima de 1,75, articulação acima de 1,35, deriva acima de 0,32. A sola pode girar no impulso. Tratar desvios como motivos para conferir o quadro.
- O rastro cobre os dois intervalos anteriores. Com piso fixo, observar se o apoio acompanha o avanço do herói. Desligar para inspecionar o gesto em relação ao corpo. O resultado pode ser `rever`, `inconclusivo` ou `sem alerta`. A avaliação visual permanece pendente em todos os casos.

[Exemplos e testes](../../../../docs/arte/revisao-sprites/biomecanica-01/README.md) · [Critérios de movimento](movimento.md)
