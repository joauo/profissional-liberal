// ============================================================================
// CONFIGURAÇÃO ÚNICA DO SITE (EDITE APENAS ESTE ARQUIVO PARA PERSONALIZAR)
// ============================================================================
// 1. Para trocar a profissão do template, altere `profissaoAtiva` abaixo para:
//    "psicologo" | "nutricionista" | "fisioterapeuta" | "advogado"
// 2. Para colocar os dados reais do profissional, edite os campos comuns no
//    objeto `siteConfig` e, se desejar, ajuste os textos dentro de `presets`.

export type ProfissaoKey = 'psicologo' | 'nutricionista' | 'fisioterapeuta' | 'advogado';

export type ServicoIconKey =
  | 'heart'
  | 'compass'
  | 'calendar'
  | 'video'
  | 'apple'
  | 'activity'
  | 'scale'
  | 'shield';

export interface ServicoConfig {
  icon: ServicoIconKey;
  titulo: string;
  descricao: string;
}

export interface PassoConfig {
  titulo: string;
  descricao: string;
}

export interface DepoimentoConfig {
  texto: string;
  nome: string;
  cidade: string;
}

export interface FaqConfig {
  pergunta: string;
  resposta: string;
}

export interface ProfessionPreset {
  profissaoLabel: string;
  tituloHeroPrefixo: string;
  tituloHeroDestaque: string;
  subtituloHero: string;
  botaoPrincipal: string;
  botaoSecundario: string;
  linhaDiscretaHero: string;
  sobre: string;
  servicos: ServicoConfig[];
  passosAtendimento: PassoConfig[];
  modalidadeAtendimento: string;
  mostrarDepoimentos: boolean;
  // EXEMPLOS ILUSTRATIVOS — substitua por relatos reais autorizados quando `mostrarDepoimentos` for true.
  depoimentos: DepoimentoConfig[];
  perguntasFrequentes: FaqConfig[];
  contatoTitulo: string;
  contatoSubtitulo: string;
}

export interface SiteConfig {
  profissaoAtiva: ProfissaoKey;
  nome: string;
  registro: string;
  whatsapp: string;
  mensagemPadraoWhatsapp: string;
  instagram: string;
  instagramUrl: string;
  email: string;
  fotoUrl: string;
  anosExperiencia: string;
  localizacaoResumo: string;
  endereco: string;
  horario: string;
  mapaEmbedUrl: string;
}

export const siteConfig: SiteConfig = {
  // Troque aqui a profissão padrão do template:
  // "psicologo" | "nutricionista" | "fisioterapeuta" | "advogado"
  profissaoAtiva: 'psicologo',

  // Dados pessoais do profissional (comuns a todos os presets)
  nome: 'Dra. Marina Vasconcelos',
  registro: 'CRP 10/00000', // Ex.: CRP 10/00000, CRN 0000, CREFITO 00000-F, OAB/PA 00000
  whatsapp: '5591900000000', // Formato internacional só números: 55 + DDD + número
  mensagemPadraoWhatsapp:
    'Olá! Vi seu site e gostaria de agendar uma primeira conversa.',
  instagram: '@marinavasconcelos',
  instagramUrl: 'https://instagram.com',
  email: 'contato@marinavasconcelos.com.br',
  fotoUrl: '', // Deixe "" para exibir a moldura com iniciais ou informe "/foto.jpg"
  anosExperiencia: '8+',
  localizacaoResumo: 'Belém – PA',
  endereco: 'Av. Nazaré, 1000, sala 502 – Nazaré, Belém – PA, 66035-170',
  horario: 'Segunda a sexta, 8h às 18h',
  mapaEmbedUrl:
    'https://www.google.com/maps?q=Av.+Nazar%C3%A9,+1000,+Nazar%C3%A9,+Bel%C3%A9m+-+PA,+66035-170&output=embed',
};

export const presets: Record<ProfissaoKey, ProfessionPreset> = {
  psicologo: {
    profissaoLabel: 'Psicóloga Clínica',
    tituloHeroPrefixo: 'Um espaço seguro para ',
    tituloHeroDestaque: 'cuidar de você',
    subtituloHero:
      'Terapia individual para jovens e adultos, presencial em Belém ou online. Primeira conversa pelo WhatsApp, sem compromisso.',
    botaoPrincipal: 'Agendar minha primeira conversa',
    botaoSecundario: 'Conhecer o atendimento',
    linhaDiscretaHero:
      'Resposta em até 24h • Presencial e online • Sigilo e ética profissional',
    sobre:
      'Trabalho com uma escuta atenta, acolhedora e respeitosa, construída no ritmo de cada pessoa. No consultório ou online, você encontra um ambiente tranquilo e sigiloso para falar sobre o que está vivendo, sem julgamentos. Meu compromisso é oferecer acompanhamento ético e próximo para apoiar suas escolhas no dia a dia.',
    servicos: [
      {
        icon: 'heart',
        titulo: 'Terapia individual',
        descricao:
          'Sessões voltadas para jovens e adultos em um espaço de escuta segura e sigilosa.',
      },
      {
        icon: 'compass',
        titulo: 'Primeira consulta de acolhimento',
        descricao:
          'Um encontro inicial para você contar o que busca e tirar dúvidas sobre o processo.',
      },
      {
        icon: 'calendar',
        titulo: 'Acompanhamento contínuo',
        descricao:
          'Encontros semanais com horário reservado para sustentar seu cuidado ao longo do tempo.',
      },
      {
        icon: 'video',
        titulo: 'Atendimento online',
        descricao:
          'Sessões por videochamada com a mesma privacidade e atenção do encontro presencial.',
      },
    ],
    passosAtendimento: [
      {
        titulo: 'Você me chama no WhatsApp',
        descricao:
          'Mande uma mensagem simples dizendo se prefere atendimento presencial em Belém ou online.',
      },
      {
        titulo: 'Combinamos o melhor horário',
        descricao:
          'Alinhamos os horários disponíveis na semana e passo todas as orientações para o primeiro encontro.',
      },
      {
        titulo: 'Começamos o atendimento',
        descricao:
          'Nos encontramos no consultório ou por vídeo, no horário combinado e em total privacidade.',
      },
    ],
    modalidadeAtendimento:
      'Atendimento presencial no bairro de Nazaré, em Belém – PA, e online para todo o Brasil.',
    mostrarDepoimentos: false,
    depoimentos: [],
    perguntasFrequentes: [
      {
        pergunta: 'Qual é o valor da sessão?',
        resposta:
          'O valor é informado diretamente pelo WhatsApp antes de qualquer agendamento, de forma clara e sem compromisso.',
      },
      {
        pergunta: 'Quanto tempo dura cada atendimento?',
        resposta:
          'Cada sessão dura cerca de 50 minutos, com horário exclusivo reservado para você.',
      },
      {
        pergunta: 'Posso escolher entre presencial e online?',
        resposta:
          'Sim. Você pode realizar suas sessões no consultório em Belém ou por videochamada, mantendo a mesma regularidade.',
      },
      {
        pergunta: 'Como faço para agendar minha primeira conversa?',
        resposta:
          'É só clicar no botão de WhatsApp desta página ou preencher o formulário abaixo para combinarmos o melhor horário.',
      },
      {
        pergunta: 'E se eu precisar remarcar ou cancelar?',
        resposta:
          'Basta avisar pelo WhatsApp com pelo menos 24 horas de antecedência para ajustarmos um novo horário.',
      },
    ],
    contatoTitulo: 'Vamos conversar?',
    contatoSubtitulo:
      'Me conte rapidamente o que você procura e eu respondo para combinarmos o melhor horário.',
  },

  nutricionista: {
    profissaoLabel: 'Nutricionista Clínica',
    tituloHeroPrefixo: 'Alimentação leve e possível para a ',
    tituloHeroDestaque: 'sua rotina',
    subtituloHero:
      'Acompanhamento nutricional individualizado em Belém ou online, sem dietas restritivas. Tire suas dúvidas pelo WhatsApp.',
    botaoPrincipal: 'Agendar minha primeira consulta',
    botaoSecundario: 'Conhecer o atendimento',
    linhaDiscretaHero:
      'Resposta em até 24h • Presencial e online • Plano alimentar individualizado',
    sobre:
      'Acredito em uma nutrição prática, respeitando seus gostos, sua rotina e a sua história com a comida. Nas consultas, conversamos sem pressa para entender seus hábitos e construir combinados possíveis de manter. Você encontra escuta atenta, orientações claras e acompanhamento próximo em cada etapa.',
    servicos: [
      {
        icon: 'apple',
        titulo: 'Consulta nutricional completa',
        descricao:
          'Avaliação dos seus hábitos, rotina e preferências para montar um plano possível.',
      },
      {
        icon: 'compass',
        titulo: 'Reeducação alimentar',
        descricao:
          'Mudanças graduais e sustentáveis para melhorar sua relação diária com a comida.',
      },
      {
        icon: 'calendar',
        titulo: 'Acompanhamento e retornos',
        descricao:
          'Ajustes periódicos conforme a evolução da sua rotina, horários e novas demandas.',
      },
      {
        icon: 'video',
        titulo: 'Atendimento online',
        descricao:
          'Consultas por vídeo com entrega do plano alimentar e suporte prático à distância.',
      },
    ],
    passosAtendimento: [
      {
        titulo: 'Você me chama no WhatsApp',
        descricao:
          'Envie uma mensagem informando seu objetivo principal e a preferência por consulta presencial ou online.',
      },
      {
        titulo: 'Combinamos o melhor horário',
        descricao:
          'Escolhemos o dia disponível na agenda e envio as orientações iniciais antes da consulta.',
      },
      {
        titulo: 'Começamos o acompanhamento',
        descricao:
          'Na consulta, alinhamos sua rotina e estruturamos juntos um plano alimentar realista.',
      },
    ],
    modalidadeAtendimento:
      'Atendimento presencial em Belém – PA e online por videochamada para todo o Brasil.',
    mostrarDepoimentos: true,
    // EXEMPLOS ILUSTRATIVOS — substitua por depoimentos reais autorizados pelo paciente.
    depoimentos: [
      {
        texto:
          'As orientações foram muito fáceis de aplicar na minha rotina de trabalho. Não senti aquela pressão de dieta impossível.',
        nome: 'Camila Ferreira',
        cidade: 'Belém – PA',
      },
      {
        texto:
          'Consulta muito clara e sem terrorismo alimentar. O plano foi montado com coisas que eu realmente gosto de comer.',
        nome: 'Rafael Mendonça',
        cidade: 'Ananindeua – PA',
      },
      {
        texto:
          'Fiz o acompanhamento online e toda a comunicação pelo WhatsApp para agendar e tirar dúvidas foi super tranquila.',
        nome: 'Juliana Ribeiro',
        cidade: 'Belém – PA',
      },
    ],
    perguntasFrequentes: [
      {
        pergunta: 'Qual é o valor da consulta?',
        resposta:
          'Os valores e modalidades de acompanhamento são informados diretamente pelo WhatsApp antes do agendamento.',
      },
      {
        pergunta: 'Quanto tempo dura a consulta?',
        resposta:
          'A primeira consulta dura cerca de 60 minutos para conhecermos sua rotina com calma.',
      },
      {
        pergunta: 'A consulta online funciona da mesma forma?',
        resposta:
          'Sim. Fazemos a conversa por videochamada e você recebe todo o material e plano alimentar em formato digital.',
      },
      {
        pergunta: 'Como faço para agendar?',
        resposta:
          'Clique no botão de WhatsApp ou envie uma mensagem pelo formulário abaixo para verificar os horários da semana.',
      },
      {
        pergunta: 'Como funciona a remarcação ou cancelamento?',
        resposta:
          'Pedimos apenas que avise pelo WhatsApp com pelo menos 24 horas de antecedência para ajustarmos a agenda.',
      },
    ],
    contatoTitulo: 'Vamos conversar?',
    contatoSubtitulo:
      'Me conte rapidamente o que você procura e eu respondo para combinarmos o melhor horário.',
  },

  fisioterapeuta: {
    profissaoLabel: 'Fisioterapeuta',
    tituloHeroPrefixo: 'Mais conforto e segurança para o ',
    tituloHeroDestaque: 'seu movimento',
    subtituloHero:
      'Avaliação e sessões de fisioterapia individualizadas em Belém, com foco em cuidado atento e respeito aos seus limites.',
    botaoPrincipal: 'Agendar minha avaliação',
    botaoSecundario: 'Conhecer o atendimento',
    linhaDiscretaHero:
      'Resposta em até 24h • Atendimento individual • Avaliação criteriosa',
    sobre:
      'Atuo com fisioterapia individualizada, dedicando atenção integral a cada pessoa durante toda a sessão. No consultório, você encontra uma avaliação cuidadosa para entender o que limita sua rotina e construir um plano de cuidado seguro. Meu foco é trabalhar com transparência, respeito ao seu ritmo e clareza em cada passo.',
    servicos: [
      {
        icon: 'activity',
        titulo: 'Avaliação funcional inicial',
        descricao:
          'Exame detalhado da sua queixa e rotina para planejar as sessões com segurança.',
      },
      {
        icon: 'heart',
        titulo: 'Atendimento individualizado',
        descricao:
          'Sessões acompanhadas do início ao fim, adaptadas ao seu momento e conforto.',
      },
      {
        icon: 'calendar',
        titulo: 'Reabilitação e acompanhamento',
        descricao:
          'Condutas progressivas para recuperar mobilidade e segurança nas atividades diárias.',
      },
      {
        icon: 'compass',
        titulo: 'Prevenção e orientações',
        descricao:
          'Ajustes simples de postura, carga e movimento para cuidar do corpo no dia a dia.',
      },
    ],
    passosAtendimento: [
      {
        titulo: 'Você me chama no WhatsApp',
        descricao:
          'Conte brevemente o que está sentindo ou se já possui encaminhamento médico.',
      },
      {
        titulo: 'Combinamos o melhor horário',
        descricao:
          'Definimos o horário da avaliação no consultório e envio as orientações para o dia.',
      },
      {
        titulo: 'Começamos o cuidado',
        descricao:
          'Realizamos a avaliação e iniciamos as sessões respeitando sempre o seu ritmo.',
      },
    ],
    modalidadeAtendimento:
      'Atendimento presencial no bairro de Nazaré, em Belém – PA, com horário exclusivo por paciente.',
    mostrarDepoimentos: true,
    // EXEMPLOS ILUSTRATIVOS — substitua por depoimentos reais autorizados pelo paciente.
    depoimentos: [
      {
        texto:
          'Atendimento muito atencioso e sem pressa. Cada exercício foi explicado com calma e respeito ao meu limite.',
        nome: 'Marcos Oliveira',
        cidade: 'Belém – PA',
      },
      {
        texto:
          'Gostei muito de ter acompanhamento individual durante toda a sessão. O espaço é limpo, organizado e acolhedor.',
        nome: 'Patrícia Lima',
        cidade: 'Belém – PA',
      },
      {
        texto:
          'Desde a marcação pelo WhatsApp até a primeira avaliação fui muito bem atendido, com total pontualidade.',
        nome: 'Eduardo Santos',
        cidade: 'Ananindeua – PA',
      },
    ],
    perguntasFrequentes: [
      {
        pergunta: 'Qual é o valor da avaliação e das sessões?',
        resposta:
          'Os valores da avaliação inicial e dos planos de atendimento são informados diretamente pelo WhatsApp.',
      },
      {
        pergunta: 'Quanto tempo dura cada sessão?',
        resposta:
          'Cada atendimento tem duração média de 50 minutos, de forma individualizada.',
      },
      {
        pergunta: 'Preciso de encaminhamento médico para agendar?',
        resposta:
          'Não é obrigatório para a avaliação inicial. Se você já tiver exames ou encaminhamento, pode trazê-los no dia.',
      },
      {
        pergunta: 'Como faço para agendar um horário?',
        resposta:
          'Clique no botão de WhatsApp ou preencha o formulário de contato para combinarmos o melhor dia.',
      },
      {
        pergunta: 'Como funciona o cancelamento ou remarcação?',
        resposta:
          'Caso precise mudar seu horário, avise pelo WhatsApp com pelo menos 24 horas de antecedência.',
      },
    ],
    contatoTitulo: 'Vamos conversar?',
    contatoSubtitulo:
      'Me conte rapidamente o que você procura e eu respondo para combinarmos o melhor horário.',
  },

  advogado: {
    profissaoLabel: 'Advogado',
    tituloHeroPrefixo: 'Orientação jurídica clara para ',
    tituloHeroDestaque: 'suas decisões',
    subtituloHero:
      'Atendimento jurídico direto e transparente em Belém ou online. Envie sua dúvida pelo WhatsApp para agendar uma conversa inicial.',
    botaoPrincipal: 'Agendar consulta inicial',
    botaoSecundario: 'Conhecer o atendimento',
    linhaDiscretaHero:
      'Resposta em até 24h • Presencial e online • Sigilo profissional',
    sobre:
      'Atuo oferecendo atendimento jurídico próximo, direto e sem linguagem complicada, para que você entenda cada cenário com segurança. Nas consultas, ouço sua demanda com atenção para apresentar os caminhos possíveis de forma transparente. Meu trabalho é pautado pela ética profissional, clareza na comunicação e cuidado com cada detalhe.',
    servicos: [
      {
        icon: 'scale',
        titulo: 'Consulta jurídica inicial',
        descricao:
          'Análise clara do seu caso para explicar direitos, riscos e próximos passos possíveis.',
      },
      {
        icon: 'shield',
        titulo: 'Análise e revisão de contratos',
        descricao:
          'Leitura cuidadosa de cláusulas e acordos para trazer mais segurança antes de assinar.',
      },
      {
        icon: 'compass',
        titulo: 'Atuação preventiva e consultiva',
        descricao:
          'Orientação contínua para evitar conflitos e tomar decisões bem fundamentadas.',
      },
      {
        icon: 'video',
        titulo: 'Atendimento presencial e online',
        descricao:
          'Reuniões no escritório em Belém ou por videochamada com total sigilo profissional.',
      },
    ],
    passosAtendimento: [
      {
        titulo: 'Você me chama no WhatsApp',
        descricao:
          'Relate brevemente o tema da sua dúvida e informe se prefere reunião presencial ou online.',
      },
      {
        titulo: 'Combinamos o melhor horário',
        descricao:
          'Agendamos a consulta inicial e informo previamente quais documentos vale separar.',
      },
      {
        titulo: 'Realizamos o atendimento',
        descricao:
          'Conversamos sobre sua situação de forma objetiva para definir os próximos encaminhamentos.',
      },
    ],
    modalidadeAtendimento:
      'Atendimento presencial em Belém – PA e por videochamada para todo o Brasil.',
    mostrarDepoimentos: false,
    depoimentos: [],
    perguntasFrequentes: [
      {
        pergunta: 'A consulta inicial tem custo?',
        resposta:
          'Os honorários da consulta inicial são informados de forma transparente pelo WhatsApp antes da confirmação do horário.',
      },
      {
        pergunta: 'Quanto tempo dura a reunião de atendimento?',
        resposta:
          'A consulta dura em média 50 minutos, tempo dedicado para ouvir seu relato e analisar os documentos iniciais.',
      },
      {
        pergunta: 'O atendimento pode ser totalmente online?',
        resposta:
          'Sim. Realizamos reuniões por videochamada com a mesma confidencialidade do encontro presencial no escritório.',
      },
      {
        pergunta: 'Como faço para agendar um horário?',
        resposta:
          'Basta clicar no botão de WhatsApp ou enviar seus dados pelo formulário abaixo para alinharmos a agenda.',
      },
      {
        pergunta: 'Como funciona o reagendamento?',
        resposta:
          'Se surgir algum imprevisto, avise pelo WhatsApp com antecedência mínima de 24 horas para escolhermos outra data.',
      },
    ],
    contatoTitulo: 'Vamos conversar?',
    contatoSubtitulo:
      'Me conte rapidamente o que você procura e eu respondo para combinarmos o melhor horário.',
  },
};

export const activePreset: ProfessionPreset = presets[siteConfig.profissaoAtiva];

export function buildWhatsappUrl(customMessage?: string): string {
  const cleanPhone = siteConfig.whatsapp.replace(/\D/g, '');
  const text = encodeURIComponent(customMessage ?? siteConfig.mensagemPadraoWhatsapp);
  return `https://wa.me/${cleanPhone}?text=${text}`;
}

export function getInitials(fullName: string): string {
  const ignoredPrefixes = new Set(['dr.', 'dra.', 'dr', 'dra', 'prof.', 'prof', 'de', 'da', 'do']);
  const parts = fullName
    .trim()
    .split(/\s+/)
    .filter((word) => !ignoredPrefixes.has(word.toLowerCase()));

  if (parts.length === 0) return 'PA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export function getVisibleNavLinks(): NavLinkItem[] {
  const links: NavLinkItem[] = [
    { id: 'inicio', label: 'Início', href: '#inicio' },
    { id: 'sobre', label: 'Sobre', href: '#sobre' },
    { id: 'servicos', label: 'Serviços', href: '#servicos' },
    { id: 'como-funciona', label: 'Como funciona', href: '#como-funciona' },
  ];

  if (activePreset.mostrarDepoimentos) {
    links.push({ id: 'depoimentos', label: 'Depoimentos', href: '#depoimentos' });
  }

  links.push(
    { id: 'duvidas', label: 'Dúvidas', href: '#duvidas' },
    { id: 'contato', label: 'Contato', href: '#contato' }
  );

  return links;
}
