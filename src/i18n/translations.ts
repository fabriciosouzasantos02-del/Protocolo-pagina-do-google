import { SupportedLang } from './detectLanguage';

export const CHECKOUT_URL = 'https://pay.hotmart.com/L109054265Q?checkoutMode=10';

export const PROTOCOL_IMAGES = {
  backdrop: '/src/assets/images/fundo_arquivo_lunar_1797653814845.jpg',
  microscope: '/assets/aistudio/parasitas-microscopio_403c86a4.jpg',
  intestine: '/assets/aistudio/parasita-intestino_7d1f32c5.jpg',
  mind: '/assets/aistudio/parasita-mente_7afd991c.jpg',
  dawn: '/assets/aistudio/transformacao-amanhecer_b645d336.jpg',
  guaranteeSeal: '/src/assets/images/selo_garantia_15_1797653817446.jpg',
};

export interface HighlightHeading {
  before: string;
  em: string;
  after?: string;
}

export interface RichRun {
  text: string;
  bold?: boolean;
}

export type RichParagraph = RichRun[];

export interface TranslationContent {
  metaTitle: string;
  metaDescription: string;
  brandName: string;
  nav: {
    protocol: string;
    inside: string;
    guarantee: string;
    faq: string;
    questions: string;
    ctaShort: string;
    autoDeviceLabel: string;
    languageMenuLabel: string;
  };
  kicker: string;
  h1: HighlightHeading;
  subtitle: string;
  cta: string;
  learnMore: string;
  shockLabel: string;
  shockH: HighlightHeading;
  shockSub: string;
  shockBody: RichParagraph[];
  cap1: string;
  alt1: string;
  shockBody2: RichParagraph[];
  organsLabel: string;
  organsH: HighlightHeading;
  organsSub: string;
  cap2: string;
  alt2: string;
  organsBody: RichParagraph[];
  entityLabel: string;
  entityH: HighlightHeading;
  entitySub: string;
  cap3: string;
  alt3: string;
  entityBody: RichParagraph[];
  transLabel: string;
  transH: HighlightHeading;
  altDawn: string;
  transCards: Array<{ title: string; body: string }>;
  insideLabel: string;
  insideH: HighlightHeading;
  insideSub: string;
  cards: Array<{ title: string; body: string }>;
  platformLabel: string;
  platformH: HighlightHeading;
  platformSub: string;
  platformBody: RichParagraph[];
  videoPlayer: {
    playLabel: string;
    pauseLabel: string;
    muteLabel: string;
    unmuteLabel: string;
    fullscreenLabel: string;
    exitFullscreenLabel: string;
    caption: string;
    soundNote: string;
    unavailableTitle: string;
    unavailableBody: string;
  };
  lunarWidget: {
    title: string;
    description: string;
  };
  accessLabel: string;
  accessH: HighlightHeading;
  accessSub: string;
  steps: Array<{ title: string; body: string }>;
  guaranteeLabel: string;
  guarH: string;
  guarP: string;
  guarAlt: string;
  faqH: HighlightHeading;
  faqSub: string;
  faq: Array<{ q: string; a: string }>;
  finalH: HighlightHeading;
  finalSub: string;
  yesH: string;
  yes1: string;
  yes2: string;
  yes3: string;
  moonNote: string;
  verifiedLabel: string;
  footer: string;
}

export const TRANSLATIONS: Record<SupportedLang, TranslationContent> = {
  pt: {
    metaTitle: 'O Protocolo da Lua — Desparasitação Natural',
    metaDescription:
      'O protocolo completo de desparasitação natural: preparos caseiros, calendário lunar e passo a passo em 5 idiomas.',
    brandName: 'Protocolo da Lua',
    nav: {
      protocol: 'O Protocolo',
      inside: 'Conteúdo',
      guarantee: 'Garantia',
      faq: 'Dúvidas',
      questions: 'Três perguntas sinceras',
      ctaShort: 'Acessar',
      autoDeviceLabel: 'Automático (dispositivo)',
      languageMenuLabel: 'Idioma',
    },
    kicker: 'O protocolo completo de desparasitação',
    h1: {
      before: 'Eles vivem dentro de você. Se alimentam de você. ',
      em: 'E você sente isso todos os dias.',
    },
    subtitle:
      'O Protocolo da Lua é o caminho completo, natural e caseiro para libertar seu corpo dos parasitas que vivem em você há anos — no ritmo da lua, passo a passo.',
    cta: 'Acesse agora o protocolo de desparasitação',
    learnMore: 'Saiba mais',
    shockLabel: '01. A origem',
    shockH: {
      before: 'A verdade desconfortável que ',
      em: 'ninguém te conta',
    },
    shockSub: 'Parasitas não são a exceção. São a regra.',
    shockBody: [
      [
        { text: 'A maioria das pessoas carrega parasitas — e não sabe. ', bold: true },
        {
          text: 'Eles chegam pela água, pela comida, pelos animais, pelas mãos, pela terra. Se instalam no intestino, no fígado, no sangue, nos órgãos. E então fazem aquilo para o que foram feitos: ',
        },
        { text: 'se alimentam de você.', bold: true },
      ],
      [
        {
          text: 'Eles roubam seus nutrientes antes que seu corpo consiga absorvê-los. Liberam toxinas que sobrecarregam seu sangue, sua pele e seu cérebro. Se reproduzem em ciclos — por isso uma limpeza única quase nunca funciona: ',
        },
        {
          text: 'se não alcançar os ovos e as larvas, em poucas semanas você começa tudo de novo.',
          bold: true,
        },
      ],
    ],
    cap1: 'É assim que eles são: parasitas ao microscópio. Minúsculos, pacientes — e em casa em incontáveis corpos.',
    alt1: 'Ilustração científica em campo escuro de parasitas observados sob lente de microscópio',
    shockBody2: [
      [
        { text: 'O pior: ' },
        { text: 'eles quase não deixam rastros. ', bold: true },
        {
          text: 'Um único exame de fezes não prova nada — os parasitas liberam seus ovos em ondas, muitas vezes à noite, muitas vezes perto da lua cheia. Muitas pessoas vivem com eles por ',
        },
        { text: 'anos', bold: true },
        { text: ', confundindo os sintomas com o “normal”, com estresse, com a idade.' },
      ],
    ],
    organsLabel: '02. Migração',
    organsH: {
      before: 'Eles não ficam no intestino. ',
      em: 'Eles viajam.',
    },
    organsSub: 'O que os parasitas realmente fazem no corpo',
    cap2: 'Começa no intestino — mas raramente termina lá.',
    alt2: 'Gravura anatômica em dourado representando o trajeto digestivo e a migração pelo corpo',
    organsBody: [
      [
        { text: 'Alguns parasitas percorrem o corpo inteiro: ' },
        {
          text: 'dos pulmões ao intestino, do fígado ao sangue, do intestino aos órgãos. ',
          bold: true,
        },
        { text: 'Alguns formam cistos em músculos, olhos — e até no ' },
        { text: 'cérebro', bold: true },
        { text: ', onde podem desencadear inflamações e problemas neurológicos.' },
      ],
      [
        {
          text: 'Outros roubam seu ferro, vitaminas B e proteínas até chegarem a anemia, a queda de cabelo e a exaustão. Outros abrem a parede intestinal para bactérias e fungos — e de repente seu sistema imunológico luta em dez frentes ao mesmo tempo.',
        },
      ],
      [
        { text: 'E enquanto tudo isso acontece, você continua alimentando eles', bold: true },
        {
          text: ' — com cada açúcar, cada comida processada. Parasitas amam açúcar. Sua compulsão muitas vezes não é sua. ',
        },
        { text: 'É deles.', bold: true },
      ],
    ],
    entityLabel: '03. Mente e energia',
    entityH: { before: 'E vai mais fundo que o corpo', em: '' },
    entitySub: 'Por que tantos falam em libertação — não apenas em limpeza',
    cap3: 'Limpe o corpo, e muito mais que a digestão muda.',
    alt3: 'Perfil em sombra sob luz lunar com névoa escura se dissipando em poeira dourada',
    entityBody: [
      [
        {
          text: 'Há milhares de anos, as tradições descrevem os parasitas não apenas como um problema físico, mas ',
        },
        { text: 'espiritual', bold: true },
        {
          text: ': seres que se alimentam da sua energia, escurecem seus pensamentos, amplificam seus impulsos — ganância, raiva, compulsão, peso.',
        },
      ],
      [
        {
          text: 'Chame de entidades, baixa frequência, ou simplesmente um sistema nervoso envenenado: ',
        },
        { text: 'quem se desparasita relata sempre a mesma coisa', bold: true },
        {
          text: ' — pensamentos mais claros, sono mais tranquilo, compulsão desaparecendo, uma sensação de leveza e liberdade interior, como se algo tivesse caído de cima deles.',
        },
      ],
    ],
    transLabel: '04. Transformação',
    transH: {
      before: 'A transformação após eliminar os parasitas do seu corpo',
      em: '',
    },
    altDawn: 'Amanhecer tranquilo sob sombra de lua crescente',
    transCards: [
      {
        title: 'Acordar leve e motivado',
        body: 'Com disposição, com vontade de viver. Sem o cansaço que você costumava ter.',
      },
      {
        title: 'Mente clara',
        body: 'A névoa se dissipa. Concentração, calma e energia voltam.',
      },
      {
        title: 'Livre da compulsão',
        body: 'Quando os parasitas vão embora, a fome e os vícios deles vão junto. Você volta a decidir.',
      },
      {
        title: 'Sono profundo',
        body: 'Noites sem inquietação, sem acordar, sem ranger os dentes.',
      },
      {
        title: 'Pele limpa, sensação limpa',
        body: 'Purificado por dentro aparece por fora — pele, olhos, brilho.',
      },
      {
        title: 'Liberdade interior',
        body: 'A sensação de morar sozinho no seu corpo de novo. Você se libertará dos pensamentos invasivos que não eram seus.',
      },
    ],
    insideLabel: '05. Conteúdo',
    insideH: {
      before: 'O que espera você ',
      em: 'dentro do protocolo',
    },
    insideSub: 'Tudo o que você precisa — nada fica para adivinhação',
    cards: [
      {
        title: 'O calendário lunar da desparasitação',
        body: 'As janelas exatas do ano em que os parasitas estão mais vulneráveis — com preparação, fase principal e intensificação. Sua próxima janela é calculada automaticamente, no seu fuso horário.',
      },
      {
        title: 'O protocolo completo para eliminar os parasitas',
        body: 'Preparos naturais e combinações tradicionais que você mesmo faz em casa — com quantidades exatas, passo a passo, horários e precauções.',
      },
      {
        title: '21 fichas de ingredientes',
        body: 'Cada ingrediente revelado e explicado: sua função, seus benefícios, contra quais parasitas é usado tradicionalmente e onde encontrar — na feira ou na loja de produtos naturais.',
      },
      {
        title: 'Os 6 parasitas mais comuns',
        body: 'O que são, o que causam no seu corpo, os sinais que deixam — e por que devem ser combatidos em ciclos: ovo, larva, adulto.',
      },
      {
        title: 'Checklists interativos',
        body: 'Checklist de sintomas e lista de compras completa, salvos automaticamente no seu aparelho. Marcou, pronto.',
      },
      {
        title: 'Segurança e precauções',
        body: 'Orientação clara sobre cada planta forte, quem deve evitar o quê, e os sinais de alerta que significam: procure um médico. Honesto e responsável.',
      },
      {
        title: 'O ciclo completo',
        body: 'Preparação, fase principal, intensificação e manutenção — o sistema que impede tudo de começar de novo em poucas semanas.',
      },
      {
        title: 'No seu idioma',
        body: 'O protocolo abre automaticamente em alemão, inglês, francês, espanhol ou português — seguindo o seu aparelho.',
      },
    ],
    platformLabel: '06. A plataforma',
    platformH: {
      before: 'Não é PDF. Não é ebook. ',
      em: 'É uma plataforma.',
    },
    platformSub: 'Construída como um sistema profissional — não um arquivo para rolar a tela',
    platformBody: [
      [
        {
          text: 'Esqueça um PDF com dezenas de páginas onde você rola sem fim e não encontra nada. ',
        },
        { text: 'O Protocolo da Lua é uma plataforma web interativa', bold: true },
        {
          text: ' — um sistema próprio com busca, categorias, janelas de receitas, checklists que lembram seu progresso e um calendário lunar que calcula sua próxima janela ao vivo.',
        },
      ],
      [
        {
          text: 'Você abre no celular, no tablet ou no computador — onde estiver, em segundos, sem aplicativo e sem senha. ',
        },
        {
          text: 'É assim que se sente um protocolo em que foram investidos trabalho e dinheiro de verdade.',
          bold: true,
        },
        {
          text: ' E essa é exatamente a diferença entre “baixar alguma coisa” e um sistema que realmente guia você pelo processo.',
        },
      ],
    ],
    videoPlayer: {
      playLabel: 'Reproduzir vídeo',
      pauseLabel: 'Pausar vídeo',
      muteLabel: 'Silenciar',
      unmuteLabel: 'Ativar som',
      fullscreenLabel: 'Tela cheia',
      exitFullscreenLabel: 'Sair da tela cheia',
      caption: 'Assista à apresentação do protocolo',
      soundNote: 'Clique em reproduzir para iniciar com áudio',
      unavailableTitle: 'Vídeo em carregamento',
      unavailableBody:
        'Adicione o arquivo do vídeo em public/video/protocolo.mp4 (ou .webm / .ogg) ou informe os links em PROTOCOL_VIDEO_SOURCES.',
    },
    lunarWidget: {
      title: 'O calendário lunar da desparasitação',
      description:
        'As janelas exatas do ano em que os parasitas estão mais vulneráveis — com preparação, fase principal e intensificação. Sua próxima janela é calculada automaticamente, no seu fuso horário.',
    },
    accessLabel: '07. Acesso',
    accessH: {
      before: 'Como você recebe ',
      em: 'seu acesso',
    },
    accessSub: 'Em menos de um minuto, de qualquer lugar',
    steps: [
      {
        title: 'Garanta seu acesso',
        body: 'Toque no botão e conclua seu acesso na página segura da Hotmart.',
      },
      {
        title: 'Receba o e-mail',
        body: 'Imediatamente depois, a Hotmart envia um e-mail com seu arquivo de acesso — confira também o spam.',
      },
      {
        title: 'Um toque basta',
        body: 'Abra o arquivo e toque no botão dentro dele: a plataforma abre na hora no seu navegador, no seu idioma.',
      },
      {
        title: 'Comece com a próxima lua',
        body: 'O protocolo mostra sua próxima janela e guia você passo a passo.',
      },
    ],
    guaranteeLabel: '08. Garantia',
    guarH: '15 dias de garantia',
    guarP:
      'Você tem 15 dias para explorar o protocolo com calma. Se sentir que não é para você, recebe seu dinheiro de volta pela Hotmart — sem perguntas, sem discussão. O risco é nosso, não seu.',
    guarAlt: 'Medalhão dourado gravado representando a garantia de 15 dias',
    faqH: { before: 'Perguntas frequentes', em: '' },
    faqSub: 'Tudo o que você precisa saber antes do seu acesso',
    faq: [
      {
        q: 'Como recebo meu acesso?',
        a: 'Imediatamente após preencher o formulário completo, a Hotmart envia um e-mail com seu arquivo de acesso. Um toque no botão dentro dele — e a plataforma abre no seu navegador. Sem espera, sem envio.',
      },
      {
        q: 'Isso é um PDF ou ebook?',
        a: 'Não. É uma plataforma interativa online com busca, categorias, checklists e calendário lunar calculado ao vivo — no celular, tablet e computador. Muito além de um PDF.',
      },
      {
        q: 'Preciso de produtos prontos?',
        a: 'Não — exatamente o contrário. Tudo é preparado por você em casa, com ingredientes naturais simples da feira ou da loja de produtos naturais. Sem marcas, sem assinaturas, sem comprar de novo.',
      },
      {
        q: 'Em que idioma está o protocolo?',
        a: 'Em cinco: alemão, inglês, francês, espanhol e português. Ele abre automaticamente no idioma do seu aparelho — e você pode trocar quando quiser.',
      },
      {
        q: 'Quando devo começar?',
        a: 'O protocolo calcula automaticamente sua próxima janela lunar e diz exatamente quando a preparação começa. Você não calcula nada.',
      },
      {
        q: 'É seguro?',
        a: 'O protocolo trabalha com preparos tradicionais e naturais e inclui precauções claras para cada planta forte — incluindo quem deve evitar o quê. Não substitui tratamento médico; com sintomas, gravidez, medicamentos ou crianças, consulte um médico antes.',
      },
      {
        q: 'E se não for para mim?',
        a: 'Então use a garantia de 15 dias e receba seu dinheiro de volta pela Hotmart. Sem perguntas.',
      },
      {
        q: 'Por que agora?',
        a: 'Porque os parasitas não esperam. Cada ciclo que você deixa passar é um ciclo em que eles se multiplicam, põem ovos e se instalam mais fundo. A próxima janela lunar vem aí — a única pergunta é se você está pronto.',
      },
    ],
    finalH: {
      before: 'A próxima janela lunar vem aí. ',
      em: 'Esteja pronto.',
    },
    finalSub: 'Seu corpo já trabalhou demais para eles. Agora trabalhe por ele.',
    yesH: 'Três perguntas sinceras',
    yes1: 'Você tem a sensação de que muitos dos pensamentos que surgem em sua mente, na verdade, não são seus? Por exemplo: autocrítica intensa, sentimentos de culpa, falta de motivação, uma tendência à autopunição, certos desejos ou vícios — ou até mesmo vozes?',
    yes2: 'Você sente que algo em seu corpo está em desequilíbrio?',
    yes3: 'Você busca um método natural que possa aplicar em casa — passo a passo e totalmente livre de substâncias químicas nocivas ou efeitos colaterais?',
    moonNote: 'O protocolo segue o ritmo da lua — sua próxima janela é calculada automaticamente para você.',
    verifiedLabel: 'Verificado',
    footer:
      'Este protocolo compartilha práticas naturais de desparasitação. Se você tem sintomas, está grávida, amamentando, usa medicamentos ou cuida de crianças, consulte um médico antes.',
  },

  en: {
    metaTitle: 'The Lunar Protocol — Natural Deworming',
    metaDescription:
      'The complete natural deworming protocol: homemade preparations, moon calendar, step by step, in 5 languages.',
    brandName: 'The Lunar Protocol',
    nav: {
      protocol: 'Protocol',
      inside: 'Inside',
      guarantee: 'Guarantee',
      faq: 'FAQ',
      questions: 'Three sincere questions',
      ctaShort: 'Access',
      autoDeviceLabel: 'Automatic (device)',
      languageMenuLabel: 'Language',
    },
    kicker: 'The complete deworming protocol',
    h1: {
      before: 'They live inside you. They feed on you. ',
      em: 'And you feel it every day.',
    },
    subtitle:
      'The Lunar Protocol is the complete, natural, homemade path to free your body from the parasites that have lived in you for years — in the rhythm of the moon, step by step.',
    cta: 'Access the deworming protocol now',
    learnMore: 'Learn more',
    shockLabel: '01. The origin',
    shockH: {
      before: 'The uncomfortable truth ',
      em: 'nobody tells you',
    },
    shockSub: 'Parasites are not the exception. They are the rule.',
    shockBody: [
      [
        { text: "Most people carry parasites — and don't know it. ", bold: true },
        {
          text: 'They arrive through water, food, pets, hands, soil. They settle in the gut, the liver, the blood, the organs. And then they do what they were made to do: ',
        },
        { text: 'they feed on you.', bold: true },
      ],
      [
        {
          text: 'They steal your nutrients before your body can absorb them. They release toxins that burden your blood, your skin and your brain. They reproduce in cycles — which is why a one-time cleanse almost never works: ',
        },
        {
          text: 'miss the eggs and larvae, and in a few weeks you start all over again.',
          bold: true,
        },
      ],
    ],
    cap1: 'This is what they look like: parasites under the microscope. Tiny, patient — and at home in countless bodies.',
    alt1: 'Dark-field scientific illustration of microscopic parasites viewed through a vintage brass lens',
    shockBody2: [
      [
        { text: 'The worst part: ' },
        { text: 'they barely leave a trace. ', bold: true },
        {
          text: 'A single stool test proves nothing — parasites release their eggs in waves, often at night, often around the full moon. Many people live with them for ',
        },
        { text: 'years', bold: true },
        { text: ', mistaking the symptoms for “normal”, for stress, for age.' },
      ],
    ],
    organsLabel: '02. Migration',
    organsH: {
      before: "They don't stay in the gut. ",
      em: 'They wander.',
    },
    organsSub: 'What parasites really do inside the body',
    cap2: 'It begins in the gut — but it rarely ends there.',
    alt2: 'Gold anatomical line engraving showing the digestive tract and upward migration through the torso',
    organsBody: [
      [
        { text: 'Some parasites travel through the whole body: ' },
        {
          text: 'from the lungs to the gut, from the liver to the blood, from the gut into the organs. ',
          bold: true,
        },
        { text: 'Some form cysts in muscles, eyes — and even in the ' },
        { text: 'brain', bold: true },
        { text: ', where they can trigger inflammation and neurological problems.' },
      ],
      [
        {
          text: 'Others rob you of iron, B vitamins and protein until anemia, hair loss and exhaustion follow. Others still open the gut wall to bacteria and fungi — and suddenly your immune system is fighting on ten fronts at once.',
        },
      ],
      [
        { text: 'And while all this happens, you keep feeding them', bold: true },
        {
          text: ' — with every sugar, every processed food. Parasites love sugar. Your cravings are often not yours. ',
        },
        { text: 'They are theirs.', bold: true },
      ],
    ],
    entityLabel: '03. Mind & energy',
    entityH: { before: 'And it goes deeper than the body', em: '' },
    entitySub: 'Why so many speak of liberation — not just cleansing',
    cap3: 'Cleanse the body, and more than digestion changes.',
    alt3: 'Serene human profile in moonlit shadow with dark mist dissolving into golden dust particles',
    entityBody: [
      [
        {
          text: 'For thousands of years, traditions have described parasites not only as a physical problem, but a ',
        },
        { text: 'spiritual one', bold: true },
        {
          text: ': beings that feed on your energy, darken your thoughts, amplify your drives — greed, anger, compulsion, heaviness.',
        },
      ],
      [
        {
          text: 'Call them entities, low frequency, or simply a poisoned nervous system: ',
        },
        { text: 'people who deworm report the same thing again and again', bold: true },
        {
          text: ' — clearer thoughts, calmer sleep, vanishing cravings, a feeling of lightness and inner freedom, as if something had fallen away from them.',
        },
      ],
    ],
    transLabel: '04. Transformation',
    transH: {
      before: 'The transformation after eliminating the parasites from your body',
      em: '',
    },
    altDawn: 'Peaceful morning light under a crescent moon shadow',
    transCards: [
      {
        title: 'Wake up light and motivated',
        body: 'With energy and the will to live. Without the tiredness you used to have.',
      },
      {
        title: 'A clear head',
        body: 'The fog lifts. Focus, calm and energy return.',
      },
      {
        title: 'Free from cravings',
        body: 'When the parasites leave, their hunger and addictions leave with them. You decide again.',
      },
      {
        title: 'Deep sleep',
        body: 'Nights without restlessness, without waking, without grinding teeth.',
      },
      {
        title: 'Clear skin, clear feeling',
        body: 'Cleansed from within shows on the outside — skin, eyes, radiance.',
      },
      {
        title: 'Inner freedom',
        body: 'The feeling of living alone in your body again. You will be freed from the invasive thoughts that were not yours.',
      },
    ],
    insideLabel: '05. Inside',
    insideH: {
      before: 'What awaits you ',
      em: 'inside the protocol',
    },
    insideSub: 'Everything you need — nothing left to guess',
    cards: [
      {
        title: 'The deworming moon calendar',
        body: 'The exact windows of the year when parasites are most vulnerable — with preparation, main phase and intensification. Your next window is calculated automatically, in your time zone.',
      },
      {
        title: 'The complete protocol to eliminate the parasites',
        body: 'Natural preparations and traditional combinations you make yourself at home — with exact quantities, step by step, timing and precautions.',
      },
      {
        title: '21 ingredient profiles',
        body: 'Every ingredient revealed and explained: its function, its benefits, which parasites it is traditionally used against, and where to find it — at the market or health-food store.',
      },
      {
        title: 'The 6 most common parasites',
        body: 'What they are, what they cause in your body, the signs they leave — and why they must be fought in cycles: egg, larva, adult.',
      },
      {
        title: 'Interactive checklists',
        body: 'Symptom checklist and complete shopping list, saved automatically on your device. Tick, done.',
      },
      {
        title: 'Safety & precautions',
        body: 'Clear guidance on every strong plant, who must avoid what, and the warning signs that mean: see a doctor. Honest and responsible.',
      },
      {
        title: 'The complete cycle',
        body: 'Preparation, main phase, intensification and maintenance — the system that stops everything from starting over in a few weeks.',
      },
      {
        title: 'In your language',
        body: 'The protocol opens automatically in German, English, French, Spanish or Portuguese — following your device.',
      },
    ],
    platformLabel: '06. The platform',
    platformH: {
      before: 'Not a PDF. Not an ebook. ',
      em: 'A platform.',
    },
    platformSub: 'Built like a professional system — not a file to scroll through',
    platformBody: [
      [
        {
          text: 'Forget a PDF with dozens of pages where you scroll endlessly and find nothing. ',
        },
        { text: 'The Lunar Protocol is an interactive web platform', bold: true },
        {
          text: ' — its own system with search, categories, recipe windows, checklists that remember your progress, and a moon calendar that calculates your next window live.',
        },
      ],
      [
        {
          text: 'You open it on your phone, tablet or computer — wherever you are, in seconds, with no app and no password. ',
        },
        {
          text: 'This is what a protocol feels like when real work and real money went into building it.',
          bold: true,
        },
        {
          text: ' And that is exactly the difference between “downloading something” and a system that truly guides you through the process.',
        },
      ],
    ],
    videoPlayer: {
      playLabel: 'Play video',
      pauseLabel: 'Pause video',
      muteLabel: 'Mute',
      unmuteLabel: 'Unmute',
      fullscreenLabel: 'Fullscreen',
      exitFullscreenLabel: 'Exit fullscreen',
      caption: 'Watch the protocol overview',
      soundNote: 'Press play to start with audio',
      unavailableTitle: 'Video file pending',
      unavailableBody:
        'Add your video file at public/video/protocolo.mp4 (or .webm / .ogg) or update the links inside PROTOCOL_VIDEO_SOURCES.',
    },
    lunarWidget: {
      title: 'The deworming moon calendar',
      description:
        'The exact windows of the year when parasites are most vulnerable — with preparation, main phase and intensification. Your next window is calculated automatically, in your time zone.',
    },
    accessLabel: '07. Access',
    accessH: {
      before: 'How you receive ',
      em: 'your access',
    },
    accessSub: 'In less than a minute, from anywhere',
    steps: [
      {
        title: 'Secure your access',
        body: "Tap the button and complete your access through Hotmart's secure page.",
      },
      {
        title: 'Receive the email',
        body: 'Immediately afterwards, Hotmart sends you an email with your access file — check your spam folder too.',
      },
      {
        title: 'One tap is all it takes',
        body: 'Open the file and tap the button inside: the platform opens instantly in your browser, in your language.',
      },
      {
        title: 'Begin with the next moon',
        body: 'The protocol shows your next window and guides you step by step.',
      },
    ],
    guaranteeLabel: '08. Guarantee',
    guarH: '15-day guarantee',
    guarP:
      'You have 15 days to explore the protocol in peace. If you feel it is not for you, you get your money back through Hotmart — no questions, no arguments. The risk is ours, not yours.',
    guarAlt: 'Embossed gold circular medallion representing the 15-day guarantee',
    faqH: { before: 'Frequently asked questions', em: '' },
    faqSub: 'Everything you need to know before your access',
    faq: [
      {
        q: 'How do I receive my access?',
        a: 'Immediately after completing the full form, Hotmart sends you an email with your access file. One tap on the button inside — and the platform opens in your browser. No waiting, no shipping.',
      },
      {
        q: 'Is this a PDF or an ebook?',
        a: 'No. It is an interactive online platform with search, categories, checklists and a live-calculated moon calendar — on phone, tablet and computer. Far beyond a PDF.',
      },
      {
        q: 'Do I need ready-made products?',
        a: 'No — the exact opposite. Everything is prepared by you at home, with simple natural ingredients from the market or health-food store. No brands, no subscriptions, no reordering.',
      },
      {
        q: 'What language is the protocol in?',
        a: "Five: German, English, French, Spanish and Portuguese. It opens automatically in your device's language — and you can switch anytime.",
      },
      {
        q: 'When should I start?',
        a: 'The protocol automatically calculates your next moon window and tells you exactly when preparation begins. You calculate nothing.',
      },
      {
        q: 'Is it safe?',
        a: 'The protocol works with traditional, natural preparations and includes clear precautions for every strong plant — including who must avoid what. It does not replace medical treatment; with symptoms, pregnancy, medication or children, consult a doctor first.',
      },
      {
        q: "What if it's not for me?",
        a: 'Then use the 15-day guarantee and get your money back through Hotmart. No questions asked.',
      },
      {
        q: 'Why now?',
        a: "Because parasites don't wait. Every cycle you let pass is a cycle in which they multiply, lay eggs and settle deeper. The next moon window is coming — the only question is whether you are ready.",
      },
    ],
    finalH: {
      before: 'The next moon window is coming. ',
      em: 'Be ready.',
    },
    finalSub: 'Your body has worked for them long enough. Now work for it.',
    yesH: 'Three sincere questions',
    yes1: 'Do you have the feeling that many of the thoughts that arise in your mind are not really yours? For example: intense self-criticism, feelings of guilt, lack of motivation, a tendency toward self-punishment, certain desires or addictions — or even voices?',
    yes2: 'Do you feel that something in your body is out of balance?',
    yes3: 'Are you looking for a natural method you can apply at home — step by step and completely free of harmful chemical substances or side effects?',
    moonNote: 'The protocol follows the rhythm of the moon — your next window is calculated automatically for you.',
    verifiedLabel: 'Verified',
    footer:
      'This protocol shares natural deworming practices. If you have symptoms, are pregnant, breastfeeding, take medication or care for children, consult a doctor first.',
  },

  de: {
    metaTitle: 'Das Mond-Protokoll — Natürliche Entwurmung',
    metaDescription:
      'Das vollständige natürliche Entwurmungsprotokoll: hausgemachte Zubereitungen, Mondkalender, Schritt für Schritt, in 5 Sprachen.',
    brandName: 'Das Mond-Protokoll',
    nav: {
      protocol: 'Protokoll',
      inside: 'Inhalt',
      guarantee: 'Garantie',
      faq: 'FAQ',
      questions: 'Drei ehrliche Fragen',
      ctaShort: 'Zugang',
      autoDeviceLabel: 'Automatisch (Gerät)',
      languageMenuLabel: 'Sprache',
    },
    kicker: 'Das vollständige Entwurmungsprotokoll',
    h1: {
      before: 'Sie leben in Ihnen. Sie ernähren sich von Ihnen. ',
      em: 'Und Sie spüren es jeden Tag.',
    },
    subtitle:
      'Das Mond-Protokoll ist der vollständige, natürliche und hausgemachte Weg, Ihren Körper von den Parasiten zu befreien, die seit Jahren in Ihnen leben — im Rhythmus des Mondes, Schritt für Schritt.',
    cta: 'Jetzt auf das Entwurmungsprotokoll zugreifen',
    learnMore: 'Mehr erfahren',
    shockLabel: '01. Der Ursprung',
    shockH: {
      before: 'Die unbequeme Wahrheit, die Ihnen ',
      em: 'niemand erzählt',
    },
    shockSub: 'Parasiten sind keine Seltenheit. Sie sind die Regel.',
    shockBody: [
      [
        { text: 'Die meisten Menschen tragen Parasiten in sich — und wissen es nicht. ', bold: true },
        {
          text: 'Sie kommen über Wasser, Nahrung, Haustiere, Hände, Böden. Sie setzen sich im Darm fest, in der Leber, im Blut, in den Organen. Und dann tun sie das, wofür sie gemacht sind: ',
        },
        { text: 'sie ernähren sich von Ihnen.', bold: true },
      ],
      [
        {
          text: 'Sie stehlen Ihre Nährstoffe, bevor Ihr Körper sie aufnehmen kann. Sie scheiden Giftstoffe aus, die Ihr Blut, Ihre Haut und Ihr Gehirn belasten. Sie vermehren sich in Zyklen — und genau deshalb wirkt eine einmalige Kur fast nie: ',
        },
        {
          text: 'Wer die Eier und Larven nicht erreicht, beginnt in wenigen Wochen von vorne.',
          bold: true,
        },
      ],
    ],
    cap1: 'So sehen sie aus: Parasiten unter dem Mikroskop. Winzig, geduldig — und in unzähligen Körpern zu Hause.',
    alt1: 'Wissenschaftliche Dunkelfeld-Illustration von Parasiten unter einem historischen Mikroskop',
    shockBody2: [
      [
        { text: 'Das Schlimmste: ' },
        { text: 'Sie hinterlassen kaum Spuren. ', bold: true },
        {
          text: 'Ein einzelner Stuhltest beweist nichts — Parasiten geben ihre Eier in Wellen ab, oft nachts, oft rund um den Vollmond. Viele Menschen leben ',
        },
        { text: 'jahrelang', bold: true },
        { text: ' mit ihnen und halten die Symptome für „normal“, für Stress, für das Alter.' },
      ],
    ],
    organsLabel: '02. Wanderung',
    organsH: {
      before: 'Sie bleiben nicht im Darm. ',
      em: 'Sie wandern.',
    },
    organsSub: 'Was Parasiten im Körper wirklich anrichten',
    cap2: 'Im Darm beginnt es — aber dort endet es selten.',
    alt2: 'Goldene anatomische Gravur des Verdauungstrakts und der Wanderung durch den Körper',
    organsBody: [
      [
        { text: 'Einige Parasiten durchwandern den ganzen Körper: ' },
        {
          text: 'von der Lunge in den Darm, von der Leber ins Blut, vom Darm in die Organe. ',
          bold: true,
        },
        { text: 'Manche bilden Zysten in Muskeln, Augen — und sogar im ' },
        { text: 'Gehirn', bold: true },
        { text: ', wo sie Entzündungen und neurologische Beschwerden auslösen können.' },
      ],
      [
        {
          text: 'Andere rauben Ihnen Eisen, B-Vitamine und Eiweiß, bis Blutarmut, Haarausfall und Erschöpfung folgen. Wieder andere öffnen die Darmwand für Bakterien und Pilze — und plötzlich kämpft Ihr Immunsystem an zehn Fronten gleichzeitig.',
        },
      ],
      [
        { text: 'Und während all das geschieht, füttern Sie sie weiter', bold: true },
        {
          text: ' — mit jedem Zucker, jedem verarbeiteten Essen. Parasiten lieben Zucker. Ihr Heißhunger ist oft nicht Ihrer. ',
        },
        { text: 'Es ist ihrer.', bold: true },
      ],
    ],
    entityLabel: '03. Geist und Energie',
    entityH: { before: 'Und es geht tiefer als der Körper', em: '' },
    entitySub: 'Warum so viele von einer Befreiung sprechen — nicht nur von einer Reinigung',
    cap3: 'Wer den Körper reinigt, verändert mehr als die Verdauung.',
    alt3: 'Profil im Mondschatten mit sich auflösendem Nebel in goldenen Staubpartikeln',
    entityBody: [
      [
        {
          text: 'Seit Jahrtausenden beschreiben Traditionen Parasiten nicht nur als körperliches, sondern als ',
        },
        { text: 'geistiges Problem', bold: true },
        {
          text: ': Wesen, die sich von Ihrer Energie ernähren, Ihre Gedanken verdunkeln, Ihre Triebe verstärken — Gier, Wut, Zwang, Schwere.',
        },
      ],
      [
        {
          text: 'Ob Sie es Entitäten, niedrige Frequenz oder einfach ein vergiftetes Nervensystem nennen: ',
        },
        { text: 'Menschen, die sich entwurmen, berichten immer wieder dasselbe', bold: true },
        {
          text: ' — klarere Gedanken, ruhigerer Schlaf, verschwindender Heißhunger, ein Gefühl von Leichtigkeit und innerer Freiheit, als wäre etwas von ihnen abgefallen.',
        },
      ],
    ],
    transLabel: '04. Veränderung',
    transH: {
      before: 'Die Veränderung, nachdem Sie die Parasiten aus Ihrem Körper entfernt haben',
      em: '',
    },
    altDawn: 'Ruhiges Morgenlicht im Schein der Mondsichel',
    transCards: [
      {
        title: 'Leicht und motiviert aufwachen',
        body: 'Mit Energie und Lebensfreude. Ohne die Müdigkeit, die Sie früher hatten.',
      },
      {
        title: 'Klarer Kopf',
        body: 'Der Nebel lichtet sich. Konzentration, Ruhe und Energie kehren zurück.',
      },
      {
        title: 'Frei vom Heißhunger',
        body: 'Wenn die Parasiten gehen, gehen ihr Hunger und ihre Süchte mit. Sie entscheiden wieder.',
      },
      {
        title: 'Tief schlafen',
        body: 'Nächte ohne Unruhe, ohne Aufwachen, ohne Zähneknirschen.',
      },
      {
        title: 'Reine Haut, reines Gefühl',
        body: 'Von innen gereinigt zeigt sich auch außen — Haut, Augen, Ausstrahlung.',
      },
      {
        title: 'Innere Freiheit',
        body: 'Das Gefühl, wieder allein in Ihrem Körper zu wohnen. Sie befreien sich von den eindringenden Gedanken, die nicht Ihre waren.',
      },
    ],
    insideLabel: '05. Inhalt',
    insideH: {
      before: 'Das erwartet Sie ',
      em: 'im Inneren des Protokolls',
    },
    insideSub: 'Alles, was Sie brauchen — nichts, was Sie erraten müssen',
    cards: [
      {
        title: 'Der Mondkalender der Entwurmung',
        body: 'Die genauen Fenster des Jahres, in denen Parasiten am verwundbarsten sind — mit Vorbereitung, Hauptphase und Intensivierung. Ihr nächstes Fenster wird automatisch berechnet, in Ihrer Zeitzone.',
      },
      {
        title: 'Das vollständige Protokoll zur Beseitigung der Parasiten',
        body: 'Natürliche Zubereitungen und traditionelle Kombinationen, die Sie selbst zu Hause herstellen — mit genauen Mengen, Schritt für Schritt, Einnahmezeiten und Vorsichtsmaßnahmen.',
      },
      {
        title: '21 Zutatenprofile',
        body: 'Jede Zutat enthüllt und erklärt: ihre Funktion, ihre Vorteile, gegen welche Parasiten sie traditionell eingesetzt wird und wo Sie sie finden — auf dem Markt oder im Reformhaus.',
      },
      {
        title: 'Die 6 häufigsten Parasiten',
        body: 'Was sie sind, was sie in Ihrem Körper verursachen, welche Zeichen sie hinterlassen — und warum sie in Zyklen bekämpft werden müssen: Ei, Larve, erwachsenes Tier.',
      },
      {
        title: 'Interaktive Checklisten',
        body: 'Symptom-Checkliste und vollständige Einkaufsliste, automatisch auf Ihrem Gerät gespeichert. Abhaken, fertig.',
      },
      {
        title: 'Sicherheit & Vorsichtsmaßnahmen',
        body: 'Klare Hinweise zu jeder starken Pflanze, wer was vermeiden muss und die Warnzeichen, die bedeuten: Gehen Sie zum Arzt. Ehrlich und verantwortungsvoll.',
      },
      {
        title: 'Der vollständige Zyklus',
        body: 'Vorbereitung, Hauptphase, Intensivierung und Erhaltung — das System, das verhindert, dass in wenigen Wochen alles von vorne beginnt.',
      },
      {
        title: 'In Ihrer Sprache',
        body: 'Das Protokoll öffnet sich automatisch auf Deutsch, Englisch, Französisch, Spanisch oder Portugiesisch — je nach Gerät.',
      },
    ],
    platformLabel: '06. Die Plattform',
    platformH: {
      before: 'Kein PDF. Kein E-Book. ',
      em: 'Eine Plattform.',
    },
    platformSub: 'Gebaut wie ein professionelles System — nicht wie eine Datei zum Scrollen',
    platformBody: [
      [
        {
          text: 'Vergessen Sie ein PDF mit Dutzenden Seiten, in dem Sie endlos scrollen und nichts finden. ',
        },
        { text: 'Das Mond-Protokoll ist eine interaktive Web-Plattform', bold: true },
        {
          text: ' — ein eigenes System mit Suche, Kategorien, Rezept-Fenstern, Checklisten, die sich Ihre Fortschritte merken, und einem Mondkalender, der Ihr nächstes Fenster live berechnet.',
        },
      ],
      [
        {
          text: 'Sie öffnen es auf dem Handy, dem Tablet oder dem Computer — wo immer Sie sind, in Sekunden, ohne App und ohne Passwort. ',
        },
        {
          text: 'So fühlt sich ein Protokoll an, in das echte Arbeit und echtes Geld geflossen sind.',
          bold: true,
        },
        {
          text: ' Und genau das ist der Unterschied zwischen „irgendetwas herunterladen“ und einem System, das Sie wirklich durch den Prozess führt.',
        },
      ],
    ],
    videoPlayer: {
      playLabel: 'Video abspielen',
      pauseLabel: 'Video pausieren',
      muteLabel: 'Stumm schalten',
      unmuteLabel: 'Ton aktivieren',
      fullscreenLabel: 'Vollbild',
      exitFullscreenLabel: 'Vollbild beenden',
      caption: 'Sehen Sie die Vorstellung des Protokolls',
      soundNote: 'Zum Starten mit Ton auf Play tippen',
      unavailableTitle: 'Video wird noch hinzugefügt',
      unavailableBody:
        'Legen Sie Ihre Videodatei unter public/video/protocolo.mp4 (oder .webm / .ogg) ab oder passen Sie PROTOCOL_VIDEO_SOURCES an.',
    },
    lunarWidget: {
      title: 'Der Mondkalender der Entwurmung',
      description:
        'Die genauen Fenster des Jahres, in denen Parasiten am verwundbarsten sind — mit Vorbereitung, Hauptphase und Intensivierung. Ihr nächstes Fenster wird automatisch berechnet, in Ihrer Zeitzone.',
    },
    accessLabel: '07. Zugang',
    accessH: {
      before: 'So erhalten Sie ',
      em: 'Ihren Zugang',
    },
    accessSub: 'In weniger als einer Minute, von überall',
    steps: [
      {
        title: 'Zugang sichern',
        body: 'Tippen Sie auf die Schaltfläche und schließen Sie Ihren Zugang über die sichere Hotmart-Seite ab.',
      },
      {
        title: 'E-Mail erhalten',
        body: 'Unmittelbar danach sendet Ihnen Hotmart eine E-Mail mit Ihrer Zugangsdatei — prüfen Sie auch den Spam-Ordner.',
      },
      {
        title: 'Ein Fingertipp genügt',
        body: 'Öffnen Sie die Datei und tippen Sie auf die Schaltfläche darin: Die Plattform öffnet sich sofort in Ihrem Browser, in Ihrer Sprache.',
      },
      {
        title: 'Mit dem nächsten Mond beginnen',
        body: 'Das Protokoll zeigt Ihnen Ihr nächstes Fenster und führt Sie Schritt für Schritt hindurch.',
      },
    ],
    guaranteeLabel: '08. Garantie',
    guarH: '15 Tage Garantie',
    guarP:
      'Sie haben 15 Tage Zeit, das Protokoll in Ruhe zu erkunden. Wenn Sie das Gefühl haben, es ist nichts für Sie, erhalten Sie Ihr Geld über Hotmart zurück — ohne Fragen, ohne Diskussion. Das Risiko liegt bei uns, nicht bei Ihnen.',
    guarAlt: 'Geprägtes goldenes Medaillon für die 15-Tage-Garantie',
    faqH: { before: 'Häufige Fragen', em: '' },
    faqSub: 'Alles, was Sie vor Ihrem Zugang wissen müssen',
    faq: [
      {
        q: 'Wie erhalte ich meinen Zugang?',
        a: 'Sofort nach dem vollständigen Ausfüllen des Formulars sendet Ihnen Hotmart eine E-Mail mit Ihrer Zugangsdatei. Ein Tipp auf die Schaltfläche darin — und die Plattform öffnet sich in Ihrem Browser. Kein Warten, kein Versand.',
      },
      {
        q: 'Ist das ein PDF oder ein E-Book?',
        a: 'Nein. Es ist eine interaktive Online-Plattform mit Suche, Kategorien, Checklisten und live berechnetem Mondkalender — auf Handy, Tablet und Computer. Weit jenseits eines PDFs.',
      },
      {
        q: 'Brauche ich Fertigprodukte?',
        a: 'Nein — genau das Gegenteil. Alles wird von Ihnen zu Hause zubereitet, mit einfachen natürlichen Zutaten vom Markt oder Reformhaus. Keine Marken, keine Abos, kein Nachbestellen.',
      },
      {
        q: 'In welcher Sprache ist das Protokoll?',
        a: 'In fünf: Deutsch, Englisch, Französisch, Spanisch und Portugiesisch. Es öffnet sich automatisch in der Sprache Ihres Geräts — und Sie können jederzeit wechseln.',
      },
      {
        q: 'Wann sollte ich beginnen?',
        a: 'Das Protokoll berechnet automatisch Ihr nächstes Mondfenster und sagt Ihnen genau, wann die Vorbereitung beginnt. Sie müssen nichts ausrechnen.',
      },
      {
        q: 'Ist das sicher?',
        a: 'Das Protokoll arbeitet mit traditionellen, natürlichen Zubereitungen und enthält klare Vorsichtsmaßnahmen zu jeder starken Pflanze — inklusive, wer was vermeiden muss. Es ersetzt keine ärztliche Behandlung; bei Symptomen, Schwangerschaft, Medikamenten oder Kindern konsultieren Sie vorher einen Arzt.',
      },
      {
        q: 'Was, wenn es nichts für mich ist?',
        a: 'Dann nutzen Sie die 15-Tage-Garantie und erhalten Ihr Geld über Hotmart zurück. Ohne Fragen.',
      },
      {
        q: 'Warum gerade jetzt?',
        a: 'Weil Parasiten nicht warten. Jeder Zyklus, den Sie verstreichen lassen, ist ein Zyklus, in dem sie sich vermehren, Eier legen und sich tiefer festsetzen. Das nächste Mondfenster kommt — die Frage ist nur, ob Sie bereit sind.',
      },
    ],
    finalH: {
      before: 'Das nächste Mondfenster kommt. ',
      em: 'Seien Sie bereit.',
    },
    finalSub: 'Ihr Körper hat lange genug für sie gearbeitet. Jetzt arbeiten Sie für ihn.',
    yesH: 'Drei aufrichtige Fragen',
    yes1: 'Haben Sie das Gefühl, dass viele der Gedanken, die in Ihrem Kopf auftauchen, in Wahrheit gar nicht Ihre eigenen sind? Zum Beispiel: starke Selbstkritik, Schuldgefühle, fehlende Motivation, ein Hang zur Selbstbestrafung, bestimmte Begierden oder Süchte — oder sogar Stimmen?',
    yes2: 'Haben Sie das Gefühl, dass etwas in Ihrem Körper aus dem Gleichgewicht geraten ist?',
    yes3: 'Suchen Sie eine natürliche Methode, die Sie zu Hause anwenden können — Schritt für Schritt und völlig frei von schädlichen chemischen Substanzen oder Nebenwirkungen?',
    moonNote: 'Das Protokoll folgt dem Rhythmus des Mondes — Ihr nächstes Fenster wird automatisch für Sie berechnet.',
    verifiedLabel: 'Verifiziert',
    footer:
      'Dieses Protokoll vermittelt natürliche Entwurmungspraktiken. Bei Symptomen, Schwangerschaft, Stillzeit, Medikamenteneinnahme oder bei Kindern konsultieren Sie vorher einen Arzt.',
  },

  es: {
    metaTitle: 'El Protocolo Lunar — Desparasitación Natural',
    metaDescription:
      'El protocolo completo de desparasitación natural: preparaciones caseras, calendario lunar y paso a paso en 5 idiomas.',
    brandName: 'Protocolo Lunar',
    nav: {
      protocol: 'Protocolo',
      inside: 'Contenido',
      guarantee: 'Garantía',
      faq: 'Preguntas',
      questions: 'Tres preguntas sinceras',
      ctaShort: 'Acceder',
      autoDeviceLabel: 'Automático (dispositivo)',
      languageMenuLabel: 'Idioma',
    },
    kicker: 'El protocolo completo de desparasitación',
    h1: {
      before: 'Viven dentro de ti. Se alimentan de ti. ',
      em: 'Y lo sientes cada día.',
    },
    subtitle:
      'El Protocolo Lunar es el camino completo, natural y casero para liberar tu cuerpo de los parásitos que viven en ti desde hace años — al ritmo de la luna, paso a paso.',
    cta: 'Accede ahora al protocolo de desparasitación',
    learnMore: 'Saber más',
    shockLabel: '01. El origen',
    shockH: {
      before: 'La verdad incómoda que ',
      em: 'nadie te cuenta',
    },
    shockSub: 'Los parásitos no son la excepción. Son la regla.',
    shockBody: [
      [
        { text: 'La mayoría de las personas lleva parásitos — y no lo sabe. ', bold: true },
        {
          text: 'Llegan por el agua, la comida, las mascotas, las manos, la tierra. Se instalan en el intestino, el hígado, la sangre, los órganos. Y luego hacen aquello para lo que fueron hechos: ',
        },
        { text: 'se alimentan de ti.', bold: true },
      ],
      [
        {
          text: 'Roban tus nutrientes antes de que tu cuerpo pueda absorberlos. Liberan toxinas que cargan tu sangre, tu piel y tu cerebro. Se reproducen en ciclos — por eso una limpieza única casi nunca funciona: ',
        },
        {
          text: 'si no alcanzas los huevos y las larvas, en pocas semanas empiezas de nuevo.',
          bold: true,
        },
      ],
    ],
    cap1: 'Así se ven: parásitos bajo el microscopio. Diminutos, pacientes — y en casa en incontables cuerpos.',
    alt1: 'Ilustración científica en campo oscuro de parásitos bajo lente de microscopio',
    shockBody2: [
      [
        { text: 'Lo peor: ' },
        { text: 'casi no dejan rastro. ', bold: true },
        {
          text: 'Un solo análisis de heces no prueba nada — los parásitos liberan sus huevos en oleadas, a menudo de noche, a menudo cerca de la luna llena. Muchas personas viven con ellos durante ',
        },
        { text: 'años', bold: true },
        { text: ', confundiendo los síntomas con lo «normal», con el estrés, con la edad.' },
      ],
    ],
    organsLabel: '02. Migración',
    organsH: {
      before: 'No se quedan en el intestino. ',
      em: 'Viajan.',
    },
    organsSub: 'Lo que los parásitos realmente hacen en el cuerpo',
    cap2: 'Comienza en el intestino — pero rara vez termina ahí.',
    alt2: 'Grabado anatómico dorado que muestra el tracto digestivo y el recorrido por el cuerpo',
    organsBody: [
      [
        { text: 'Algunos parásitos recorren todo el cuerpo: ' },
        {
          text: 'de los pulmones al intestino, del hígado a la sangre, del intestino a los órganos. ',
          bold: true,
        },
        { text: 'Algunos forman quistes en músculos, ojos — e incluso en el ' },
        { text: 'cerebro', bold: true },
        { text: ', donde pueden desencadenar inflamación y problemas neurológicos.' },
      ],
      [
        {
          text: 'Otros te roban hierro, vitaminas B y proteínas hasta que llegan la anemia, la caída del cabello y el agotamiento. Otros abren la pared intestinal a bacterias y hongos — y de pronto tu sistema inmunitario lucha en diez frentes a la vez.',
        },
      ],
      [
        { text: 'Y mientras todo esto sucede, sigues alimentándolos', bold: true },
        {
          text: ' — con cada azúcar, cada comida procesada. Los parásitos aman el azúcar. Tus antojos a menudo no son tuyos. ',
        },
        { text: 'Son de ellos.', bold: true },
      ],
    ],
    entityLabel: '03. Mente y energía',
    entityH: { before: 'Y va más profundo que el cuerpo', em: '' },
    entitySub: 'Por qué tantos hablan de liberación — no solo de limpieza',
    cap3: 'Limpia el cuerpo, y cambia mucho más que la digestión.',
    alt3: 'Perfil en sombra bajo la luna con niebla oscura disolviéndose en polvo dorado',
    entityBody: [
      [
        {
          text: 'Desde hace miles de años, las tradiciones describen a los parásitos no solo como un problema físico, sino ',
        },
        { text: 'espiritual', bold: true },
        {
          text: ': seres que se alimentan de tu energía, oscurecen tus pensamientos, amplifican tus impulsos — codicia, ira, compulsión, pesadez.',
        },
      ],
      [
        {
          text: 'Llámalos entidades, baja frecuencia, o simplemente un sistema nervioso envenenado: ',
        },
        { text: 'las personas que se desparasitan cuentan siempre lo mismo', bold: true },
        {
          text: ' — pensamientos más claros, sueño más tranquilo, antojos que desaparecen, una sensación de ligereza y libertad interior, como si algo se hubiera desprendido de ellas.',
        },
      ],
    ],
    transLabel: '04. Transformación',
    transH: {
      before: 'La transformación tras eliminar los parásitos de tu cuerpo',
      em: '',
    },
    altDawn: 'Amanecer sereno bajo la sombra de la luna creciente',
    transCards: [
      {
        title: 'Despertar ligero y motivado',
        body: 'Con energía y ganas de vivir. Sin el cansancio que solías tener.',
      },
      {
        title: 'Mente clara',
        body: 'La niebla se disipa. Vuelven la concentración, la calma y la energía.',
      },
      {
        title: 'Libre de antojos',
        body: 'Cuando los parásitos se van, su hambre y sus adicciones se van con ellos. Tú vuelves a decidir.',
      },
      {
        title: 'Sueño profundo',
        body: 'Noches sin inquietud, sin despertares, sin rechinar los dientes.',
      },
      {
        title: 'Piel limpia, sensación limpia',
        body: 'Lo purificado por dentro se ve por fuera — piel, ojos, resplandor.',
      },
      {
        title: 'Libertad interior',
        body: 'La sensación de vivir de nuevo solo en tu cuerpo. Te liberarás de los pensamientos invasivos que no eran tuyos.',
      },
    ],
    insideLabel: '05. Contenido',
    insideH: {
      before: 'Lo que te espera ',
      em: 'dentro del protocolo',
    },
    insideSub: 'Todo lo que necesitas — nada queda a la adivinación',
    cards: [
      {
        title: 'El calendario lunar de desparasitación',
        body: 'Las ventanas exactas del año en que los parásitos son más vulnerables — con preparación, fase principal e intensificación. Tu próxima ventana se calcula automáticamente, en tu zona horaria.',
      },
      {
        title: 'El protocolo completo para eliminar los parásitos',
        body: 'Preparaciones naturales y combinaciones tradicionales que haces tú mismo en casa — con cantidades exactas, paso a paso, horarios y precauciones.',
      },
      {
        title: '21 fichas de ingredientes',
        body: 'Cada ingrediente revelado y explicado: su función, sus beneficios, contra qué parásitos se usa tradicionalmente y dónde encontrarlo — en el mercado o la tienda natural.',
      },
      {
        title: 'Los 6 parásitos más comunes',
        body: 'Qué son, qué causan en tu cuerpo, las señales que dejan — y por qué deben combatirse en ciclos: huevo, larva, adulto.',
      },
      {
        title: 'Listas interactivas',
        body: 'Lista de síntomas y lista de compras completa, guardadas automáticamente en tu dispositivo. Marcas, listo.',
      },
      {
        title: 'Seguridad y precauciones',
        body: 'Guía clara sobre cada planta fuerte, quién debe evitar qué, y las señales de alerta que significan: consulta a un médico. Honesto y responsable.',
      },
      {
        title: 'El ciclo completo',
        body: 'Preparación, fase principal, intensificación y mantenimiento — el sistema que impide que todo empiece de nuevo en pocas semanas.',
      },
      {
        title: 'En tu idioma',
        body: 'El protocolo se abre automáticamente en alemán, inglés, francés, español o portugués — según tu dispositivo.',
      },
    ],
    platformLabel: '06. La plataforma',
    platformH: {
      before: 'Ni PDF. Ni ebook. ',
      em: 'Una plataforma.',
    },
    platformSub: 'Construida como un sistema profesional — no un archivo para desplazar',
    platformBody: [
      [
        {
          text: 'Olvida un PDF de decenas de páginas donde desplazas sin fin y no encuentras nada. ',
        },
        { text: 'El Protocolo Lunar es una plataforma web interactiva', bold: true },
        {
          text: ' — su propio sistema con búsqueda, categorías, ventanas de recetas, listas que recuerdan tu progreso y un calendario lunar que calcula tu próxima ventana en vivo.',
        },
      ],
      [
        {
          text: 'Lo abres en el teléfono, la tableta o la computadora — donde estés, en segundos, sin aplicación ni contraseña. ',
        },
        {
          text: 'Así se siente un protocolo en el que se invirtió trabajo y dinero de verdad.',
          bold: true,
        },
        {
          text: ' Y esa es exactamente la diferencia entre «descargar algo» y un sistema que realmente te guía por el proceso.',
        },
      ],
    ],
    videoPlayer: {
      playLabel: 'Reproducir video',
      pauseLabel: 'Pausar video',
      muteLabel: 'Silenciar',
      unmuteLabel: 'Activar sonido',
      fullscreenLabel: 'Pantalla completa',
      exitFullscreenLabel: 'Salir de pantalla completa',
      caption: 'Mira la presentación del protocolo',
      soundNote: 'Pulsa reproducir para iniciar con audio',
      unavailableTitle: 'Video pendiente de carga',
      unavailableBody:
        'Añade tu archivo en public/video/protocolo.mp4 (o .webm / .ogg) o configura las URLs en PROTOCOL_VIDEO_SOURCES.',
    },
    lunarWidget: {
      title: 'El calendario lunar de desparasitación',
      description:
        'Las ventanas exactas del año en que los parásitos son más vulnerables — con preparación, fase principal e intensificación. Tu próxima ventana se calcula automáticamente, en tu zona horaria.',
    },
    accessLabel: '07. Acceso',
    accessH: {
      before: 'Cómo recibes ',
      em: 'tu acceso',
    },
    accessSub: 'En menos de un minuto, desde cualquier lugar',
    steps: [
      {
        title: 'Asegura tu acceso',
        body: 'Toca el botón y completa tu acceso en la página segura de Hotmart.',
      },
      {
        title: 'Recibe el correo',
        body: 'Inmediatamente después, Hotmart te envía un correo con tu archivo de acceso — revisa también el spam.',
      },
      {
        title: 'Un solo toque basta',
        body: 'Abre el archivo y toca el botón dentro: la plataforma se abre al instante en tu navegador, en tu idioma.',
      },
      {
        title: 'Comienza con la próxima luna',
        body: 'El protocolo te muestra tu próxima ventana y te guía paso a paso.',
      },
    ],
    guaranteeLabel: '08. Garantía',
    guarH: 'Garantía de 15 días',
    guarP:
      'Tienes 15 días para explorar el protocolo con calma. Si sientes que no es para ti, recuperas tu dinero a través de Hotmart — sin preguntas, sin discusiones. El riesgo es nuestro, no tuyo.',
    guarAlt: 'Medallón dorado grabado que representa la garantía de 15 días',
    faqH: { before: 'Preguntas frecuentes', em: '' },
    faqSub: 'Todo lo que necesitas saber antes de tu acceso',
    faq: [
      {
        q: '¿Cómo recibo mi acceso?',
        a: 'Inmediatamente después de completar el formulario completo, Hotmart te envía un correo con tu archivo de acceso. Un toque en el botón dentro — y la plataforma se abre en tu navegador. Sin esperas, sin envíos.',
      },
      {
        q: '¿Es un PDF o un ebook?',
        a: 'No. Es una plataforma interactiva en línea con búsqueda, categorías, listas y calendario lunar calculado en vivo — en teléfono, tableta y computadora. Mucho más allá de un PDF.',
      },
      {
        q: '¿Necesito productos listos?',
        a: 'No — exactamente lo contrario. Todo lo preparas tú en casa, con ingredientes naturales simples del mercado o la tienda natural. Sin marcas, sin suscripciones, sin volver a pedir.',
      },
      {
        q: '¿En qué idioma está el protocolo?',
        a: 'En cinco: alemán, inglés, francés, español y portugués. Se abre automáticamente en el idioma de tu dispositivo — y puedes cambiar cuando quieras.',
      },
      {
        q: '¿Cuándo debo empezar?',
        a: 'El protocolo calcula automáticamente tu próxima ventana lunar y te dice exactamente cuándo comienza la preparación. Tú no calculas nada.',
      },
      {
        q: '¿Es seguro?',
        a: 'El protocolo trabaja con preparaciones tradicionales y naturales e incluye precauciones claras para cada planta fuerte — incluido quién debe evitar qué. No sustituye el tratamiento médico; con síntomas, embarazo, medicamentos o niños, consulta antes a un médico.',
      },
      {
        q: '¿Y si no es para mí?',
        a: 'Entonces usa la garantía de 15 días y recupera tu dinero a través de Hotmart. Sin preguntas.',
      },
      {
        q: '¿Por qué ahora?',
        a: 'Porque los parásitos no esperan. Cada ciclo que dejas pasar es un ciclo en el que se multiplican, ponen huevos y se instalan más profundo. La próxima ventana lunar viene — la única pregunta es si estás listo.',
      },
    ],
    finalH: {
      before: 'La próxima ventana lunar viene. ',
      em: 'Prepárate.',
    },
    finalSub: 'Tu cuerpo ya trabajó demasiado para ellos. Ahora trabaja para él.',
    yesH: 'Tres preguntas sinceras',
    yes1: '¿Tienes la sensación de que muchos de los pensamientos que surgen en tu mente, en realidad, no son tuyos? Por ejemplo: autocrítica intensa, sentimientos de culpa, falta de motivación, una tendencia al autocastigo, ciertos deseos o vicios — o incluso voces?',
    yes2: '¿Sientes que algo en tu cuerpo está en desequilibrio?',
    yes3: '¿Buscas un método natural que puedas aplicar en casa — paso a paso y totalmente libre de sustancias químicas nocivas o efectos secundarios?',
    moonNote: 'El protocolo sigue el ritmo de la luna — tu próxima ventana se calcula automáticamente para ti.',
    verifiedLabel: 'Verificado',
    footer:
      'Este protocolo comparte prácticas naturales de desparasitación. Si tienes síntomas, estás embarazada, en lactancia, tomas medicamentos o cuidas niños, consulta antes a un médico.',
  },

  fr: {
    metaTitle: 'Le Protocole Lunaire — Vermifugation Naturelle',
    metaDescription:
      'Le protocole complet de vermifugation naturelle : préparations maison, calendrier lunaire et étape par étape en 5 langues.',
    brandName: 'Protocole Lunaire',
    nav: {
      protocol: 'Protocole',
      inside: 'Contenu',
      guarantee: 'Garantie',
      faq: 'Questions',
      questions: 'Trois questions sincères',
      ctaShort: 'Accéder',
      autoDeviceLabel: 'Automatique (appareil)',
      languageMenuLabel: 'Langue',
    },
    kicker: 'Le protocole complet de vermifugation',
    h1: {
      before: 'Ils vivent en vous. Ils se nourrissent de vous. ',
      em: 'Et vous le sentez chaque jour.',
    },
    subtitle:
      'Le Protocole Lunaire est le chemin complet, naturel et fait maison pour libérer votre corps des parasites qui vivent en vous depuis des années — au rythme de la lune, pas à pas.',
    cta: 'Accéder maintenant au protocole de vermifugation',
    learnMore: 'En savoir plus',
    shockLabel: '01. L’origine',
    shockH: {
      before: 'La vérité inconfortable que ',
      em: 'personne ne vous dit',
    },
    shockSub: "Les parasites ne sont pas l'exception. Ils sont la règle.",
    shockBody: [
      [
        { text: 'La plupart des gens portent des parasites — sans le savoir. ', bold: true },
        {
          text: "Ils arrivent par l'eau, la nourriture, les animaux, les mains, les sols. Ils s'installent dans l'intestin, le foie, le sang, les organes. Puis ils font ce pour quoi ils sont faits : ",
        },
        { text: 'ils se nourrissent de vous.', bold: true },
      ],
      [
        {
          text: 'Ils volent vos nutriments avant que votre corps puisse les absorber. Ils libèrent des toxines qui chargent votre sang, votre peau et votre cerveau. Ils se reproduisent par cycles — voilà pourquoi une cure unique ne fonctionne presque jamais : ',
        },
        {
          text: 'manquez les œufs et les larves, et dans quelques semaines tout recommence.',
          bold: true,
        },
      ],
    ],
    cap1: "Voici à quoi ils ressemblent : des parasites au microscope. Minuscules, patients — et chez eux dans d'innombrables corps.",
    alt1: 'Illustration scientifique sur fond sombre de parasites observés au microscope',
    shockBody2: [
      [
        { text: 'Le pire : ' },
        { text: 'ils ne laissent presque aucune trace. ', bold: true },
        {
          text: 'Un seul test de selles ne prouve rien — les parasites libèrent leurs œufs par vagues, souvent la nuit, souvent autour de la pleine lune. Beaucoup vivent avec eux pendant ',
        },
        { text: 'des années', bold: true },
        { text: ', prenant les symptômes pour « normaux », pour du stress, pour l’âge.' },
      ],
    ],
    organsLabel: '02. Migration',
    organsH: {
      before: "Ils ne restent pas dans l'intestin. ",
      em: 'Ils voyagent.',
    },
    organsSub: 'Ce que les parasites font vraiment dans le corps',
    cap2: "Cela commence dans l'intestin — mais rarement s'y termine.",
    alt2: 'Gravure anatomique dorée du tube digestif illustrant la migration interne',
    organsBody: [
      [
        { text: 'Certains parasites traversent tout le corps : ' },
        {
          text: "des poumons à l'intestin, du foie au sang, de l'intestin vers les organes. ",
          bold: true,
        },
        { text: 'Certains forment des kystes dans les muscles, les yeux — et même dans le ' },
        { text: 'cerveau', bold: true },
        { text: ', où ils peuvent déclencher inflammations et troubles neurologiques.' },
      ],
      [
        {
          text: "D'autres vous volent fer, vitamines B et protéines jusqu'à l'anémie, la chute de cheveux et l'épuisement. D'autres encore ouvrent la paroi intestinale aux bactéries et aux champignons — et soudain votre système immunitaire se bat sur dix fronts à la fois.",
        },
      ],
      [
        { text: 'Et pendant tout ce temps, vous continuez à les nourrir', bold: true },
        {
          text: ' — avec chaque sucre, chaque aliment transformé. Les parasites adorent le sucre. Vos envies ne sont souvent pas les vôtres. ',
        },
        { text: 'Ce sont les leurs.', bold: true },
      ],
    ],
    entityLabel: '03. Esprit et énergie',
    entityH: { before: 'Et cela va plus loin que le corps', em: '' },
    entitySub: 'Pourquoi tant de gens parlent de libération — pas seulement de nettoyage',
    cap3: 'Nettoyez le corps, et bien plus que la digestion change.',
    alt3: 'Profil éclairé par la lune dont la brume sombre se dissout en poussière dorée',
    entityBody: [
      [
        {
          text: 'Depuis des millénaires, les traditions décrivent les parasites non seulement comme un problème physique, mais ',
        },
        { text: 'spirituel', bold: true },
        {
          text: ' : des êtres qui se nourrissent de votre énergie, obscurcissent vos pensées, amplifient vos pulsions — avidité, colère, compulsion, lourdeur.',
        },
      ],
      [
        {
          text: 'Appelez-les entités, basse fréquence, ou simplement système nerveux empoisonné : ',
        },
        { text: 'les personnes qui se vermifugent rapportent toujours la même chose', bold: true },
        {
          text: " — pensées plus claires, sommeil plus calme, envies disparues, un sentiment de légèreté et de liberté intérieure, comme si quelque chose était tombé d'elles.",
        },
      ],
    ],
    transLabel: '04. Transformation',
    transH: {
      before: 'La transformation après avoir éliminé les parasites de votre corps',
      em: '',
    },
    altDawn: 'Aube sereine sous un croissant de lumière lunaire',
    transCards: [
      {
        title: 'Se réveiller léger et motivé',
        body: "Avec de l'énergie et l'envie de vivre. Sans la fatigue que vous aviez avant.",
      },
      {
        title: 'Un esprit clair',
        body: 'Le brouillard se dissipe. Concentration, calme et énergie reviennent.',
      },
      {
        title: 'Libre des envies',
        body: 'Quand les parasites partent, leur faim et leurs addictions partent avec eux. Vous décidez à nouveau.',
      },
      {
        title: 'Un sommeil profond',
        body: 'Des nuits sans agitation, sans réveils, sans grincements de dents.',
      },
      {
        title: 'Peau claire, sensation claire',
        body: "Purifié de l'intérieur se voit à l'extérieur — peau, yeux, éclat.",
      },
      {
        title: 'Liberté intérieure',
        body: "Le sentiment de vivre à nouveau seul dans votre corps. Vous serez libéré des pensées envahissantes qui n'étaient pas les vôtres.",
      },
    ],
    insideLabel: '05. Contenu',
    insideH: {
      before: 'Ce qui vous attend ',
      em: "à l'intérieur du protocole",
    },
    insideSub: "Tout ce qu'il vous faut — rien à deviner",
    cards: [
      {
        title: 'Le calendrier lunaire de vermifugation',
        body: 'Les fenêtres exactes de l’année où les parasites sont le plus vulnérables — préparation, phase principale et intensification. Votre prochaine fenêtre est calculée automatiquement, dans votre fuseau horaire.',
      },
      {
        title: 'Le protocole complet pour éliminer les parasites',
        body: 'Préparations naturelles et combinaisons traditionnelles que vous faites vous-même à la maison — quantités exactes, pas à pas, horaires et précautions.',
      },
      {
        title: "21 fiches d'ingrédients",
        body: 'Chaque ingrédient révélé et expliqué : sa fonction, ses bienfaits, contre quels parasites il est traditionnellement utilisé et où le trouver — au marché ou en magasin bio.',
      },
      {
        title: 'Les 6 parasites les plus courants',
        body: "Ce qu'ils sont, ce qu'ils causent dans votre corps, les signes qu'ils laissent — et pourquoi il faut les combattre par cycles : œuf, larve, adulte.",
      },
      {
        title: 'Listes interactives',
        body: 'Liste de symptômes et liste de courses complète, enregistrées automatiquement sur votre appareil. Cochez, terminé.',
      },
      {
        title: 'Sécurité & précautions',
        body: "Conseils clairs sur chaque plante forte, qui doit éviter quoi, et les signes d'alerte qui signifient : consultez un médecin. Honnête et responsable.",
      },
      {
        title: 'Le cycle complet',
        body: 'Préparation, phase principale, intensification et entretien — le système qui empêche tout de recommencer quelques semaines plus tard.',
      },
      {
        title: 'Dans votre langue',
        body: "Le protocole s'ouvre automatiquement en allemand, anglais, français, espagnol ou portugais — selon votre appareil.",
      },
    ],
    platformLabel: '06. La plateforme',
    platformH: {
      before: 'Ni PDF. Ni ebook. ',
      em: 'Une plateforme.',
    },
    platformSub: 'Conçue comme un système professionnel — pas un fichier à faire défiler',
    platformBody: [
      [
        {
          text: 'Oubliez un PDF de dizaines de pages où vous faites défiler sans fin sans rien trouver. ',
        },
        { text: 'Le Protocole Lunaire est une plateforme web interactive', bold: true },
        {
          text: ' — son propre système avec recherche, catégories, fenêtres de recettes, listes qui mémorisent vos progrès et un calendrier lunaire qui calcule votre prochaine fenêtre en direct.',
        },
      ],
      [
        {
          text: 'Vous l’ouvrez sur téléphone, tablette ou ordinateur — où que vous soyez, en quelques secondes, sans application ni mot de passe. ',
        },
        {
          text: 'Voilà ce que ressent un protocole dans lequel un vrai travail et un vrai investissement ont été mis.',
          bold: true,
        },
        {
          text: ' Et c’est exactement la différence entre « télécharger quelque chose » et un système qui vous guide vraiment à travers le processus.',
        },
      ],
    ],
    videoPlayer: {
      playLabel: 'Lire la vidéo',
      pauseLabel: 'Mettre en pause',
      muteLabel: 'Couper le son',
      unmuteLabel: 'Activer le son',
      fullscreenLabel: 'Plein écran',
      exitFullscreenLabel: 'Quitter le plein écran',
      caption: 'Regardez la présentation du protocole',
      soundNote: 'Appuyez sur lecture pour lancer avec le son',
      unavailableTitle: 'Vidéo en attente',
      unavailableBody:
        'Placez votre fichier dans public/video/protocolo.mp4 (ou .webm / .ogg) ou configurez PROTOCOL_VIDEO_SOURCES.',
    },
    lunarWidget: {
      title: 'Le calendrier lunaire de vermifugation',
      description:
        'Les fenêtres exactes de l’année où les parasites sont le plus vulnérables — préparation, phase principale et intensification. Votre prochaine fenêtre est calculée automatiquement, dans votre fuseau horaire.',
    },
    accessLabel: '07. Accès',
    accessH: {
      before: 'Comment vous recevez ',
      em: 'votre accès',
    },
    accessSub: "En moins d'une minute, de n'importe où",
    steps: [
      {
        title: 'Sécurisez votre accès',
        body: 'Touchez le bouton et finalisez votre accès via la page sécurisée de Hotmart.',
      },
      {
        title: "Recevez l'e-mail",
        body: "Immédiatement après, Hotmart vous envoie un e-mail avec votre fichier d'accès — vérifiez aussi vos spams.",
      },
      {
        title: 'Un seul toucher suffit',
        body: "Ouvrez le fichier et touchez le bouton à l'intérieur : la plateforme s'ouvre instantanément dans votre navigateur, dans votre langue.",
      },
      {
        title: 'Commencez avec la prochaine lune',
        body: 'Le protocole vous montre votre prochaine fenêtre et vous guide pas à pas.',
      },
    ],
    guaranteeLabel: '08. Garantie',
    guarH: 'Garantie de 15 jours',
    guarP:
      "Vous avez 15 jours pour explorer le protocole en toute tranquillité. Si vous sentez qu'il n'est pas pour vous, vous êtes remboursé via Hotmart — sans questions, sans discussion. Le risque est pour nous, pas pour vous.",
    guarAlt: 'Médaillon doré gravé représentant la garantie de 15 jours',
    faqH: { before: 'Questions fréquentes', em: '' },
    faqSub: "Tout ce qu'il faut savoir avant votre accès",
    faq: [
      {
        q: 'Comment vais-je recevoir mon accès ?',
        a: "Immédiatement après avoir rempli le formulaire complet, Hotmart vous envoie un e-mail avec votre fichier d'accès. Un toucher sur le bouton à l'intérieur — et la plateforme s'ouvre dans votre navigateur. Ni attente, ni livraison.",
      },
      {
        q: 'Est-ce un PDF ou un ebook ?',
        a: "Non. C'est une plateforme interactive en ligne avec recherche, catégories, listes et calendrier lunaire calculé en direct — sur téléphone, tablette et ordinateur. Bien au-delà d'un PDF.",
      },
      {
        q: 'Ai-je besoin de produits prêts ?',
        a: "Non — exactement l'inverse. Tout est préparé par vous à la maison, avec des ingrédients naturels simples du marché ou du magasin bio. Ni marques, ni abonnements, ni recommandes.",
      },
      {
        q: 'Dans quelle langue est le protocole ?',
        a: "En cinq : allemand, anglais, français, espagnol et portugais. Il s'ouvre automatiquement dans la langue de votre appareil — et vous pouvez changer à tout moment.",
      },
      {
        q: 'Quand dois-je commencer ?',
        a: 'Le protocole calcule automatiquement votre prochaine fenêtre lunaire et vous dit exactement quand la préparation commence. Vous ne calculez rien.',
      },
      {
        q: 'Est-ce sûr ?',
        a: "Le protocole utilise des préparations traditionnelles et naturelles et inclut des précautions claires pour chaque plante forte — y compris qui doit éviter quoi. Il ne remplace pas un traitement médical ; en cas de symptômes, de grossesse, de médicaments ou pour les enfants, consultez d'abord un médecin.",
      },
      {
        q: "Et si ce n'est pas pour moi ?",
        a: 'Alors utilisez la garantie de 15 jours et soyez remboursé via Hotmart. Sans questions.',
      },
      {
        q: 'Pourquoi maintenant ?',
        a: "Parce que les parasites n'attendent pas. Chaque cycle que vous laissez passer est un cycle où ils se multiplient, pondent et s'installent plus profondément. La prochaine fenêtre lunaire arrive — la seule question est de savoir si vous êtes prêt.",
      },
    ],
    finalH: {
      before: 'La prochaine fenêtre lunaire arrive. ',
      em: 'Soyez prêt.',
    },
    finalSub: 'Votre corps a assez travaillé pour eux. Travaillez maintenant pour lui.',
    yesH: 'Trois questions sincères',
    yes1: "Avez-vous le sentiment que beaucoup des pensées qui surgissent dans votre esprit ne sont, en réalité, pas les vôtres ? Par exemple : une autocritique intense, des sentiments de culpabilité, un manque de motivation, une tendance à l'autopunition, certains désirs ou addictions — ou même des voix ?",
    yes2: 'Sentez-vous que quelque chose dans votre corps est en déséquilibre ?',
    yes3: 'Cherchez-vous une méthode naturelle que vous pouvez appliquer à la maison — pas à pas et totalement exempte de substances chimiques nocives ou d\'effets secondaires ?',
    moonNote: 'Le protocole suit le rythme de la lune — votre prochaine fenêtre est calculée automatiquement pour vous.',
    verifiedLabel: 'Vérifié',
    footer:
      "Ce protocole partage des pratiques naturelles de vermifugation. En cas de symptômes, de grossesse, d'allaitement, de médicaments ou pour les enfants, consultez d'abord un médecin.",
  },
};
