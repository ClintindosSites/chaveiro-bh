import type { FAQItem } from "@/data/faq";

export type ServiceDetail = {
  slug: string;
  seoTitle: string;
  seoDescription: string;

  hero: {
    badge: string;
    title: string;
    highlight: string;
    description: string;
    image: string;
  };

  benefits: string[];

  solution: {
    title: string;
    problem: string;
    description: string;
    image: string;
    items: string[];
  };

  faqs: FAQItem[];

  cta: {
    title: string;
    description: string;
    whatsappMessage: string;
  };
};

export const serviceDetails: ServiceDetail[] = [
  // ==========================================
  // CÓPIA DE CHAVES
  // ==========================================

  {
    slug: "copia-de-chaves",

    seoTitle: "Cópia de Chaves em Belo Horizonte - MG",

    seoDescription:
      "Precisa fazer uma cópia de chave em Belo Horizonte? Conheça nosso serviço de duplicação de chaves no bairro Serra e solicite seu orçamento.",

    hero: {
      badge: "Cópias de chaves em BH",

      title: "Precisa fazer uma",

      highlight: "cópia de chave?",

      description:
        "Tenha uma chave reserva e evite transtornos no seu dia a dia. Realizamos cópias de chaves residenciais e comerciais em Belo Horizonte.",

      image: "/images/services/copia-de-chaves/hero.webp",
    },

    benefits: [
      "Praticidade no atendimento",
      "Precisão na duplicação",
      "Loja física em Belo Horizonte",
    ],

    solution: {
      title: "Não espere perder sua única chave para fazer uma cópia",

      problem:
        "Ter apenas uma chave pode causar grandes transtornos. Perdas, danos ou a necessidade de compartilhar o acesso ao imóvel podem comprometer sua rotina.",

      description:
        "Nosso serviço de duplicação de chaves ajuda você a ter uma alternativa de acesso sempre disponível, proporcionando mais tranquilidade e praticidade.",

      image: "/images/services/copia-de-chaves.webp",

      items: [
        "Cópias de chaves residenciais",
        "Cópias de chaves comerciais",
        "Confecção de chaves reservas",
        "Atendimento no bairro Serra, em BH",
      ],
    },

    faqs: [
      {
        question: "Quanto custa fazer uma cópia de chave?",
        answer:
          "O valor depende do modelo e do tipo de chave. Entre em contato para consultar o preço do serviço.",
      },
      {
        question: "Quanto tempo demora para copiar uma chave?",
        answer:
          "O prazo varia conforme o modelo da chave e a demanda de atendimento. Consulte nossa equipe.",
      },
      {
        question: "Onde fazer cópia de chave em Belo Horizonte?",
        answer:
          "Nossa loja está localizada no bairro Serra, em Belo Horizonte. Confira nosso endereço na página inicial.",
      },
    ],

    cta: {
      title: "Precisa de uma chave reserva?",

      description:
        "Evite imprevistos e tenha mais tranquilidade no dia a dia. Solicite seu orçamento.",

      whatsappMessage:
        "Olá! Encontrei o site e gostaria de um orçamento para fazer uma cópia de chave.",
    },
  },

  // ==========================================
  // CHAVEIRO AUTOMOTIVO
  // ==========================================

  {
    slug: "chaveiro-automotivo",

    seoTitle: "Chaveiro Automotivo em Belo Horizonte - MG",

    seoDescription:
      "Precisa de uma chave para seu carro? Conheça nossos serviços de chaveiro automotivo em Belo Horizonte, no bairro Serra.",

    hero: {
      badge: "Chaveiro automotivo em BH",

      title: "Precisa de uma",

      highlight: "chave para seu carro?",

      description:
        "Conte com nossos serviços de chaves automotivas e evite os transtornos de depender de uma única chave para seu veículo.",

      image: "/images/services/chaveiro-automotivo/hero.webp",
    },

    benefits: [
      "Atendimento especializado",
      "Soluções para seu veículo",
      "Orçamento personalizado",
    ],

    solution: {
      title: "Tenha uma chave reserva para seu veículo",

      problem:
        "Perder ou danificar a única chave do carro pode comprometer seus compromissos, gerar despesas inesperadas e deixar você sem acesso ao veículo.",

      description:
        "Oferecemos serviços de chaves automotivas. Informe a marca, o modelo e o ano do seu veículo para verificarmos a solução disponível para sua necessidade.",

      image: "/images/services/chaveiro-automotivo.webp",

      items: [
        "Serviços de chaves automotivas",
        "Confecção de chaves reservas",
        "Consulta de compatibilidade",
        "Orçamento conforme o modelo do veículo",
      ],
    },

    faqs: [
      {
        question: "Vocês fazem chaves reservas para carros?",
        answer:
          "Sim. Informe a marca, o modelo e o ano do veículo para verificarmos a disponibilidade.",
      },
      {
        question: "Quanto custa uma chave automotiva?",
        answer:
          "O valor depende do modelo do veículo e da tecnologia utilizada na chave.",
      },
      {
        question: "Vocês atendem todos os modelos de carros?",
        answer:
          "A disponibilidade varia conforme o modelo e o tipo de chave. Consulte nossa equipe antes do atendimento.",
      },
    ],

    cta: {
      title: "Precisa de uma chave automotiva?",

      description:
        "Informe o modelo do seu veículo e consulte a solução disponível para você.",

      whatsappMessage:
        "Olá! Gostaria de solicitar um orçamento para uma chave automotiva.",
    },
  },

  // ==========================================
  // CHAVEIRO A DOMICÍLIO
  // ==========================================

  {
    slug: "chaveiro-a-domicilio",

    seoTitle: "Chaveiro a Domicílio em Belo Horizonte - MG",

    seoDescription:
      "Precisa de um chaveiro a domicílio em Belo Horizonte? Consulte nossa disponibilidade de atendimento residencial e comercial.",

    hero: {
      badge: "Atendimento a domicílio em BH",

      title: "Precisando de um",

      highlight: "chaveiro no seu endereço?",

      description:
        "Não consegue ir até nossa loja? Consulte nosso atendimento a domicílio em Belo Horizonte e receba assistência no seu endereço.",

      image: "/images/services/chaveiro-a-domicilio/hero.webp",
    },

    benefits: [
      "Atendimento no seu endereço",
      "Praticidade e comodidade",
      "Atendimento residencial e comercial",
    ],

    solution: {
      title: "Resolva seu problema sem precisar sair de casa",

      problem:
        "Problemas com chaves e fechaduras podem surgir em momentos inesperados. Nem sempre é possível se deslocar até um estabelecimento para solicitar atendimento.",

      description:
        "Nosso atendimento a domicílio foi pensado para oferecer mais comodidade. Entre em contato, explique sua necessidade e informe seu endereço para consultarmos a disponibilidade.",

      image: "/images/services/chaveiro-a-domicilio.webp",

      items: [
        "Atendimento em residências",
        "Atendimento em apartamentos",
        "Atendimento em estabelecimentos comerciais",
        "Consulta de disponibilidade por bairro",
      ],
    },

    faqs: [
      {
        question: "Vocês atendem a domicílio em Belo Horizonte?",
        answer:
          "Sim. Consulte nossa disponibilidade informando seu endereço e o serviço necessário.",
      },
      {
        question: "Quanto custa um chaveiro a domicílio?",
        answer:
          "O orçamento depende do serviço solicitado e da localização do atendimento.",
      },
      {
        question: "Como solicitar atendimento no meu endereço?",
        answer:
          "Entre em contato pelo WhatsApp, explique sua necessidade e informe o bairro onde precisa de atendimento.",
      },
    ],

    cta: {
      title: "Precisa de um chaveiro a domicílio?",

      description:
        "Informe seu endereço e consulte nossa disponibilidade de atendimento em Belo Horizonte.",

      whatsappMessage:
        "Olá! Preciso de um chaveiro a domicílio. Gostaria de consultar a disponibilidade de atendimento.",
    },
  },

  // ==========================================
  // AMOLAÇÃO DE ALICATES
  // ==========================================

  {
    slug: "amolacao-de-alicates",

    seoTitle: "Amolação de Alicates em Belo Horizonte - MG",

    seoDescription:
      "Amolação de alicates de manicure e pedicure em Belo Horizonte. Recupere a precisão dos seus instrumentos no bairro Serra.",

    hero: {
      badge: "Amolação de alicates em BH",

      title: "Seu alicate perdeu",

      highlight: "a precisão no corte?",

      description:
        "Recupere a eficiência dos seus alicates de manicure e pedicure com nosso serviço de amolação em Belo Horizonte.",

      image: "/images/services/amolacao-de-alicates/hero.webp",
    },

    benefits: [
      "Precisão no corte",
      "Melhor aproveitamento do instrumento",
      "Atendimento para manicures",
    ],

    solution: {
      title: "Não deixe um alicate sem fio prejudicar seu trabalho",

      problem:
        "Alicates sem fio dificultam a remoção de cutículas, exigem mais esforço e podem comprometer a qualidade do atendimento de profissionais da beleza.",

      description:
        "Nosso serviço de amolação busca recuperar a capacidade de corte do instrumento, proporcionando mais precisão e praticidade durante sua utilização.",

      image: "/images/services/amolacao-de-alicates.webp",

      items: [
        "Amolação de alicates de manicure",
        "Amolação de alicates de pedicure",
        "Atendimento para profissionais da beleza",
        "Atendimento para uso doméstico",
      ],
    },

    faqs: [
      {
        question: "Quanto custa amolar um alicate de manicure?",
        answer:
          "Entre em contato para consultar o valor conforme o tipo e as condições do instrumento.",
      },
      {
        question: "Quanto tempo demora para amolar um alicate?",
        answer:
          "O prazo depende das condições do alicate e da demanda de atendimento.",
      },
      {
        question: "Onde amolar alicates em Belo Horizonte?",
        answer:
          "Oferecemos serviços de amolação de alicates em nossa loja no bairro Serra, em Belo Horizonte.",
      },
    ],

    cta: {
      title: "Seus alicates precisam de amolação?",

      description:
        "Recupere a precisão dos seus instrumentos. Entre em contato e solicite seu orçamento.",

      whatsappMessage:
        "Olá! Gostaria de saber o valor do serviço de amolação de alicates.",
    },
  },
];

// ==========================================
// BUSCAR SERVIÇO PELO SLUG
// ==========================================

export function getServiceDetail(slug: string) {
  return serviceDetails.find(service => service.slug === slug);
}
