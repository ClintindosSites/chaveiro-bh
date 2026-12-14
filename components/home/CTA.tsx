import Image from "next/image";

import {
  KeyRound,
  ArrowRight,
  MapPin,
  ShieldCheck,
  Store,
  CarFront,
} from "lucide-react";

import { company } from "@/data/company";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { FaWhatsapp } from "react-icons/fa";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Qualidade nos serviços",
  },
  {
    icon: Store,
    title: "Loja física no bairro Serra",
  },
  {
    icon: CarFront,
    title: "Atendimento a domicílio",
  },
];

export default function CTA() {
  return (
    <section
      id="orcamento"
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden bg-secondary"
    >
      {/* IMAGEM DE FUNDO */}

      <Image
        src="/images/hero/bg-cta-chaveiro.webp"
        alt=""
        fill
        quality={75}
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* SOBREPOSIÇÃO ESCURA */}

      <div aria-hidden="true" className="absolute inset-0 bg-secondary/90" />

      {/* CONTEÚDO PRINCIPAL */}

      <div className="container-site relative z-10 py-20 lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          {/* BADGE */}

          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-xs font-bold uppercase tracking-wider text-primary">
            <KeyRound size={18} />
            Seu chaveiro em Belo Horizonte
          </span>

          {/* TÍTULO */}

          <h2
            id="cta-title"
            className="font-heading text-3xl leading-tight font-extrabold text-white sm:text-4xl lg:text-5xl xl:text-6xl"
          >
            Precisando de um{" "}
            <span className="text-primary">chaveiro de confiança</span> em Belo
            Horizonte?
          </h2>

          {/* DESCRIÇÃO */}

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
            Seja para fazer uma cópia de chave, uma chave automotiva, amolar
            seus alicates ou solicitar atendimento a domicílio, conte com nossa
            equipe. Entre em contato e solicite seu orçamento.
          </p>

          {/* BOTÕES */}

          <div className="mt-9 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <a
              href={getWhatsAppLink(
                "Olá! Encontrei o chaveiro pelo site e gostaria de solicitar um orçamento."
              )}
              target={company.whatsapp ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 rounded-xl px-8 py-4 font-bold  shadow-lg transition duration-300 hover:-translate-y-1  bg-[#25D366] hover:bg-[#20BA5A] text-white"
            >
              <FaWhatsapp size={23} />
              Solicitar orçamento
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href={company.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/40 px-8 py-4 font-semibold text-white transition duration-300 hover:border-primary hover:bg-white/10 hover:text-primary"
            >
              <MapPin size={22} />
              Visite nossa loja
            </a>
          </div>

          {/* DIFERENCIAIS */}

          <div className="mt-12 grid gap-5 border-t border-white/10 pt-8 sm:grid-cols-3">
            {benefits.map(benefit => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="flex items-center justify-center gap-3"
                >
                  <Icon size={23} className="shrink-0 text-primary" />

                  <span className="text-sm font-medium text-gray-200">
                    {benefit.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
