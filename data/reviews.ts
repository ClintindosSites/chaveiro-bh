export type Review = {
  id: number;
  name: string;
  rating: number;
  description: string;
  date?: string;
};

export const reviews: Review[] = [
  {
    id: 1,
    name: "Guilherme Brito",
    rating: 5,
    description:
      "Precisei fazer algumas cópias de chaves e fui muito bem atendido. Serviço rápido, preço justo e todas as chaves funcionaram perfeitamente.",
    date: "09/12/2026",
  },
  {
    id: 2,
    name: "Marcos Rafael",
    rating: 5,
    description:
      "Estava precisando de uma chave reserva para meu carro. Recebi um ótimo atendimento e todas as minhas dúvidas foram esclarecidas.",
    date: "02/12/2026",
  },
  {
    id: 3,
    name: "Maria do Carmo",
    rating: 5,
    description:
      "Solicitei atendimento a domicílio no bairro Serra e gostei muito do profissionalismo e da atenção durante o serviço.",
    date: "05/11/2026",
  },
  {
    id: 4,
    name: "Caroline Monteiro",
    rating: 5,
    description:
      "Levei meus alicates para amolar e ficaram excelentes. Trabalho com manicure e valorizo muito a qualidade da afiação.",
    date: "21/10/2026",
  },
  {
    id: 5,
    name: "Igor Bittencourt",
    rating: 5,
    description:
      "Estava procurando um chaveiro próximo à Savassi e encontrei a loja no bairro Serra. Fui muito bem atendido e consegui fazer minhas cópias de chaves rapidamente.",
    date: "14/10/2026",
  },
  {
    id: 6,
    name: "Isabela Santos",
    rating: 5,
    description:
      "Excelente atendimento! Levei meus alicates e aproveitei para fazer uma chave reserva de casa. Gostei muito do cuidado e da qualidade dos serviços.",
    date: "03/09/2026",
  },
];

export const googleReviews = {
  rating: null as number | null,
  total: null as number | null,
  url: "",
};
