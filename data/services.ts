export const services = [
  {
    slug: "copia-de-chaves",

    title: "Confecção e cópia de chaves",

    seoTitle: "Cópia de Chaves em Belo Horizonte",

    description:
      "Precisa de uma chave nova ou de uma cópia reserva? Realizamos serviços de confecção e duplicação de chaves em nossa loja no bairro Serra.",

    image: "/images/services/copia-de-chaves.webp",

    alt: "Máquina profissional realizando cópia de chaves",

    whatsappMessage:
      "Olá! Gostaria de informações sobre confecção e cópia de chaves.",
  },

  {
    slug: "chaveiro-automotivo",

    title: "Chaves automotivas",

    seoTitle: "Chaveiro Automotivo em Belo Horizonte",

    description:
      "Serviços para chaves de carro. Entre em contato e consulte as soluções disponíveis para a marca e o modelo do seu veículo.",

    image: "/images/services/chaveiro-automotivo.webp",

    alt: "Chaves automotivas em bancada de chaveiro",

    whatsappMessage: "Olá! Gostaria de informações sobre chaves automotivas.",
  },

  {
    slug: "chaveiro-a-domicilio",

    title: "Chaveiro a domicílio",

    seoTitle: "Chaveiro a Domicílio em Belo Horizonte",

    description:
      "Precisa de atendimento no seu endereço? Entre em contato com nossa equipe e consulte a disponibilidade para sua região.",

    image: "/images/services/chaveiro-a-domicilio.webp",

    alt: "Chaveiro profissional realizando atendimento residencial",

    whatsappMessage: "Olá! Preciso de um atendimento de chaveiro a domicílio.",
  },

  {
    slug: "amolacao-de-alicates",

    title: "Amolação de alicates",

    seoTitle: "Amolação de Alicates em Belo Horizonte",

    description:
      "Serviço de afiação de alicates para manicures, profissionais da beleza e clientes que desejam recuperar o corte de seus instrumentos.",

    image: "/images/services/amolacao-de-alicates.webp",

    alt: "Alicates de cutícula para serviço de amolação profissional",

    whatsappMessage: "Olá! Gostaria de informações sobre amolação de alicates.",
  },
];

export type Service = (typeof services)[number];

export function getServiceBySlug(slug: string) {
  return services.find(service => service.slug === slug);
}
