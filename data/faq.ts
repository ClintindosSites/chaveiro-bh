import { company } from "@/data/company";

export type FAQItem = {
  question: string;
  answer: string;
};

export const faqs: FAQItem[] = [
  {
    question: "Onde encontrar um chaveiro no bairro Serra em Belo Horizonte?",
    answer: `Nossa loja está localizada na ${company.address.street}, ${company.address.number}, no bairro Serra, em Belo Horizonte. Oferecemos serviços de cópias de chaves, chaves automotivas, amolação de alicates e atendimento a domicílio.`,
  },
  {
    question: "Quanto custa fazer uma cópia de chave em Belo Horizonte?",
    answer:
      "O valor de uma cópia de chave varia de acordo com o modelo, o material e a complexidade do serviço. Entre em contato conosco pelo WhatsApp ou visite nossa loja para solicitar um orçamento.",
  },
  {
    question: "Vocês oferecem atendimento de chaveiro a domicílio?",
    answer:
      "Sim. Oferecemos atendimento de chaveiro a domicílio em Belo Horizonte. Entre em contato, informe seu endereço e consulte a disponibilidade para atendimento residencial ou comercial.",
  },
  {
    question: "Vocês fazem chaves de carros?",
    answer:
      "Sim. Trabalhamos com serviços de chaves automotivas. Informe a marca, o modelo e o ano do seu veículo para que possamos verificar a disponibilidade do serviço e apresentar um orçamento.",
  },
  {
    question: "Vocês fazem amolação de alicates de manicure?",
    answer:
      "Sim. Oferecemos serviços de amolação de alicates de manicure e pedicure, buscando proporcionar precisão e qualidade no corte. Atendemos profissionais da beleza e clientes que utilizam alicates em casa.",
  },
  {
    question: "Quanto tempo demora para fazer uma cópia de chave?",
    answer:
      "O tempo necessário para realizar uma cópia depende do modelo da chave e da demanda de atendimento. Chaves convencionais geralmente possuem um processo de duplicação mais simples. Consulte nossa equipe para saber o prazo.",
  },
  {
    question: "Quais bairros de Belo Horizonte vocês atendem?",
    answer:
      "Nossa loja está localizada no bairro Serra. Também oferecemos atendimento a domicílio em outras regiões de Belo Horizonte, mediante consulta de disponibilidade. Entre em contato para verificar o atendimento no seu bairro.",
  },
  {
    question: "É possível fazer uma chave reserva para meu carro?",
    answer:
      "Trabalhamos com chaves automotivas e podemos verificar a possibilidade de confeccionar uma chave reserva para seu veículo. Entre em contato informando o modelo e o ano do automóvel.",
  },
  {
    question: "Preciso agendar um horário para ir até o chaveiro?",
    answer:
      "Recomendamos entrar em contato antes de visitar nossa loja para confirmar o horário de funcionamento e a disponibilidade do serviço desejado.",
  },
  {
    question: "Como solicitar um orçamento de chaveiro?",
    answer:
      "Você pode solicitar um orçamento entrando em contato pelo WhatsApp ou visitando nossa loja no bairro Serra, em Belo Horizonte. Informe qual serviço precisa para que possamos orientar você.",
  },
];
