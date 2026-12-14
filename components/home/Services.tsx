import Image from "next/image";
import Link from "next/link";

import { ArrowRight, KeyRound } from "lucide-react";

import { services } from "@/data/services";
import { company } from "@/data/company";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { FaWhatsapp } from "react-icons/fa";

export default function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="services-title"
      className="section-padding bg-light"
    >
      <div className="container-site">
        {/* CABEÇALHO */}

        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-secondary">
            <KeyRound size={16} />
            Nossos serviços
          </span>

          <h2
            id="services-title"
            className="font-heading text-3xl font-extrabold text-secondary sm:text-4xl lg:text-5xl"
          >
            Soluções de chaveiro em
            <span className="text-primary-hover"> Belo Horizonte</span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-muted lg:text-lg">
            Conheça nossos serviços e encontre a solução que você precisa.
            Atendemos em nossa loja no bairro Serra e também a domicílio,
            mediante disponibilidade.
          </p>
        </div>

        {/* CARDS */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(service => (
            <article
              key={service.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* IMAGEM */}

              <div className="relative aspect-4/3 overflow-hidden bg-secondary">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  quality={75}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* CONTEÚDO */}

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-xl font-bold text-secondary">
                  {service.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>

                <Link
                  href={`/servicos/${service.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-secondary transition hover:text-primary-hover"
                >
                  Saiba mais
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}

        <div className="mt-12 text-center">
          <p className="mb-5 text-muted">
            Não encontrou o serviço que precisa? Consulte nossa equipe.
          </p>

          <a
            href={getWhatsAppLink(
              "Olá! Gostaria de consultar a disponibilidade de um serviço de chaveiro."
            )}
            target={company.whatsapp ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 font-bold text-secondary transition hover:bg-primary-hover"
          >
            <FaWhatsapp size={21} />
            Consultar um serviço
          </a>
        </div>
      </div>
    </section>
  );
}
