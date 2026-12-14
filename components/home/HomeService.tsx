import Image from "next/image";

import { CarFront, House, Building2, MapPin, ArrowRight } from "lucide-react";

import { company } from "@/data/company";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { FaWhatsapp } from "react-icons/fa";

const features = [
  {
    icon: House,
    title: "Atendimento residencial",
    description: "Para casas e apartamentos.",
  },
  {
    icon: Building2,
    title: "Atendimento comercial",
    description: "Para empresas e estabelecimentos.",
  },
  {
    icon: MapPin,
    title: "Atendimento em Belo Horizonte",
    description: "Consulte a disponibilidade na sua região.",
  },
];

export default function HomeService() {
  return (
    <section
      id="atendimento-a-domicilio"
      aria-labelledby="home-service-title"
      className="relative isolate overflow-hidden bg-secondary"
    >
      {/* IMAGEM DE FUNDO */}

      <Image
        src="/images/services/bg-chaveiro-a-domicilio.webp"
        alt=""
        fill
        quality={75}
        sizes="100vw"
        className="object-cover object-right"
      />

      {/* SOBREPOSIÇÃO */}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-secondary/90 lg:bg-linear-to-r lg:from-secondary lg:via-secondary/85 lg:to-secondary/20"
      />

      {/* CONTEÚDO */}

      <div className="container-site relative z-10 py-20 lg:py-28">
        <div className="max-w-2xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary">
            <CarFront size={18} />
            Precisando de um chaveiro? Vamos até você
          </span>

          <h2
            id="home-service-title"
            className="font-heading text-3xl leading-tight font-extrabold text-white sm:text-4xl lg:text-5xl"
          >
            Precisa de um{" "}
            <span className="text-primary">chaveiro a domicílio</span> em Belo
            Horizonte?
          </h2>

          <p className="mt-6 text-base leading-relaxed text-gray-300 lg:text-lg">
            Precisa de um chaveiro, mas não consegue ir até nossa loja?
            Oferecemos atendimento a domicílio em Belo Horizonte, proporcionando
            praticidade e segurança para resolver suas necessidades no próprio
            endereço.
          </p>

          {/* DIFERENCIAIS */}

          <div className="mt-8 space-y-5">
            {features.map(feature => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                    <Icon size={24} className="text-primary" />
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-white">
                      {feature.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* BOTÃO DE ATENDIMENTO */}

          <a
            href={getWhatsAppLink(
              "Olá! Preciso de um chaveiro a domicílio. Gostaria de consultar a disponibilidade para meu endereço."
            )}
            target={company.whatsapp ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 font-bold text-secondary transition hover:bg-primary-hover"
          >
            <FaWhatsapp size={22} />
            Solicitar atendimento
            <ArrowRight
              size={19}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>

          <p className="mt-4 text-xs text-gray-400">
            Atendimento sujeito à disponibilidade e à região.
          </p>
        </div>
      </div>
    </section>
  );
}
