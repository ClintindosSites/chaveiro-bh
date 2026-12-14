import { FaWhatsapp } from "react-icons/fa";

import { company } from "@/data/company";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function WhatsAppFloat() {
  const hasWhatsApp = Boolean(company.whatsapp.replace(/\D/g, ""));

  const whatsappLink = hasWhatsApp
    ? getWhatsAppLink(
        "Olá! Encontrei o chaveiro pelo site e gostaria de informações sobre os serviços."
      )
    : "/#localizacao";

  return (
    <a
      href={whatsappLink}
      target={hasWhatsApp ? "_blank" : undefined}
      rel={hasWhatsApp ? "noopener noreferrer" : undefined}
      aria-label={
        hasWhatsApp
          ? "Fale conosco pelo WhatsApp"
          : "Consultar localização e contato"
      }
      className="group fixed bottom-5 right-5 z-9999 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#20BA5A] sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
    >
      {/* ANIMAÇÃO */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] opacity-30 motion-safe:animate-ping"
      />

      {/* ÍCONE */}
      <FaWhatsapp size={34} className="relative z-10" aria-hidden="true" />

      {/* TOOLTIP */}
      <span className="pointer-events-none absolute right-full mr-4 hidden whitespace-nowrap rounded-lg bg-secondary px-4 py-3 text-sm font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
        Como podemos ajudar?
      </span>
    </a>
  );
}
