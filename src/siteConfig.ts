// ============================================================================
// CONFIGURAÇÃO ÚNICA DO SITE (EDITE APENAS ESTE ARQUIVO PARA PERSONALIZAR)
// ============================================================================
// Todos os textos, contatos, serviços, depoimentos, FAQ e endereço exibidos no
// site são carregados exclusivamente a partir do objeto `siteConfig` abaixo.

export interface ServicoConfig {
  id: 'escuta' | 'acolhimento' | 'orientacao' | 'acompanhamento';
  titulo: string;
  descricao: string;
}

export interface PassoConfig {
  numero: string;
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
  registro: string;
  fraseDestaque: string;
  subtituloHero: string;
  whatsapp: string;
  mensagemPadraoWhatsapp: string;
  instagram: string;
  instagramUrl: string;
  email: string;
  fotoUrl: string;
  sobre: string;
  anosExperiencia: string;
  localizacaoResumo: string;
  servicos: ServicoConfig[];
  passosAtendimento: PassoConfig[];
  modalidadeAtendimento: string;
  depoimentos: DepoimentoConfig[];
  perguntasFrequentes: FaqConfig[];
  endereco: string;
  horario: string;
  mapaEmbedUrl: string;
}

export const siteConfig: SiteConfig = {
  // 1. Identificação do profissional
  nome: 'Dra. Marina Vasconcelos',
  profissao: 'Psicóloga Clínica', // Ex.: Psicólogo Clínico, Nutricionista, Fisioterapeuta, Advogado
  registro: 'CRP 10/00000', // Ex.: CRP, CRN, OAB ou CREFITO

  // 2. Hero (a última palavra da frase de destaque é destacada automaticamente em dourado)
  fraseDestaque: 'Um espaço seguro de escuta, acolhimento e cuidado contínuo.',
  subtituloHero:
    'Atendimento individualizado para jovens e adultos, com foco em escuta ética, clareza e bem-estar no dia a dia.',

  // 3. Canais de contato (WhatsApp apenas números no formato internacional: 55 + DDD + número)
  whatsapp: '5591900000000',
  mensagemPadraoWhatsapp:
    'Olá! Vi seu site e gostaria de saber mais sobre o atendimento.',
  instagram: '@marinavasconcelos.psi',
  instagramUrl: 'https://instagram.com',
  email: 'contato@marinavasconcelos.com.br',

  // 4. Foto do profissional (deixe "" para usar a moldura elegante com iniciais ou informe "/foto.jpg")
  fotoUrl: '',

  // 5. Seção Sobre
  sobre:
    'Sou profissional autônoma dedicada a oferecer um atendimento humano, ético e estruturado às necessidades individuais de cada pessoa. Ao longo da minha trajetória clínica, busco construir um ambiente de confiança e respeito, respeitando o ritmo e a história de quem me procura.',
  anosExperiencia: '8+',
  localizacaoResumo: 'Belém – PA',

  // 6. Lista de 4 serviços (placeholders fáceis de adaptar para qualquer área)
  servicos: [
    {
      id: 'escuta',
      titulo: 'Atendimento Individual',
      descricao:
        'Sessões personalizadas com foco nas suas demandas atuais, conduzidas em ambiente sigiloso e acolhedor.',
    },
    {
      id: 'acolhimento',
      titulo: 'Avaliação e Escuta Inicial',
      descricao:
        'Primeiro encontro voltado para compreender sua história, alinhar expectativas e definir os próximos passos.',
    },
    {
      id: 'orientacao',
      titulo: 'Acompanhamento Contínuo',
      descricao:
        'Encontros periódicos estruturados para oferecer suporte consistente nas diferentes fases da sua rotina.',
    },
    {
      id: 'acompanhamento',
      titulo: 'Atendimento Presencial e Online',
      descricao:
        'Flexibilidade para realizar suas sessões no consultório em Belém ou por videochamada segura.',
    },
  ],

  // 7. Como funciona o atendimento (3 passos)
  passosAtendimento: [
    {
      numero: '01',
      titulo: 'Você chama no WhatsApp',
      descricao:
        'Envie uma mensagem rápida pelo botão do site informando seu nome e se prefere atendimento presencial ou online.',
    },
    {
      numero: '02',
      titulo: 'Agendamos o melhor horário',
      descricao:
        'Alinhamos os dias e horários disponíveis na agenda e compartilhamos todas as orientações para a sessão.',
    },
    {
      numero: '03',
      titulo: 'Realizamos o atendimento',
      descricao:
        'Nos encontramos no consultório ou pela sala de vídeo no horário combinado, com total pontualidade e privacidade.',
    },
  ],
  modalidadeAtendimento:
    'Atendimento presencial em Belém – PA e online por videochamada para todo o Brasil.',

  // 8. Depoimentos
  // EXEMPLOS ILUSTRATIVOS — substitua por relatos reais autorizados ou ajuste conforme as normas do seu conselho profissional.
  depoimentos: [
    {
      texto:
        'Desde o primeiro contato pelo WhatsApp me senti muito bem acolhida. As orientações foram claras e o ambiente transmite muita tranquilidade.',
      nome: 'Camila Ferreira',
      cidade: 'Belém – PA',
    },
    {
      texto:
        'Profissional atenciosa, pontual e muito cuidadosa na escuta. A opção de atendimento online facilitou bastante para manter minha rotina.',
      nome: 'Rafael Mendonça',
      cidade: 'Ananindeua – PA',
    },
    {
      texto:
        'O consultório é muito bem localizado e confortável. Todo o processo de agendamento foi simples e transparente desde o início.',
      nome: 'Juliana Ribeiro',
      cidade: 'Belém – PA',
    },
  ],

  // 9. Perguntas frequentes (5 itens: valor, duração, formato, agendamento, cancelamento)
  perguntasFrequentes: [
    {
      pergunta: 'Qual é o valor do atendimento?',
      resposta:
        'Os valores são informados diretamente pelo WhatsApp antes da confirmação do horário, de forma transparente e de acordo com a modalidade escolhida.',
    },
    {
      pergunta: 'Qual é a duração de cada sessão?',
      resposta:
        'Cada atendimento tem duração média de 50 minutos, com horário reservado exclusivamente para você.',
    },
    {
      pergunta: 'O atendimento é presencial ou online?',
      resposta:
        'Realizo atendimentos tanto presenciais, no consultório no bairro de Nazaré em Belém, quanto online por plataforma de vídeo segura e sigilosa.',
    },
    {
      pergunta: 'Como faço para agendar um horário?',
      resposta:
        'Basta clicar em qualquer botão "Agendar pelo WhatsApp" nesta página ou preencher o formulário de contato ao final para iniciar a conversa e verificar os horários disponíveis.',
    },
    {
      pergunta: 'Como funciona o cancelamento ou remarcação?',
      resposta:
        'Caso precise alterar ou cancelar seu horário, pedimos que avise pelo WhatsApp com pelo menos 24 horas de antecedência para podermos reagendar sem custo.',
    },
  ],

  // 10. Endereço, horário e mapa
  endereco: 'Av. Nazaré, 1000, sala 502 – Nazaré, Belém – PA, 66035-170',
  horario: 'Segunda a sexta, 8h às 18h',
  mapaEmbedUrl:
    'https://www.google.com/maps?q=Av.+Nazar%C3%A9,+1000,+Nazar%C3%A9,+Bel%C3%A9m+-+PA,+66035-170&output=embed',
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

  if (parts.length === 0) return 'PA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const NAV_LINKS = [
  { id: 'inicio', label: 'Início', href: '#inicio' },
  { id: 'sobre', label: 'Sobre', href: '#sobre' },
  { id: 'servicos', label: 'Serviços', href: '#servicos' },
  { id: 'como-funciona', label: 'Como funciona', href: '#como-funciona' },
  { id: 'depoimentos', label: 'Depoimentos', href: '#depoimentos' },
  { id: 'duvidas', label: 'Dúvidas', href: '#duvidas' },
  { id: 'contato', label: 'Contato', href: '#contato' },
] as const;
