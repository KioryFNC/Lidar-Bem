import { UserData, MentalDisorder, Game, QuizQuestion } from './types';

// Dados dos transtornos mentais
export const mentalDisorders: MentalDisorder[] = [
  {
    id: 'tdah',
    name: 'TDAH',
    description: 'O Transtorno do Déficit de Atenção com Hiperatividade é uma condição neurobiológica que afeta a capacidade de concentração, controle de impulsos e regulação da atividade.',
    symptoms: [
      'Dificuldade para manter atenção em tarefas',
      'Impulsividade e dificuldade para esperar',
      'Hiperatividade ou inquietação constante',
      'Desorganização e esquecimentos frequentes',
      'Dificuldade para seguir instruções'
    ],
    tips: [
      'Estabeleça rotinas claras e consistentes',
      'Use lembretes visuais e alarmes',
      'Divida tarefas grandes em etapas menores',
      'Ofereça pausas regulares durante atividades',
      'Celebre pequenas conquistas e progressos'
    ],
    resources: [
      'Terapia comportamental cognitiva',
      'Medicação quando indicada por especialista',
      'Técnicas de organização e planejamento',
      'Exercícios físicos regulares',
      'Apoio psicopedagógico especializado'
    ]
  },
  {
    id: 'tea',
    name: 'TEA (Autismo)',
    description: 'O Transtorno do Espectro Autista é uma condição neurológica que afeta a comunicação, interação social e comportamento, manifestando-se de forma única em cada pessoa.',
    symptoms: [
      'Dificuldades na comunicação verbal e não-verbal',
      'Desafios na interação social',
      'Comportamentos repetitivos ou estereotipados',
      'Sensibilidade sensorial aumentada ou diminuída',
      'Necessidade de rotinas e previsibilidade'
    ],
    tips: [
      'Mantenha rotinas previsíveis e estruturadas',
      'Use comunicação clara e direta',
      'Respeite as necessidades sensoriais',
      'Ofereça tempo para processamento',
      'Valorize os interesses especiais da pessoa'
    ],
    resources: [
      'Terapia ABA (Análise do Comportamento Aplicada)',
      'Fonoaudiologia especializada',
      'Terapia ocupacional',
      'Psicoterapia adaptada',
      'Suporte educacional especializado'
    ]
  },
  {
    id: 'ansiedade',
    name: 'Transtornos de Ansiedade',
    description: 'Os transtornos de ansiedade envolvem preocupação excessiva, medo e sintomas físicos que interferem no dia a dia, podendo incluir ansiedade generalizada, fobias e pânico.',
    symptoms: [
      'Preocupação excessiva e persistente',
      'Sintomas físicos como palpitações e sudorese',
      'Evitamento de situações temidas',
      'Tensão muscular e inquietação',
      'Dificuldades de concentração'
    ],
    tips: [
      'Pratique técnicas de respiração profunda',
      'Mantenha uma rotina de exercícios',
      'Limite o consumo de cafeína',
      'Use técnicas de relaxamento',
      'Busque apoio profissional quando necessário'
    ],
    resources: [
      'Terapia cognitivo-comportamental',
      'Técnicas de mindfulness e meditação',
      'Medicação ansiolítica quando indicada',
      'Grupos de apoio',
      'Atividades físicas regulares'
    ]
  },
  {
    id: 'depressao',
    name: 'Depressão',
    description: 'A depressão é um transtorno de humor caracterizado por tristeza persistente, perda de interesse e energia, afetando significativamente a qualidade de vida.',
    symptoms: [
      'Tristeza profunda e persistente',
      'Perda de interesse em atividades prazerosas',
      'Fadiga e falta de energia',
      'Alterações no sono e apetite',
      'Sentimentos de culpa ou inutilidade'
    ],
    tips: [
      'Mantenha conexões sociais ativas',
      'Estabeleça pequenas metas diárias',
      'Pratique atividades que tragam prazer',
      'Mantenha uma rotina de sono regular',
      'Seja paciente e compassivo consigo mesmo'
    ],
    resources: [
      'Psicoterapia (várias abordagens)',
      'Medicação antidepressiva quando indicada',
      'Atividades físicas regulares',
      'Grupos de apoio',
      'Técnicas de autocuidado'
    ]
  },
  {
    id: 'bipolaridade',
    name: 'Transtorno Bipolar',
    description: 'O transtorno bipolar é caracterizado por alternância entre episódios de mania/hipomania e depressão, com períodos de estabilidade entre eles.',
    symptoms: [
      'Alternância entre episódios de euforia e depressão',
      'Mudanças extremas de energia e humor',
      'Impulsividade durante episódios maníacos',
      'Dificuldades de concentração',
      'Alterações significativas no sono'
    ],
    tips: [
      'Monitore mudanças de humor regularmente',
      'Mantenha uma rotina de sono consistente',
      'Evite álcool e drogas',
      'Identifique gatilhos pessoais',
      'Tenha um plano de crise preparado'
    ],
    resources: [
      'Estabilizadores de humor',
      'Psicoterapia especializada',
      'Monitoramento médico regular',
      'Educação sobre o transtorno',
      'Rede de apoio familiar e social'
    ]
  },
  {
    id: 'esquizofrenia',
    name: 'Esquizofrenia',
    description: 'A esquizofrenia é um transtorno mental complexo que afeta o pensamento, percepção e comportamento, requerendo tratamento especializado e suporte contínuo.',
    symptoms: [
      'Alucinações auditivas ou visuais',
      'Delírios e pensamentos desorganizados',
      'Dificuldades na fala e comunicação',
      'Diminuição da motivação e energia',
      'Isolamento social progressivo'
    ],
    tips: [
      'Mantenha adesão rigorosa ao tratamento',
      'Crie um ambiente calmo e estruturado',
      'Evite situações de muito estresse',
      'Mantenha comunicação clara e simples',
      'Busque sinais precoces de recaída'
    ],
    resources: [
      'Medicação antipsicótica',
      'Psicoterapia especializada',
      'Reabilitação psicossocial',
      'Suporte familiar',
      'Acompanhamento psiquiátrico regular'
    ]
  },
  {
    id: 'personalidade',
    name: 'Transtornos de Personalidade',
    description: 'Os transtornos de personalidade envolvem padrões persistentes de pensamento, sentimento e comportamento que diferem das expectativas culturais.',
    symptoms: [
      'Padrões rígidos de pensamento e comportamento',
      'Dificuldades nos relacionamentos interpessoais',
      'Instabilidade emocional',
      'Problemas de autoimagem',
      'Comportamentos impulsivos ou evitantes'
    ],
    tips: [
      'Pratique a autocompaixão regularmente',
      'Desenvolva habilidades de regulação emocional',
      'Trabalhe na comunicação assertiva',
      'Estabeleça limites saudáveis',
      'Busque terapia especializada'
    ],
    resources: [
      'Terapia dialético-comportamental (DBT)',
      'Terapia cognitivo-comportamental',
      'Grupos de habilidades sociais',
      'Medicação para sintomas específicos',
      'Suporte psicossocial contínuo'
    ]
  },
  {
    id: 'alimentares',
    name: 'Transtornos Alimentares',
    description: 'Os transtornos alimentares envolvem perturbações graves nos comportamentos alimentares e preocupações excessivas com peso, forma corporal e comida.',
    symptoms: [
      'Preocupação excessiva com peso e forma corporal',
      'Comportamentos alimentares restritivos ou compulsivos',
      'Distorção da imagem corporal',
      'Rituais rígidos relacionados à comida',
      'Isolamento social durante refeições'
    ],
    tips: [
      'Promova uma relação saudável com a comida',
      'Evite comentários sobre peso ou aparência',
      'Encoraje atividades não relacionadas à comida',
      'Busque ajuda profissional especializada',
      'Ofereça apoio emocional constante'
    ],
    resources: [
      'Terapia nutricional especializada',
      'Psicoterapia individual e familiar',
      'Acompanhamento médico regular',
      'Grupos de apoio',
      'Internação quando necessária'
    ]
  }
];

// Jogos educativos
export const games: Game[] = [
  {
    id: 'memory-emotions',
    title: 'Memória das Emoções',
    description: 'Jogo de memória para identificar e nomear diferentes emoções, desenvolvendo inteligência emocional.',
    category: 'Emocional',
    difficulty: 'easy'
  },
  {
    id: 'breathing-garden',
    title: 'Jardim da Respiração',
    description: 'Exercícios de respiração guiada em um ambiente virtual relaxante para reduzir ansiedade.',
    category: 'Relaxamento',
    difficulty: 'easy'
  },
  {
    id: 'social-scenarios',
    title: 'Cenários Sociais',
    description: 'Simulações de situações sociais para praticar habilidades de comunicação e interação.',
    category: 'Social',
    difficulty: 'medium'
  },
  {
    id: 'focus-trainer',
    title: 'Treinador de Foco',
    description: 'Exercícios de atenção e concentração especialmente desenvolvidos para pessoas com TDAH.',
    category: 'Concentração',
    difficulty: 'medium'
  },
  {
    id: 'mood-tracker',
    title: 'Rastreador de Humor',
    description: 'Ferramenta interativa para monitorar e compreender padrões de humor ao longo do tempo.',
    category: 'Autoconhecimento',
    difficulty: 'easy'
  },
  {
    id: 'sensory-explorer',
    title: 'Explorador Sensorial',
    description: 'Atividades para explorar e regular respostas sensoriais, ideal para pessoas no espectro autista.',
    category: 'Sensorial',
    difficulty: 'medium'
  },
  {
    id: 'routine-builder',
    title: 'Construtor de Rotinas',
    description: 'Jogo para criar e manter rotinas saudáveis, promovendo organização e bem-estar.',
    category: 'Organização',
    difficulty: 'hard'
  },
  {
    id: 'mindfulness-quest',
    title: 'Jornada Mindfulness',
    description: 'Aventura interativa que ensina técnicas de mindfulness e presença plena.',
    category: 'Mindfulness',
    difficulty: 'hard'
  }
];

// Quiz expandido com 15 perguntas
export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Como você se sente na maior parte dos dias?',
    options: [
      'Muito bem, com energia e motivação',
      'Bem, com alguns altos e baixos normais',
      'Neutro, sem grandes variações',
      'Triste ou desanimado frequentemente',
      'Muito mal, com dificuldades constantes'
    ]
  },
  {
    id: 2,
    question: 'Com que frequência você se sente ansioso ou preocupado?',
    options: [
      'Raramente ou nunca',
      'Ocasionalmente, em situações específicas',
      'Algumas vezes por semana',
      'Quase todos os dias',
      'Constantemente, é difícil relaxar'
    ]
  },
  {
    id: 3,
    question: 'Como está sua qualidade de sono?',
    options: [
      'Durmo muito bem, 7-8 horas por noite',
      'Geralmente durmo bem, com raras exceções',
      'Durmo razoavelmente, mas poderia ser melhor',
      'Tenho dificuldades para dormir regularmente',
      'Meu sono é muito problemático'
    ]
  },
  {
    id: 4,
    question: 'Você tem dificuldades de concentração ou foco?',
    options: [
      'Não, consigo me concentrar facilmente',
      'Raramente tenho problemas de concentração',
      'Às vezes tenho dificuldades, mas é manejável',
      'Frequentemente tenho problemas para focar',
      'Tenho grandes dificuldades de concentração'
    ]
  },
  {
    id: 5,
    question: 'Como você lida com mudanças na rotina?',
    options: [
      'Adoro mudanças, me adaptam facilmente',
      'Lido bem com mudanças planejadas',
      'Prefiro rotina, mas me adapto quando necessário',
      'Mudanças me causam desconforto significativo',
      'Tenho muita dificuldade com qualquer mudança'
    ]
  },
  {
    id: 6,
    question: 'Você toma algum medicamento regularmente?',
    options: [
      'Não tomo nenhum medicamento',
      'Tomo vitaminas ou suplementos ocasionalmente',
      'Tomo medicamentos para condições físicas',
      'Tomo medicamentos para saúde mental',
      'Tomo múltiplos medicamentos diariamente'
    ]
  },
  {
    id: 7,
    question: 'Se você toma medicamentos, como é sua organização com eles?',
    options: [
      'Não se aplica - não tomo medicamentos',
      'Lembro facilmente, nunca esqueço',
      'Às vezes esqueço, mas não é um problema grande',
      'Frequentemente esqueço ou confundo horários',
      'Tenho muita dificuldade para me organizar'
    ]
  },
  {
    id: 8,
    question: 'Com que frequência você se sente sobrecarregado?',
    options: [
      'Raramente me sinto sobrecarregado',
      'Ocasionalmente, em períodos de muito trabalho',
      'Algumas vezes por mês',
      'Várias vezes por semana',
      'Quase constantemente me sinto sobrecarregado'
    ]
  },
  {
    id: 9,
    question: 'Como são seus relacionamentos interpessoais?',
    options: [
      'Tenho relacionamentos muito satisfatórios',
      'Geralmente me relaciono bem com outros',
      'Tenho alguns relacionamentos bons',
      'Tenho dificuldades nos relacionamentos',
      'Evito relacionamentos ou tenho muitos conflitos'
    ]
  },
  {
    id: 10,
    question: 'Você sente necessidade de apoio profissional?',
    options: [
      'Não sinto necessidade no momento',
      'Talvez no futuro, mas não agora',
      'Estou considerando buscar ajuda',
      'Sinto que preciso de apoio profissional',
      'Preciso urgentemente de ajuda especializada'
    ]
  },
  {
    id: 11,
    question: 'Como você avalia seu nível de energia no dia a dia?',
    options: [
      'Tenho muita energia e disposição',
      'Minha energia é boa na maior parte do tempo',
      'Tenho energia suficiente para as atividades básicas',
      'Frequentemente me sinto cansado ou sem energia',
      'Tenho muito pouca energia para atividades diárias'
    ]
  },
  {
    id: 12,
    question: 'Você tem interesse em jogos educativos para bem-estar mental?',
    options: [
      'Não tenho interesse em jogos',
      'Talvez, dependendo do tipo de jogo',
      'Tenho algum interesse, mas não é prioridade',
      'Sim, acredito que jogos podem ajudar',
      'Tenho muito interesse, seria muito útil'
    ]
  },
  {
    id: 13,
    question: 'Qual sua principal dificuldade no momento?',
    options: [
      'Não tenho dificuldades significativas',
      'Questões menores de organização ou rotina',
      'Problemas moderados de humor ou ansiedade',
      'Dificuldades importantes que afetam meu dia a dia',
      'Múltiplas dificuldades que me sobrecarregam'
    ]
  },
  {
    id: 14,
    question: 'Você gostaria de ter acesso a uma IA especializada para tirar dúvidas?',
    options: [
      'Não tenho interesse em IA',
      'Talvez, mas prefiro ajuda humana',
      'Seria interessante como complemento',
      'Sim, seria muito útil ter esse suporte',
      'Definitivamente, preciso de suporte constante'
    ]
  },
  {
    id: 15,
    question: 'Como você se sente sobre investir em seu bem-estar mental?',
    options: [
      'Não vejo necessidade de investir no momento',
      'Investiria apenas se fosse muito barato',
      'Consideraria investir um valor moderado',
      'Estou disposto a investir para melhorar',
      'Vejo como prioridade e investiria o necessário'
    ]
  }
];

/**
 * Função avançada para gerar análise humanitária e empática de transtornos personalizados
 * Analisa o transtorno, descrição e sintomas fornecidos pelo usuário e gera:
 * - Dicas práticas de autogestão (tratamento)
 * - Orientações para conversas de apoio (terceiros)
 * - Informações breves sobre o transtorno
 */
export const generateHumanitarianAnalysis = (
  disorderName: string,
  description: string,
  symptoms: string,
  isForSelf: boolean
): {
  selfCareTips: string[];
  supportGuidance: string[];
  disorderInfo: string;
  resources: string[];
} => {
  const lowerName = disorderName.toLowerCase();
  const lowerDesc = description.toLowerCase();
  const lowerSymptoms = symptoms.toLowerCase();

  // Análise contextual baseada em palavras-chave
  const hasAnxietyKeywords = lowerName.includes('ansiedade') || lowerDesc.includes('ansiedade') || lowerSymptoms.includes('ansioso');
  const hasDepressionKeywords = lowerName.includes('depressão') || lowerName.includes('depressao') || lowerDesc.includes('triste') || lowerSymptoms.includes('tristeza');
  const hasFocusKeywords = lowerName.includes('atenção') || lowerName.includes('concentração') || lowerSymptoms.includes('foco') || lowerSymptoms.includes('distração');
  const hasSocialKeywords = lowerName.includes('social') || lowerDesc.includes('interação') || lowerSymptoms.includes('isolamento');
  const hasLearningKeywords = lowerName.includes('aprendizagem') || lowerName.includes('dislexia') || lowerName.includes('discalculia');
  const hasSensoryKeywords = lowerName.includes('sensorial') || lowerDesc.includes('sensibilidade') || lowerSymptoms.includes('barulho');

  // Gerar dicas de autogestão personalizadas
  const selfCareTips: string[] = [];
  
  if (isForSelf) {
    // Dicas gerais humanitárias
    selfCareTips.push('Seja gentil e paciente consigo mesmo - a jornada de cuidado é única para cada pessoa');
    selfCareTips.push('Celebre pequenas vitórias diárias, por menores que pareçam');
    
    // Dicas específicas baseadas em sintomas
    if (hasAnxietyKeywords) {
      selfCareTips.push('Pratique técnicas de respiração profunda: inspire por 4 segundos, segure por 4, expire por 6');
      selfCareTips.push('Crie um "kit de conforto" com objetos que trazem calma (música, aromas, texturas)');
      selfCareTips.push('Limite a exposição a notícias e redes sociais quando se sentir sobrecarregado');
    }
    
    if (hasDepressionKeywords) {
      selfCareTips.push('Estabeleça uma rotina matinal simples, mesmo que seja apenas levantar e tomar água');
      selfCareTips.push('Mantenha contato com pelo menos uma pessoa de confiança regularmente');
      selfCareTips.push('Permita-se sentir sem julgamento - todos os sentimentos são válidos');
    }
    
    if (hasFocusKeywords) {
      selfCareTips.push('Use a técnica Pomodoro: 25 minutos de foco, 5 minutos de pausa');
      selfCareTips.push('Crie listas visuais e use alarmes para lembrar de tarefas importantes');
      selfCareTips.push('Organize seu espaço de trabalho/estudo para minimizar distrações');
    }
    
    if (hasSocialKeywords) {
      selfCareTips.push('Comece com interações pequenas e confortáveis, como mensagens de texto');
      selfCareTips.push('Pratique conversas em ambientes seguros antes de situações desafiadoras');
      selfCareTips.push('Lembre-se: não há problema em precisar de tempo sozinho para recarregar');
    }
    
    if (hasLearningKeywords) {
      selfCareTips.push('Explore diferentes métodos de aprendizagem (visual, auditivo, cinestésico)');
      selfCareTips.push('Use tecnologias assistivas sem vergonha - elas são ferramentas valiosas');
      selfCareTips.push('Divida tarefas complexas em etapas menores e mais gerenciáveis');
    }
    
    if (hasSensoryKeywords) {
      selfCareTips.push('Identifique seus gatilhos sensoriais e crie estratégias para lidar com eles');
      selfCareTips.push('Use fones com cancelamento de ruído ou óculos escuros quando necessário');
      selfCareTips.push('Crie um espaço pessoal calmo e confortável para momentos de sobrecarga');
    }
    
    // Dicas universais de autocuidado
    selfCareTips.push('Mantenha um diário de sentimentos para identificar padrões e gatilhos');
    selfCareTips.push('Pratique atividades que trazem alegria, mesmo que por poucos minutos ao dia');
    selfCareTips.push('Busque apoio profissional quando sentir necessidade - é um ato de coragem');
  }

  // Gerar orientações para apoio (terceiros)
  const supportGuidance: string[] = [];
  
  supportGuidance.push('Escute ativamente sem julgar - às vezes, apenas estar presente já é suficiente');
  supportGuidance.push('Valide os sentimentos da pessoa: "Eu entendo que isso é difícil para você"');
  supportGuidance.push('Pergunte como você pode ajudar, em vez de assumir o que é melhor');
  
  if (hasAnxietyKeywords) {
    supportGuidance.push('Durante crises de ansiedade, mantenha a calma e ofereça presença tranquilizadora');
    supportGuidance.push('Evite frases como "não precisa se preocupar" - reconheça a realidade do sentimento');
    supportGuidance.push('Ajude a pessoa a focar no presente com técnicas de grounding (5 sentidos)');
  }
  
  if (hasDepressionKeywords) {
    supportGuidance.push('Seja paciente - a recuperação não é linear e tem altos e baixos');
    supportGuidance.push('Ofereça ajuda prática: "Posso trazer uma refeição?" em vez de "Me avise se precisar"');
    supportGuidance.push('Mantenha contato regular, mesmo que a pessoa não responda imediatamente');
  }
  
  if (hasFocusKeywords) {
    supportGuidance.push('Dê instruções claras e diretas, uma de cada vez');
    supportGuidance.push('Seja paciente com esquecimentos - não é falta de cuidado ou interesse');
    supportGuidance.push('Ajude a criar sistemas de organização sem fazer tudo pela pessoa');
  }
  
  if (hasSocialKeywords) {
    supportGuidance.push('Respeite a necessidade de tempo sozinho sem levar para o lado pessoal');
    supportGuidance.push('Ofereça ambientes sociais menores e mais confortáveis');
    supportGuidance.push('Seja um "porto seguro" em situações sociais desafiadoras');
  }
  
  if (hasLearningKeywords) {
    supportGuidance.push('Celebre o esforço, não apenas os resultados');
    supportGuidance.push('Evite comparações com outras pessoas - cada um tem seu próprio ritmo');
    supportGuidance.push('Ofereça apoio prático: leitura em voz alta, resumos visuais, etc.');
  }
  
  if (hasSensoryKeywords) {
    supportGuidance.push('Respeite as necessidades sensoriais sem questionar ou minimizar');
    supportGuidance.push('Avise com antecedência sobre ambientes que podem ser desafiadores');
    supportGuidance.push('Crie espaços de escape quando a pessoa precisar se retirar');
  }
  
  supportGuidance.push('Eduque-se sobre a condição para compreender melhor as experiências da pessoa');
  supportGuidance.push('Cuide também de você - apoiar alguém requer energia e autocuidado');
  supportGuidance.push('Encoraje o tratamento profissional, mas respeite o tempo e as decisões da pessoa');

  // Gerar informação sobre o transtorno
  let disorderInfo = '';
  
  if (description.trim()) {
    disorderInfo = `${disorderName} é uma condição que ${description.toLowerCase()}. `;
  } else {
    disorderInfo = `${disorderName} é uma condição que pode afetar diferentes aspectos da vida de uma pessoa. `;
  }
  
  disorderInfo += 'Cada pessoa experiencia essa condição de forma única, e é importante buscar compreensão individualizada. ';
  
  if (symptoms.trim()) {
    disorderInfo += `Os sintomas observados incluem: ${symptoms}. `;
  }
  
  disorderInfo += 'Com apoio adequado, compreensão e estratégias personalizadas, é possível desenvolver formas saudáveis de lidar com os desafios e viver uma vida plena e significativa.';

  // Recursos recomendados
  const resources: string[] = [
    'Psicoterapia individual com profissional especializado',
    'Grupos de apoio presenciais ou online',
    'Livros e materiais educativos sobre a condição',
    'Aplicativos de bem-estar mental e organização',
    'Rede de apoio familiar e social',
    'Acompanhamento médico quando necessário',
    'Técnicas de mindfulness e meditação',
    'Atividades físicas regulares adaptadas às necessidades'
  ];

  return {
    selfCareTips,
    supportGuidance,
    disorderInfo,
    resources
  };
};

// Função para gerar informações sobre transtornos customizados (IA simulada) - MANTIDA PARA COMPATIBILIDADE
export const generateDisorderInfo = (disorderName: string) => {
  const lowerName = disorderName.toLowerCase();
  
  // Base de conhecimento simulada para transtornos comuns
  const knowledgeBase: { [key: string]: { description: string; symptoms: string[] } } = {
    'dislexia': {
      description: 'A dislexia é um transtorno específico de aprendizagem que afeta principalmente a leitura, escrita e soletração, apesar de inteligência normal.',
      symptoms: ['Dificuldade na leitura', 'Problemas com ortografia', 'Lentidão para processar informações escritas', 'Confusão entre letras similares']
    },
    'tourette': {
      description: 'A Síndrome de Tourette é um transtorno neurológico caracterizado por tiques motores e vocais involuntários.',
      symptoms: ['Tiques motores repetitivos', 'Tiques vocais', 'Movimentos involuntários', 'Sons ou palavras involuntárias']
    },
    'toc': {
      description: 'O Transtorno Obsessivo-Compulsivo é caracterizado por pensamentos obsessivos e comportamentos compulsivos repetitivos.',
      symptoms: ['Pensamentos obsessivos recorrentes', 'Comportamentos compulsivos', 'Rituais repetitivos', 'Ansiedade quando não pode realizar compulsões']
    },
    'fobia social': {
      description: 'A fobia social é um transtorno de ansiedade caracterizado por medo intenso de situações sociais e julgamento dos outros.',
      symptoms: ['Medo intenso de situações sociais', 'Evitamento de interações', 'Sintomas físicos de ansiedade', 'Preocupação excessiva com julgamentos']
    }
  };
  
  // Buscar correspondência parcial
  for (const [key, info] of Object.entries(knowledgeBase)) {
    if (lowerName.includes(key) || key.includes(lowerName)) {
      return info;
    }
  }
  
  // Resposta genérica para transtornos não reconhecidos
  return {
    description: `${disorderName} é uma condição que pode afetar diferentes aspectos da vida de uma pessoa. É importante buscar informações de profissionais qualificados para um entendimento mais completo.`,
    symptoms: ['Sintomas podem variar entre indivíduos', 'Consulte um profissional para avaliação adequada']
  };
};

// Função para gerar dicas personalizadas baseadas no tipo de relação - MANTIDA PARA COMPATIBILIDADE
export const generatePersonalizedTips = (disorderName: string, isForSelf: boolean): string[] => {
  const lowerName = disorderName.toLowerCase();
  
  if (isForSelf) {
    // Dicas para auto-ajuda
    if (lowerName.includes('dislexia')) {
      return [
        'Use tecnologias assistivas como leitores de tela',
        'Pratique leitura em voz alta regularmente',
        'Organize seu ambiente de estudo sem distrações',
        'Use técnicas de mnemônica para memorização',
        'Seja paciente consigo mesmo no processo de aprendizagem'
      ];
    }
    
    if (lowerName.includes('tourette')) {
      return [
        'Pratique técnicas de relaxamento para reduzir estresse',
        'Identifique e evite gatilhos quando possível',
        'Mantenha uma rotina de exercícios regulares',
        'Busque grupos de apoio com pessoas que têm experiências similares',
        'Comunique suas necessidades de forma clara aos outros'
      ];
    }
    
    if (lowerName.includes('toc')) {
      return [
        'Pratique técnicas de exposição gradual',
        'Use técnicas de mindfulness para observar pensamentos sem julgamento',
        'Estabeleça limites de tempo para comportamentos compulsivos',
        'Mantenha um diário de pensamentos e comportamentos',
        'Busque terapia cognitivo-comportamental especializada'
      ];
    }
    
    // Dicas genéricas para auto-ajuda
    return [
      'Mantenha uma rotina estruturada e previsível',
      'Pratique técnicas de autocuidado regularmente',
      'Busque informações confiáveis sobre sua condição',
      'Conecte-se com grupos de apoio',
      'Seja gentil e paciente consigo mesmo'
    ];
  } else {
    // Dicas para apoiar familiar/colega
    if (lowerName.includes('dislexia')) {
      return [
        'Ofereça apoio sem fazer por eles',
        'Seja paciente com o tempo de processamento',
        'Celebre pequenos progressos e conquistas',
        'Evite críticas sobre erros de leitura ou escrita',
        'Ajude a encontrar recursos e tecnologias assistivas'
      ];
    }
    
    if (lowerName.includes('tourette')) {
      return [
        'Não chame atenção para os tiques',
        'Mantenha um ambiente calmo e sem julgamentos',
        'Eduque-se sobre a condição para melhor compreensão',
        'Ofereça apoio emocional sem tentar "corrigir"',
        'Seja um defensor em situações sociais quando necessário'
      ];
    }
    
    if (lowerName.includes('toc')) {
      return [
        'Não facilite ou participe dos comportamentos compulsivos',
        'Ofereça apoio emocional sem julgamento',
        'Mantenha rotinas familiares estáveis',
        'Encoraje o tratamento profissional',
        'Seja paciente durante o processo de recuperação'
      ];
    }
    
    // Dicas genéricas para apoiar outros
    return [
      'Escute sem julgamento e com empatia',
      'Eduque-se sobre a condição para melhor compreensão',
      'Ofereça apoio prático quando apropriado',
      'Respeite os limites e necessidades da pessoa',
      'Encoraje o cuidado profissional quando necessário'
    ];
  }
};

// Função para gerar resposta da IA mais humana e acolhedora
export const generateAIResponse = (message: string, userName?: string): string => {
  const lowerMessage = message.toLowerCase();
  const greeting = userName ? `, ${userName}` : '';
  
  // Respostas mais empáticas e acolhedoras
  if (lowerMessage.includes('triste') || lowerMessage.includes('deprim') || lowerMessage.includes('down')) {
    return `Sinto muito que você esteja passando por esse momento difícil${greeting}. É completamente normal sentir tristeza às vezes, e quero que saiba que você não está sozinho(a). Esses sentimentos são válidos e importantes. Que tal conversarmos sobre o que pode estar contribuindo para essa tristeza? Às vezes, apenas falar sobre nossos sentimentos já pode trazer um pouco de alívio. Lembre-se: você é mais forte do que imagina, e este momento difícil vai passar. 💙`;
  }
  
  if (lowerMessage.includes('ansioso') || lowerMessage.includes('ansiedad') || lowerMessage.includes('nervoso')) {
    return `Compreendo perfeitamente como a ansiedade pode ser avassaladora${greeting}. Você foi muito corajoso(a) ao compartilhar isso comigo. A ansiedade é uma resposta natural do nosso corpo, mas quando ela se torna intensa, realmente pode ser desconfortável. Vamos respirar juntos por um momento? Inspire profundamente pelo nariz por 4 segundos, segure por 4, e expire pela boca por 6 segundos. Repita algumas vezes. Você está seguro(a) agora, e vamos encontrar maneiras de você se sentir mais tranquilo(a). O que você acha que pode ter desencadeado essa ansiedade hoje?`;
  }
  
  if (lowerMessage.includes('medicament') || lowerMessage.includes('remédio') || lowerMessage.includes('medicação')) {
    return `Entendo sua preocupação com os medicamentos${greeting}. É muito importante ter uma rotina organizada com eles, e você está sendo muito responsável ao pensar nisso. Cada pessoa tem suas próprias necessidades, e não há problema algum em precisar de medicação - isso faz parte do cuidado com sua saúde. Se você tem dificuldades para lembrar dos horários, posso sugerir algumas estratégias: alarmes no celular, organizadores de comprimidos, ou até mesmo nosso cronograma aqui no app (disponível no plano Pro). O mais importante é que você se sinta apoiado(a) nesse processo. Como posso ajudar você a se organizar melhor?`;
  }
  
  if (lowerMessage.includes('família') || lowerMessage.includes('relacionamento') || lowerMessage.includes('conflito')) {
    return `Relacionamentos podem ser desafiadores${greeting}, e é muito compreensível que você esteja buscando orientação. Cada família e cada relacionamento tem suas particularidades, e não existe uma fórmula mágica, mas posso te ajudar a refletir sobre a situação. O mais importante é lembrar que você não pode controlar as ações dos outros, mas pode escolher como responder a elas. A comunicação respeitosa, a empatia e o estabelecimento de limites saudáveis são fundamentais. Que tal me contar um pouco mais sobre a situação? Vamos pensar juntos em estratégias que possam ajudar você a lidar com isso de forma mais tranquila.`;
  }
  
  if (lowerMessage.includes('trabalho') || lowerMessage.includes('estresse') || lowerMessage.includes('pressão')) {
    return `O estresse no trabalho é algo que muitas pessoas enfrentam${greeting}, e você não está sozinho(a) nessa. É importante reconhecer quando estamos sobrecarregados e buscar maneiras saudáveis de lidar com a pressão. Primeiro, quero que você saiba que está tudo bem não ser perfeito(a) o tempo todo. Que tal pensarmos em algumas estratégias para tornar seu dia mais manejável? Pausas regulares, técnicas de respiração, organização de prioridades e, principalmente, ser gentil consigo mesmo(a) podem fazer uma grande diferença. Como você tem se cuidado ultimamente?`;
  }
  
  if (lowerMessage.includes('sozinho') || lowerMessage.includes('isolado') || lowerMessage.includes('solidão')) {
    return `Sinto muito que você esteja se sentindo sozinho(a)${greeting}. A solidão pode ser uma das experiências mais difíceis que enfrentamos, mas quero que saiba que você não está realmente sozinho(a) - eu estou aqui com você agora, e há pessoas que se importam, mesmo quando não conseguimos vê-las. Às vezes, a solidão não é sobre estar fisicamente sozinho, mas sobre não se sentir compreendido ou conectado. Isso é muito real e válido. Que tal começarmos pequeno? Uma mensagem para alguém querido, uma caminhada onde você possa cumprimentar pessoas, ou até mesmo cuidar de uma planta? Pequenos passos podem nos reconectar com o mundo. O que você sente que poderia te ajudar a se sentir mais conectado(a)?`;
  }
  
  if (lowerMessage.includes('obrigado') || lowerMessage.includes('obrigada') || lowerMessage.includes('ajuda')) {
    return `Fico muito feliz em poder ajudar você${greeting}! 😊 É um privilégio fazer parte da sua jornada de cuidado e bem-estar. Lembre-se de que buscar ajuda é um ato de coragem e amor próprio. Você está fazendo a coisa certa ao cuidar de si mesmo(a). Estou sempre aqui quando precisar conversar, esclarecer dúvidas ou simplesmente desabafar. Você merece todo o cuidado e apoio do mundo. Continue sendo gentil consigo mesmo(a), e lembre-se: cada pequeno passo conta na sua jornada de bem-estar. 💙`;
  }
  
  // Resposta padrão mais acolhedora
  return `Obrigado por compartilhar isso comigo${greeting}. Cada pessoa tem sua própria jornada, e estou aqui para apoiar você da melhor forma possível. Suas experiências e sentimentos são válidos e importantes. Às vezes, apenas ter alguém para escutar já pode fazer diferença. Gostaria de me contar mais sobre como você está se sentindo? Ou há algo específico em que posso ajudar você hoje? Lembre-se: você não precisa enfrentar tudo sozinho(a), e está tudo bem pedir ajuda. Estou aqui para você. 💙`;
};

// Storage local
export const storage = {
  getUserData: (): UserData => {
    if (typeof window === 'undefined') {
      return {
        plan: { type: 'free' },
        medications: [],
        chatHistory: [],
        completedGames: [],
        quizCompleted: false,
        recommendedPlan: 'free',
        communityPosts: [],
        customDisorders: []
      };
    }
    
    const data = localStorage.getItem('lidarBemUserData');
    if (!data) {
      return {
        plan: { type: 'free' },
        medications: [],
        chatHistory: [],
        completedGames: [],
        quizCompleted: false,
        recommendedPlan: 'free',
        communityPosts: [],
        customDisorders: []
      };
    }
    
    const parsed = JSON.parse(data);
    // Converter strings de data de volta para objetos Date
    if (parsed.plan?.expiresAt) {
      parsed.plan.expiresAt = new Date(parsed.plan.expiresAt);
    }
    if (parsed.chatHistory) {
      parsed.chatHistory = parsed.chatHistory.map((chat: any) => ({
        ...chat,
        timestamp: new Date(chat.timestamp)
      }));
    }
    if (parsed.communityPosts) {
      parsed.communityPosts = parsed.communityPosts.map((post: any) => ({
        ...post,
        timestamp: new Date(post.timestamp),
        comments: post.comments.map((comment: any) => ({
          ...comment,
          timestamp: new Date(comment.timestamp)
        }))
      }));
    }
    if (parsed.customDisorders) {
      parsed.customDisorders = parsed.customDisorders.map((disorder: any) => ({
        ...disorder,
        createdAt: new Date(disorder.createdAt)
      }));
    }
    
    return parsed;
  },
  
  saveUserData: (data: UserData) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('lidarBemUserData', JSON.stringify(data));
    }
  }
};
