import Image from "next/image";

import { MapPin, ArrowRight, CheckCircle2 } from "lucide-react";

import { company } from "@/data/company";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { FaWhatsapp } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-155 items-center overflow-hidden bg-secondary lg:min-h-170"
    >
      {/* IMAGEM DE FUNDO */}

      <Image
        src="/images/hero/chaveiro-belo-horizonte.webp"
        alt="Serviço profissional de confecção e cópia de chaves"
        fill
        preload
        quality={75}
        sizes="100vw"
        className="object-cover object-center lg:object-right"
      />

      {/* SOBREPOSIÇÃO */}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-secondary/85 lg:bg-linear-to-r lg:from-secondary lg:via-secondary/85 lg:to-secondary/20"
      />

      {/* CONTEÚDO */}

      <div className="container-site relative z-10 py-20 lg:py-28">
        <div className="max-w-3xl">
          {/* LOCALIZAÇÃO */}

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
            <MapPin size={17} />
            Bairro Serra • Belo Horizonte
          </div>

          {/* TÍTULO PRINCIPAL */}

          <h1
            id="hero-title"
            className="font-heading text-4xl leading-[1.15] font-extrabold text-white sm:text-5xl lg:text-6xl"
          >
            Chaveiro em Belo Horizonte com
            <span className="text-primary">
              {" "}
              atendimento na loja e a domicílio.
            </span>
          </h1>

          {/* DESCRIÇÃO */}

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
            Precisa fazer uma cópia de chave, uma chave de carro ou amolar seus
            alicates? Conte com atendimento especializado no bairro Serra, em
            Belo Horizonte, com praticidade e segurança.
          </p>

          {/* DIFERENCIAIS */}

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            {[
              "Loja física",
              "Atendimento a domicílio",
              "Serviços especializados",
            ].map(item => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm font-medium text-white"
              >
                <CheckCircle2 size={18} className="shrink-0 text-primary" />

                {item}
              </div>
            ))}
          </div>

          {/* BOTÕES */}

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href={getWhatsAppLink(
                "Olá! Encontrei o chaveiro pelo Google e gostaria de solicitar um atendimento."
              )}
              target={company.whatsapp ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 font-bold text-secondary transition hover:bg-primary-hover"
            >
              <FaWhatsapp size={22} />
              Solicitar atendimento
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href={company.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 rounded-xl border border-white/40 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              <MapPin size={21} />
              Como chegar à loja
            </a>
          </div>

          {/* ENDEREÇO */}

          <p className="mt-7 flex items-center gap-2 text-sm text-gray-300">
            <MapPin size={16} className="shrink-0 text-primary" />
            Rua Seranata, 41 - Serra, Belo Horizonte - MG
          </p>
        </div>
      </div>
    </section>
  );
}
