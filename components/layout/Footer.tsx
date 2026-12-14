"use cache";

import Link from "next/link";

import {
  KeyRound,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  ChevronRight,
  Mail,
  Navigation,
  ArrowUpRight,
} from "lucide-react";

import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { getWhatsAppLink } from "@/lib/whatsapp";

const quickLinks = [
  { title: "Início", href: "/" },
  { title: "Sobre nós", href: "/#sobre" },
  { title: "Nossos serviços", href: "/#servicos" },
  {
    title: "Atendimento a domicílio",
    href: "/#atendimento-a-domicilio",
  },
  {
    title: "Regiões atendidas",
    href: "/#regioes-atendidas",
  },
  {
    title: "Perguntas frequentes",
    href: "/#faq",
  },
  {
    title: "Nossa localização",
    href: "/#localizacao",
  },
];

export default async function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-primary bg-secondary text-white">
      {/* CONTEÚDO PRINCIPAL */}

      <div className="container-site py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1fr_1.2fr]">
          {/* COLUNA 1 - SOBRE A EMPRESA */}

          <div>
            <Link
              href="/"
              aria-label={`${company.name} - Página inicial`}
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary">
                <KeyRound
                  size={28}
                  strokeWidth={2.5}
                  className="text-secondary"
                />
              </div>

              <div>
                <span className="block font-heading text-xl font-extrabold leading-tight text-white">
                  {company.name}
                </span>

                <span className="text-xs font-medium text-primary">
                  Chaves e soluções
                </span>
              </div>
            </Link>

            <p className="mt-6 text-sm leading-relaxed text-gray-400">
              Seu chaveiro em Belo Horizonte, especializado em cópias de chaves,
              chaves automotivas, amolação de alicates e atendimento a
              domicílio. Conte com praticidade e qualidade em nossos serviços.
            </p>

            {/* REDES SOCIAIS */}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {company.social.instagram && (
                <a
                  href={company.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:border-primary hover:bg-primary hover:text-secondary"
                >
                  <FaInstagram size={21} />
                </a>
              )}

              {company.social.facebook && (
                <a
                  href={company.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:border-primary hover:bg-primary hover:text-secondary"
                >
                  <FaFacebookF size={19} />
                </a>
              )}

              {company.whatsapp && (
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:border-primary hover:bg-primary hover:text-secondary"
                >
                  <FaWhatsapp size={22} />
                </a>
              )}

              <a
                href={company.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Localização no Google Maps"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:border-primary hover:bg-primary hover:text-secondary"
              >
                <MapPin size={21} />
              </a>
            </div>
          </div>

          {/* COLUNA 2 - LINKS RÁPIDOS */}

          <nav aria-label="Links rápidos do rodapé">
            <h2 className="font-heading text-lg font-bold text-white">
              Links rápidos
            </h2>

            <div className="mb-6 mt-3 h-1 w-10 rounded-full bg-primary" />

            <ul className="space-y-4">
              {quickLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-primary"
                  >
                    <ChevronRight
                      size={15}
                      className="shrink-0 text-primary transition-transform group-hover:translate-x-1"
                    />

                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* COLUNA 3 - NOSSOS SERVIÇOS */}

          <nav aria-label="Serviços do chaveiro">
            <h2 className="font-heading text-lg font-bold text-white">
              Nossos serviços
            </h2>

            <div className="mb-6 mt-3 h-1 w-10 rounded-full bg-primary" />

            <ul className="space-y-4">
              {services.map(service => (
                <li key={service.slug}>
                  <Link
                    href={`/servicos/${service.slug}`}
                    className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-primary"
                  >
                    <ChevronRight
                      size={15}
                      className="shrink-0 text-primary transition-transform group-hover:translate-x-1"
                    />

                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>

            {/* CTA SECUNDÁRIO */}

            <Link
              href="/#servicos"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-white"
            >
              Conheça nossos serviços
              <ArrowUpRight size={17} />
            </Link>
          </nav>

          {/* COLUNA 4 - CONTATO */}

          <div>
            <h2 className="font-heading text-lg font-bold text-white">
              Entre em contato
            </h2>

            <div className="mb-6 mt-3 h-1 w-10 rounded-full bg-primary" />

            <div className="space-y-5">
              {/* ENDEREÇO */}

              <div className="flex items-start gap-3">
                <MapPin size={21} className="mt-0.5 shrink-0 text-primary" />

                <address className="text-sm leading-relaxed text-gray-400 not-italic">
                  {company.address.street}, {company.address.number}
                  <br />
                  {company.address.neighborhood}
                  <br />
                  {company.address.city} - {company.address.state}
                </address>
              </div>

              {/* TELEFONE */}

              {company.phone && (
                <div className="flex items-start gap-3">
                  <Phone size={20} className="shrink-0 text-primary" />

                  <a
                    href={`tel:${company.phone.replace(/\D/g, "")}`}
                    className="text-sm text-gray-400 transition hover:text-primary"
                  >
                    {company.phone}
                  </a>
                </div>
              )}

              {/* E-MAIL */}

              {company.email && (
                <div className="flex items-start gap-3">
                  <Mail size={20} className="shrink-0 text-primary" />

                  <a
                    href={`mailto:${company.email}`}
                    className="break-all text-sm text-gray-400 transition hover:text-primary"
                  >
                    {company.email}
                  </a>
                </div>
              )}

              {/* HORÁRIO */}

              <div className="flex items-start gap-3">
                <Clock size={21} className="mt-0.5 shrink-0 text-primary" />

                <div>
                  <p className="text-sm font-semibold text-white">
                    Horário de funcionamento
                  </p>

                  <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-gray-400">
                    {company.openingHours || "Consulte nossa disponibilidade."}
                  </p>
                </div>
              </div>
            </div>

            {/* BOTÃO WHATSAPP */}

            {company.whatsapp && (
              <a
                href={getWhatsAppLink(
                  "Olá! Encontrei o chaveiro pelo site e gostaria de solicitar um atendimento."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-secondary transition hover:bg-primary-hover"
              >
                <MessageCircle size={21} />
                Solicitar atendimento
              </a>
            )}

            {/* GOOGLE MAPS */}

            <a
              href={company.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-primary"
            >
              <Navigation size={17} />
              Como chegar à loja
            </a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT E CRÉDITOS */}

      <div className="border-t border-white/10 bg-black/20">
        <div className="container-site flex flex-col items-center justify-between gap-5 py-6 text-center lg:flex-row lg:text-left">
          <p className="text-xs leading-relaxed text-gray-400">
            © {currentYear} {company.name}. Todos os direitos reservados.
          </p>

          <Link
            href="/politica-de-privacidade"
            className="text-xs text-gray-400 transition hover:text-primary"
          >
            Política de Privacidade
          </Link>

          <p className="text-xs text-gray-400">
            Desenvolvido por{" "}
            <a
              href="https://clintindossites.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary transition hover:text-white"
            >
              Clintin dos Sites
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
