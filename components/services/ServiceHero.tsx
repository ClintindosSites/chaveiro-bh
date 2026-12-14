import Image from "next/image";
import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import type { ServiceDetail } from "@/data/serviceDetails";
import { getWhatsAppLink } from "@/lib/whatsapp";

type ServiceHeroProps = {
  service: ServiceDetail;
};

export default function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section className="relative isolate flex min-h-120 items-center overflow-hidden bg-secondary lg:min-h-135">
      {/* IMAGEM DE FUNDO */}

      <Image
        src={service.hero.image}
        alt={service.hero.badge}
        fill
        preload
        quality={75}
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />

      {/* OVERLAY */}

      <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/95 via-black/75 to-black/20" />

      <div className="absolute inset-0 -z-10 bg-black/20 lg:hidden" />

      <div className="container-site py-16 lg:py-20">
        {/* BREADCRUMB */}

        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-sm text-white/70"
        >
          <Link href="/" className="transition hover:text-primary">
            Início
          </Link>

          <ChevronRight size={14} />

          <Link href="/#servicos" className="transition hover:text-primary">
            Serviços
          </Link>

          <ChevronRight size={14} />

          <span aria-current="page" className="text-primary">
            {service.hero.badge}
          </span>
        </nav>

        {/* CONTEÚDO */}

        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <MapPin size={16} />

            {service.hero.badge}
          </div>

          <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {service.hero.title}{" "}
            <span className="text-primary">{service.hero.highlight}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-200 sm:text-lg">
            {service.hero.description}
          </p>

          <div className="mt-8">
            <a
              href={getWhatsAppLink(service.cta.whatsappMessage)}
              className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-7 py-4 font-semibold text-secondary transition hover:bg-primary-hover sm:w-auto"
            >
              <FaWhatsapp size={23} />
              Solicitar orçamento
            </a>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-white/70">
            <MapPin size={16} className="text-primary" />
            Bairro Serra — Belo Horizonte, MG
          </div>
        </div>
      </div>
    </section>
  );
}
