import { weekDays, type WeeklySchedule } from "@/lib/businessHours";

/**
 * Tudo que muda no site fica aqui.
 * Quando o Cláudio mandar dados reais, atualize só este arquivo.
 */
export const site = {
  /** true = faixa de prévia + noindex. Mude para false quando o site for oficial. */
  preview: true,

  /**
   * true = esconde preços, horários e o selo "Aberto agora"
   * (enquanto os valores reais não forem confirmados).
   * Mude para false quando tiver a tabela e o horário oficiais.
   */
  hideIllustrative: true,

  /**
   * URL pública do site. Usada em metadataBase, Open Graph, Twitter e JSON-LD.
   * Ao migrar para o Cloudflare Pages, troque só esta linha.
   */
  siteUrl: "https://claudio-design-black.vercel.app",

  name: "Claudio Design Black",
  fullName: "Claudio Design Black Barber Shop",
  ownerName: "Cláudio",
  city: "Santos, SP",
  motto: "Respeito, estilo e confiança",

  /**
   * WhatsApp com DDI+DDD+número, só dígitos (ex: "5513999999999").
   * Deixe vazio para esconder todos os botões de WhatsApp.
   */
  whatsapp: "",
  whatsappMessage: "Olá! Vim pelo site e gostaria de mais informações.",

  instagram: {
    handle: "@claudiodesignblack",
    url: "https://www.instagram.com/claudiodesignblack/",
  },

  colors: {
    /** Laranja da marca (parede / anel da logo). */
    accent: "#F26B1D",
    accentSoft: "rgba(242, 107, 29, 0.16)",
    /** Texto sobre laranja — preto para melhor contraste. */
    accentFg: "#0b0b0b",
    glow: "rgba(242, 107, 29, 0.42)",
    /** Detalhe sutil do jardim vertical (usar com moderação). */
    garden: "#1F3D2E",
  },

  booking: {
    platformName: "CashBarber",
    url: "https://cashbarber.com.br/claudiodesignblack",
    title: "Agende seu horário",
    subtitle:
      "Agenda da Claudio Design Black no CashBarber. Escolhe o horário e confirma por lá.",
    buttonLabel: "Agendar horário",
  },

  socialProof: {
    googleReviewsLabel: "Mais de 300 avaliações no Google",
    /** Nota do Google (ex: 4.9). null = não exibir nota. */
    googleRating: null as number | null,
    yearsLabel: "6 anos de história em Santos",
    googleReviewsUrl:
      "https://www.google.com/search?q=Claudio+Design+Black+Barber+Shop+Santos",
  },

  hero: {
    title: "Corte limpo. Confiança de verdade.",
    subtitle:
      "Há 6 anos em Santos, a Claudio Design Black cuida do seu visual com respeito, estilo e confiança. Escolhe o horário na agenda e chega — a cadeira já fica com o seu nome.",
    image: "/images/interior.webp",
    imageAlt: "Interior de barbearia com cadeira e bancada — foto ilustrativa",
  },

  about: {
    title: "Uma casa de confiança em Santos",
    text: "A Claudio Design Black é o tipo de barbearia em que você volta porque o atendimento é claro, o corte fica no ponto e o clima é acolhedor. Sem pressa, sem frescura — respeito, estilo e confiança em cada detalhe. O agendamento é direto pela agenda da casa.",
  },

  club: {
    title: "Clube Claudio Design Black",
    subtitle: "Assine e tenha seus cortes garantidos o mês todo",
    ctaLabel: "Quero fazer parte do Clube",
    highlights: [
      "Cortes garantidos ao longo do mês",
      "Prioridade na agenda da casa",
      "Mais economia do que ir no avulso",
      "Visual em dia sem precisar lembrar de remarcar",
    ],
  },

  bookingSteps: [
    {
      title: "Escolha o serviço",
      text: "Abra a agenda e escolha o que você precisa.",
    },
    {
      title: "Escolha o horário",
      text: "Veja os horários disponíveis e confirme no CashBarber.",
    },
    {
      title: "Pronto, é só vir",
      text: "Com o horário marcado, é só aparecer na casa.",
    },
  ],

  products: [
    {
      title: "Pomadas e ceras",
      description: "Para modelar e segurar o corte do jeito que você gosta.",
      icon: "Sparkles" as const,
    },
    {
      title: "Óleos e balms para barba",
      description: "Hidratação e acabamento pra barba ficar no ponto.",
      icon: "Droplets" as const,
    },
    {
      title: "Shampoos e cuidados",
      description: "Produtos pra manter o cabelo saudável entre as visitas.",
      icon: "Leaf" as const,
    },
    {
      title: "Finalizadores",
      description: "Toque final pra sair da cadeira e manter o visual na rua.",
      icon: "Wand2" as const,
    },
  ],

  faq: [
    {
      question: "Como agendar um horário?",
      answer:
        "Pela agenda da casa no CashBarber. Escolha o serviço e o horário disponíveis e confirme por lá.",
    },
    {
      question: "Como funciona o Clube Claudio Design Black?",
      answer:
        "É a assinatura da casa para manter o visual em dia. Consulte os detalhes na agenda ou na barbearia.",
    },
    {
      question: "Quais formas de pagamento são aceitas?",
      answer: "Consulte na barbearia no dia do atendimento.",
    },
    {
      question: "Vocês atendem aos domingos?",
      answer: "Consulte os horários disponíveis na agenda.",
    },
    {
      question: "Preciso me cadastrar no app?",
      answer:
        "O agendamento é pela agenda da casa no CashBarber. Se for preciso criar um cadastro, o próprio sistema orienta na hora.",
    },
    {
      question: "Posso ir sem horário marcado?",
      answer:
        "Recomendamos agendar pela agenda. Assim você garante o horário e evita espera.",
    },
  ],

  /** Marcadores do que ainda é ilustrativo (confirmar com o Cláudio). */
  illustrative: {
    services: true,
    plans: true,
    schedule: true,
    photos: true,
    testimonials: true,
    address: true,
  },

  services: [
    {
      title: "Corte masculino",
      description:
        "Clássico, fade ou degradê — do jeito que combina com você, com acabamento caprichado.",
      priceLabel: "R$ 45",
      icon: "Scissors" as const,
      illustrative: false,
    },
    {
      title: "Barba",
      description: "Aparar, desenhar e hidratar. Contorno limpo e visual bem cuidado.",
      priceLabel: "R$ 35",
      icon: "Paintbrush" as const,
      illustrative: false,
    },
    {
      title: "Combo corte + barba",
      description: "O pacote completo pra sair renovado de uma vez só.",
      priceLabel: "R$ 70",
      icon: "Sparkles" as const,
      illustrative: false,
    },
    {
      title: "Platinado",
      description: "Descoloração e platinado com cuidado no tom — visual marcado e limpo.",
      priceLabel: "",
      icon: "Palette" as const,
      illustrative: false,
    },
    {
      title: "Sobrancelha",
      description: "Acabamento discreto no olhar — limpo, sem exagero.",
      priceLabel: "R$ 20",
      icon: "Eye" as const,
      illustrative: true,
    },
    {
      title: "Pezinho / Acabamento",
      description: "Manutenção rápida pra manter o corte no ponto entre as visitas.",
      priceLabel: "R$ 25",
      icon: "CircleDot" as const,
      illustrative: true,
    },
    {
      title: "Hidratação capilar",
      description: "Tratamento pra dar vida ao cabelo e deixar o visual com mais brilho.",
      priceLabel: "R$ 40",
      icon: "Droplets" as const,
      illustrative: true,
    },
  ],

  plans: [
    {
      title: "Corte ilimitado",
      icon: "Zap" as const,
      monthlyPrice: 99,
      featured: false,
      illustrative: true,
      benefits: [
        "Cortes ilimitados no mês",
        "Agendamento pela agenda da casa",
        "Acabamento incluso",
        "Prioridade em horários sob consulta",
      ],
    },
    {
      title: "Corte + Barba ilimitados",
      icon: "Flame" as const,
      monthlyPrice: 149,
      featured: true,
      illustrative: true,
      benefits: [
        "Cortes ilimitados",
        "Barbas ilimitadas",
        "Acabamento incluso",
        "Ideal pra quem mantém o visual em dia",
        "Agendamento pela agenda da casa",
      ],
    },
    {
      title: "Black Premium",
      icon: "Trophy" as const,
      monthlyPrice: 189,
      featured: false,
      illustrative: true,
      benefits: [
        "Tudo do Corte + Barba",
        "Sobrancelha inclusa",
        "Hidratação 1x no mês",
        "Experiência completa Claudio Design Black",
      ],
    },
  ],

  schedule: weekDays(
    ["tue", "wed", "thu", "fri", "sat"],
    [{ open: "09:00", close: "20:00" }],
  ) as WeeklySchedule,

  location: {
    address: "Santos, SP",
    /** false quando houver endereço completo — libera o botão "Como chegar". */
    cityOnly: true,
    mapsQuery: "Santos, SP",
    note: "",
  },

  gallery: [
    {
      label: "Ferramentas",
      image: "/images/ferramentas.webp",
      imageAlt: "Ferramentas de barbearia na bancada — foto ilustrativa",
      bg: "#1c1917",
    },
    {
      label: "Barba",
      image: "/images/barba.webp",
      imageAlt: "Barba sendo feita com navalha — foto ilustrativa",
      bg: "#292524",
    },
    {
      label: "Produtos",
      image: "/images/produtos.webp",
      imageAlt: "Produtos de barbearia na prateleira — foto ilustrativa",
      bg: "#44403c",
    },
  ],

  amenities: [
    { label: "Wi-Fi", icon: "Wifi" as const },
    { label: "Cartão e Pix", icon: "CreditCard" as const },
    { label: "Ar-condicionado", icon: "AirVent" as const },
    { label: "Estacionamento próximo", icon: "ParkingCircle" as const },
    { label: "Ambiente acolhedor", icon: "Sparkles" as const },
  ],

  testimonials: [
    {
      nome: "Rafael Souza",
      comentario:
        "Atendimento sem enrolação e corte do jeito que pedi. Já voltei mais de uma vez.",
      illustrative: true,
    },
    {
      nome: "Lucas Ferreira",
      comentario:
        "Ambiente bom, horário certo e barba bem feita. Em Santos, virou minha casa.",
      illustrative: true,
    },
    {
      nome: "Thiago Mendes",
      comentario:
        "Assinei o clube e ficou mais fácil manter o visual. Recomendo demais.",
      illustrative: true,
    },
  ],

  contact: {
    title: "Quer garantir seu horário?",
    text: "Abre a agenda da Claudio Design Black, escolhe o melhor horário e aparece. Simples assim.",
  },
} as const;

export type SiteConfig = typeof site;

export function hasWhatsApp(): boolean {
  return site.whatsapp.replace(/\D/g, "").length >= 10;
}

export function hasInstagram(): boolean {
  return Boolean(site.instagram.handle && site.instagram.url);
}

export function getPreviewBannerText(): string {
  if (site.illustrative.photos) {
    return "Prévia do site da Claudio Design Black · fotos ilustrativas, serão trocadas pelas da barbearia";
  }
  return "Prévia do site da Claudio Design Black";
}

export function absoluteUrl(path = "/"): string {
  const base = site.siteUrl.replace(/\/$/, "");
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function googleMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
