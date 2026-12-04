// ============================================================================
// CONFIGURAÇÃO ÚNICA DO SITE (EDITE APENAS ESTE ARQUIVO PARA PERSONALIZAR)
// ============================================================================

export interface ServicoConfig {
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

export interface SiteConfig {
  nome: string;
  profissao: string;
  cidade: string;
  estado: string;
  registro: string;
  anosExperiencia: string;
  endereco: string;
  horario: string;
  mapaEmbedUrl: string;
  whatsapp: string;
  mensagemPadraoWhatsapp: string;
  instagram: string;
  instagramUrl: string;
  email: string;
  fotoUrl: string;
  tituloHero: string;
  subtituloHero: string;
  botaoPrincipal: string;
  botaoSecundario: string;
  linhaDiscretaHero: string;
  sobre: string;
  servicos: ServicoConfig[];
  passosAtendimento: PassoConfig[];
  modalidadeAtendimento: string;
  atendimentoOnlineTitulo: string;
  atendimentoOnlineDescricao: string;
  mostrarDepoimentos: boolean;
  depoimentos: DepoimentoConfig[];
  perguntasFrequentes: FaqConfig[];
  contatoTitulo: string;
  contatoSubtitulo: string;
}

// Dados base editáveis do profissional
const DADOS_BASE = {
  nome: 'Seu Nome',
  profissao: 'Sua Profissão',
  cidade: 'Sua Cidade',
  estado: 'UF',
  registro: '', // Opcional (ex.: "Registro 00000"). Se ficar vazio, não aparece no site.
  anosExperiencia: '5+', // Opcional (ex.: "5+"). Se ficar vazio, o selo é ocultado.
  endereco: 'Av. Exemplo, 1000, sala 502 – Centro, Sua Cidade – UF, 00000-000', // Deixe "" para esconder o mapa e exibir apenas atendimento online.
  horario: 'Segunda a sexta, 8h às 18h',
};

export const siteConfig: SiteConfig = {
  ...DADOS_BASE,
  mapaEmbedUrl: '', // Opcional: deixe "" para gerar automaticamente a partir de `endereco`

  // Canais de contato (WhatsApp apenas números no formato internacional: 55 + DDD + número)
  whatsapp: '5500900000000',
  mensagemPadraoWhatsapp:
    'Olá! Vi seu site e gostaria de saber mais sobre o seu atendimento.',
  instagram: '@seuusuario',
  instagramUrl: 'https://instagram.com',
  email: 'contato@seuemail.com',

  // Foto (deixe "" para mostrar o monograma com as iniciais ou informe o caminho da imagem, ex.: "/foto.jpg")
  fotoUrl: '',

  // Textos do Hero (a última palavra do título aparece automaticamente em dourado)
  tituloHero: 'Atendimento claro, dedicado e sob medida para você',
  subtituloHero: `Atuação em ${DADOS_BASE.profissao} com foco em organização, escuta atenta e orientação prática. Tire suas dúvidas e agende pelo WhatsApp.`,
  botaoPrincipal: 'Chamar no WhatsApp',
  botaoSecundario: 'Ver serviços',
  linhaDiscretaHero: 'Resposta rápida • Atendimento personalizado • Agendamento fácil',

  // Seção Sobre
  sobre: `Atuo como ${DADOS_BASE.profissao} oferecendo um atendimento próximo, estruturado e transparente do início ao fim. Meu objetivo é compreender a sua necessidade com atenção e conduzir cada etapa de forma clara, respeitando suas prioridades e o seu tempo. Você encontra pontualidade, ética profissional e comunicação direta em cada encontro.`,

  // 4 cards de Serviços (serviço principal, primeira conversa, acompanhamento, atendimento online)
  servicos: [
    {
      titulo: 'Atendimento principal',
      descricao: `Serviço completo em ${DADOS_BASE.profissao}, conduzido de forma personalizada conforme a sua demanda.`,
    },
    {
      titulo: 'Primeira conversa',
      descricao:
        'Encontro inicial para entender o que você precisa, tirar dúvidas e definir os próximos passos.',
    },
    {
      titulo: 'Acompanhamento contínuo',
      descricao:
        'Suporte periódico e organizado para acompanhar sua evolução e manter a consistência do trabalho.',
    },
    {
      titulo: 'Atendimento online',
      descricao:
        'Encontros por videochamada com a mesma atenção, qualidade e pontualidade do atendimento presencial.',
    },
  ],

  // 3 passos de Como funciona (sem numeração dentro do título)
  passosAtendimento: [
    {
      titulo: 'Você chama no WhatsApp',
      descricao:
        'Envie uma mensagem rápida contando o que você procura e sua disponibilidade de horário.',
    },
    {
      titulo: 'Alinhamos os detalhes',
      descricao:
        'Esclareço dúvidas iniciais, informo valores e combinamos o formato e o melhor dia para você.',
    },
    {
      titulo: 'Realizamos o atendimento',
      descricao:
        'No dia e horário marcados, iniciamos o atendimento de forma pontual e dedicada.',
    },
  ],
  modalidadeAtendimento: DADOS_BASE.endereco.trim()
    ? `Atendimento presencial em ${DADOS_BASE.cidade} – ${DADOS_BASE.estado} e online por videochamada.`
    : 'Atendimento 100% online por videochamada, com horário marcado.',
  atendimentoOnlineTitulo: 'Atendimento 100% online',
  atendimentoOnlineDescricao:
    'Os atendimentos são realizados por videochamada com horário previamente agendado, garantindo praticidade e atenção dedicada.',

  // Depoimentos (altere `mostrarDepoimentos` para false para ocultar seção, menu e rodapé)
  mostrarDepoimentos: true,
  // EXEMPLOS NEUTROS — substitua por relatos reais autorizados ou altere `mostrarDepoimentos` para false.
  depoimentos: [
    {
      texto:
        'Atendimento muito claro e organizado desde a primeira mensagem. Todas as dúvidas foram respondidas com atenção e pontualidade.',
      nome: 'Cliente A',
      cidade: `${DADOS_BASE.cidade} – ${DADOS_BASE.estado}`,
    },
    {
      texto:
        'Excelente comunicação e compromisso com o horário combinado. Todo o processo de agendamento foi simples e prático.',
      nome: 'Cliente B',
      cidade: `${DADOS_BASE.cidade} – ${DADOS_BASE.estado}`,
    },
    {
      texto:
        'A opção de atendimento online trouxe muita comodidade para a minha rotina, mantendo o mesmo cuidado em cada etapa.',
      nome: 'Cliente C',
      cidade: `${DADOS_BASE.cidade} – ${DADOS_BASE.estado}`,
    },
  ],

  // 5 perguntas frequentes válidas para qualquer profissional
  perguntasFrequentes: [
    {
      pergunta: 'Qual é o valor do atendimento?',
      resposta:
        'Os valores variam de acordo com o formato escolhido e são informados de forma transparente pelo WhatsApp antes da confirmação do horário.',
    },
    {
      pergunta: 'Quanto tempo dura cada atendimento?',
      resposta:
        'A duração média é informada previamente no momento do agendamento, garantindo tempo adequado para atender você sem pressa.',
    },
    {
      pergunta: 'O atendimento é presencial ou online?',
      resposta:
        'Você pode confirmar no primeiro contato a disponibilidade para atendimento online por vídeo ou presencial, conforme a modalidade ativa.',
    },
    {
      pergunta: 'Como faço para agendar um horário?',
      resposta:
        'Basta clicar em qualquer botão de WhatsApp desta página ou preencher o formulário de contato para combinarmos o melhor dia e horário.',
    },
    {
      pergunta: 'Como funciona para remarcar ou cancelar?',
      resposta:
        'Se precisar alterar ou cancelar seu horário, basta avisar pelo WhatsApp com antecedência para fazermos o reagendamento.',
    },
  ],

  // Seção de contato
  contatoTitulo: 'Vamos conversar?',
  contatoSubtitulo: 'Me conte rapidamente o que você precisa e eu respondo o quanto antes.',
};

// ============================================================================
// FUNÇÕES AUXILIARES DERIVADAS DO `siteConfig`
// ============================================================================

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

  if (parts.length === 0) return 'SN';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getLocalizacaoResumo(): string {
  return `${siteConfig.cidade} – ${siteConfig.estado}`;
}

export function getMapaEmbedUrl(): string {
  if (siteConfig.mapaEmbedUrl.trim()) {
    return siteConfig.mapaEmbedUrl.trim();
  }
  if (!siteConfig.endereco.trim()) {
    return '';
  }
  return `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.endereco)}&hl=pt-BR&output=embed`;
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

  if (siteConfig.mostrarDepoimentos) {
    links.push({ id: 'depoimentos', label: 'Depoimentos', href: '#depoimentos' });
  }

  links.push(
    { id: 'duvidas', label: 'Dúvidas', href: '#duvidas' },
    { id: 'contato', label: 'Contato', href: '#contato' }
  );

  return links;
}
