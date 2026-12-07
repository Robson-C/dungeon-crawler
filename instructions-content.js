"use strict";

// Player-facing copy lives here. Stable topic/page IDs and pure rule inputs
// allow text revisions/translations without changing combat or loot rules.
const instructionLabels = Object.freeze({
  title:"Como jogar",back:"Voltar ao menu",previous:"Anterior",next:"Próxima",
  topics:"Temas do guia",flow:"Ordem do fluxo",page:"Página",of:"de",
  navigation:"Escolha um tema",reference:"Consulte o Catálogo para conhecer cada item, inimigo e habilidade.",
  keyboard:"Esc volta ao menu · Setas trocam a página"
});

function createInstructionContent(rules) {
  const number=value=>Number(value).toLocaleString("pt-BR"),percent=value=>`${Math.round(value*100)}%`;
  const range=floor=>{const r=rules.itemRange(floor);return `${r.min}–${r.max}`;};
  const block=(title,text)=>({title,text}),rows=(title,entries)=>({title,rows:entries});
  const step=(label,text)=>({label,text});
  return [
    {id:"run",label:"A partida",pages:[
      {id:"descent",title:"Você decide quando descer",lead:"Comece no primeiro andar. Explore, monte sua combinação e tente chegar mais fundo.",
        flow:[step("Explore","Encontre inimigos e saque"),step("Escolha","Limpe o andar ou siga em frente"),step("Desça","Pise na passagem para avançar")],
        blocks:[block("Um andar diferente","Salas, passagens, inimigos e a posição da descida mudam. O minimapa mostra o andar e a sua posição."),block("A saída está livre","Não é preciso derrotar todos os inimigos, abrir todos os baús ou vencer o chefe para descer.")],
        note:"Não há volta: inimigos e itens deixados para trás ficam no andar anterior."},
      {id:"exploration",title:"Explorar também é uma escolha",lead:"Avançar rápido evita riscos. Explorar mais pode render XP, pontos e equipamentos melhores para sua combinação.",
        blocks:[block("Encontros finitos","Inimigos derrotados não reaparecem no mesmo andar. Os vivos podem patrulhar e reagir ao dano; um andar limpo permanece vazio."),block("Baús e chefe","Baús encontrados entregam dois itens. O chefe é uma oportunidade opcional de saque: ao morrer, entrega de um a três itens.")],
        note:"A descida conserva Vida, Energia, equipamentos e recargas. Ela não oferece uma cura gratuita."}
    ]},
    {id:"controls",label:"Comandos",pages:[
      {id:"clicks",title:"Um clique dá a ordem",lead:"O herói caminha até o destino ou se aproxima do alvo. Você não precisa clicar repetidamente para cada ataque básico.",
        blocks:[rows("Botão esquerdo",[["No chão","Caminhar até o ponto."],["No inimigo","Aproximar e atacar enquanto o alvo continuar válido."],["No item ou baú","Aproximar para recolher ou abrir."]]),rows("Mudar ou cancelar",[["Outro clique","Troca a ordem atual."],["Esc","Cancela primeiro a mira ou painel aberto; depois, a ordem atual."],["Botão direito","Cancela a mira ou ordem. Com uma Isca ativa e sem mira, move a Isca."]])],
        note:"O herói procura uma rota. Paredes, baús e outros obstáculos continuam bloqueando o caminho."},
      {id:"hud",title:"Leia o que acontece ao redor",lead:"As barras e os efeitos ajudam a acompanhar a partida sem abrir a ficha a todo momento.",
        blocks:[rows("Na interface",[["Vermelho","Vida. Dourado: Energia."],["Barra de XP","Fica acima do inventário e das habilidades."],["Minimapa","Sua posição e a passagem para o próximo andar."]]),rows("No combate",[["Preparação","O aviso do inimigo antecede o golpe."],["Números e barras","Mostram dano e a Vida dos inimigos."],["Recarga","Espere o slot ficar disponível antes de usar a habilidade outra vez."]])],
        note:"Clique inicia a ordem; a preparação e o tempo entre golpes fazem parte do combate."}
    ]},
    {id:"progression",label:"XP e atributos",pages:[
      {id:"levels",title:"Derrote, ganhe XP, escolha",lead:`A cada ${number(rules.levelXp)} XP você sobe um nível e recebe dois pontos de atributo.`,
        flow:[step("Derrote","O inimigo concede XP"),step("Suba de nível",`${number(rules.levelXp)} XP → dois pontos`),step("Distribua","Escolha onde investir")],
        blocks:[block("A diferença de nível conta",`Um inimigo do seu nível rende ${rules.xpMin}–${rules.xpMax} XP. Mais fortes rendem mais; mais fracos rendem menos.`),block("Os dois pontos são livres","Use os botões + em Força, Vigor, Vontade ou Poder. Pode colocar os dois no mesmo atributo.")],
        note:"A partida pausa durante essa escolha e volta depois de gastar todos os pontos. XP restante continua contando."},
      {id:"attributes",title:"O que cada atributo faz",lead:"Raça, classe, título, pontos de nível e equipamentos formam os seus atributos atuais.",
        blocks:[rows("Ataque e habilidades",[["Força","Aumenta o ataque básico."],["Poder","Aumenta os efeitos das habilidades."],["Armadura","Reduz o dano físico recebido."]]),rows("Recursos e proteção",[["Vigor","Mais Vida e recuperação de Vida."],["Vontade","Mais Energia, recuperação de Energia e recargas menores."],["Resistências","Reduzem dano de fogo, gelo, veneno e raio."]])],
        note:"A recuperação natural acontece em pulsos de 0,5 s. Efeitos especiais de raça e classe podem mudar o uso dos recursos."}
    ]},
    {id:"abilities",label:"Habilidades e mira",pages:[
      {id:"slots",title:"Equipe para ter acesso",lead:"Um item na mochila não concede a habilidade. Ele precisa estar equipado.",
        flow:[step("Encontre","Um equipamento com habilidade"),step("Equipe","A habilidade entra nas opções"),step("Escolha","Clique em um slot editável")],
        blocks:[block("Slots e atalhos","Use 1–5 para lançar as habilidades escolhidas. O Estudioso tem um sexto slot, ativado por 6. Slots fixos da origem não podem ser trocados."),block("Energia e recarga","É preciso ter Energia e aguardar a recarga. Vontade reduz a recarga; a descrição ao passar o mouse mostra os valores do seu herói.")],
        note:"Dragão começa com Sopro de Fogo; Alquimista, com Frasco Venenoso. Retirar o equipamento pode remover o acesso à habilidade dele."},
      {id:"aim",title:"Alvo indica onde aplicar",lead:"Algumas habilidades agem ao apertar a tecla. Outras abrem uma mira e aguardam o clique esquerdo.",
        blocks:[rows("Sem escolher um ponto",[["Próprio","Aplica em você, como Cura ou Aura de Fogo."],["Ao redor","Atinge a área em volta do herói, como Ataque Circular."]]),rows("Com mira",[["Direção","Aponte e clique para orientar o golpe ou projétil."],["Inimigo","Clique em um inimigo válido."],["Local","Clique no ponto do chão onde quer o efeito."]])],
        note:"Botão direito ou Esc cancela a mira. Abrir a mira não pausa os inimigos."},
      {id:"evolution",title:"Poder também pode evoluir",lead:"Ao atingir o requisito de Poder, habilidades com evolução ativa ganham a melhoria descrita em laranja.",
        blocks:[block("Veja o efeito correto","O Catálogo explica a habilidade e sua evolução. Durante a partida, o tooltip mostra o efeito disponível com os seus atributos atuais."),block("Pulsos e distâncias","Um pulso dura 0,5 s. As distâncias usam a mesma unidade do mapa: alcance de 5 unidades significa cinco células do andar.")],
        note:"Para experimentar as opções, existe Testar todas as habilidades na criação. Isso não concede equipamentos nem remove custos ou recargas."}
    ]},
    {id:"loot",label:"Saque e sorteios",pages:[
      {id:"rolls",title:"Um item passa por vários sorteios",lead:`Um inimigo comum derrotado tem ${percent(rules.dropChance)} de chance de deixar um item. XP e pontos não dependem desse drop.`,
        flow:[step("1 · Drop","Deixou um item?"),step("2 · Categoria","Qual tipo de equipamento?"),step("3 · Nível","Uma faixa conforme o andar")],
        blocks:[block("Categorias com a mesma chance","Arma, elmo, armadura, botas, colar e anel têm a mesma chance, mesmo com quantidades diferentes de modelos."),block("O andar orienta o nível","O item recebe um nível dentro da faixa daquele andar. Depois vêm raridade, atributos e aparência.")],
        note:"Próxima página: como raridade, extras e habilidade completam o item."},
      {id:"item-completion",title:"Do nível ao item completo",lead:"Os sorteios continuam depois de escolher categoria e nível.",
        flow:[step("4 · Raridade","Normal, Raro ou Épico"),step("5 · Atributos","Base e extras da categoria"),step("6 · Aparência","Um modelo daquela categoria")],
        blocks:[block("O desenho não determina os bônus","A aparência não garante um elemento ou habilidade. Uma lâmina de cristal recebe atributos pelos mesmos sorteios."),block("Habilidade: sorteio separado",`Depois, há ${percent(rules.abilityChance)} de chance de o equipamento conceder uma habilidade, em qualquer categoria ou raridade.`)],
        note:"Uma habilidade no equipamento não substitui os extras sorteados. Ela é uma possibilidade adicional."},
      {id:"rarities",title:"Raridade abre espaço para extras",lead:"Quando há drop, a raridade recebe um sorteio próprio. Ser raro não garante que o item combine melhor com seu herói.",
        blocks:[rows("Chance e quantidade",rules.rarities.map(r=>[`${r.name} · ${percent(r.weight/rules.rarityWeight)}`,r.extraCounts.map(e=>`${e.count} ${e.count===1?"extra":"extras"}: ${percent(e.weight/100)}`).join(" · ")])),block("Extras podem repetir","Cada extra é sorteado novamente. Um item pode receber o mesmo atributo ou dano elemental mais de uma vez; as contribuições são somadas.")],
        note:"Nível, raridade, habilidade e combinação de atributos são escolhas diferentes. Compare o conjunto, não só a cor do item."},
      {id:"bases",title:"A categoria define a base",lead:"O nível varia ao redor do andar e aumenta os valores possíveis. Nem todo item de um andar mais fundo será a melhor troca.",
        blocks:[rows("O que é garantido",[["Arma","Dano físico obrigatório."],["Proteção","Elmos, armaduras e botas têm Armadura de base."],["Colar e anel","60% de chance de base; 40% sem base. Extras independentes."]]),rows("Exemplos de nível",[["Andar 1",`Itens de nível ${range(1)}.`],["Andar 10",`Itens de nível ${range(10)}.`],["Andar 30",`Itens de nível ${range(30)}.`]])],
        note:"Um acessório pode vir sem atributo base e ainda ter extras. Guardar na mochila não ativa nenhum desses bônus."}
    ]},
    {id:"inventory",label:"Inventário e venda",pages:[
      {id:"equipment",title:"A mochila guarda. Equipar ativa.",lead:"Abra ou feche pelo botão Inventário ou pela tecla I. Esc ou um clique fora também fecha.",
        blocks:[block("Mover e equipar","Arraste para uma posição compatível. Os bônus e habilidades entram ao equipar; uma troca válida devolve o item substituído à mochila. Mochila cheia deixa o saque no chão."),rows("Vender itens",rules.sales.map(([id,value])=>[rules.rarityNames[id],`${value} ${value===1?"Pérola de Mana":"Pérolas de Mana"}.`]))],
        note:"Arraste ao campo Vender itens para vender. A espada inicial conta como Normal. O inventário não pausa o mundo; a ordem anterior pode continuar."},
      {id:"forge",title:"O Ferreiro pode tentar outra vez",lead:"A reforja troca um extra do item por um novo sorteio. Ela não permite escolher qual atributo vai sair.",
        flow:[step("Escolha","Clique no dado de um extra"),step("Reserve","Arraste um doador da mochila"),step("Confirme","Consuma o doador e sorteie")],
        blocks:[block("O doador precisa servir","Use outro item da mesma categoria e de raridade igual ou superior. O nível do doador não define o novo valor; vale o nível do item que recebe a reforja."),block("Pode melhorar ou piorar","O resultado pode até repetir. Só o extra escolhido muda: base, outros extras, nível, raridade e habilidade permanecem.")],
        note:"Cancelar não consome o doador. A reforja é exclusiva do Ferreiro e também não pausa os inimigos."}
    ]},
    {id:"ending",label:"Pontuação e perfil",pages:[
      {id:"score",title:"Três fontes formam o resultado",lead:"A pontuação é calculada ao morrer. Explorar e vender o que não serve também contribui.",
        flow:[step("Andares",`${rules.floorPoints} por andar atravessado`),step("Inimigos",`${rules.enemyPoints} × andar de cada derrota`),step("Vendas",`${rules.pearlPoints} ponto por Pérola`) ],
        blocks:[block("Exemplo de pontuação",`Morrer no andar 2, após uma derrota no andar 1 e duas Pérolas em vendas: ${rules.floorPoints} + ${rules.enemyPoints} + ${2*rules.pearlPoints} = ${rules.floorPoints+rules.enemyPoints+2*rules.pearlPoints} pontos.`),block("A partida termina","O personagem, níveis, equipamentos e Pérolas dessa tentativa são perdidos. Uma nova partida começa no primeiro andar.")],
        note:"Entrar no primeiro andar não concede pontos de descida. A primeira travessia é do andar 1 para o 2."},
      {id:"profile",title:"O que fica para a próxima partida",lead:"Ao terminar, a pontuação define a faixa do sorteio de título. O sorteio considera somente os títulos ainda bloqueados daquela faixa.",
        blocks:[rows("Faixas de pontuação",rules.titleBands.map(b=>[b.maxScore===null?`${number(b.minScore)} ou mais`:`${number(b.minScore)}–${number(b.maxScore)}`,"Sorteio de um título faltante."])),block("Seu perfil é local","Os títulos liberados são salvos neste navegador e perfil ao concluir a partida. Não há conta online nem sincronização entre computadores. Apagar os dados do site pode remover o perfil.")],
        note:"Faixa completa não sorteia em outra faixa. Selecione um título na criação para usar seu bônus; a partida em andamento não é salva nem retomada."}
    ]}
  ];
}
