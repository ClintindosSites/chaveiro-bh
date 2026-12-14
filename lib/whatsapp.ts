import { company } from "@/data/company";

export function getWhatsAppLink(
  message = "Olá! Encontrei vocês pelo site e gostaria de solicitar um atendimento."
) {
  const phone = company.whatsapp.replace(/\D/g, "");

  if (!phone) {
    return "/#localizacao";
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
