export const company = {
  name: "Chaveiro Serra BH",

  description:
    "Chaveiro em Belo Horizonte especializado em cópias de chaves, chaves automotivas, amolação de alicates e atendimento a domicílio.",

  website: process.env.NEXT_PUBLIC_SITE_URL || "",

  phone: "",
  whatsapp: "",
  email: "",

  address: {
    street: "Rua Seranata",
    number: "41",
    neighborhood: "Serra",
    city: "Belo Horizonte",
    state: "MG",
    zipCode: "",
    country: "BR",
  },

  openingHours: "",

  social: {
    instagram: "",
    facebook: "",
  },

  serviceAreas: [
    "Serra",
    "Savassi",
    "Funcionários",
    "Cruzeiro",
    "Anchieta",
    "São Pedro",
    "Sion",
    "Mangabeiras",
    "Santa Efigênia",
  ],
  fullAddress: "Rua Seranata, 41 - Serra, Belo Horizonte - MG",

  googleMapsEmbed:
    "https://maps.google.com/maps?q=" +
    encodeURIComponent("Rua Seranata, 41, Serra, Belo Horizonte - MG, Brasil") +
    "&t=&z=16&ie=UTF8&iwloc=&output=embed",

  googleMaps:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Rua Seranata, 41, Serra, Belo Horizonte - MG"),
};
