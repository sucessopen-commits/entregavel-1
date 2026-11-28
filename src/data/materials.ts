import type { MaterialSectionData } from '../types/curriculum';

export const onboardingData = {
  title: 'Orientação inicial',
  subtitle: 'Antes de começar, veja como este espaço foi organizado para o seu ritmo.',
  disclaimer:
    'Este programa é educativo. Não substitui avaliação médica ou fisioterapêutica. Não altere medicamentos por conta própria.',
  items: [
    {
      heading: 'O que o aplicativo contém',
      body: 'Você encontra um roteiro de 21 dias com leituras curtas, atividades práticas de percepção e respiração, quatro guias de apoio na aba Materiais e orientações de segurança e comunicação.',
    },
    {
      heading: 'Como funciona o cronograma de 21 dias',
      body: 'Os 21 dias representam um plano sequencial de aprendizagem dividido em três semanas — não um prazo de tratamento clínico. Todos os dias já estão liberados para você estudar na ordem recomendada ou revisitar o que precisar.',
    },
    {
      heading: 'Como seu progresso é salvo',
      body: 'Nesta versão inicial, seu histórico de conclusão, marcações de checklist e horários preferidos ficam salvos apenas neste dispositivo (armazenamento local do navegador). Não coletamos nome, histórico médico, dados sexuais nem sincronizamos entre aparelhos.',
    },
    {
      heading: 'Como usar os materiais',
      body: 'Leia uma aula por vez, sem pressa. Use a aba Aulas para filtrar por tema e a aba Materiais para consultar guias práticos sobre rotina alimentar, tranquilidade, preparação noturna sem pressão e continuidade.',
    },
    {
      heading: 'Quando buscar orientação profissional',
      body: 'Procure médico ou fisioterapeuta pélvico se tiver dor, sintomas urinários, dificuldades persistentes ou recentes, histórico de cirurgia pélvica ou dúvidas sobre medicamentos em uso.',
    },
  ],
};

export const safetyData = {
  title: 'Segurança e cuidados',
  subtitle: 'Referências objetivas para praticar com responsabilidade e saber quando procurar atendimento.',
  mandatoryStatement:
    'Este programa é educativo. Não substitui avaliação médica ou fisioterapêutica. Não altere medicamentos por conta própria.',
  points: [
    {
      heading: 'Interrompa diante de dor ou piora de sintomas',
      body: 'Nenhuma leitura ou atividade corporal proposta aqui deve causar dor, ardência, câimbra, tontura ou piora de sintomas urinários ou pélvicos. Se qualquer desconforto surgir, pare imediatamente e descanse.',
    },
    {
      heading: 'Avaliação para dificuldades persistentes ou recentes',
      body: 'Mudanças persistentes ou de início recente na resposta erétil, no desejo, no controle urinário ou no conforto durante a ejaculação merecem consulta médica presencial. Diversas causas tratáveis — vasculares, metabólicas, hormonais, emocionais ou ligadas a remédios — só podem ser avaliadas em consultório.',
    },
    {
      heading: 'Atenção após cirurgias e em condições médicas',
      body: 'Se você passou por cirurgia prostática, pélvica ou abdominal, ou convive com doenças cardíacas, neurológicas ou dor pélvica crônica, siga apenas as instruções do seu médico ou fisioterapeuta antes de iniciar exercícios físicos na região.',
    },
    {
      heading: 'Quando procurar atendimento médico de urgência',
      body: 'Procure pronto atendimento médico imediatamente em caso de dor pélvica ou testicular aguda e intensa, febre associada a dificuldade ou dor para urinar, sangue na urina com mal-estar importante ou uma ereção persistente ou dolorosa com duração superior a quatro horas.',
    },
  ],
};

export const materialsData: MaterialSectionData[] = [
  {
    id: 'alimentacao',
    title: 'Guia de alimentação',
    subtitle: 'Organização prática de refeições, hidratação e equilíbrio cotidiano.',
    intro:
      'Uma rotina alimentar equilibrada contribui para disposição física, saúde cardiovascular e qualidade do sono — pilares importantes do bem-estar geral após os 40 anos.',
    educationalNotice:
      'Conteúdo educativo geral. Não propõe alimentos milagrosos, receitas afrodisíacas, prescrição de suplementos, dietas restritivas nem promessas de alteração hormonal.',
    blocks: [
      {
        heading: 'Prato equilibrado sem complicação',
        paragraphs: [
          'Em vez de buscar fórmulas especiais ou cortar grupos inteiros de alimentos sem necessidade clínica, priorize regularidade e variedade ao longo da semana.',
          'Uma referência prática nas refeições principais é dividir visualmente o prato entre vegetais variados, uma fonte de proteína (como feijão, ovos, peixes, aves ou carnes magras) e uma porção moderada de carboidratos simples ou integrais (como arroz, batata, mandioca ou massas).',
        ],
        bullets: [
          'Inclua frutas, legumes e verduras de cores diferentes conforme sua preferência e orçamento.',
          'Prefira preparações cozidas, assadas ou grelhadas no dia a dia, deixando frituras e ultraprocessados para ocasiões eventuais.',
          'Evite passar longas horas sem comer e depois fazer refeições muito pesadas tarde da noite, o que costuma atrapalhar o sono.',
        ],
      },
      {
        heading: 'Hidratação distribuída ao longo do dia',
        paragraphs: [
          'Beber água em pequenos volumes ao longo da manhã e da tarde favorece o funcionamento intestinal, a disposição e o conforto urinário. Concentrar muita água apenas perto da hora de dormir pode fragmentar o sono por idas ao banheiro.',
        ],
        bullets: [
          'Mantenha uma garrafa visível na mesa de trabalho ou perto de onde você passa o dia.',
          'Observe a cor da urina como referência prática simples: tons amarelo-claros costumam indicar boa hidratação na maioria das pessoas saudáveis.',
          'Se você tem restrição hídrica por orientação cardiológica ou renal, siga estritamente a recomendação do seu médico.',
        ],
      },
      {
        heading: 'Organização realista da semana',
        paragraphs: [
          'Planejar duas ou três refeições básicas com antecedência evita decisões apressadas nos dias de maior cansaço. Pequenos ajustes sustentáveis — reduzir excesso de álcool à noite e moderar cafeína após o meio da tarde — costumam ajudar mais o descanso e o bem-estar do que qualquer suplemento vendido com promessas exageradas.',
        ],
      },
    ],
  },
  {
    id: 'tranquilidade',
    title: 'Protocolo de tranquilidade',
    subtitle: 'Respiração confortável, aterramento e manejo da autocrítica.',
    intro:
      'Quando a mente entra em modo de cobrança ou pressa, o corpo tende a enrijecer. Este protocolo reúne passos curtos para diminuir a tensão momentânea.',
    educationalNotice:
      'Apoio educativo de bem-estar. Não constitui psicoterapia nem tratamento para transtornos de ansiedade. Busque profissional de saúde mental se a ansiedade causar sofrimento intenso ou contínuo.',
    blocks: [
      {
        heading: '1. Respiração confortável sem forçar',
        paragraphs: [
          'Sente-se ou apoie as costas. Inspire pelo nariz de forma suave até sentir o abdômen se expandir levemente, sem erguer os ombros. Solte o ar devagar pela boca ou pelo nariz, sem prender a respiração em nenhum momento. Repita de 4 a 6 ciclos no seu ritmo.',
        ],
      },
      {
        heading: '2. Aterramento sensorial no presente',
        paragraphs: [
          'Se pensamentos acelerados insistirem, direcione a atenção para três sensações físicas neutras: o peso dos pés apoiados no chão, o contato das costas no encosto e a temperatura do ar entrando pelas narinas.',
        ],
      },
      {
        heading: '3. Reconhecer pressão e autocrítica',
        paragraphs: [
          'Observe frases internas severas como "preciso dar conta agora" ou "não posso falhar". Reconhecer esse diálogo interno como um hábito de cobrança — e não como uma verdade absoluta — ajuda a baixar o nível de alerta.',
        ],
      },
      {
        heading: '4. Comunicação simples em momentos de tensão',
        paragraphs: [
          'Quando estiver com sua parceria e notar pressa ou desconforto, use uma frase curta na primeira pessoa: "Quero ir com mais calma hoje para aproveitar melhor nosso tempo juntos." Falar cedo evita acumular tensão em silêncio.',
        ],
      },
    ],
  },
  {
    id: 'modo-noite',
    title: 'Modo Noite',
    subtitle: 'Preparação breve de ambiente, descanso corporal e ausência de pressão.',
    intro:
      'Um roteiro calmo de poucos minutos para encerrar o ritmo acelerado do dia, soltar tensões acumuladas e lembrar que intimidade não é prova de desempenho.',
    educationalNotice:
      'Não é uma técnica de estímulo sexual nem garantia de desempenho. Não realize contrações pélvicas intensas antes da relação sexual.',
    blocks: [
      {
        heading: 'Princípios do Modo Noite',
        paragraphs: [
          'Ao final do dia, cansaço físico, telas brilhantes e preocupações pendentes competem com o conforto. Preparar o ambiente reduz estímulos desnecessários e ajuda você a estar presente.',
          'Em qualquer encontro íntimo, consentimento explícito, respeito mútuo e liberdade para parar ou apenas descansar juntos são inegociáveis.',
        ],
      },
    ],
    checklist: [
      'Reduzir iluminação forte e silenciar notificações do celular.',
      'Fazer 3 a 5 respirações confortáveis, sem prender o ar.',
      'Soltar conscientemente mandíbula, ombros, abdômen e glúteos.',
      'Lembrar que não há obrigação de performance ou meta de tempo.',
      'Priorizar diálogo tranquilo, conforto físico e consentimento mútuo.',
    ],
  },
  {
    id: 'continuidade',
    title: 'Continuidade',
    subtitle: 'Como revisar aulas, ajustar sua rotina editável e reconhecer quando pedir ajuda.',
    intro:
      'Após completar o percurso inicial de 21 dias — ou sempre que quiser adaptar o ritmo — você pode manter uma prática educativa enxuta e sustentável.',
    educationalNotice:
      'A continuidade não envolve aumentar carga, intensidade ou número de contrações automaticamente. Mantenha o foco em conforto e constância realista.',
    blocks: [
      {
        heading: 'Como revisitar aulas de forma objetiva',
        paragraphs: [
          'Use a aba Aulas para localizar rapidamente o tema de que precisa no momento: Respiração e tensão quando o dia estiver pesado; Confiança e comunicação antes de uma conversa importante; Corpo e percepção quando quiser relembrar postura e soltura.',
        ],
      },
      {
        heading: 'Quando buscar apoio adicional',
        paragraphs: [
          'Conteúdos educativos gerais cumprem bem o papel de informar e orientar hábitos simples. Entretanto, se persistirem dúvidas sobre sua função erétil, dor pélvica, sintomas urinários, uso de medicamentos ou sofrimento emocional, procure um urologista, fisioterapeuta pélvico ou psicólogo qualificado.',
        ],
      },
    ],
  },
];
