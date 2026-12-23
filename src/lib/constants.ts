export const WHATSAPP_NUMBER = '5538998951053';
export const PHONE_DISPLAY = '(38) 99895-1053';
export const LOCATION_DISPLAY = 'Arinos – Minas Gerais';
export const INSTAGRAM_URL =
  'https://www.instagram.com/imperatto_climatizacao/';
export const INSTAGRAM_HANDLE = '@imperatto_climatizacao';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    'Olá! Gostaria de solicitar um orçamento com a IMPERATTO CLIMATIZAÇÃO.',
  ac: 'Olá! Gostaria de solicitar um orçamento para higienização de ar-condicionado.',
  solar:
    'Olá! Gostaria de solicitar um orçamento para lavagem de placas solares.',
  waterTank:
    "Olá! Gostaria de solicitar um orçamento para limpeza de caixa d'água.",
} as const;

export const MEDIA_ASSETS = {
  acDirty: '/src/assets/images/ba_ac_dirty_1797992241483.jpg',
  acClean: '/src/assets/images/ba_ac_clean_1797992243004.jpg',
  solarCleaning: '/src/assets/images/service_solar_cleaning_1797992241186.jpg',
  solarPair: '/src/assets/images/ba_solar_pair_1797992243712.jpg',
  waterTank: '/src/assets/images/service_water_tank_1797992241599.jpg',
} as const;

export const NAV_LINKS = [
  {label: 'Início', href: '#inicio'},
  {label: 'Serviços', href: '#servicos'},
  {label: 'Benefícios', href: '#beneficios'},
  {label: 'Antes e depois', href: '#antes-e-depois'},
  {label: 'Sobre nós', href: '#sobre'},
  {label: 'FAQ', href: '#faq'},
  {label: 'Contato', href: '#contato'},
] as const;

export const AC_BENEFITS = [
  'Redução do acúmulo de poeira e sujeira.',
  'Remoção de resíduos acumulados nos componentes internos.',
  'Redução de odores desagradáveis.',
  'Melhor circulação de ar.',
  'Auxílio na eficiência do equipamento.',
  'Prevenção de problemas relacionados ao acúmulo de sujeira.',
  'Maior cuidado e conservação do aparelho.',
  'Mais conforto para residências e ambientes comerciais.',
] as const;

export interface ProblemItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: 'wind' | 'gauge' | 'zap' | 'shield' | 'wrench' | 'air';
}

export const AC_PROBLEMS: ProblemItem[] = [
  {
    id: 'odor',
    number: '01',
    title: 'Mau cheiro',
    description:
      'Resíduos e umidade acumulados podem provocar odores desagradáveis.',
    icon: 'wind',
  },
  {
    id: 'efficiency',
    number: '02',
    title: 'Menor eficiência',
    description:
      'Sujeira nos componentes pode dificultar a circulação do ar e prejudicar o funcionamento.',
    icon: 'gauge',
  },
  {
    id: 'energy',
    number: '03',
    title: 'Maior consumo de energia',
    description:
      'Quando o equipamento trabalha em condições inadequadas, pode consumir mais energia.',
    icon: 'zap',
  },
  {
    id: 'micro',
    number: '04',
    title: 'Acúmulo de fungos e bactérias',
    description:
      'Ambientes úmidos e sujos podem favorecer o desenvolvimento de microrganismos.',
    icon: 'shield',
  },
  {
    id: 'wear',
    number: '05',
    title: 'Desgaste do equipamento',
    description:
      'A falta de manutenção pode contribuir para problemas e reduzir a vida útil do aparelho.',
    icon: 'wrench',
  },
  {
    id: 'quality',
    number: '06',
    title: 'Qualidade do ar prejudicada',
    description:
      'Filtros sujos podem acumular partículas que voltam a circular no ambiente.',
    icon: 'air',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  ctaLabel: string;
  featured?: boolean;
  highlights: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ar-condicionado',
    number: '01',
    title: 'Higienização de ar-condicionado',
    subtitle: 'Serviço principal · Residencial e comercial',
    description:
      'Limpeza detalhada dos componentes internos do ar-condicionado, ajudando a remover sujeiras acumuladas, odores desagradáveis e resíduos que comprometem o conforto e o funcionamento do equipamento.',
    image: MEDIA_ASSETS.acClean,
    imageAlt:
      'Parte interna e filtros de um ar-condicionado split limpos e higienizados em Arinos MG',
    whatsappMessage: WHATSAPP_MESSAGES.ac,
    ctaLabel: 'Solicitar orçamento',
    featured: true,
    highlights: [
      'Filtros e painel frontal',
      'Serpentina e aletas internas',
      'Bandeja e circulação de ar',
    ],
  },
  {
    id: 'placas-solares',
    number: '02',
    title: 'Lavagem de placas solares',
    subtitle: 'Conservação fotovoltaica',
    description:
      'A limpeza periódica dos módulos solares ajuda a remover poeira, resíduos e sujeiras que podem reduzir a captação de luz solar. Mantenha seu sistema bem cuidado e preserve seu desempenho.',
    image: MEDIA_ASSETS.solarCleaning,
    imageAlt:
      'Profissional realizando lavagem de placas solares em telhado residencial com escova telescópica',
    whatsappMessage: WHATSAPP_MESSAGES.solar,
    ctaLabel: 'Solicitar orçamento',
    highlights: [
      'Remoção de poeira acumulada',
      'Cuidado com a superfície dos módulos',
      'Procedimento periódico e seguro',
    ],
  },
  {
    id: 'caixa-dagua',
    number: '03',
    title: "Limpeza de caixa d'água",
    subtitle: 'Higiene e conservação',
    description:
      "A limpeza periódica da caixa d'água é fundamental para a conservação do reservatório e para ajudar a manter a qualidade da água armazenada. Evite o acúmulo de sujeiras e cuide da água utilizada pela sua família.",
    image: MEDIA_ASSETS.waterTank,
    imageAlt:
      "Profissional realizando limpeza cuidadosa de caixa d'água residencial em ambiente organizado",
    whatsappMessage: WHATSAPP_MESSAGES.waterTank,
    ctaLabel: 'Solicitar orçamento',
    highlights: [
      'Remoção de resíduos no reservatório',
      'Conservação das paredes internas',
      'Cuidado com a água utilizada',
    ],
  },
];

export const DIFFERENTIALS = [
  'Atendimento em Arinos/MG e região.',
  'Atenção aos detalhes.',
  'Serviços realizados com cuidado.',
  'Compromisso com a qualidade.',
  'Atendimento residencial e comercial.',
  'Orçamento rápido pelo WhatsApp.',
  'Foco na satisfação do cliente.',
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Com que frequência devo higienizar meu ar-condicionado?',
    answer:
      'A frequência varia conforme o uso e o ambiente. Em residências com uso moderado, a limpeza periódica costuma ser recomendada a cada 6 meses. Já em ambientes comerciais, escritórios ou locais com maior incidência de poeira e uso contínuo, o intervalo pode ser menor.',
  },
  {
    question:
      'Quais são os sinais de que meu ar-condicionado precisa de limpeza?',
    answer:
      'Alguns sinais comuns incluem mau cheiro ao ligar o aparelho, saída de ar mais fraca, acúmulo visível de poeira nos filtros e nas aberturas, demora maior para climatizar o ambiente e possível aumento no consumo de energia.',
  },
  {
    question: 'A higienização ajuda a reduzir o mau cheiro?',
    answer:
      'Sim. Como os odores desagradáveis costumam estar ligados ao acúmulo de umidade, poeira e resíduos nas partes internas do equipamento, a higienização adequada ajuda diretamente a reduzir e eliminar esse incômodo.',
  },
  {
    question: 'A limpeza pode melhorar o desempenho do ar-condicionado?',
    answer:
      'Quando filtros, serpentina e componentes internos estão livres de sujeira acumulada, o ar circula com mais facilidade e o equipamento trabalha em melhores condições, auxiliando na eficiência e na conservação do aparelho.',
  },
  {
    question: 'Por que devo lavar minhas placas solares?',
    answer:
      'No dia a dia, poeira, folhas e outros resíduos se depositam sobre o vidro dos módulos solares e podem dificultar a captação de luz. A lavagem periódica e adequada ajuda a manter os painéis conservados e a preservar o desempenho do sistema.',
  },
  {
    question: "De quanto em quanto tempo devo limpar minha caixa d'água?",
    answer:
      "A recomendação geral de conservação é realizar a limpeza periódica do reservatório a cada 6 meses, evitando o acúmulo de resíduos e ajudando a manter a qualidade da água armazenada para o uso da residência ou empresa.",
  },
  {
    question: 'A IMPERATTO atende residências e empresas?',
    answer:
      'Sim. Atendemos tanto residências quanto estabelecimentos comerciais em Arinos/MG e regiões próximas, sempre com atenção aos detalhes e cuidado em cada atendimento.',
  },
  {
    question: 'Como solicitar um orçamento?',
    answer:
      'É simples e rápido: clique em qualquer botão de orçamento desta página para abrir uma conversa diretamente no nosso WhatsApp (38) 99895-1053. Informe o serviço desejado e combinaremos todos os detalhes com você.',
  },
];
