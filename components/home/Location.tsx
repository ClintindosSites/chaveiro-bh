import {
  MapPin,
  Clock,
  Phone,
  Store,
  Navigation,
  MessageCircle,
  MapPinned,
  ArrowUpRight,
} from "lucide-react";

import { company } from "@/data/company";
import { getWhatsAppLink } from "@/lib/whatsapp";

export default function Location() {
  return (
    <section
      id="localizacao"
      aria-labelledby="location-title"
      className="section-padding bg-light"
    >
      <div className="container-site">
        {/* CABEÇALHO DA SEÇÃO */}

        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-secondary">
            <MapPinned size={17} />
            Venha nos visitar
          </span>

          <h2
            id="location-title"
            className="font-heading text-3xl leading-tight font-extrabold text-secondary sm:text-4xl lg:text-5xl"
          >
            Encontre nosso chaveiro em{" "}
            <span className="text-primary-hover">Belo Horizonte</span>
          </h2>

          <p className="mt-5 leading-relaxed text-muted lg:text-lg">
            Nossa loja está localizada no bairro Serra, em Belo Horizonte.
            Visite nosso estabelecimento para realizar cópias de chaves,
            serviços automotivos e amolação de alicates ou consulte nosso
            atendimento a domicílio.
          </p>
        </div>

        {/* INFORMAÇÕES E MAPA */}

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* CARD DE INFORMAÇÕES */}

          <div className="rounded-2xl bg-secondary p-7 text-white shadow-lg sm:p-10">
            <h3 className="font-heading text-2xl font-extrabold">
              Nossa localização
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              Estamos preparados para atender você em nossa loja ou no seu
              endereço, mediante disponibilidade.
            </p>

            <div className="mt-8 space-y-6">
              {/* ENDEREÇO */}

              <div className="flex items-start gap-4 border-b border-white/10 pb-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary">
                  <MapPin size={25} className="text-secondary" />
                </div>

                <div>
                  <h4 className="font-heading font-bold">Endereço</h4>

                  <address className="mt-2 text-sm leading-relaxed text-gray-300 not-italic">
                    {company.address.street}, {company.address.number}
                    <br />
                    {company.address.neighborhood} - {company.address.city} -{" "}
                    {company.address.state}
                  </address>
                </div>
              </div>

              {/* HORÁRIO */}

              <div className="flex items-start gap-4 border-b border-white/10 pb-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary">
                  <Clock size={25} className="text-secondary" />
                </div>

                <div>
                  <h4 className="font-heading font-bold">
                    Horário de funcionamento
                  </h4>

                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-gray-300">
                    {company.openingHours ||
                      "Consulte nossa disponibilidade de atendimento."}
                  </p>
                </div>
              </div>

              {/* TELEFONE */}

              {company.phone && (
                <div className="flex items-start gap-4 border-b border-white/10 pb-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary">
                    <Phone size={24} className="text-secondary" />
                  </div>

                  <div>
                    <h4 className="font-heading font-bold">Telefone</h4>

                    <a
                      href={`tel:${company.phone.replace(/\D/g, "")}`}
                      className="mt-2 inline-block text-sm text-gray-300 transition hover:text-primary"
                    >
                      {company.phone}
                    </a>
                  </div>
                </div>
              )}

              {/* MODALIDADE DE ATENDIMENTO */}

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary">
                  <Store size={25} className="text-secondary" />
                </div>

                <div>
                  <h4 className="font-heading font-bold">
                    Modalidades de atendimento
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-gray-300">
                    Atendimento na loja física
                    <br />
                    Atendimento a domicílio
                  </p>
                </div>
              </div>
            </div>

            {/* BOTÕES */}

            <div className="mt-9 flex flex-col gap-3">
              <a
                href={company.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 font-bold text-secondary transition hover:bg-primary-hover"
              >
                <Navigation size={21} />
                Como chegar à loja
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              {company.whatsapp && (
                <a
                  href={getWhatsAppLink(
                    "Olá! Gostaria de informações sobre os serviços e horários de atendimento do chaveiro."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 rounded-xl border border-white/30 px-6 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  <MessageCircle size={21} />
                  Fale conosco
                </a>
              )}
            </div>
          </div>

          {/* GOOGLE MAPS */}

          <div className="relative min-h-100 overflow-hidden rounded-2xl border border-border bg-white shadow-sm lg:min-h-full">
            <iframe
              src={company.googleMapsEmbed}
              title={`Localização do ${company.name} em Belo Horizonte`}
              width="100%"
              height="100%"
              style={{
                border: 0,
                position: "absolute",
                inset: 0,
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
