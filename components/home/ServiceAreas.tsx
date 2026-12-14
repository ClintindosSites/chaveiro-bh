import { MapPin, Navigation, MapPinned, ArrowRight } from "lucide-react";

import { company } from "@/data/company";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { FaWhatsapp } from "react-icons/fa";

export default function ServiceAreas() {
  return (
    <section
      id="regioes-atendidas"
      aria-labelledby="service-areas-title"
      className="section-padding bg-light"
    >
      <div className="container-site">
        {/* CABEÇALHO */}

        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-secondary">
            <MapPinned size={17} />
            Nossa região
          </span>

          <h2
            id="service-areas-title"
            className="font-heading text-3xl leading-tight font-extrabold text-secondary sm:text-4xl lg:text-5xl"
          >
            Procurando um
            <span className="text-primary-hover"> chaveiro perto de você?</span>
          </h2>

          <p className="mt-5 leading-relaxed text-muted lg:text-lg">
            Nossa loja está localizada no bairro Serra, em Belo Horizonte, com
            fácil acesso para moradores e comerciantes de diversos bairros da
            região Centro-Sul da capital mineira.
          </p>
        </div>

        {/* BAIRROS */}

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {company.serviceAreas.map(area => (
            <a
              key={area}
              href={getWhatsAppLink(
                `Olá! Gostaria de saber se vocês realizam atendimento no bairro ${area}, em Belo Horizonte.`
              )}
              target={company.whatsapp ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-border bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg sm:p-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/20 transition group-hover:bg-primary sm:h-12 sm:w-12">
                <MapPin size={22} className="text-secondary" />
              </div>

              <div className="flex-1">
                <h3 className="font-heading text-sm font-bold text-secondary sm:text-base">
                  {area}
                </h3>

                <p className="mt-1 text-xs text-muted">Belo Horizonte - MG</p>
              </div>

              <ArrowRight
                size={18}
                className="hidden text-muted transition group-hover:translate-x-1 group-hover:text-secondary sm:block"
              />
            </a>
          ))}
        </div>

        {/* CTA REGIONAL */}

        <div className="mt-12 overflow-hidden rounded-2xl bg-primary p-7 lg:p-10">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="flex flex-col items-center gap-5 text-center lg:flex-row lg:text-left">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-secondary">
                <Navigation size={30} className="text-primary" />
              </div>

              <div>
                <h3 className="font-heading text-xl font-extrabold text-secondary sm:text-2xl">
                  Seu bairro não está na lista?
                </h3>

                <p className="mt-2 text-sm text-secondary/80 sm:text-base">
                  Entre em contato e consulte a disponibilidade de atendimento
                  para seu endereço.
                </p>
              </div>
            </div>

            <a
              href={getWhatsAppLink(
                "Olá! Gostaria de consultar se vocês atendem no meu bairro."
              )}
              target={company.whatsapp ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-secondary px-6 py-4 font-bold text-white transition hover:bg-secondary-light sm:w-auto"
            >
              <FaWhatsapp size={21} />
              Consultar minha região
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
