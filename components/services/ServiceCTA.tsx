import Image from "next/image";
import { MapPin, ShieldCheck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import type { ServiceDetail } from "@/data/serviceDetails";
import { getWhatsAppLink } from "@/lib/whatsapp";

type ServiceCTAProps = {
  service: ServiceDetail;
};

export default function ServiceCTA({ service }: ServiceCTAProps) {
  return (
    <section className="relative isolate overflow-hidden bg-secondary py-20 lg:py-28">
      {/* IMAGEM DE FUNDO */}

      <Image
        src={`/images/services/${service.slug}/bg-cta.webp`}
        alt=""
        fill
        quality={75}
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />

      {/* OVERLAY */}

      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/65" />

      {/* CONTEÚDO */}

      <div className="container-site relative text-center">
        <div className="mx-auto max-w-3xl">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary">
            <MapPin size={16} />
            Atendimento em Belo Horizonte
          </span>

          <h2 className="font-heading text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
            {service.cta.title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-200 lg:text-lg">
            {service.cta.description}
          </p>

          {/* BOTÃO */}

          <a
            href={getWhatsAppLink(service.cta.whatsappMessage)}
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-8 py-4 text-base font-bold text-secondary shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-primary-hover"
          >
            <FaWhatsapp size={24} />
            Solicitar orçamento
          </a>

          {/* DIFERENCIAIS */}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <ShieldCheck size={19} className="text-primary" />
              Atendimento profissional
            </span>

            <span className="flex items-center gap-2">
              <MapPin size={19} className="text-primary" />
              Belo Horizonte e região
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
