import { MapPin, ShieldCheck, MessageCircle } from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";

import type { ServiceDetail } from "@/data/serviceDetails";
import { getWhatsAppLink } from "@/lib/whatsapp";

type ServiceCTAProps = {
  service: ServiceDetail;
};

export default function ServiceCTA({ service }: ServiceCTAProps) {
  return (
    <section className="relative isolate overflow-hidden bg-secondary py-16 lg:py-20">
      {/* DETALHES DECORATIVOS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[100px]"
      />

      <div className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            <MessageCircle size={16} />
            Solicite seu orçamento
          </span>

          <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {service.cta.title}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
            {service.cta.description}
          </p>

          <a
            href={getWhatsAppLink(service.cta.whatsappMessage)}
            className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-8 py-4 font-semibold text-secondary transition hover:bg-primary-hover sm:w-auto"
          >
            <FaWhatsapp size={24} />
            Solicitar orçamento pelo WhatsApp
          </a>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-primary" />
              Atendimento profissional
            </span>

            <span className="flex items-center gap-2">
              <MapPin size={18} className="text-primary" />
              Belo Horizonte - MG
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
