import type { DayLesson } from '../types/curriculum';

export const weekDescriptions: Record<1 | 2 | 3, { title: string; subtitle: string }> = {
  1: {
    title: 'Semana 1 — Compreensão e percepção',
    subtitle: 'Dias 1 a 7 · Alinhar expectativas, conhecer o corpo sem pressa e observar respiração e tensão.',
  },
  2: {
    title: 'Semana 2 — Aprendizado guiado e constância',
    subtitle: 'Dias 8 a 14 · Consolidar fundamentos, reduzir esforço desnecessário e praticar comunicação calma.',
  },
  3: {
    title: 'Semana 3 — Aplicação e continuidade',
    subtitle: 'Dias 15 a 21 · Levar o aprendizado para o cotidiano com limites claros e ritmo sustentável.',
  },
};

export const curriculumDays: DayLesson[] = [
  {
    day: 1,
    week: 1,
    title: 'Comece com expectativas realistas',
    category: 'Primeiros passos',
    objective: 'Compreender o propósito educativo do programa e escolher um horário viável na sua rotina.',
    readingDurationLabel: '3 min de leitura',
    sections: [
      {
        heading: 'O que é este cronograma de 21 dias',
        paragraphs: [
          'Os 21 dias formam um roteiro organizado de aprendizagem, e não um prazo de tratamento médico. A proposta aqui é oferecer informação clara, prática de percepção corporal e ferramentas de calma para homens adultos, especialmente a partir dos 40 anos.',
          'Cada pessoa chega com uma história, um ritmo de sono, nível de estresse e condição de saúde diferentes. Por isso, o mesmo conteúdo está disponível para você desde o início, sem bloqueios artificiais. Avançar em 21 dias seguidos ou em 30 dias mais espaçados não muda o valor do aprendizado.',
        ],
      },
      {
        heading: 'Sem metas rígidas ou promessas irreais',
        paragraphs: [
          'Confiança e bem-estar sexual não dependem de uma única técnica, nem respondem bem à pressão por desempenho. Este programa não promete mudanças hormonais, duração específica de relação ou resultados médicos garantidos.',
          'O que você pode construir aqui é mais simples e concreto: entender como respiração, tensão muscular e diálogo influenciam o conforto no momento íntimo, e saber quando vale buscar uma avaliação profissional individualizada.',
        ],
      },
    ],
    activity: {
      title: 'Escolha um horário possível',
      description: 'Defina mentalmente ou na aba Progresso um momento tranquilo do dia para suas leituras.',
      type: 'schedule',
      steps: [
        'Observe em qual período você costuma ter 5 a 10 minutos sem interrupções (manhã, fim de tarde ou noite).',
        'Prefira um horário em que não esteja exausto nem com pressa para outro compromisso.',
        'Lembre-se de que pular um dia não invalida os anteriores; basta retomar quando puder.',
      ],
    },
    checklist: [
      'Entendi que 21 dias é um roteiro de estudo, não um prazo clínico.',
      'Li que o conteúdo é educativo e não substitui consulta médica.',
      'Escolhi um período realista do meu dia para ler e praticar com calma.',
    ],
  },
  {
    day: 2,
    week: 1,
    title: 'Conheça o assoalho pélvico',
    category: 'Corpo e percepção',
    objective: 'Identificar onde fica o assoalho pélvico, suas funções diárias e por que nem todo caso pede fortalecimento.',
    readingDurationLabel: '4 min de leitura',
    showAnatomicalDiagram: true,
    sections: [
      {
        heading: 'Uma rede de sustentação e coordenação',
        paragraphs: [
          'O assoalho pélvico é um conjunto de músculos e tecidos localizado na base da bacia, formando uma espécie de rede entre o osso púbico, na frente, e o cóccix, atrás. No corpo masculino, essa musculatura participa da sustentação da bexiga e do intestino, do controle urinário e fecal e também das respostas musculares durante a ereção e a ejaculação.',
          'Por ficar em uma região pouco visível, muitos homens só ouvem falar dela quando surge algum desconforto ou após uma cirurgia urológica. Conhecer sua localização ajuda a perceber o corpo com mais naturalidade.',
        ],
      },
      {
        heading: 'Fraqueza não é a única possibilidade',
        paragraphs: [
          'Um erro comum é achar que todo homem precisa apenas "fortalecer" ou contrair essa região com força. Na prática clínica, existem também quadros de tensão excessiva ou dificuldade de relaxamento muscular.',
          'Quando um músculo já está tenso demais, insistir em contrações repetidas ou intensas pode gerar desconforto, dor pélvica ou piora de sintomas. Além disso, nunca use o hábito de interromper o jato de urina repetidamente como exercício, pois isso pode prejudicar o esvaziamento adequado da bexiga.',
        ],
      },
    ],
    activity: {
      title: 'Observação postural sentado',
      description: 'Perceba a base do seu corpo sem contrair nem forçar nada.',
      type: 'reflection',
      steps: [
        'Sente-se em uma cadeira firme com os pés apoiados no chão e a coluna neutra.',
        'Note o contato dos dois ossos do quadril (ísquios) no assento e o espaço entre eles.',
        'Apenas observe a região por 30 segundos, mantendo a respiração livre, sem apertar o abdômen ou os glúteos.',
      ],
      cautionNote: 'Não force contrações nem tente interromper a urina para localizar músculos.',
    },
    checklist: [
      'Compreendi a localização básica do assoalho pélvico.',
      'Entendi que tensão excessiva também existe e que nem todo caso pede fortalecimento.',
      'Sei que não devo praticar interrompendo o jato urinário.',
    ],
  },
  {
    day: 3,
    week: 1,
    title: 'Perceba a respiração',
    category: 'Respiração e tensão',
    objective: 'Notar a relação entre respiração confortável e redução da tensão geral sem prender o ar.',
    readingDurationLabel: '3 min de leitura',
    sections: [
      {
        heading: 'Respiração como base de percepção',
        paragraphs: [
          'Quando estamos preocupados, apressados ou tentando controlar uma situação, a respiração costuma ficar curta e alta, concentrada no peito e nos ombros. Em resposta, o abdômen e a região pélvica tendem a ficar mais rígidos.',
          'O diafragma, principal músculo da respiração, trabalha em sintonia natural com o assoalho pélvico. Quando você inspira de forma suave e sem esforço, as costelas se expandem e a base pélvica acompanha com leve acomodação. Quando solta o ar devagar, o corpo encontra mais espaço para relaxar.',
        ],
      },
      {
        heading: 'Sem apneia nem ritmos forçados',
        paragraphs: [
          'Respirar bem para acalmar o sistema nervoso não exige contar segundos rígidos nem prender o ar. Segurar a respiração com força aumenta a pressão abdominal e pode gerar tontura, aperto no peito ou mais rigidez na base da bacia.',
          'O objetivo desta etapa é apenas observar o fluxo natural de entrada e saída do ar, deixando a expiração terminar sem pressa. Se sua respiração habitual for mais curta hoje, respeite esse limite e acompanhe o ritmo que parecer confortável para você.',
        ],
      },
    ],
    activity: {
      title: 'Prática de respiração confortável',
      description: 'Use o guia visual abaixo ou conte em voz mental calma, parando se sentir qualquer desconforto.',
      type: 'breathing',
      steps: [
        'Apoie uma mão sobre o abdômen e mantenha os ombros soltos.',
        'Inspire pelo nariz de modo confortável, sentindo a barriga se mover levemente.',
        'Solte o ar devagar pela boca ou pelo nariz, sem prender o ar entre as trocas.',
        'Repita por 4 a 6 ciclos suaves no seu próprio ritmo.',
      ],
      cautionNote: 'Nunca prenda o ar nem force respirações profundas a ponto de causar tontura.',
    },
    checklist: [
      'Notei como meus ombros e abdômen se movem ao respirar.',
      'Pratiquei alguns ciclos confortáveis sem prender o ar.',
      'Percebi que não preciso forçar o ritmo para me acalmar.',
    ],
  },
  {
    day: 4,
    week: 1,
    title: 'Tensão e relaxamento',
    category: 'Respiração e tensão',
    objective: 'Compreender por que o relaxamento é parte central do aprendizado e por que mais contração não é sinônimo de melhora.',
    readingDurationLabel: '4 min de leitura',
    sections: [
      {
        heading: 'Por que relaxar importa tanto quanto ativar',
        paragraphs: [
          'Na cultura popular, falar de músculo quase sempre significa falar de força máxima. Porém, músculos saudáveis precisam de mobilidade, coordenação e capacidade de soltar completamente a tensão quando não estão sendo exigidos.',
          'Na região pélvica, manter um estado constante de alerta ou aperto — muitas vezes sem perceber, durante o trabalho ou em momentos de ansiedade — pode cansar a musculatura e reduzir o conforto. Saber reconhecer quando você está apertando glúteos, coxas ou mandíbula já é um passo valioso.',
        ],
      },
      {
        heading: 'Mais contração não é necessariamente melhor',
        paragraphs: [
          'Fazer séries intensas ou dezenas de repetições por conta própria não garante melhores resultados e pode sobrecarregar tecidos sensíveis. Cada organismo tem necessidades específicas, e uma avaliação com fisioterapeuta pélvico ou urologista é a forma segura de saber se há indicação de fortalecimento, relaxamento ou ambos.',
          'Hoje, o convite é praticar a percepção de soltura: notar onde você carrega tensão desnecessária e permitir que ela diminua aos poucos.',
        ],
      },
    ],
    activity: {
      title: 'Varredura rápida de tensão',
      description: 'Um exercício simples de 2 minutos para distinguir tensão de relaxamento no corpo todo.',
      type: 'reflection',
      steps: [
        'Deitado ou sentado confortavelmente, observe primeiro o rosto e destrave a mandíbula.',
        'Deixe os ombros descerem alguns milímetros ao soltar o ar.',
        'Perceba as coxas e os glúteos: se estiverem firmes sem necessidade, permita que pesem no apoio.',
        'Observe se o abdômen fica mais macio ao expirar.',
      ],
      cautionNote: 'Se sentir dor pélvica, ardência ou piora de qualquer sintoma, interrompa e procure avaliação profissional.',
    },
    checklist: [
      'Entendi que relaxamento muscular é tão relevante quanto ativação.',
      'Compreendi que mais contrações por conta própria não trazem garantia de benefício.',
      'Fiz a varredura de tensão em mandíbula, ombros, glúteos e abdômen.',
    ],
  },
  {
    day: 5,
    week: 1,
    title: 'Entenda a orientação antes de praticar',
    category: 'Primeiros passos',
    objective: 'Saber como acompanhar uma demonstração prática aprovada e evitar improvisar séries ou intensidades.',
    readingDurationLabel: '4 min de leitura',
    sections: [
      {
        heading: 'Por que evitar improvisos',
        paragraphs: [
          'É comum encontrar na internet receitas genéricas mandando contrair o mais forte possível ou aumentar repetições toda semana. Esse tipo de abordagem ignora diferenças individuais importantes, como histórico cirúrgico, sensibilidade local, postura e padrão de tensão.',
          'Antes de seguir qualquer demonstração prática em vídeo ou guia físico, vale entender os princípios de segurança: amplitude confortável, respiração contínua e ausência total de dor.',
        ],
      },
      {
        heading: 'Critérios para acompanhar uma orientação aprovada',
        paragraphs: [
          'Uma boa orientação prática explica com clareza a posição do corpo, lembra você de não prender o ar e não pede esforço máximo. Se durante qualquer movimento você notar dor, câimbra, dor lombar ou desconforto ao urinar depois, o sinal é claro para parar imediatamente.',
          'Lembre também que este aplicativo não prescreve contagem universal de contrações nem tempos fixos de sustentação. Para um plano individualizado de treinamento muscular, consulte um profissional habilitado que avalie o seu caso presencialmente.',
        ],
      },
    ],
    activity: {
      title: 'Checklist antes de qualquer prática física',
      description: 'Revise mentalmente estes quatro pontos sempre que for iniciar uma prática corporal.',
      type: 'checklist-guide',
      steps: [
        'Estou sem dor aguda, febre ou desconforto urinário recente?',
        'Consigo manter a respiração fluindo com naturalidade?',
        'Estou evitando prender o ar, apertar glúteos ou forçar o abdômen?',
        'Sei que posso parar imediatamente se algo parecer estranho?',
      ],
      cautionNote: 'Demonstrações práticas em vídeo exigem revisão por profissional qualificado antes da publicação.',
    },
    checklist: [
      'Sei que não devo improvisar intensidade ou número de repetições.',
      'Entendi os sinais para interromper qualquer prática corporal.',
      'Verifiquei os quatro pontos de segurança antes de praticar.',
    ],
  },
  {
    day: 6,
    week: 1,
    title: 'Prepare um momento tranquilo',
    category: 'Rotina de prática',
    objective: 'Organizar o ambiente físico e reduzir distrações para aproveitar melhor o tempo de estudo.',
    readingDurationLabel: '3 min de leitura',
    sections: [
      {
        heading: 'O ambiente influencia a atenção',
        paragraphs: [
          'Tentar ler sobre bem-estar ou praticar respiração enquanto chegam mensagens de trabalho no celular raramente funciona. O cérebro interpreta notificações constantes como urgência, mantendo o corpo em estado de alerta.',
          'Você não precisa de um espaço sofisticado, tapetes caros ou silêncio absoluto. Pequenos ajustes práticos — como fechar a porta por cinco minutos, deixar o telefone no silencioso e escolher uma cadeira confortável — já mudam a qualidade do momento.',
        ],
      },
      {
        heading: 'Privacidade traz tranquilidade',
        paragraphs: [
          'Muitos homens acima dos 40 anos dividem a casa com família, filhos ou têm rotinas cheias de compromissos. Escolher um horário discreto — como logo após o banho, antes de dormir ou em um intervalo tranquilo — reduz a preocupação de ser interrompido e evita que você leia tudo correndo.',
          'Se hoje o dia estiver agitado, leia apenas os tópicos principais e deixe a prática calma para quando tiver privacidade real. Constância funciona melhor quando cabe de verdade na sua casa e na sua agenda.',
        ],
      },
    ],
    activity: {
      title: 'Ajuste simples de 3 pontos',
      description: 'Prepare o espaço antes da próxima aula ou leitura.',
      type: 'schedule',
      steps: [
        'Ative o modo silencioso ou "Não perturbe" por 10 minutos.',
        'Escolha uma posição confortável (sentado com apoio ou deitado com travesseiro sob os joelhos).',
        'Tenha um copo de água por perto e avise em casa, se necessário, que precisa de alguns minutos de descanso.',
      ],
    },
    checklist: [
      'Identifiquei um espaço reservado na minha casa para meus momentos de leitura.',
      'Testei silenciar notificações durante o estudo de hoje.',
      'Escolhi uma posição física confortável.',
    ],
  },
  {
    day: 7,
    week: 1,
    title: 'Revise a primeira semana',
    category: 'Revisões',
    objective: 'Rever os aprendizados e eventuais dúvidas da semana sem cobrança nem julgamento de desempenho.',
    readingDurationLabel: '3 min de leitura',
    sections: [
      {
        heading: 'O que você construiu até aqui',
        paragraphs: [
          'Na primeira semana, você alinhou expectativas realistas, conheceu a função geral do assoalho pélvico, percebeu a ligação entre respiração e relaxamento e aprendeu cuidados básicos antes de praticar.',
          'Mesmo que não tenha conseguido acessar todos os dias seguidos, o importante é o que ficou claro para você. Aprender algo novo sobre o próprio corpo não é uma prova com nota.',
        ],
      },
      {
        heading: 'Dúvidas merecem anotação e cuidado',
        paragraphs: [
          'Se alguma explicação gerou curiosidade ou se você percebeu sintomas específicos — como dor frequente, alterações urinárias ou dificuldades persistentes —, anote essas observações em um papel pessoal para conversar com seu médico na próxima consulta.',
          'Evite tirar conclusões precipitadas sobre sua saúde a partir de conteúdos genéricos. O objetivo desta revisão é apenas organizar o que já faz sentido, reconhecer seu ritmo real e decidir com calma o que você deseja reler antes de passar à próxima semana.',
        ],
      },
    ],
    activity: {
      title: 'Revisão gentil da semana 1',
      description: 'Use os pontos abaixo para avaliar seu conforto com o conteúdo até agora.',
      type: 'reflection',
      steps: [
        'Qual das aulas da Semana 1 foi mais útil para você até aqui?',
        'Houve algum conceito que vale a pena reler com mais calma?',
        'O horário escolhido funcionou na prática ou precisa ser ajustado?',
      ],
    },
    checklist: [
      'Revisei os temas principais dos Dias 1 a 6 sem me cobrar perfeição.',
      'Identifiquei se preciso ajustar meu horário de estudo.',
      'Estou pronto para avançar no meu ritmo para a Semana 2.',
    ],
  },
  {
    day: 8,
    week: 2,
    title: 'Retome os fundamentos',
    category: 'Respiração e tensão',
    objective: 'Relembrar os pilares de percepção corporal, respiração leve e soltura antes de avançar.',
    readingDurationLabel: '3 min de leitura',
    sections: [
      {
        heading: 'A base sempre vem primeiro',
        paragraphs: [
          'No início de uma nova semana, a tendência natural é querer novidades rápidas. Porém, na educação corporal, repetir os fundamentos com atenção renovada costuma trazer mais benefício do que acumular técnicas complexas.',
          'Voltar à postura confortável, à respiração sem pressa e à percepção de relaxamento cria estabilidade. Com o passar dos anos, muitos homens se acostumam a ignorar sinais sutis de cansaço ou rigidez muscular no dia a dia.',
        ],
      },
      {
        heading: 'Qualidade de atenção supera quantidade',
        paragraphs: [
          'Três minutos de atenção tranquila valem mais do que vinte minutos feitos no automático, pensando em boletos, mensagens pendentes ou problemas do trabalho. O corpo responde melhor quando a mente acompanha a sensação física de forma serena.',
          'Ao retomar os fundamentos hoje, observe se seus ombros estão mais baixos do que no Dia 1 e se ficou mais fácil notar quando o corpo tensiona sem necessidade. Essa percepção gradual é o que sustenta as etapas seguintes.',
        ],
      },
    ],
    activity: {
      title: 'Pausa de 3 minutos nos fundamentos',
      description: 'Combine postura, respiração calma e soltura geral em sequência curta.',
      type: 'breathing',
      steps: [
        'Sente-se ou deite-se de modo estável por três minutos.',
        'Faça quatro respirações confortáveis observando o movimento suave do abdômen.',
        'A cada expiração, solte conscientemente ombros, mãos e região do quadril.',
      ],
    },
    checklist: [
      'Dediquei alguns minutos para retomar respiração e relaxamento.',
      'Observei sinais de rigidez corporal sem tentar forçar mudanças bruscas.',
    ],
  },
  {
    day: 9,
    week: 2,
    title: 'Acompanhe a aula guiada',
    category: 'Corpo e percepção',
    objective: 'Compreender por escrito os cuidados de uma prática guiada segura e utilizar o espaço reservado para vídeo revisado.',
    readingDurationLabel: '4 min de leitura',
    sections: [
      {
        heading: 'Como ler e acompanhar uma prática guiada',
        paragraphs: [
          'Quando uma aula inclui orientação prática corporal, ela deve ser conduzida com calma, clareza e respeito aos limites individuais. Enquanto um vídeo revisado por profissional habilitado não estiver inserido pelo editor, o conteúdo escrito abaixo funciona como guia educativo de consciência corporal segura.',
          'Em uma prática de percepção leve, o foco não é fazer força máxima, e sim distinguir a sensação de apoio, movimento sutil e retorno completo ao repouso. O retorno ao relaxamento é sempre a parte mais importante do movimento.',
        ],
      },
      {
        heading: 'Sinais de execução confortável',
        paragraphs: [
          'Durante qualquer exercício educativo leve, você deve conseguir conversar normalmente ou respirar sem travar o peito. Coxas, glúteos e barriga não precisam enrijecer para compensar o movimento, e o rosto deve permanecer relaxado.',
          'Caso sinta qualquer desconforto, dor, cansaço local excessivo ou sensação de peso pélvico após tentar uma prática, suspenda imediatamente e busque avaliação individualizada com fisioterapeuta pélvico ou urologista antes de insistir.',
        ],
      },
    ],
    activity: {
      title: 'Percepção suave de repouso',
      description: 'Prática educativa focada exclusivamente em perceber apoio e retorno ao repouso, sem prescrição de séries.',
      type: 'reflection',
      steps: [
        'Deite-se de costas com os joelhos dobrados e os pés apoiados confortavelmente.',
        'Respire de forma tranquila por um minuto, percebendo o peso da bacia sobre o colchão ou colchonete.',
        'Note se há alguma tensão residual na região pélvica e permita que ela ceda ao soltar o ar.',
      ],
      cautionNote: 'Não utilize contagens fixas nem aumente intensidade por conta própria. Aula prática em vídeo aguarda revisão profissional qualificada.',
    },
    checklist: [
      'Li as orientações escritas de segurança e conforto.',
      'Entendi que o retorno completo ao repouso é parte central da percepção.',
      'Mantive a respiração livre durante toda a prática.',
    ],
  },
  {
    day: 10,
    week: 2,
    title: 'Perceba esforço desnecessário',
    category: 'Corpo e percepção',
    objective: 'Identificar compensações musculares comuns e evitar força exagerada no cotidiano e nas práticas.',
    readingDurationLabel: '4 min de leitura',
    sections: [
      {
        heading: 'O hábito invisível de fazer força demais',
        paragraphs: [
          'Quando tentamos nos concentrar em uma região pouco familiar do corpo, é muito comum recrutar músculos vizinhos sem perceber: travar os dentes, encolher os dedos dos pés, prender a respiração ou endurecer o abdômen.',
          'Esse esforço extra não ajuda; pelo contrário, cansa o corpo e transmite ao cérebro uma mensagem de tensão e alerta. Na intimidade, o mesmo mecanismo acontece quando o homem tenta "forçar" uma resposta física por meio de ansiedade ou controle rígido.',
        ],
      },
      {
        heading: 'Menos força, mais clareza',
        paragraphs: [
          'Aprender a fazer menos esforço desnecessário traz benefícios práticos no dia a dia: ao dirigir no trânsito, ao trabalhar sentado por longas horas ou ao conversar sobre algo delicado. Quando você percebe onde está exagerando na força, ganha a chance de soltar.',
          'Aos poucos, essa habilidade ajuda a diferenciar tensão defensiva de atenção tranquila. Em vez de lutar contra o próprio corpo, você passa a observar sinais de cansaço e a aliviar a carga antes que o desconforto se acumule.',
        ],
      },
    ],
    activity: {
      title: 'Checagem de compensações',
      description: 'Observe hoje em três momentos comuns se você está fazendo força sem precisar.',
      type: 'reflection',
      steps: [
        'Enquanto trabalha ou usa o celular, cheque se os ombros estão elevados.',
        'Ao caminhar ou ficar em pé na fila, observe se os glúteos ou a mandíbula estão travados.',
        'Ao notar qualquer tensão extra, faça uma expiração longa e suavize a região.',
      ],
    },
    checklist: [
      'Identifiquei pelo menos um momento do dia em que tensiono músculos sem necessidade.',
      'Pratiquei soltar esse esforço com uma expiração tranquila.',
    ],
  },
  {
    day: 11,
    week: 2,
    title: 'Quando a preocupação aparece',
    category: 'Confiança e comunicação',
    objective: 'Aplicar técnicas simples de aterramento e autocompaixão diante de pensamentos de cobrança.',
    readingDurationLabel: '4 min de leitura',
    sections: [
      {
        heading: 'O papel do pensamento vigilante',
        paragraphs: [
          'A partir dos 40 anos, mudanças naturais no ritmo de resposta corporal, no sono e nas responsabilidades da vida podem despertar pensamentos vigilantes: "será que vai funcionar?", "e se eu falhar hoje?".',
          'Quando a atenção sai do presente e vai para o monitoramento constante do próprio corpo, a ansiedade sobe rápido. O corpo interpreta essa vigilância como ameaça, o que justamente atrapalha o relaxamento e o prazer.',
        ],
      },
      {
        heading: 'Aterramento e respeito consigo mesmo',
        paragraphs: [
          'Lidar com a preocupação não significa fingir que ela não existe, nem brigar com os próprios pensamentos. Técnicas de aterramento ajudam a trazer a mente de volta para sensações concretas do ambiente — temperatura, contato, sons — reduzindo o ciclo de ruminação.',
          'Tratar a si mesmo com o mesmo respeito que você teria por um bom amigo em um dia difícil diminui o peso emocional. Este material é educativo e não substitui acompanhamento psicológico quando a ansiedade for intensa ou persistente.',
        ],
      },
    ],
    activity: {
      title: 'Exercício de aterramento 3-2-1',
      description: 'Recurso rápido para sair da ruminação mental e voltar ao momento presente.',
      type: 'breathing',
      steps: [
        'Nomeie em silêncio 3 objetos que você consegue ver agora ao seu redor.',
        'Perceba 2 sensações físicas neutras (os pés no chão, o tecido da roupa nos ombros).',
        'Observe 1 som próximo ou distante, acompanhado de uma respiração tranquila.',
      ],
    },
    checklist: [
      'Compreendi como a autovigilância excessiva aumenta a tensão.',
      'Experimentei o exercício rápido de aterramento 3-2-1.',
    ],
  },
  {
    day: 12,
    week: 2,
    title: 'Converse sem transformar em cobrança',
    category: 'Confiança e comunicação',
    objective: 'Conhecer exemplos de comunicação respeitosa, falando em primeira pessoa e sem presumir sentimentos da outra pessoa.',
    readingDurationLabel: '4 min de leitura',
    sections: [
      {
        heading: 'O silêncio pesa mais do que uma conversa honesta',
        paragraphs: [
          'Muitos homens evitam falar sobre inseguranças ou desconfortos por medo de parecerem vulneráveis ou por imaginarem o que a parceria está pensando. O problema é que o silêncio costuma gerar afastamento e interpretações equivocadas dos dois lados.',
          'Você não precisa fazer um discurso dramático nem adivinhar as expectativas da outra pessoa. Uma conversa breve, em momento neutro — fora do quarto e sem pressa — costuma abrir espaço para mais leveza.',
        ],
      },
      {
        heading: 'Fale a partir da sua experiência',
        paragraphs: [
          'Usar frases na primeira pessoa — como "eu tenho sentido" ou "para mim funciona melhor quando" — evita tom de acusação ou cobrança. Também ajuda deixar claro que você valoriza a conexão e o bem-estar mútuo, sem transformar a conversa em um exame de desempenho.',
          'Lembre-se de não presumir o que a outra pessoa está sentindo ou esperando; pergunte com abertura e ouça com calma. Pequenas conversas claras reduzem suposições e criam mais confiança para ambos.',
        ],
      },
    ],
    activity: {
      title: 'Exemplos de frases respeitosas',
      description: 'Adapte o tom ao seu jeito natural de falar, mantendo respeito e clareza.',
      type: 'communication',
      steps: [
        'Em momento calmo: "Tenho prestado mais atenção no meu bem-estar e quero ir sem pressa entre nós, curtindo o momento sem pressão."',
        'Para ajustar o ritmo: "Para eu ficar mais à vontade hoje, prefiro começarmos com mais calma e conversa."',
        'Para ouvir o outro lado: "Como você tem se sentido em relação ao nosso tempo juntos? Quero te ouvir sem pressa."',
      ],
    },
    checklist: [
      'Li os exemplos de comunicação sem tom de cobrança.',
      'Entendi a importância de conversar em momentos neutros e ouvir sem presumir.',
    ],
  },
  {
    day: 13,
    week: 2,
    title: 'Use o tempo que você tem',
    category: 'Rotina de prática',
    objective: 'Organizar o aprendizado de acordo com a duração real das leituras e com a sua disponibilidade.',
    readingDurationLabel: '3 min de leitura',
    sections: [
      {
        heading: 'Constância realista vence planos perfeitos',
        paragraphs: [
          'Um dos motivos mais comuns para abandonar qualquer programa de bem-estar é planejar uma rotina idealizada de quarenta minutos por dia quando a vida real só oferece dez. Em pouco tempo, o atraso gera frustração e desistência.',
          'As aulas escritas deste programa levam cerca de 3 a 5 minutos para serem lidas com atenção. Se um vídeo autorizado for disponibilizado no futuro, ele exibirá sua duração exata para que você saiba de antemão quanto tempo precisa.',
        ],
      },
      {
        heading: 'Adapte aos dias cheios',
        paragraphs: [
          'Em semanas mais corridas, você pode ler a aula em 4 minutos pela manhã e fazer a atividade curta de respiração à noite, antes de descansar. Dividir o estudo em pequenos blocos preserva o hábito sem virar mais uma obrigação pesada na agenda.',
          'Se algum dia passar sem acesso, evite tentar compensar lendo três ou quatro aulas de uma vez só para "recuperar o atraso". Basta abrir a próxima aula disponível no dia seguinte e retomar de onde parou.',
        ],
      },
    ],
    activity: {
      title: 'Planejamento em bloco curto',
      description: 'Escolha uma regra prática para manter o ritmo nos dias apertados.',
      type: 'schedule',
      steps: [
        'Nos dias tranquilos: leia a aula completa e faça a atividade com calma.',
        'Nos dias muito cheios: leia apenas o objetivo e a primeira seção, ou pratique 2 minutos de respiração confortável.',
        'Use o seletor de horário na aba Progresso se quiser ajustar sua preferência.',
      ],
    },
    checklist: [
      'Aceitei que sessões curtas e reais são melhores do que planos longos abandonados.',
      'Defini como adaptar o estudo nos dias mais corridos.',
    ],
  },
  {
    day: 14,
    week: 2,
    title: 'Revise a segunda semana',
    category: 'Revisões',
    objective: 'Avaliar constância, conforto físico e eventuais dúvidas antes de iniciar a terceira semana.',
    readingDurationLabel: '3 min de leitura',
    sections: [
      {
        heading: 'Metade da jornada educativa',
        paragraphs: [
          'Ao concluir a segunda semana, vale olhar para trás com objetividade. Você revisitou os fundamentos, leu orientações de prática segura, observou esforços musculares desnecessários e explorou formas mais calmas de lidar com preocupação e diálogo.',
          'O ponto principal desta revisão não é medir quantos dias perfeitos você teve, mas verificar seu conforto físico e emocional ao seguir o material. Observar o que funcionou bem na sua rotina ajuda a ajustar os próximos passos sem desgaste.',
        ],
      },
      {
        heading: 'Perguntas em aberto merecem atenção',
        paragraphs: [
          'Se algum tópico despertou dúvidas sobre sua saúde individual — por exemplo, uso de medicamentos contínuos, histórico de diabetes, hipertensão, alterações de sono ou cirurgias prévias — lembre-se de que nenhuma leitura substitui seu médico.',
          'Anote suas perguntas de forma objetiva para a próxima consulta de rotina. Levar dúvidas escritas costuma tornar o atendimento presencial mais produtivo e ajuda o profissional a orientar seu caso com segurança.',
        ],
      },
    ],
    activity: {
      title: 'Balanço da semana 2',
      description: 'Verifique três aspectos práticos do seu percurso até aqui.',
      type: 'reflection',
      steps: [
        'Consegui praticar o conteúdo com conforto físico, sem dor ou incômodo?',
        'Qual aula da Semana 2 gostaria de reler antes de avançar?',
        'Tenho alguma dúvida clínica que devo levar a um profissional de saúde?',
      ],
    },
    checklist: [
      'Verifiquei meu conforto físico ao longo das duas primeiras semanas.',
      'Anotei eventuais dúvidas para conversar com profissional habilitado, se necessário.',
    ],
  },
  {
    day: 15,
    week: 3,
    title: 'Intimidade sem metas rígidas',
    category: 'Confiança e comunicação',
    objective: 'Refletir sobre consentimento, conforto mútuo e redução da pressão por desempenho.',
    readingDurationLabel: '4 min de leitura',
    sections: [
      {
        heading: 'Sair do roteiro automático',
        paragraphs: [
          'Muitos homens aprendem desde cedo a enxergar a intimidade como uma sequência rígida com meta obrigatória de tempo, intensidade ou resultado. Com o amadurecimento, essa cobrança costuma gerar mais estresse do que prazer.',
          'Intimidade saudável se apoia em consentimento contínuo, conforto físico e liberdade para desacelerar ou mudar o ritmo. Quando não há obrigação de provar nada, o corpo tende a responder com menos tensão defensiva e mais tranquilidade.',
        ],
      },
      {
        heading: 'Presença vale mais do que performance',
        paragraphs: [
          'Valorizar o toque sem pressa, a escuta e a tranquilidade compartilhada tira o foco exclusivo de um único desfecho. Muitas vezes, a sensação de intimidade cresce justamente quando ambos se sentem à vontade para aproveitar o caminho, sem cronômetro mental.',
          'Esse ajuste de perspectiva não promete alterações fisiológicas específicas nem resultados garantidos, mas frequentemente diminui a ansiedade antecipatória e melhora a experiência emocional de quem participa.',
        ],
      },
    ],
    activity: {
      title: 'Reflexão sobre ritmo e conforto',
      description: 'Observe quais expectativas rígidas você costuma carregar para o momento íntimo.',
      type: 'reflection',
      steps: [
        'Reconheça uma ideia rígida sobre desempenho que gera pressão desnecessária.',
        'Substitua mentalmente a palavra "meta" por "conforto e presença".',
        'Lembre-se de que consentimento e bem-estar mútuo vêm sempre antes de qualquer roteiro.',
      ],
    },
    checklist: [
      'Refleti sobre o impacto das metas rígidas na intimidade.',
      'Reafirmei a prioridade do consentimento e do conforto mútuo.',
    ],
  },
  {
    day: 16,
    week: 3,
    title: 'Pausas e comunicação',
    category: 'Confiança e comunicação',
    objective: 'Saber como comunicar a necessidade de pausa ou ajuste de ritmo com naturalidade e respeito.',
    readingDurationLabel: '4 min de leitura',
    sections: [
      {
        heading: 'Pausar não significa encerrar com tensão',
        paragraphs: [
          'Em momentos de cansaço, desconforto ou ansiedade passageira, tentar insistir no mesmo ritmo por vergonha costuma aumentar a frustração. Fazer uma pausa breve para respirar, beber água ou apenas conversar pode aliviar a pressão imediatamente.',
          'Comunicar uma pausa de forma tranquila evita que a outra pessoa interprete o silêncio como rejeição ou desinteresse, preservando o cuidado e a confiança entre vocês.',
        ],
      },
      {
        heading: 'Clareza simples e direta',
        paragraphs: [
          'Frases curtas funcionam melhor do que longas justificativas ou pedidos de desculpa repetidos. Dizer "vamos desacelerar um pouco para eu respirar" ou "prefiro fazer uma pausa e ficar aqui abraçado com você" mantém a proximidade e o respeito pelo limite do momento, de forma consentida por ambos.',
          'Combinar previamente que qualquer pausa é bem-vinda tira o peso do improviso. Quando há confiança para ajustar o ritmo, o momento íntimo se torna mais seguro e confortável para os dois lados.',
        ],
      },
    ],
    activity: {
      title: 'Treino mental de comunicação de pausa',
      description: 'Escolha uma frase que soe natural para o seu vocabulário.',
      type: 'communication',
      steps: [
        '"Vamos diminuir o ritmo um pouco, quero aproveitar com calma."',
        '"Preciso de uma pequena pausa para respirar e ficar mais confortável."',
        '"Hoje estou mais cansado, quero priorizar ficarmos juntos sem pressa."',
      ],
    },
    checklist: [
      'Entendi que pausar com clareza protege o conforto e a conexão.',
      'Escolhi uma forma natural de comunicar pausas quando precisar.',
    ],
  },
  {
    day: 17,
    week: 3,
    title: 'Aprenda a reconhecer limites',
    category: 'Primeiros passos',
    objective: 'Identificar sinais para interromper atividades e situações em que a avaliação médica é indispensável.',
    readingDurationLabel: '4 min de leitura',
    sections: [
      {
        heading: 'Quando parar e buscar orientação',
        paragraphs: [
          'Um programa educativo ajuda na compreensão do corpo e na organização de hábitos, mas existem limites claros. Você deve interromper qualquer prática corporal se sentir dor, queimação, dormência, cãibra persistente ou piora de sintomas urinários.',
          'Dificuldades recentes ou persistentes na função erétil, alterações no desejo, dor na ejaculação ou mudanças urinárias merecem avaliação médica presencial, pois podem estar associadas a fatores vasculares, metabólicos, hormonais ou medicamentosos tratáveis.',
        ],
      },
      {
        heading: 'Cuidados especiais e urgências',
        paragraphs: [
          'Homens que passaram por cirurgia pélvica ou prostática, ou que convivem com condições clínicas específicas, devem seguir rigorosamente as recomendações do cirurgião ou fisioterapeuta antes de realizar qualquer exercício. Nunca suspenda nem altere medicamentos prescritos por conta própria.',
          'Em situações agudas graves — como dor pélvica intensa súbita, febre com dificuldade urinária ou uma ereção dolorosa ou persistente por mais de quatro horas — procure atendimento médico de urgência imediatamente, sem esperar o quadro passar sozinho.',
        ],
      },
    ],
    activity: {
      title: 'Revisão da página de Segurança',
      description: 'Acesse o resumo de segurança para manter essas referências sempre à mão.',
      type: 'checklist-guide',
      steps: [
        'Confirme que você sabe reconhecer sinais de pausa imediata.',
        'Lembre-se de não alterar medicações contínuas sem orientação médica.',
        'Tenha clareza sobre sinais que exigem pronto atendimento médico.',
      ],
      cautionNote: 'Ereção com duração superior a 4 horas ou dor aguda intensa requer atendimento médico de urgência.',
    },
    checklist: [
      'Sei quando devo interromper práticas por desconforto ou piora.',
      'Entendi a importância de avaliação médica para sintomas persistentes ou recentes.',
      'Conheço os sinais que exigem atendimento de urgência.',
    ],
  },
  {
    day: 18,
    week: 3,
    title: 'Como lidar com um dia difícil',
    category: 'Confiança e comunicação',
    objective: 'Evitar compensações excessivas após falhas percebidas e não tratar dias difíceis como fracasso.',
    readingDurationLabel: '3 min de leitura',
    sections: [
      {
        heading: 'Oscilações fazem parte da vida real',
        paragraphs: [
          'Haverá dias de sono ruim, estresse no trabalho, cansaço físico ou frustração íntima. Nesses momentos, um impulso comum é tentar "compensar" dobrando práticas físicas no dia seguinte ou se criticando com dureza.',
          'Compensar com excesso de esforço corporal não acelera resultados e ainda aumenta o risco de tensão muscular e fadiga. Um dia difícil é apenas um evento isolado dentro de um contexto amplo, não uma sentença sobre quem você é.',
        ],
      },
      {
        heading: 'O que fazer no dia seguinte',
        paragraphs: [
          'Em vez de exigir mais força do corpo, volte ao básico: hidrate-se, cuide do descanso possível, faça alguns ciclos de respiração confortável e siga o próximo passo simples quando estiver pronto.',
          'Se notar que dias difíceis têm acontecido com muita frequência ou vêm acompanhados de desânimo persistente, considere conversar com um médico ou psicólogo. Tratar contratempos com serenidade e apoio adequado sustenta sua qualidade de vida no longo prazo.',
        ],
      },
    ],
    activity: {
      title: 'Roteiro de recomeço calmo',
      description: 'Três atitudes simples para usar sempre que tiver um dia desgastante.',
      type: 'reflection',
      steps: [
        'Evite dobrar práticas ou exigir esforço extra como forma de compensação.',
        'Reduza o ritmo por um dia, priorizando sono, alimentação regular e pausa curta.',
        'Retome na aula seguinte ou releia o Protocolo de tranquilidade em Materiais.',
      ],
    },
    checklist: [
      'Compreendi que oscilações não significam fracasso pessoal.',
      'Sei que não devo compensar um dia difícil com esforço físico excessivo.',
    ],
  },
  {
    day: 19,
    week: 3,
    title: 'Volte ao conteúdo que precisa',
    category: 'Revisões',
    objective: 'Selecionar na biblioteca as aulas mais relevantes para a sua fase atual.',
    readingDurationLabel: '3 min de leitura',
    sections: [
      {
        heading: 'Aprendizado personalizado pela escolha consciente',
        paragraphs: [
          'Embora o currículo seja igual para todos, cada homem percebe áreas diferentes em que precisa de mais clareza. Alguns se beneficiam muito ao reler sobre tensão e relaxamento; outros encontram mais valor nas aulas de comunicação e manejo de preocupação.',
          'Rever uma aula já concluída não é voltar atrás: é consolidar o que faz diferença prática no seu cotidiano e respeitar o seu momento atual sem pressa.',
        ],
      },
      {
        heading: 'Como usar a biblioteca a seu favor',
        paragraphs: [
          'Na aba "Aulas", você pode filtrar por tema — como Respiração e tensão ou Confiança e comunicação — e abrir diretamente o conteúdo de que precisa em poucos segundos. Use essa liberdade sempre que surgir uma dúvida específica no cotidiano.',
          'Você também pode combinar a releitura de uma aula com os guias da aba "Materiais", mantendo apenas o que realmente ajuda sua rotina atual. Revisar com foco economiza tempo e evita sobrecarga de informação.',
        ],
      },
    ],
    activity: {
      title: 'Escolha duas aulas para revisão',
      description: 'Identifique quais temas merecem uma segunda leitura na sua rotina.',
      type: 'checklist-guide',
      steps: [
        'Escolha uma aula ligada ao corpo ou à respiração (ex.: Dias 2, 3, 4 ou 10).',
        'Escolha uma aula ligada à mente ou à comunicação (ex.: Dias 11, 12, 15 ou 16).',
        'Reserve 5 minutos nos próximos dias para reler uma delas sem pressa.',
      ],
    },
    checklist: [
      'Identifiquei pelo menos duas aulas que valem releitura no meu momento atual.',
      'Sei usar os filtros da biblioteca na aba Aulas.',
    ],
  },
  {
    day: 20,
    week: 3,
    title: 'Organize a continuidade',
    category: 'Rotina de prática',
    objective: 'Montar uma rotina educativa editável após os 21 dias, sem aumentar intensidade de exercícios automaticamente.',
    readingDurationLabel: '4 min de leitura',
    sections: [
      {
        heading: 'Depois dos 21 dias, o ritmo fica mais leve',
        paragraphs: [
          'Concluir o cronograma inicial não significa que você precise manter leituras diárias para sempre, nem que deva passar a aumentar intensidade física semana após semana. Na verdade, após entender os conceitos centrais, uma rotina simples de manutenção costuma ser suficiente.',
          'Duas ou três pausas breves por semana para checar respiração, soltar tensão postural e rever um material educativo já ajudam a manter a consciência corporal viva sem pesar na agenda.',
        ],
      },
      {
        heading: 'Ajustável à sua vida real',
        paragraphs: [
          'Na aba "Materiais", na seção "Continuidade", você pode editar quantos dias por semana prefere reservar, o período do dia e o tema de foco. Não há penalidade se mudar esse plano conforme o trabalho, viagens ou família exigirem.',
          'O mais importante é preservar uma relação tranquila com o cuidado pessoal: horários possíveis, pausas conscientes e atenção aos limites do próprio corpo, sem cobranças automáticas ou aumento artificial de intensidade.',
        ],
      },
    ],
    activity: {
      title: 'Defina sua cadência de continuidade',
      description: 'Pense em uma frequência confortável que você consiga manter sem esforço.',
      type: 'schedule',
      steps: [
        'Escolha entre 2 a 4 dias por semana para uma pausa breve de atenção e leitura.',
        'Não aumente intensidade de práticas pélvicas por conta própria.',
        'Ajuste seu plano na seção Continuidade (aba Materiais) sempre que sua rotina mudar.',
      ],
    },
    checklist: [
      'Entendi que a continuidade deve ser leve e editável.',
      'Sei que não devo escalonar intensidade de exercícios automaticamente.',
    ],
  },
  {
    day: 21,
    week: 3,
    title: 'Revise sua experiência',
    category: 'Revisões',
    objective: 'Consolidar o que foi concluído até aqui e planejar os próximos passos, incluindo avaliação profissional quando indicada.',
    readingDurationLabel: '4 min de leitura',
    sections: [
      {
        heading: 'Um fechamento realista e sereno',
        paragraphs: [
          'Chegar ao Dia 21 — no seu ritmo e conforme sua disponibilidade — é uma oportunidade para reconhecer o tempo dedicado ao próprio cuidado. Ao longo deste percurso, você explorou a função do assoalho pélvico, a importância do relaxamento, a respiração confortável, o manejo da pressão interna e o diálogo respeitoso.',
          'Lembre-se de que o aprendizado não termina hoje: todas as aulas e os quatro guias de apoio continuam acessíveis neste aplicativo enquanto ele estiver disponível na sua conta ou dispositivo.',
        ],
      },
      {
        heading: 'Próximos passos responsáveis',
        paragraphs: [
          'Continue observando o que traz conforto e leveza ao seu cotidiano. Se você notar que ainda restam dificuldades físicas persistentes, dor, dúvidas sobre medicamentos ou necessidade de um plano corporal específico, o próximo passo mais inteligente e seguro é agendar uma avaliação com urologista ou fisioterapeuta pélvico.',
          'Cuidar da saúde aos 40+ é um sinal de maturidade e responsabilidade consigo mesmo.',
        ],
      },
    ],
    activity: {
      title: 'Síntese pessoal de encerramento',
      description: 'Veja seus números reais na aba Progresso e defina seu próximo passo prático.',
      type: 'reflection',
      steps: [
        'Confira na aba Progresso quais aulas você concluiu e quais ainda deseja visitar.',
        'Salve na aba Materiais os tópicos que mais fizeram sentido para você.',
        'Se houver necessidade clínica, leve suas observações a uma consulta médica.',
      ],
    },
    checklist: [
      'Revisei minha trajetória educativa até aqui.',
      'Sei onde consultar os materiais de apoio e a página de Segurança sempre que precisar.',
      'Compreendi quando uma avaliação profissional presencial é o próximo passo adequado.',
    ],
  },
];
